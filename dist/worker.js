/* lifehash-vue Service Worker (debug-friendly)
   Purpose: cache generated identicon responses and provide debug controls.
*/

const SW_VERSION = '1.0.0';
const CACHE_PREFIX = 'lifehash-vue';

self.addEventListener('install', (event) => {
  event.waitUntil(self.skipWaiting());
});

self.addEventListener('activate', (event) => {
  event.waitUntil(self.clients.claim());
});

// Debug message channel
self.addEventListener('message', async (event) => {
  const { data } = event;
  if (!data || typeof data !== 'object') return;
  switch (data.type) {
    case 'PING': {
      event.source?.postMessage({ type: 'PONG', version: SW_VERSION });
      break;
    }
    case 'SKIP_WAITING': {
      await self.skipWaiting();
      event.source?.postMessage({ type: 'SKIPPED' });
      break;
    }
    case 'CLAIM': {
      await self.clients.claim();
      event.source?.postMessage({ type: 'CLAIMED' });
      break;
    }
    case 'CLEAR_CACHES': {
      const keys = await caches.keys();
      await Promise.all(keys.filter(k => k.startsWith(CACHE_PREFIX)).map(k => caches.delete(k)));
      event.source?.postMessage({ type: 'CLEARED' });
      break;
    }
    default:
      break;
  }
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  const url = new URL(req.url);
  const match = url.pathname.match(/^\/generated-avatar\/v(\d+)\/([0-9a-f]+)$/);
  if (req.method !== 'GET' || url.origin !== self.location.origin || !match) {
    return;
  }

  const cacheName = `lifehash-vue[v${match[1]}]`;
  event.respondWith(
    caches.open(cacheName).then(async (cache) => {
      const cached = await cache.match(req);
      return cached || new Response('Generated image not found', {
        status: 404,
        headers: { 'Content-Type': 'text/plain' }
      });
    })
  );
});
