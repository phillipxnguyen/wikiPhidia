(() => {
  if (!document.dispatchEvent(new CustomEvent("wkp-bridge", { cancelable: true }))) return;
  const alive = () => {
    try {
      return !!chrome.runtime.id;
    } catch {
      return false;
    }
  };
  document.addEventListener("wkp-bridge", e => {
    if (alive()) e.preventDefault();
  });
  let ready = false;
  let sending = null;
  let ytSent = "";

  const post = msg => window.postMessage(Object.assign({ from: "wikiphidia-reader" }, msg), "*");

  async function send() {
    if (!ready || sending) return;
    const { pending, settings } = await chrome.storage.local.get([ "pending", "settings" ]);
    const list = (pending || []).slice(0, 200);
    if (!list.length) return;
    const fallback = settings && settings.lessonName || "Reading";
    sending = new Set(list.map(w => w.id));
    post({
      type: "add",
      words: list.map(w => ({
        id: w.id,
        kind: w.kind === "sentence" || w.kind === "wsent" ? w.kind : undefined,
        translation: w.kind === "wsent" ? String(w.translation || "") : undefined,
        term: w.term,
        meaning: w.meaning,
        sentence: w.sentence,
        title: w.title,
        url: w.url,
        lessonId: w.lessonId || "",
        lessonName: w.lessonName || fallback,
        dict: Array.isArray(w.dict) ? w.dict : undefined
      }))
    });
    setTimeout(() => {
      sending = null;
    }, 8e3);
  }

  let readsBusy = 0;
  async function sendReads() {
    if (!ready || Date.now() - readsBusy < 8e3) return;
    const { reads } = await chrome.storage.local.get("reads");
    const list = (reads || []).slice(0, 200);
    if (!list.length) return;
    readsBusy = Date.now();
    post({ type: "reads", list: list.map(r => ({ id: r.id, term: r.term, sentence: r.sentence, url: r.url, title: r.title })) });
  }

  async function readsDone(ids) {
    const done = new Set(ids || []);
    const { reads } = await chrome.storage.local.get("reads");
    const left = (reads || []).filter(r => !done.has(r.id));
    await chrome.storage.local.set({ reads: left });
    readsBusy = 0;
    if (left.length) sendReads();
  }

  let gradesBusy = 0;
  async function sendGrades() {
    if (!ready || Date.now() - gradesBusy < 8e3) return;
    const { grades } = await chrome.storage.local.get("grades");
    const list = (grades || []).slice(0, 200);
    if (!list.length) return;
    gradesBusy = Date.now();
    post({ type: "grades", list: list });
  }

  async function gradesDone(ids) {
    const done = new Set(ids || []);
    const { grades } = await chrome.storage.local.get("grades");
    const left = (grades || []).filter(g => !done.has(g.id));
    await chrome.storage.local.set({ grades: left });
    gradesBusy = 0;
    if (left.length) sendGrades();
  }

  async function sendYouTube() {
    if (!ready) return;
    const { ytPending } = await chrome.storage.local.get("ytPending");
    if (!ytPending || Date.now() - (ytPending.at || 0) > 36e5 || ytSent === ytPending.id + ":" + ytPending.at) return;
    ytSent = ytPending.id + ":" + ytPending.at;
    post({ type: "youtube", data: ytPending });
  }

  async function settle(result) {
    const done = new Map;
    (result.added || []).forEach(id => done.set(id, { status: "added" }));
    (result.skipped || []).forEach(s => done.set(s.id, { status: s.reason === "exists" ? "exists" : "skipped", lesson: s.lesson || "" }));
    const { pending, history } = await chrome.storage.local.get([ "pending", "history" ]);
    const left = [], sent = [];
    (pending || []).forEach(w => {
      if (done.has(w.id)) sent.push(Object.assign({}, w, done.get(w.id), { sentAt: Date.now() })); else left.push(w);
    });
    await chrome.storage.local.set({
      pending: left,
      history: sent.concat(history || []).slice(0, 100)
    });
    sending = null;
    if (left.length) send();
  }

  window.addEventListener("message", e => {
    if (e.source !== window || !alive() || !e.data || e.data.from !== "wikiphidia-app") return;
    if (e.data.type === "ready") post({ type: "hello", caps: window.wkpDict ? [ "dict", "lookup" ] : [ "dict" ] });
    if (e.data.type === "dictLookup" && window.wkpDict) {
      const id = e.data.id;
      window.wkpDict.lookup(String(e.data.lang || ""), String(e.data.w || "")).then(list => post({ type: "dictLooked", id, list: list || [] }), () => post({ type: "dictLooked", id, list: [] }));
    }
    if (e.data.type === "dictFetch") {
      const id = e.data.id;
      chrome.runtime.sendMessage({ type: "dictFetch", url: e.data.url }).then(r => post(Object.assign({ type: "dictFetched", id: id }, r || { ok: false })), err => post({ type: "dictFetched", id: id, ok: false, error: String(err) }));
    }
    if (e.data.type === "state") {
      ready = true;
      chrome.storage.local.set({
        app: {
          lessons: e.data.lessons || [],
          words: e.data.words || [],
          wordsDue: e.data.wordsDue,
          breakWords: e.data.breakWords,
          at: e.data.at || Date.now()
        }
      }).then(() => {
        send();
        sendReads();
        sendGrades();
        sendYouTube();
      });
    }
    if (e.data.type === "added") settle(e.data);
    if (e.data.type === "breakDone") chrome.storage.local.set({ breakOk: Number(e.data.at) || Date.now() });
    if (e.data.type === "readsDone") readsDone(e.data.ids);
    if (e.data.type === "gradesDone") gradesDone(e.data.ids);
    if (e.data.type === "ytDone") chrome.storage.local.set({ ytDone: { id: e.data.id, ok: !!e.data.ok, text: String(e.data.text || ""), at: Date.now() } });
    if (e.data.type === "ytTaken") chrome.storage.local.get("ytPending").then(({ ytPending }) => {
      if (ytPending && ytPending.id === e.data.id) chrome.storage.local.remove("ytPending");
    });
  });

  chrome.storage.onChanged.addListener((changes, area) => {
    if (area === "local" && changes.pending) send();
    if (area === "local" && changes.reads && (changes.reads.newValue || []).length) sendReads();
    if (area === "local" && changes.ytPending && changes.ytPending.newValue) sendYouTube();
    if (area === "local" && changes.grades && (changes.grades.newValue || []).length) sendGrades();
  });

  chrome.runtime.onMessage.addListener(msg => {
    if (msg && msg.type === "flush") post({ type: "hello", caps: [ "dict" ] });
    if (msg && msg.type === "nest") post({ type: "nest" });
  });

  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible") post({ type: "hello", caps: [ "dict" ] });
  });

  post({ type: "hello", caps: [ "dict" ] });
})();
