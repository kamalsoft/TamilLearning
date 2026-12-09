// TAMIZH offline cache. Stale-while-revalidate for same-origin GET requests.
// Bump VERSION when the app shell changes shape so old caches are dropped.
const VERSION = "tamizh-v1";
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
