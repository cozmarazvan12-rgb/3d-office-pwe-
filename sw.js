// Minimal pass-through service worker.
// Does not cache anything. Does not call respondWith for https://ntfy.sh
// (SSE or fetch) or any other cross-origin request, so those stay on the network.

self.addEventListener('install', (event) => {
  event.waitUntil(self.skipWaiting());
});

self.addEventListener('activate', (event) => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener('fetch', (event) => {
  let url;
  try { url = new URL(event.request.url); } catch { return; }
  // ntfy.sh EventSource / JSON polling must not be intercepted or cached.
  if (url.hostname === 'ntfy.sh' || url.hostname.endsWith('.ntfy.sh')) return;
  if (url.origin !== self.location.origin) return;
});
