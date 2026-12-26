// Offline support: pages and day packs network-first, audio cache-first.
const C = "ltn-v11";
self.addEventListener("install", e => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", e => {
  const r = e.request; if (r.method !== "GET" || new URL(r.url).origin !== location.origin) return;
  const audio = r.url.includes("/audio/");
  e.respondWith(caches.open(C).then(async c => {
    if (audio) { const hit = await c.match(r); if (hit) return hit; }
    try { const res = await fetch(r); if (res.ok) c.put(r, res.clone()); return res; }
    catch (err) { const hit = await c.match(r); if (hit) return hit; throw err; }
  }));
});
