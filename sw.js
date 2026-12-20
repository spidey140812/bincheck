// Caches the app after the first visit, so scanning works with no internet. Bump VERSION when files change.
const VERSION = "bincheck-v7";
const SHELL = ["./", "index.html", "app.js", "i18n.js", "items.js", "near.js", "extras.js", "ml.js", "tabs.js", "landing.js", "install.js", "config.js", "manifest.json", "icon-192.png",
  "model/waste.onnx", "model/ml_report.json", "vendor/ort.wasm.min.js", "vendor/ort-wasm-simd-threaded.mjs", "vendor/ort-wasm-simd-threaded.wasm",
  "vendor/leaflet.js", "vendor/leaflet.css", "vendor/qrcode.js"];
self.addEventListener("install", e => e.waitUntil(caches.open(VERSION).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())));
self.addEventListener("activate", e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener("fetch", e => {
  const url = new URL(e.request.url);
  if (e.request.method !== "GET" || url.origin !== location.origin) return; // map and report services always go to the network
  e.respondWith(caches.match(e.request).then(hit => hit || fetch(e.request)));
});
