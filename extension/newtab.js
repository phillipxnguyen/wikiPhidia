const $ = id => document.getElementById(id);
const APP = "https://phillipxnguyen.github.io/wikiPhidia/";
let app = null, word = null, appUrl = APP, breakWords = 20;

const reading = t => /[㐀-鿿]/.test(t) && !/[぀-ヿ]/.test(t) && window.pinyinPro ? pinyinPro.pinyin(t) : "";
const langOf = t => /[぀-ヿ]/.test(t) ? "ja-JP" : /[가-힯]/.test(t) ? "ko-KR" : /[㐀-鿿]/.test(t) ? "zh-CN" : /[ăâđêôơưạảấầẩẫậắằẳẵặẹẻẽếềểễệỉịọỏốồổỗộớờởỡợụủứừửữựỳỵỷỹ]/i.test(t) ? "vi-VN" : "en-US";

async function graded() {
  const { grades } = await chrome.storage.local.get("grades");
  return new Set((grades || []).map(g => g.lessonId + "|" + g.key));
}

async function waiting() {
  if (!app || !Array.isArray(app.words)) return [];
  const now = Date.now(), done = await graded();
  return app.words.filter(w => w.reps && w.due && w.due <= now && w.lessonId && w.key && !done.has(w.lessonId + "|" + w.key));
}

async function paint() {
  const list = await waiting();
  word = list.length ? list[Math.floor(Math.random() * list.length)] : null;
  $("card").hidden = !word;
  $("none").hidden = !!word || !app;
  const n = breakWords ? Math.min(breakWords, Math.max(list.length, app && app.wordsDue || 0)) : Math.max(list.length, app && app.wordsDue || 0);
  $("more").hidden = !n;
  $("more").textContent = `Study ${n} word${n === 1 ? "" : "s"} in wikiPhidia`;
  if (!word) return;
  $("left").textContent = `${list.length} word${list.length === 1 ? "" : "s"} to review`;
  $("term").textContent = word.term;
  $("reading").textContent = reading(word.term);
  $("meaning").textContent = word.meaning || "";
  $("sentence").textContent = word.sentence || "";
  $("lesson").textContent = word.lesson || "";
  flip(false);
}

function flip(on) {
  $("back").hidden = !on;
  $("show").hidden = on;
  $("again").hidden = $("good").hidden = !on;
  (on ? $("good") : $("show")).focus({ preventScroll: true });
}

function say() {
  if (!word || !window.speechSynthesis) return;
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(word.term);
  u.lang = langOf(word.term);
  speechSynthesis.speak(u);
}

let grading = false;

async function grade(again) {
  if (!word || $("back").hidden || grading) return;
  grading = true;
  try {
    await gradeNow(again);
  } finally {
    grading = false;
  }
}

async function gradeNow(again) {
  const { grades } = await chrome.storage.local.get("grades");
  const list = (grades || []).concat({ id: Date.now().toString(36) + Math.random().toString(36).slice(2, 8), lessonId: word.lessonId, key: word.key, again: !!again, at: Date.now() }).slice(-500);
  await chrome.storage.local.set({ grades: list });
  const card = $("card"), still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!still) await card.animate([ { opacity: 1, transform: "none" }, { opacity: 0, transform: `translateX(${again ? -48 : 48}px) rotate(${again ? -2 : 2}deg)` } ], { duration: 200, easing: "cubic-bezier(.4, 0, 1, 1)" }).finished.catch(() => {});
  await paint();
  if (!still && !card.hidden) card.animate([ { opacity: 0, transform: "translateY(12px)" }, { opacity: 1, transform: "none" } ], { duration: 280, easing: "cubic-bezier(.2, .8, .2, 1)" });
}

$("show").addEventListener("click", () => {
  flip(true);
  say();
});
$("say").addEventListener("click", say);
$("again").addEventListener("click", () => grade(true));
$("good").addEventListener("click", () => grade(false));
$("more").addEventListener("click", () => location.assign(appUrl.replace(/#.*$/, "") + "#break=" + breakWords));

document.addEventListener("keydown", e => {
  if (e.target === $("q") || e.metaKey || e.ctrlKey || e.altKey || !word) return;
  const open = !$("back").hidden;
  if (e.key === " ") {
    e.preventDefault();
    return open ? say() : $("show").click();
  }
  if (!open) return;
  if (e.key === "ArrowRight" || e.key === "Enter" && !e.shiftKey) {
    e.preventDefault();
    grade(false);
  }
  if (e.key === "ArrowLeft" || e.key === "Enter" && e.shiftKey) {
    e.preventDefault();
    grade(true);
  }
});

$("search").addEventListener("submit", e => {
  e.preventDefault();
  const text = $("q").value.trim();
  if (!text) return;
  if (/^[a-z]+:\/\//i.test(text)) return location.assign(text);
  if (!/\s/.test(text) && /^[\w-]+(\.[\w-]+)+(:\d+)?(\/.*)?$/.test(text)) return location.assign("https://" + text);
  chrome.search.query({ text: text, disposition: "CURRENT_TAB" });
});

chrome.storage.onChanged.addListener((changes, area) => {
  if (area === "local" && changes.app) {
    app = changes.app.newValue || null;
    if (!word || $("back").hidden) paint();
  }
});

chrome.storage.local.get([ "app", "settings" ]).then(data => {
  app = data.app || null;
  appUrl = data.settings && data.settings.appUrl || APP;
  breakWords = app && app.breakWords != null ? Number(app.breakWords) || 0 : 20;
  paint();
});
