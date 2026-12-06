/* Kahyon Çalışma Masası · eski adresten yeni adrese köprü (kahyon.com.tr/calisma → kahyonmasa.com.tr).
   Bu cihazda eski adreste kayıt varsa sıkıştırıp adresin # kısmında yeni adrese taşır (# kısmı hiçbir sunucuya gitmez);
   yeni adres kayıtları yalnız orada henüz kayıt yoksa yazar. Kayıt yoksa doğrudan yönlendirir.
   Eski adresteki kayıtlar silinmez. Eski uygulamanın önbelleği ve hizmet çalışanı kaldırılır. */
(function () {
  'use strict';
  var YENI = 'https://kahyonmasa.com.tr';
  var yol = window.location.pathname.replace(/^\/calisma(?=\/|$)/, '') || '/';
  var hedef = YENI + yol + window.location.search;
  var hash = window.location.hash || '';
  var gitti = false;
  var durum = document.getElementById('durum');
  function yaz(t) { if (durum) durum.textContent = t; }
  function git(ek) { if (gitti) return; gitti = true; window.location.replace(hedef + (ek == null ? hash : ek)); }

  try { if (navigator.serviceWorker && navigator.serviceWorker.getRegistrations) navigator.serviceWorker.getRegistrations().then(function (rs) { rs.forEach(function (r) { r.unregister(); }); }); } catch (e) { /* yok say */ }
  try { if (window.caches && caches.keys) caches.keys().then(function (ks) { ks.forEach(function (k) { caches.delete(k); }); }); } catch (e) { /* yok say */ }

  var zorla = /[?&]tasi=yeniden(&|$)/.test(window.location.search);
  if (zorla) hedef = YENI + yol + window.location.search.replace(/([?&])tasi=yeniden(&|$)/, '$1').replace(/[?&]$/, '');
  var once = null; try { once = window.localStorage.getItem('cm2_tasindi'); } catch (e) { /* yok say */ }
  if ((once && !zorla) || typeof CompressionStream === 'undefined' || !window.indexedDB) return git();
  setTimeout(function () { git(); }, 6000);   /* ne olursa olsun en geç 6 sn içinde yeni adres açılır */

  function lsTopla() {
    var o = {};
    try { for (var i = 0; i < window.localStorage.length; i++) { var k = window.localStorage.key(i); if (/^cm2?_/.test(k) && k !== 'cm2_tasindi') o[k] = window.localStorage.getItem(k); } } catch (e) { /* yok say */ }
    return o;
  }
  function dbOku() {
    return new Promise(function (coz) {
      var ist;
      try { ist = window.indexedDB.open('kahyon-cm'); } catch (e) { return coz({}); }
      ist.onupgradeneeded = function () { try { ist.transaction.abort(); } catch (e) { /* yok say */ } };
      ist.onerror = function () { coz({}); };
      ist.onsuccess = function () {
        var db = ist.result, sonuc = {};
        if (!db.objectStoreNames.contains('kv')) { db.close(); return coz({}); }
        var c = db.transaction('kv', 'readonly').objectStore('kv').openCursor();
        c.onsuccess = function () { var x = c.result; if (x) { sonuc[x.key] = x.value; x.continue(); } else { db.close(); coz(sonuc); } };
        c.onerror = function () { db.close(); coz({}); };
      };
    });
  }
  function sikistir(metin) {
    var ak = new Blob([metin]).stream().pipeThrough(new CompressionStream('deflate-raw'));
    return new Response(ak).arrayBuffer().then(function (b) {
      var u = new Uint8Array(b), s = '', i;
      for (i = 0; i < u.length; i += 8192) s += String.fromCharCode.apply(null, u.subarray(i, i + 8192));
      return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
    });
  }
  function yedekIndir(veri) {
    var duz = {}; Object.keys(veri).forEach(function (k) { if (k.charAt(0) !== '_') duz[k] = veri[k]; });
    var n = { uygulama: 'kahyon-cm', surum: 'tasima', tarih: new Date().toISOString(), veri: duz };
    var a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([JSON.stringify(n)], { type: 'application/json' }));
    a.download = 'kahyon-calisma-masasi-yedek.json'; document.body.appendChild(a); a.click(); a.remove();
  }

  yaz('Kayıtların hazırlanıyor…');
  dbOku().then(function (veri) {
    var ls = lsTopla();
    var dolu = Object.keys(veri).some(function (k) { return k.charAt(0) !== '_'; }) || Object.keys(ls).some(function (k) { return /^cm_/.test(k); });
    if (!dolu) { try { window.localStorage.setItem('cm2_tasindi', new Date().toISOString()); } catch (e) { /* yok say */ } return git(); }
    return sikistir(JSON.stringify({ uygulama: 'kahyon-cm-tasi', tarih: new Date().toISOString(), veri: veri, ls: ls })).then(function (yuk) {
      if (yuk.length > 1500000) {
        gitti = true;   /* çok büyük: el ile yedek */
        yaz('Kayıtların bir bağlantıya sığmayacak kadar çok. Yedek dosyanı indir, yeni adreste Ayarlar › Verin › “Yedekten geri yükle” ile yükle.');
        var k = document.getElementById('elle'); if (k) k.hidden = false;
        var b = document.getElementById('indir'); if (b) b.onclick = function () { yedekIndir(veri); };
        var g = document.getElementById('gec'); if (g) g.href = hedef;
        return;
      }
      try { window.localStorage.setItem('cm2_tasindi', new Date().toISOString()); } catch (e) { /* yok say */ }
      git('#tasi=' + yuk + (hash ? '&geri=' + encodeURIComponent(hash) : ''));
    });
  }).catch(function () { git(); });
})();
