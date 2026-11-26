const CACHE_NAME = "smart-study-buddy-shell-v1";
const CACHE_PREFIX = "smart-study-buddy-";
const APP_SHELL = ["./", "./index.html", "./style.css", "./app.js", "./pwa.js", "./manifest.webmanifest", "./icon.svg"];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(APP_SHELL))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        keys.filter((key) => key.startsWith(CACHE_PREFIX) && key !== CACHE_NAME)
          .map((key) => caches.delete(key))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  const requestUrl = new URL(request.url);
  const scopeUrl = new URL(self.registration.scope);

  if (
    request.method !== "GET" ||
    requestUrl.origin !== scopeUrl.origin ||
    !requestUrl.href.startsWith(scopeUrl.href)
  ) return;

  const cachedResponse = () => caches.match(request).then(
    (cached) => cached || caches.match(new URL("./index.html", self.registration.scope))
  );

  event.respondWith(
    fetch(request).then((response) => {
      if (!response.ok || response.type !== "basic") return response;

      return caches.open(CACHE_NAME)
        .then((cache) => cache.put(request, response.clone()))
        .then(() => response)
        .catch(() => response);
    }).catch(cachedResponse)
  );
});
