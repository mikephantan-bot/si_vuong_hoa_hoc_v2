const CACHE_NAME = "polymer-arena-v5";

self.addEventListener("install", (event) => {
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener("fetch", (event) => {
  // Always let Socket.IO and API calls hit network directly
  const url = event.request.url;
  if (url.includes("/socket.io/") || url.includes("/api/")) return;
  event.respondWith(
    fetch(event.request).catch(() => caches.match(event.request))
  );
});
