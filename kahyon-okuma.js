/* Kahyon · okuma sayfası: uzun metinde "Bu sayfada" listesi (başlıklardan, metne dokunmadan). */
(function () {
  'use strict';
  var d = document;
  function kur() {
    var kap = d.querySelector('.okuma .kap'); if (!kap || kap.parentNode.classList.contains('tanitim')) return;
    var bas = [].slice.call(kap.querySelectorAll('h2'));
    if (bas.length < 5) return;
    var en = /^en/i.test(d.documentElement.lang || ''), nav = d.createElement('nav'), det = d.createElement('details'), sum = d.createElement('summary'), ol = d.createElement('ol');
    nav.className = 'icindekiler'; nav.setAttribute('aria-label', en ? 'On this page' : 'Bu sayfada');
    sum.textContent = en ? 'On this page' : 'Bu sayfada';
    bas.forEach(function (h, i) {
      if (!h.id) h.id = 'bolum-' + (i + 1);
      var li = d.createElement('li'), a = d.createElement('a'); a.href = '#' + h.id; a.textContent = h.textContent; li.appendChild(a); ol.appendChild(li);
    });
    det.appendChild(sum); det.appendChild(ol); nav.appendChild(det);
    var yer = kap.querySelector('.tarih') || kap.querySelector('h1');
    if (yer && yer.nextSibling) kap.insertBefore(nav, yer.nextSibling); else kap.insertBefore(nav, kap.firstChild);
    var genis = window.matchMedia('(min-width:1500px)');
    function ayarla() { det.open = genis.matches; }
    ayarla(); if (genis.addEventListener) genis.addEventListener('change', ayarla);
    ol.addEventListener('click', function (e) { if (e.target.closest('a') && !genis.matches) det.open = false; });
    if (location.hash && d.getElementById(location.hash.slice(1))) d.getElementById(location.hash.slice(1)).scrollIntoView();
  }
  if (d.readyState === 'loading') d.addEventListener('DOMContentLoaded', kur); else kur();
})();
