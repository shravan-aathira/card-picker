// Offline cache. Bump VERSION whenever you change cards or categories.
const VERSION = "cp-v8";
const FILES = ["./", "index.html", "styles.css", "app.js", "engine.js",
  "data/categories.js", "data/cards.js", "manifest.webmanifest", "icons/icon-180.png", "icons/icon-192.png"];

self.addEventListener("install", e => e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener("activate", e => e.waitUntil(
  caches.keys().then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim())));
// Network first, so edits to data files show up; cache when offline.
self.addEventListener("fetch", e => {
  e.respondWith(fetch(e.request).then(r => {
    const copy = r.clone(); caches.open(VERSION).then(c => c.put(e.request, copy)); return r;
  }).catch(() => caches.match(e.request)));
});
