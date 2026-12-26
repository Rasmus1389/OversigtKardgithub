const CACHE = "oversigt-v4";
const FILES = [
  "./",
  "./index.html",
  "./manifest.json",
  "./icon-192.png",
  "./icon-512.png",
  "./billede-1.jpg",
  "./billede-2.jpg",
  "./billede-3.jpg",
  "./billede-4.jpg",
  "./billede-5.jpg",
  "./autoj.png"
];

self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE)
      .then(cache => cache.addAll(FILES.map(f => new Request(f, { cache: "reload" }))))
      .then(() => self.skipWaiting())
  );
});

// Only look in this app's own cache: other apps on the same github.io address share cache storage
self.addEventListener("fetch", event => {
  event.respondWith(
    caches.open(CACHE)
      .then(cache => cache.match(event.request))
      .then(response => response || fetch(event.request))
  );
});
