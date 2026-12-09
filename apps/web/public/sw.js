// TAMIZH offline cache.
// Page navigations: network first, so a new deploy shows up at once; the cache is the offline fallback.
// Other same-origin GET requests (hashed build files, images): serve from cache, refresh in the background.
// Bump VERSION whenever the app changes, so old caches are dropped on activate.
const VERSION = "tamizh-v2";
const SHELL = [
  "./", "./onboarding/", "./home/", "./alphabet/", "./practice/", "./practice/words/",
  "./words/", "./progress/", "./settings/", "./speak/", "./read/", "./build/", "./pairs/", "./journey/",
];

self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(VERSION).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== VERSION).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  if (new URL(req.url).origin !== self.location.origin) return;

  if (req.mode === "navigate") {
    event.respondWith(
      fetch(req)
        .then((res) => {
          if (res.ok) caches.open(VERSION).then((c) => c.put(req, res.clone()));
          return res;
        })
        .catch(() => caches.match(req).then((cached) => cached || caches.match(new URL("./", self.location).href))),
    );
    return;
  }

  event.respondWith(
    caches.match(req).then((cached) => {
      const network = fetch(req)
        .then((res) => {
          if (res.ok) caches.open(VERSION).then((c) => c.put(req, res.clone()));
          return res;
        })
        .catch(() => cached);
      return cached || network;
    }),
  );
});
