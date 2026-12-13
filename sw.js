/* Code Recorder: offline support.

   This service worker keeps a copy of the app on the device, so it opens with
   no connection. The saved copy is shown at once. When there is a connection,
   a fresh copy is fetched in the background and used from the next launch.
   A running page is never reloaded, so a code in progress is not interrupted. */

const CACHE = "code-recorder-v1";
const SHELL = [
  "./index.html",
  "./manifest.webmanifest",
  "./icons/icon-180.png",
  "./icons/icon-192.png",
  "./icons/icon-512.png"
];

self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE).then(cache => cache.addAll(SHELL)).then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(
        keys.filter(k => k.startsWith("code-recorder-") && k !== CACHE).map(k => caches.delete(k))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", event => {
  const req = event.request;
  // Only this app's own files. Anything else goes to the network untouched.
  if (req.method !== "GET" || !req.url.startsWith(self.registration.scope)) return;

  const isPage = req.mode === "navigate";
  const key = isPage ? "./index.html" : req;
  const cacheReady = caches.open(CACHE);

  const fresh = cacheReady.then(cache =>
    fetch(isPage ? new Request("./index.html", { cache: "no-cache" }) : req)
      .then(res => {
        if (res.ok && !res.redirected) cache.put(key, res.clone()).catch(() => {});
        return res;
      })
      .catch(() => null)
  );
  event.waitUntil(fresh);

  event.respondWith(
    cacheReady
      .then(cache => cache.match(key, { ignoreSearch: true }))
      .then(saved => saved || fresh.then(res => res || new Response(
        "Offline. Open this once with a connection first.",
        { status: 503, headers: { "Content-Type": "text/plain; charset=utf-8" } }
      )))
  );
});
