/* Eski adresteki hizmet çalışanının yerine geçer: önbelleği siler, kendini kaldırır, açık sayfaları yeniler
   (böylece eski uygulama bir daha önbellekten açılmaz; sayfa köprüden kahyonmasa.com.tr'ye geçer). */
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) {
  e.waitUntil((async function () {
    try { var ks = await caches.keys(); await Promise.all(ks.map(function (k) { return caches.delete(k); })); } catch (x) { /* yok say */ }
    try { await self.registration.unregister(); } catch (x) { /* yok say */ }
    try { var cs = await self.clients.matchAll({ type: 'window' }); cs.forEach(function (c) { try { c.navigate(c.url); } catch (x) { /* yok say */ } }); } catch (x) { /* yok say */ }
  })());
});
