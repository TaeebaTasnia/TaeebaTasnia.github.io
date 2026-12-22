const CACHE = "portfolio-v4";

self.addEventListener("install", (e) => {
  self.skipWaiting();
  e.waitUntil(
    caches.open(CACHE).then((c) => c.addAll(["/", "/favicon.ico", "/manifest.json"]))
  );
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

function fetchAndCache(e) {
  return fetch(e.request).then((res) => {
    if (res.status === 200) {
      const copy = res.clone();
      e.waitUntil(caches.open(CACHE).then((c) => c.put(e.request, copy)));
    }
    return res;
  });
}

self.addEventListener("fetch", (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== "GET" || url.origin !== self.location.origin) return;

  // Build assets have content hashes in their names, so a cached copy never goes stale.
  if (url.pathname.startsWith("/_next/static/")) {
    e.respondWith(caches.match(e.request).then((hit) => hit || fetchAndCache(e)));
    return;
  }

  // Everything else (pages included): network first, cache only when offline.
  e.respondWith(
    fetchAndCache(e).catch(async (err) => {
      const hit =
        (await caches.match(e.request)) ||
        (e.request.mode === "navigate" ? await caches.match("/") : undefined);
      if (hit) return hit;
      throw err;
    })
  );
});
