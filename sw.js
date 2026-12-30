const CACHE = "pages-v1";

self.addEventListener("install", e => {
  self.skipWaiting();
  e.waitUntil((async () => {
    const res = await fetch(new Request(self.registration.scope, { cache: "no-cache", credentials: "same-origin" }));
    if (res.ok && !res.redirected && res.type === "basic") await (await caches.open(CACHE)).put(pageKey(self.registration.scope), res);
  })().catch(() => {}));
});

self.addEventListener("activate", e => e.waitUntil((async () => {
  const keep = new Set([ CACHE ]);
  for (const k of await caches.keys()) if (!keep.has(k)) await caches.delete(k);
  await self.clients.claim();
})()));

function pageKey(url) {
  const u = new URL(url);
  if (u.origin !== location.origin) return null;
  const path = u.pathname.replace(/\/index\.html$/, "/");
  return /\/$|\.html$/.test(path) ? u.origin + path : null;
}

async function tellUpdated(id) {
  const c = id && await self.clients.get(id);
  if (c) c.postMessage("app-updated");
}

self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET" || req.mode !== "navigate") return;
  const key = pageKey(req.url);
  if (!key) return;
  e.respondWith((async () => {
    const cache = await caches.open(CACHE), hit = await cache.match(key);
    if (!hit) {
      const res = await fetch(req);
      if (res.ok && !res.redirected && res.type === "basic") await cache.put(key, res.clone());
      return res;
    }
    const old = hit.clone();
    e.waitUntil((async () => {
      const res = await fetch(new Request(req.url, { cache: "no-cache", credentials: "same-origin" }));
      if (!res.ok || res.redirected || res.type !== "basic") return;
      const [ was, now ] = await Promise.all([ old.text(), res.clone().text() ]);
      if (was === now) return;
      await cache.put(key, res);
      await tellUpdated(e.resultingClientId || e.clientId);
    })().catch(() => {}));
    return hit;
  })().catch(() => caches.match(key).then(r => r || Response.error())));
});

self.addEventListener("push", e => {
  let d = {};
  try {
    d = e.data ? e.data.json() : {};
  } catch (err) {
    d = { body: e.data ? e.data.text() : "" };
  }
  e.waitUntil(self.registration.showNotification(d.title || "Time to study", {
    body: d.body || "",
    tag: d.tag || "remind",
    renotify: true,
    icon: "icon-192.png",
    badge: "icon-192.png",
    data: { url: d.url || self.registration.scope }
  }));
});

self.addEventListener("notificationclick", e => {
  e.notification.close();
  const url = (e.notification.data && e.notification.data.url) || self.registration.scope;
  e.waitUntil((async () => {
    const all = await self.clients.matchAll({ type: "window", includeUncontrolled: true });
    const open = all.find(c => c.url.startsWith(self.registration.scope));
    if (open) {
      if (url.endsWith("#quick")) open.postMessage("open-quick");
      return open.focus();
    }
    return self.clients.openWindow(url);
  })());
});
