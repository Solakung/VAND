/* Vanguard D-Lab Offline Service Worker (v119)
 * - Network-First for index.html, cards.json, cards-dz.json, manifest.json (auto-updates when online, 100% offline fallback)
 * - Skips .vgimg/.vgpack (persisted directly in IndexedDB) and cross-origin traffic (YouTube/Firebase)
 */
const CACHE_NAME = "vand-core-v126";
const CORE_ASSETS = [
  "./",
  "./index.html",
  "./cards.json",
  "./cards-dz.json",
  "./manifest.json",
  "./icon.svg"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(CORE_ASSETS).catch(() => {}))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  // Let IndexedDB handle .vgimg / .vgpack / manifests directly without duplicating huge blobs in CacheStorage
  if (/\.(vgimg|vgpack)$/i.test(url.pathname)) return;

  event.respondWith(
    fetch(req)
      .then((res) => {
        if (res && res.ok && res.type === "basic") {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(req, copy)).catch(() => {});
        }
        return res;
      })
      .catch(() => caches.match(req).then((hit) => hit || (req.mode === "navigate" ? caches.match("./index.html") : undefined)))
  );
});
