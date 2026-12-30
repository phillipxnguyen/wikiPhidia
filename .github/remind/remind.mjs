import admin from "firebase-admin";
import webpush from "web-push";

const DRY = process.env.DRY === "1";
const NOW = process.env.NOW ? Number(process.env.NOW) : Date.now();
const APP = "https://phillipxnguyen.github.io/wikiPhidia/";


function local(ts, tz) {
  const p = Object.fromEntries(new Intl.DateTimeFormat("en-CA", { timeZone: tz, year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).formatToParts(new Date(ts)).map(x => [ x.type, x.value ]));
  return { day: `${p.year}-${p.month}-${p.day}`, min: Number(p.hour) * 60 + Number(p.minute) };
}

function mins(at) {
  const [ h, m ] = String(at || "20:00").split(":").map(Number);
  return (h || 0) * 60 + (m || 0);
}

function plural(n, w) {
  return `${n} ${w}${n === 1 ? "" : "s"}`;
}

function short(name) {
  const n = String(name || "").trim();
  return n.length > 40 ? n.slice(0, 39).trim() + "…" : n;
}

const AGAIN = 3 * 36e5, BUSY = 30 * 6e4;

export function pick(s, prefs, sent, now) {
  const tz = prefs.tz || "UTC", t = local(now, tz), at = mins(prefs.at);
  if (t.min < 7 * 60 || t.min >= 23 * 60) return null;
  const last = Object.values(sent || {}).reduce((m, x) => Math.max(m, x && x.ts || 0), 0);
  if (s && s.lastAt && now - s.lastAt < BUSY) return null;
  const studied = !!(s && s.lastAt) && local(s.lastAt, tz).day === t.day;
  const fresh = !!s && s.day === t.day;
  const done = fresh && s.done;
  const left = fresh ? s.left : null;
  const words = s && s.words || 0;
  const away = s && s.lastAt ? Math.floor((now - s.lastAt) / 864e5) : null;
  const streak = s && s.streak || 0;
  const next = s && s.next, resume = s && s.resume;
  const late = Math.min(22 * 60 + 30, Math.max(at + 120, 21 * 60 + 30));
  const mk = (kind, sig, n, title, body) => {
    const p = sent && typeof sent[kind] === "object" ? sent[kind] : null;
    const isNew = !p || p.day !== t.day || (typeof n === "number" && typeof p.n === "number" ? n > p.n : p.sig !== sig);
    if (!isNew && (now - (p.ts || 0) < AGAIN || now - last < AGAIN)) return null;
    return { kind, day: t.day, sig, n, title, body, isNew, ts: p ? p.ts || 0 : 0 };
  };
  const list = [];
  if (done) return null;
  if (words > 0) list.push(mk("words", "w", words, `⚡ ${plural(words, "word")} to review`, "A quick round fits in a break"));
  if (resume && resume.name && resume.n > 0) list.push(mk("resume", resume.name, null, `▶ Finish ${short(resume.name)}`, `${plural(resume.n, "card")} left`));
  if (t.min >= late && !studied && streak > 0) list.push(mk("late", "s", null, `🔥 ${streak}-day streak`, "Study before midnight"));
  if (t.min >= late && studied && left > 0) list.push(mk("late", "l", null, "🎯 Almost there", `${plural(left, "card")} left today`));
  if (t.min >= at && !studied && away >= 2) list.push(mk("daily", "away", null, "👋 Your cards miss you", `${plural(away, "day")} since you last studied`));
  else if (next && next.name && !(fresh && left === 0)) list.push(mk("daily", next.name, fresh ? left : null, `📚 Next: ${short(next.name)}`, [ next.n ? plural(next.n, "card") : "", words ? plural(words, "word") : "" ].filter(Boolean).join(" · ") || "Your cards are waiting"));
  else if (t.min >= at && !studied && !(fresh && left === 0)) list.push(mk("daily", "t", null, "📚 Time to study", left > 0 ? `${plural(left, "card")} waiting today` : "Your cards are waiting"));
  const ok = list.filter(Boolean);
  const told = k => sent && sent[k] && sent[k].told && sent[k].day === t.day;
  const msg = ok.find(x => x.isNew) || ok.sort((a, b) => told(a.kind) - told(b.kind) || a.ts - b.ts)[0];
  if (!msg) return null;
  msg.seen = Object.fromEntries(ok.map(x => [ x.kind, x === msg ? { day: t.day, sig: x.sig, n: x.n ?? null, ts: now, told: true } : { ...(sent && typeof sent[x.kind] === "object" ? sent[x.kind] : {}), day: t.day, sig: x.sig, n: x.n ?? null, ts: x.isNew ? now : x.ts, told: x.isNew ? false : told(x.kind) } ]));
  return msg;
}

async function main() {
  admin.initializeApp({ credential: admin.credential.cert(JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT)) });
  webpush.setVapidDetails(APP, process.env.VAPID_PUBLIC_KEY, process.env.VAPID_PRIVATE_KEY);
  const db = admin.firestore();
  const subs = await db.collectionGroup("push").get();
  const status = new Map;
  let sentN = 0;
  for (const doc of subs.docs) {
    const uid = doc.ref.parent.parent && doc.ref.parent.parent.id;
    if (!uid) continue;
    if (!status.has(uid)) status.set(uid, (await db.doc(`users/${uid}/plan/remind`).get()).data() || null);
    const d = doc.data(), sent = d.sent || {};
    const msg = pick(status.get(uid), d, sent, NOW);
    if (!msg || !d.sub) continue;
    if (DRY) {
      console.log(uid.slice(0, 4), msg.kind, msg.title, "|", msg.body);
      continue;
    }
    try {
      await webpush.sendNotification(d.sub, JSON.stringify({ title: msg.title, body: msg.body, tag: "remind", url: msg.kind === "words" ? APP + "#quick" : APP }), { TTL: 3 * 3600 });
      await doc.ref.set({ sent: { ...sent, ...msg.seen } }, { merge: true });
      sentN++;
    } catch (e) {
      if (e.statusCode === 404 || e.statusCode === 410) await doc.ref.delete();
      else console.log("send failed", e.statusCode || e.message);
    }
  }
  console.log(`devices ${subs.size}, sent ${sentN}`);
}

if (process.env.FIREBASE_SERVICE_ACCOUNT) await main();
