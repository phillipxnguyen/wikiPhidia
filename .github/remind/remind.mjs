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

export function pick(s, prefs, sent, now) {
  const tz = prefs.tz || "UTC", t = local(now, tz), at = mins(prefs.at);
  if (t.min < 7 * 60 || t.min >= 23 * 60) return null;
  const studied = !!(s && s.lastAt) && local(s.lastAt, tz).day === t.day;
  const fresh = !!s && s.day === t.day;
  const done = fresh && s.done;
  const left = fresh ? s.left : null;
  const words = s && s.words || 0;
  const away = s && s.lastAt ? Math.floor((now - s.lastAt) / 864e5) : null;
  const streak = s && s.streak || 0;
  const next = s && s.next, resume = s && s.resume;
  const late = Math.min(22 * 60 + 30, Math.max(at + 120, 21 * 60 + 30));
  const due = (kind, from) => t.min >= from && sent[kind] !== t.day && !done;
  if (due("late", late)) {
    if (!studied && streak > 0) return { kind: "late", day: t.day, title: `🔥 ${streak}-day streak`, body: "Study before midnight" };
    if (studied && left > 0) return { kind: "late", day: t.day, title: "🎯 Almost there", body: `${plural(left, "card")} left today` };
  }
  if (due("daily", at) && !(fresh && left === 0) && !studied) {
    if (away >= 2) return { kind: "daily", day: t.day, title: "👋 Your cards miss you", body: `${plural(away, "day")} since you last studied` };
    if (next && next.name) return { kind: "daily", day: t.day, title: `📚 Next: ${short(next.name)}`, body: [ next.n ? plural(next.n, "card") : "", words ? plural(words, "word") : "" ].filter(Boolean).join(" · ") || "Your cards are waiting" };
    return { kind: "daily", day: t.day, title: "📚 Time to study", body: left > 0 ? `${plural(left, "card")} waiting today` : "Your cards are waiting" };
  }
  if (due("resume", Math.min(at, 17 * 60)) && resume && resume.name && resume.n > 0 && sent.daily !== t.day) return { kind: "resume", day: t.day, title: `▶ Finish ${short(resume.name)}`, body: `${plural(resume.n, "card")} left` };
  if (due("lock", Math.min(at, 12 * 60)) && words > 0 && !studied && sent.daily !== t.day) return { kind: "lock", day: t.day, title: `🔒 ${plural(words, "word")} to unlock`, body: "Learn them to open the lock" };
  return null;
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
      await webpush.sendNotification(d.sub, JSON.stringify({ title: msg.title, body: msg.body, tag: "remind", url: APP }), { TTL: 3 * 3600 });
      await doc.ref.set({ sent: { ...sent, [msg.kind]: msg.day } }, { merge: true });
      sentN++;
    } catch (e) {
      if (e.statusCode === 404 || e.statusCode === 410) await doc.ref.delete();
      else console.log("send failed", e.statusCode || e.message);
    }
  }
  console.log(`devices ${subs.size}, sent ${sentN}`);
}

if (process.env.FIREBASE_SERVICE_ACCOUNT) await main();
