// Cep(hane) service worker
// Önce internetten dener (her zaman en güncel sürüm), internet yoksa son kaydedilen sürümü açar.
const ONBELLEK = "cephane-v1";

self.addEventListener("install", e => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));

self.addEventListener("fetch", e => {
  const istek = e.request;
  // Sadece kendi dosyalarımız: Firebase, fontlar ve PDF bağlantılarına dokunma
  if (istek.method !== "GET" || new URL(istek.url).origin !== location.origin) return;
  e.respondWith(
    fetch(istek)
      .then(cevap => {
        const kopya = cevap.clone();
        caches.open(ONBELLEK).then(c => c.put(istek, kopya));
        return cevap;
      })
      .catch(() => caches.match(istek))
  );
});