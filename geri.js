/* Kahyon Ofis · geri gelince kaldığı yer (02.01.2027).
   Başka sayfaya gidip geri dönen kişi sayfayı bıraktığı yerde, açtığı soruları ve kartları açık, seçtiği sekmeyi ve aradığı sözü yerinde bulur.
   Çoğu tarayıcı bunu kendisi yapar; sayfa bellekten atıldıysa burası yapar. Yalnız bu sekmenin geçmiş kaydına yazılır, sunucuya bir şey gitmez.
   “Kendi işinizi ölçün” sayıları bilerek tutulmaz: o sayfa “kaydedilmez” diyor. İletişim kutularına da bakılmaz.
   Yenilemede de yer korunur: telefon arka plandaki sekmeyi bellekten atınca dönüşte sayfayı yeniler (02.01). Menüden yeni sayfa en baştan açılır.
   Bu dosya ilk açılışı bekletmesin diye sayfa okunduktan sonra koşar (defer). Geri dönüşte yer bulunana kadar sayfa başı görünüp atlamasın diye
   sayfanın başındaki kısa satır sayfayı hemen tutar (html[data-geri], vitrin.css; sınıf değil, çünkü sayfadaki className satırı sınıfı siler). */
(function (w, d) {
  'use strict';
  var H = w.history, P = w.performance, tur = (P && P.getEntriesByType && P.getEntriesByType('navigation')[0] || {}).type, KOK = d.documentElement;
  if (!H || !H.replaceState) return;
  function dizi(s) { return [].slice.call(d.querySelectorAll(s)); }
  function kartlar() { return dizi('main .sk, main details, #dep .d'); }
  function acik(x) { return x.tagName === 'DETAILS' ? x.open : x.classList.contains('acik') || x.classList.contains('genis'); }
  function sekmeler() { return dizi('main [role=tablist]').map(function (t) { return [].slice.call(t.querySelectorAll('[role=tab]')); }); }
  function secili(L) { for (var i = 0; i < L.length; i++) if (L[i].getAttribute('aria-selected') === 'true') return i; return -1; }
  function alanlar() { return dizi('main input[type=search], main input[type=number], main select').filter(function (x) { return !x.closest('#ol-kok, form'); }); }
  function yaz() {
    try {
      H.replaceState(Object.assign({}, H.state, { kaldi: { y: Math.round(w.scrollY), a: kartlar().map(function (x) { return acik(x) ? 1 : 0; }).join(''),
        s: sekmeler().map(secili), g: alanlar().map(function (x) { return String(x.value).slice(0, 80); }) } }), '');
    } catch (e) { /* yok say */ }
  }
  w.addEventListener('pagehide', yaz);
  d.addEventListener('visibilitychange', function () { if (d.visibilityState === 'hidden') yaz(); });
  /* Yenilemede tarayıcı yalnız daha önce yazılmış kaydı geri verir; bu yüzden kaydırma ve dokunma durunca da yazılır. */
  var bekleyen = 0;
  function sonraYaz() { if (KOK.hasAttribute('data-geri')) return; w.clearTimeout(bekleyen); bekleyen = w.setTimeout(yaz, 400); }
  w.addEventListener('scroll', sonraYaz, { passive: true });
  ['click', 'input', 'change'].forEach(function (o) { d.addEventListener(o, sonraYaz, { passive: true }); });
  var k = (tur === 'back_forward' || tur === 'reload') && H.state && H.state.kaldi;
  if (!k || typeof k.y !== 'number') return;
  var bas = Date.now(), dur = false, hazir = false;
  function goster() { if (KOK.getAttribute('data-geri') === 'bekle') KOK.setAttribute('data-geri', 'yer'); }
  function bitti() { w.geriDonus = false; KOK.removeAttribute('data-geri'); }
  function yaziGeldi() { return !d.fonts || d.fonts.status === 'loaded' || Date.now() - bas > 500; }      // yazı tipi sonradan gelirse satırlar oynar, yer kayar
  KOK.setAttribute('data-geri', k.y > 0 ? 'bekle' : 'yer'); w.setTimeout(goster, 2500);      // ne olursa olsun sayfa görünür (yavaş bağlantıda yer 1,5 sn'de bulunur)
  ['wheel', 'touchstart', 'keydown', 'mousedown'].forEach(function (o) { w.addEventListener(o, function () { dur = true; bitti(); }, { passive: true, once: true }); });
  function haber(x, ad) { x.dispatchEvent(new Event(ad, { bubbles: true })); }
  function geriKoy() {      // önce sekme ve arama (sayfadaki kartları onlar belirler), sonra açık kartlar
    w.geriDonus = true;
    (k.s || []).forEach(function (n, i) { var L = sekmeler()[i]; if (L && n >= 0 && L[n] && secili(L) !== n) L[n].click(); });
    var A = alanlar();
    if (k.g && A.length === k.g.length) A.forEach(function (x, i) { if (!k.g[i] && !x.value) return; if (x.value !== k.g[i]) x.value = k.g[i]; haber(x, 'input'); haber(x, 'change'); });
    var L = kartlar(), a = String(k.a || '');
    if (L.length === a.length) L.forEach(function (x, i) { if (a.charAt(i) !== '1' || acik(x)) return; if (x.tagName === 'DETAILS') x.open = true; else { var b = x.querySelector('button[aria-expanded]'); if (b) b.click(); } });
  }
  function koy() {
    if (dur) { bitti(); return; }
    if (!hazir) { hazir = true; try { geriKoy(); } catch (e) { /* yer yine bulunur */ } }
    var en = KOK.scrollHeight - w.innerHeight, y = Math.min(k.y, en);
    if (Math.abs(w.scrollY - y) > 1) w.scrollTo({ top: y, behavior: 'instant' });
    if (yaziGeldi() && (y === k.y || d.readyState === 'complete')) goster();
    if (Date.now() - bas < (d.readyState === 'complete' ? 700 : 4000)) w.setTimeout(koy, 60); else bitti();      // geç gelen yazı ve resim sayfayı uzatabilir
  }
  if (d.readyState === 'complete') koy(); else d.addEventListener('DOMContentLoaded', koy);      // sekme ve arama betikleri de hazır olsun
})(window, document);
