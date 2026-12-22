/* Kahyon Çalışma Masası · eski adresten yeni adrese köprü (kahyon.com.tr/calisma → kahyonmasa.com.tr).
   Bu cihazda eski adreste kayıt varsa sıkıştırıp adresin # kısmında yeni adrese taşır (# kısmı hiçbir sunucuya gitmez);
   yeni adres "bu kayıtlar senin mi" diye sorar, onaylanınca oradaki kayıtlarla birleştirir. Kayıt yoksa doğrudan yönlendirir.
   Eski adresteki kayıtlar silinmez. Eski uygulamanın önbelleği ve hizmet çalışanı kaldırılır.
   Kayıt varsa ya da depo okunamadıysa KENDİLİĞİNDEN KAYITSIZ GEÇİLMEZ (22.12): nedeni yazılır, yedek indirilebilir, yeniden denenebilir.
   'cm2_tasindi' yalnız cihaz gerçekten boşsa ya da taşıma bağlantısı açılırken yazılır. */
(function () {
  'use strict';
  var YENI = 'https://kahyonmasa.com.tr';
  var yol = window.location.pathname.replace(/^\/calisma(?=\/|$)/, '') || '/';
  var hedef = YENI + yol + window.location.search;
  var hash = window.location.hash || '';
  if (/^#tasi=/.test(hash)) hash = '';                                           // hazır paket taşıyan bağlantı buradan geçirilmez: yalnız BU cihazdaki kayıtlar gider (22.12)
  var gitti = false;
  var durum = document.getElementById('durum');
  function yaz(t) { if (durum) durum.textContent = t; }
  function git(ek) { if (gitti) return; gitti = true; window.location.replace(hedef + (ek == null ? hash : ek)); }

  try { if (navigator.serviceWorker && navigator.serviceWorker.getRegistrations) navigator.serviceWorker.getRegistrations().then(function (rs) { rs.forEach(function (r) { r.unregister(); }); }); } catch (e) { /* yok say */ }
  try { if (window.caches && caches.keys) caches.keys().then(function (ks) { ks.forEach(function (k) { caches.delete(k); }); }); } catch (e) { /* yok say */ }

  var zorla = /[?&]tasi=yeniden(&|$)/.test(window.location.search);
  if (zorla) hedef = YENI + yol + window.location.search.replace(/([?&])tasi=yeniden(&|$)/, '$1').replace(/[?&]$/, '');
  var once = null; try { once = window.localStorage.getItem('cm2_tasindi'); } catch (e) { /* yok say */ }
  if (once && !zorla) return git();
  var SIZ = /^\/(veli|ogretmen)(\/|$)/.test(yol), elleAcik = false, eldeki = null;
  function isaretle() { try { window.localStorage.setItem('cm2_tasindi', new Date().toISOString()); } catch (e) { /* yok say */ } }
  /* Kendiliğinden taşınamadı: sayfa burada kalır. veri verilmişse yedek ondan, yoksa düğmeye basınca yeniden okunarak iner. */
  function elle(neden, veri) {
    if (gitti) return;
    elleAcik = true; if (veri) eldeki = veri;
    /* Depo hiç okunamadıysa kayıt var diye kesin konuşulmaz: bilmiyoruz (22.12). */
    if (!eldeki) yaz('Bu cihazda kayıt olup olmadığını okuyamadık' + (neden ? ' (' + neden + ')' : '') + '. Hiçbir şey silinmedi. ' +
      (SIZ ? 'Yeniden deneyin. Bu cihazda kaydınız yoksa doğrudan geçebilirsiniz.' : 'Yeniden dene. Bu cihazda kaydın yoksa doğrudan geçebilirsin.'));
    else yaz((SIZ ? 'Kayıtlarınız burada duruyor, silinmedi; ama yeni adrese taşınamadı' : 'Kayıtların burada duruyor, silinmedi; ama yeni adrese taşınamadı') + (neden ? ' (' + neden + ')' : '') + '. ' +
      (SIZ ? 'Yeniden deneyin. Olmazsa yedeğinizi indirin ve yeni adreste “Yedekten geri yükle” ile yükleyin.' : 'Yeniden dene. Olmazsa yedeğini indir ve yeni adreste Ayarlar › Verin › “Yedekten geri yükle” ile yükle.'));
    var k = document.getElementById('elle'), b = document.getElementById('indir'), g = document.getElementById('gec'), t = document.getElementById('dene');
    if (k) k.hidden = false;
    if (g) { g.href = hedef + hash; g.textContent = 'Şimdilik kayıtsız geç →'; }   /* paylaşılan özet (# kısmı) düşmesin (22.12) */
    var alt = document.getElementById('alt'); if (alt) alt.textContent = SIZ ? 'Kayıtsız geçerseniz kayıtlarınız bu adreste durmaya devam eder; istediğiniz zaman bu sayfaya dönüp taşıyabilirsiniz.' : 'Kayıtsız geçersen kayıtların bu adreste durmaya devam eder; istediğin zaman bu sayfaya dönüp taşıyabilirsin.';
    if (b) b.onclick = function () {
      if (eldeki) return yedekIndir(eldeki);
      dbOku().then(function (v) { eldeki = v; yedekIndir(v); }, function () { yaz(SIZ ? 'Kayıtlar şu an okunamıyor. Bu sayfayı kapatıp tarayıcıyı yeniden açın, sonra yeniden deneyin. Kayıtlarınız silinmedi.' : 'Kayıtlar şu an okunamıyor. Bu sayfayı kapatıp tarayıcıyı yeniden aç, sonra yeniden dene. Kayıtların silinmedi.'); });
    };
    if (t) t.onclick = function () { window.location.reload(); };
  }
  setTimeout(function () { elle('hazırlık uzun sürdü'); }, 8000);

  function lsTopla() {
    var o = {};
    try { for (var i = 0; i < window.localStorage.length; i++) { var k = window.localStorage.key(i); if (/^cm2?_/.test(k) && k !== 'cm2_tasindi') o[k] = window.localStorage.getItem(k); } } catch (e) { /* yok say */ }
    return o;
  }
  function dbOku() {
    /* Boş ile okunamayan ayrılır: depo hiç yoksa {} döner, okunamazsa reddeder (boş sanılıp "taşındı" denmesin). */
    return new Promise(function (coz, ret) {
      var ist, yeni = false;
      if (!window.indexedDB) return ret(new Error('depo yok'));
      try { ist = window.indexedDB.open('kahyon-cm'); } catch (e) { return ret(e); }
      ist.onupgradeneeded = function () { yeni = true; try { ist.transaction.abort(); } catch (e) { /* yok say */ } };
      ist.onerror = function () { if (yeni) coz({}); else ret(ist.error || new Error('acilmadi')); };
      ist.onsuccess = function () {
        var db = ist.result, sonuc = {};
        if (!db.objectStoreNames.contains('kv')) { db.close(); return coz({}); }
        var c; try { c = db.transaction('kv', 'readonly').objectStore('kv').openCursor(); } catch (e) { db.close(); return ret(e); }
        c.onsuccess = function () { var x = c.result; if (x) { sonuc[x.key] = x.value; x.continue(); } else { db.close(); coz(sonuc); } };
        c.onerror = function () { db.close(); ret(c.error || new Error('okunamadi')); };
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

  yaz(SIZ ? 'Kayıtlarınız hazırlanıyor…' : 'Kayıtların hazırlanıyor…');
  dbOku().then(function (veri) {
    var ls = lsTopla();
    var dolu = Object.keys(veri).some(function (k) { return k.charAt(0) !== '_'; }) || Object.keys(ls).some(function (k) { return /^cm_/.test(k); });
    if (!dolu) {
      isaretle();
      if (!elleAcik) return git();
      yaz('Bu cihazda taşınacak kayıt yok. ' + (SIZ ? 'Yeni adrese geçebilirsiniz.' : 'Yeni adrese geçebilirsin.'));   /* geç okundu: sayfa kendi kendine değişmez */
      ['dene', 'indir'].forEach(function (i) { var x = document.getElementById(i); if (x) x.style.display = 'none'; });
      var g0 = document.getElementById('gec'), a0 = document.getElementById('alt'); if (g0) { g0.textContent = 'Yeni adrese geç →'; g0.className = 'dugme'; } if (a0) a0.textContent = '';
      return;
    }
    eldeki = veri;
    if (typeof CompressionStream === 'undefined') return elle('bu tarayıcı eski', veri);
    return sikistir(JSON.stringify({ uygulama: 'kahyon-cm-tasi', tarih: new Date().toISOString(), veri: veri, ls: ls })).then(function (yuk) {
      if (yuk.length > 1500000) return elle('bir bağlantıya sığmayacak kadar çok', veri);
      var ek = '#tasi=' + yuk + (hash ? '&geri=' + encodeURIComponent(hash) : '');
      if (elleAcik) {   /* geç hazırlandı: sayfa kendi kendine değişmez, düğme artık kayıtlarla geçer */
        yaz(SIZ ? 'Kayıtlarınız hazır. “Kayıtlarımla geç” deyince sizinle gelir.' : 'Kayıtların hazır. “Kayıtlarımla geç” deyince seninle gelir.');
        var g = document.getElementById('gec'); if (g) { g.href = hedef + ek; g.textContent = 'Kayıtlarımla geç →'; g.className = 'dugme'; g.onclick = isaretle; } var a2 = document.getElementById('alt'); if (a2) a2.textContent = '';
        return;
      }
      isaretle(); git(ek);
    });
  }).catch(function () { elle(''); });
})();
