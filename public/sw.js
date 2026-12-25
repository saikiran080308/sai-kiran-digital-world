const PREFIX = 'skdw-';
const CACHE = PREFIX + 'v1'; // bump to v2, v3... when you change precached files
const PRECACHE = ['./offline.html', './icons/icon-192.png'];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE).then(c => c.addAll(PRECACHE)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(
        keys.filter(k => k.startsWith(PREFIX) && k !== CACHE).map(k => caches.delete(k))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;

  // Pages: network first, then saved copy, then offline page
  if (req.mode === 'navigate') {
    event.respondWith(
      fetch(req)
        .then(res => {
          if (res.ok) {
            const copy = res.clone();
            event.waitUntil(caches.open(CACHE).then(c => c.put(req, copy)));
          }
          return res;
        })
        .catch(async () =>
          (await caches.match(req)) || caches.match('./offline.html')
        )
    );
    return;
  }

  // CSS, JS, images, fonts: show saved copy fast, refresh in background
  if (['style', 'script', 'image', 'font'].includes(req.destination)) {
    const network = fetch(req).then(async res => {
      if (res.ok) {
        const c = await caches.open(CACHE);
        await c.put(req, res.clone());
      }
      return res;
    });
    event.waitUntil(network.catch(() => {}));
    event.respondWith(caches.match(req).then(hit => hit || network));
  }
});
