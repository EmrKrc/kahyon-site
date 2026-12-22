/* Kahyon · tema düğmesi (açık / koyu). Seçim localStorage 'kahyon_site_tema'; kayıt yoksa cihazın prefers-color-scheme ayarı.
   Renkler yalnız CSS değişkenlerinde (vitrin.css); bu dosya yalnız html[data-tema] ayarlar, düğmeyi koyar ve sekme gizliyken sürekli animasyonları durdurur. */
(function () {
  'use strict';
  var AD = 'kahyon_site_tema', kok = document.documentElement, mq = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;
  var EN = kok.lang === 'en';
  var YAZI = EN ? { koyu: 'Switch to dark theme', acik: 'Switch to light theme' } : { koyu: 'Koyu temaya geç', acik: 'Açık temaya geç' };
  function kayitli() { try { var t = localStorage.getItem(AD); return t === 'acik' || t === 'koyu' ? t : ''; } catch (e) { return ''; } }
  function gecerli() { return kayitli() || (mq && mq.matches ? 'koyu' : 'acik'); }
  var dugme = null;
  function uygula(olay) {
    var t = gecerli();
    /* renkler aynı anda değişsin: geçişler açık kalırsa zemin yazıdan geç döner ve yazı kısa süre görünmez */
    if (olay) { kok.classList.add('tema-an'); clearTimeout(uygula.z); uygula.z = setTimeout(function () { kok.classList.remove('tema-an'); }, 120); }
    kok.setAttribute('data-tema', t);
    if (dugme) { var ad = t === 'koyu' ? YAZI.acik : YAZI.koyu; dugme.setAttribute('aria-label', ad); dugme.setAttribute('title', ad); }
    /* tarayıcı çubuğu rengi: --zemin bir sonraki karede okunur (burada hemen okumak, sayfa açılırken bütün stilin eşzamanlı hesaplanmasını zorluyordu) */
    var oku = function () { try { var z = getComputedStyle(document.body || kok).getPropertyValue('--zemin').trim(); if (z) [].forEach.call(document.querySelectorAll('meta[name="theme-color"]'), function (m) { m.setAttribute('content', z); }); } catch (e) { /* yok say */ } };
    if (window.requestAnimationFrame) requestAnimationFrame(function () { setTimeout(oku, 0); }); else oku();
    if (olay) { try { window.dispatchEvent(new Event('kahyon-tema')); } catch (e) { /* yok say */ } }
  }
  function kur() {
    var yer = document.querySelector('.ustsag') || document.querySelector('.ust .kap'); if (!yer) { uygula(false); return; }
    var b = document.createElement('button'); b.type = 'button'; b.className = 'temadugme';
    b.innerHTML = '<svg class="ik tema-gunes" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6 7 7M17 17l1.4 1.4M5.6 18.4 7 17M17 7l1.4-1.4"/></svg><svg class="ik tema-ay" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5z"/></svg>';
    b.addEventListener('click', function () { var yeni = gecerli() === 'koyu' ? 'acik' : 'koyu'; try { localStorage.setItem(AD, yeni); } catch (e) { /* yok say */ } uygula(true); });
    yer.insertBefore(b, yer.firstChild); dugme = b; uygula(false);
  }
  if (mq) { var d = function () { if (!kayitli()) uygula(true); }; if (mq.addEventListener) mq.addEventListener('change', d); else if (mq.addListener) mq.addListener(d); }
  /* sekme gizliyken sürekli çalışan CSS animasyonları durur (tuval kendi döngüsünü zaten durdurur) */
  document.addEventListener('visibilitychange', function () { kok.classList.toggle('sekme-gizli', document.hidden); });
  /* logo dalgası ekran dışındayken durur (CPU boşta artmasın) */
  window.addEventListener('load', function () {
    if (!('IntersectionObserver' in window)) return;
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { e.target.classList.toggle('lg-dur', !e.isIntersecting); }); }, { rootMargin: '60px' });
    [].forEach.call(document.querySelectorAll('svg'), function (s) { if (s.querySelector('.lg-n')) io.observe(s); });
  });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', kur); else kur();
})();
/* Telefon menüsü (vitrin.js yüklenmeyen alt sayfalar): bağlantıya basınca, dışarı dokununca ve Esc ile kapanır (20.12). */
(function(){
  function kur(){
    var m=document.getElementById('mobilmenu'); if(!m||document.querySelector('script[src*="vitrin.js"]')) return;
    document.addEventListener('click',function(e){ if(m.open&&(!m.contains(e.target)||(e.target.closest&&e.target.closest('nav a')))) m.removeAttribute('open'); });
    document.addEventListener('keydown',function(e){ if(e.key==='Escape'&&m.open){ m.removeAttribute('open'); var s=m.querySelector('summary'); if(s) s.focus(); } });
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',kur); else kur();
})();
