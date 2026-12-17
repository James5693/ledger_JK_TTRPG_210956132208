/* Adventurer's Ledger: opens with no signal. The app's own files are kept on the device when it is first
   opened and served from there afterwards; a new version is fetched in the background and takes over the
   next time the app is opened. Your characters are not in here: they are in the browser's database. */
const NAME = 'ledger-7a4ef8ce0b08';
const FILES = ["./", "index.html", "srd.json", "manifest.webmanifest", "icon.svg", "icon-180.png", "icon-192.png", "icon-512.png", "fonts/alegreya-sans-latin-400-normal.woff2", "fonts/alegreya-sans-latin-500-normal.woff2", "fonts/alegreya-sans-latin-700-normal.woff2", "fonts/alegreya-sans-latin-800-normal.woff2", "fonts/alegreya-sans-latin-400-italic.woff2", "fonts/cormorant-garamond-latin-600-normal.woff2", "fonts/cormorant-sc-latin-600-normal.woff2", "fonts/unifrakturmaguntia-latin-400-normal.woff2", "fonts/im-fell-english-latin-400-normal.woff2", "fonts/im-fell-english-sc-latin-400-normal.woff2", "fonts/eb-garamond-latin-500-normal.woff2", "fonts/cinzel-latin-500-normal.woff2", "fonts/alegreya-latin-500-normal.woff2", "fonts/alegreya-sc-latin-500-normal.woff2"];
const FONTS = 'ledger-fonts';
self.addEventListener('install', e => { e.waitUntil(caches.open(NAME).then(c => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('ledger-') && k !== NAME && k !== FONTS).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const r = e.request; if (r.method !== 'GET') return;
  const u = new URL(r.url);
  if (u.origin === location.origin) {
    e.respondWith(caches.open(NAME).then(c => c.match(r, {ignoreSearch: true}).then(hit => hit || c.match('index.html').then(page =>
      r.mode === 'navigate' && page ? page : fetch(r)))));
    return;
  }
  // The typefaces are carried with the app (fonts/). An older copy fetched them from Google: keep serving
  // whatever it kept, until the new version takes over.
  if (/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)) {
    e.respondWith(caches.open(FONTS).then(c => c.match(r).then(hit => {
      const net = fetch(r).then(res => { if (res && (res.ok || res.type === 'opaque')) c.put(r, res.clone()); return res; }).catch(() => hit);
      return hit || net;
    })));
  }
});
