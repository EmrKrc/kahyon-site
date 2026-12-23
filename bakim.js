/* Kahyon · bakım ekranı (23.12, 2. sürüm; yalnız elle açılır).
   Yönetim panelinden açılıp kapatılır; panelin kararı ve yazısı sitenin kökündeki bakim.json'a düşer (kapi.sh). Panel yoksa aynı dosyada "acik" elle değiştirilip yayınlanır.
   - acik true: sayfanın üstüne tam ekran kutu gelir; arkadaki sayfaya geçilemez, içeriği yerinde durur. 60 saniyede bir yeniden bakılır; false olunca sayfa bir kez yenilenir.
   - İstek başarısızsa, ağ yoksa, dosya yoksa (404) ya da JSON bozuksa HİÇBİR ŞEY yapılmaz; sayfa asla engellenmez.
   - Yasal sayfalar (gizlilik, KVKK, çerez, künye, kullanım) bakımda da açıktır.
   - Bizim girişimiz: logoya beş kez dokunulur. Bu cihazda bakım kapanana kadar kutu çıkmaz, altta küçük bir hatırlatma durur.
   Kişisel veri yok; yalnız bu giriş için cihazda tek bir işaret tutulur, bakım kapanınca silinir. */
(function () {
  'use strict';
  var BU = document.currentScript, KOK = '', OZEL = '';
  try { KOK = BU.src.replace(/[^\/]*(\?.*)?$/, ''); OZEL = BU.getAttribute('data-logo') || ''; } catch (e) { /* yok say */ }
  if (/\/(gizlilik|kvkk|cerez|kunye|kullanim)(\.html)?$/.test(location.pathname)) return;
  var EN = /^en/i.test(document.documentElement.lang || ''), CATI = !!OZEL, GEC = 'kahyon-bakim-gec';
  var POSTA = CATI ? 'bilgi@kahyon.com.tr' : 'bilgi@kahyonofis.com.tr';
  var SOZ = EN
    ? { bas: 'We are updating our site', alt: 'We are preparing the new version. This page opens by itself when it is ready.', yaz: 'You can still write to us:', icerde: 'The site is closed to visitors. You are inside.', don: 'Show what visitors see', yasal: [['Privacy', 'gizlilik.html'], ['Legal notice', 'kunye.html']] }
    : { bas: 'Sitemizi güncelliyoruz', alt: 'Yeni hâlini hazırlıyoruz. Bitince bu sayfa kendiliğinden açılır.', yaz: 'Bu sürede bize yazabilirsiniz:', icerde: 'Site ziyaretçilere kapalı. Siz içeridesiniz.', don: 'Ziyaretçinin gördüğünü göster', yasal: [['Gizlilik', 'gizlilik.html'], ['Künye', 'kunye.html']] };
  var LOGO = '<svg class="klogo" viewBox="2 2 44 44" width="96" height="96" aria-hidden="true" focusable="false"><rect x="2" y="2" width="44" height="44" rx="11" fill="#1E8A68"/><path d="M24 9.5 A14.5 14.5 0 0 0 24 38.5" fill="none" stroke="#FFFFFF" stroke-width="3.4" stroke-linecap="round"/><circle class="lg-n" style="--i:0" cx="29.6" cy="10.6" r="2.0" fill="#CDEFE2"/><circle class="lg-n" style="--i:1" cx="34.6" cy="13.8" r="2.0" fill="#CDEFE2"/><circle class="lg-n" style="--i:2" cx="37.8" cy="18.7" r="2.0" fill="#CDEFE2"/><circle class="lg-ak" style="--i:3" cx="38.5" cy="24" r="2.7" fill="#FFFFFF" stroke="#14664D" stroke-width="1.1"/><circle class="lg-n" style="--i:4" cx="37.8" cy="29.3" r="2.0" fill="#CDEFE2"/><circle class="lg-n" style="--i:5" cx="34.6" cy="34.2" r="2.0" fill="#CDEFE2"/><circle class="lg-n" style="--i:6" cx="29.6" cy="37.4" r="2.0" fill="#CDEFE2"/><path d="M19.5 16 V32 M21 24.5 L28.5 16 M23.5 22.5 L29 32" fill="none" stroke="#FFFFFF" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  var sonDosya = null, kutu = null, serit = null, gosterildi = false, sayac = null;
  function stil(e, o) { for (var k in o) e.style[k] = o[k]; return e; }
  function kur(ad, metin, o) { var e = document.createElement(ad); if (metin) e.textContent = metin; return stil(e, o || {}); }
  function sakin() { try { return !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches); } catch (e) { return false; } }
  function icerdeMi() { try { return localStorage.getItem(GEC) === '1'; } catch (e) { return window.__bakimGec === true; } }
  function icerdeYap(v) { window.__bakimGec = v; try { if (v) localStorage.setItem(GEC, '1'); else localStorage.removeItem(GEC); } catch (e) { /* yok say */ } }
  function kaldir() { if (kutu) { var k = kutu; kutu = null; try { if (k.close) k.close(); } catch (e) { /* yok say */ } if (k.parentNode) k.parentNode.removeChild(k); } document.documentElement.style.overflow = ''; document.documentElement.style.scrollbarGutter = ''; }
  function seritKoy() {
    if (serit || !document.body) return;
    serit = kur('div', '', { position: 'fixed', left: '50%', bottom: '12px', transform: 'translateX(-50%)', zIndex: '2147483646', display: 'flex', flexWrap: 'wrap', gap: '6px 14px', alignItems: 'center', justifyContent: 'center', width: 'max-content', maxWidth: 'calc(100vw - 24px)', boxSizing: 'border-box', padding: '8px 16px', borderRadius: '14px', background: '#14202B', color: '#F2F5F7', border: '1px solid #4C5B68', font: '16px/1.5 "Segoe UI",system-ui,-apple-system,Roboto,Arial,sans-serif' });
    var d = kur('button', SOZ.don, { minHeight: '44px', padding: '0', border: '0', background: 'transparent', color: '#F2F5F7', font: 'inherit', textDecoration: 'underline', cursor: 'pointer' });
    d.type = 'button'; d.addEventListener('click', function () { icerdeYap(false); serit.parentNode.removeChild(serit); serit = null; yaz(); });
    serit.appendChild(kur('span', SOZ.icerde)); serit.appendChild(d); document.body.appendChild(serit);
  }
  /* Panelde yazılan başlık ve metin: yalnız bu sitenin, sürüm numarası olan dosyasından; değilse yerleşik söz. Düz metin olarak basılır. */
  function sozAl(d) {
    var iyi = d && d.site === (CATI ? 'kahyon' : 'ofis') && typeof d.no === 'number', al = function (a, n, yerine) { var v = iyi ? d[a + (EN ? '_en' : '')] : ''; return typeof v === 'string' && v.trim() && v.length <= n ? v.trim() : yerine; };
    return { bas: al('baslik', 80, SOZ.bas), alt: al('metin', 280, SOZ.alt) };
  }
  function yaz(d) {
    if (!document.body) return;
    var s = sozAl(d || sonDosya);
    if (kutu) { [['kbBas', s.bas], ['kbAlt', s.alt]].forEach(function (x) { var e = document.getElementById(x[0]); if (e && e.textContent !== x[1]) e.textContent = x[1]; }); return; }
    var koyu = true; try { var z = getComputedStyle(document.body).color.match(/\d+/g); koyu = (Number(z[0]) + Number(z[1]) + Number(z[2])) / 3 > 128; } catch (e) { /* yok say */ }
    var yazi = koyu ? '#F2F5F7' : '#14202B', sonuk = koyu ? '#C3CCD4' : '#44525F', zemin = koyu ? (CATI ? '#0F1626' : '#0E1714') : (CATI ? '#F6F7FB' : '#F5F8F6'), vurgu = CATI ? (koyu ? '#9DB2E8' : '#2B4590') : (koyu ? '#6FD0AC' : '#17694F');
    kutu = kur('dialog', '', { position: 'fixed', top: '0', right: '0', bottom: '0', left: '0', width: '100%', height: '100%', maxWidth: 'none', maxHeight: 'none', margin: '0', border: '0', boxSizing: 'border-box', zIndex: '2147483647', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'safe center', gap: '18px', padding: '32px 24px', textAlign: 'center', overflow: 'auto', background: zemin, color: yazi, font: '17px/1.55 "Segoe UI",system-ui,-apple-system,Roboto,Arial,sans-serif' });
    kutu.setAttribute('data-kahyon-bakim', ''); kutu.setAttribute('data-nosnippet', ''); kutu.setAttribute('aria-labelledby', 'kbBas'); kutu.setAttribute('aria-describedby', 'kbAlt');
    var logo = kur('div', '', { width: '96px', height: '96px', flex: 'none', touchAction: 'manipulation', userSelect: 'none', webkitUserSelect: 'none' });
    if (OZEL) { var im = document.createElement('img'); im.src = OZEL; im.width = 96; im.height = 96; im.alt = ''; im.draggable = false; logo.appendChild(im); } else logo.innerHTML = LOGO;
    var say = 0, ilk = 0;
    logo.addEventListener('click', function () { var t = Date.now(); if (t - ilk > 4000) { say = 0; ilk = t; } say += 1; if (say >= 5) { icerdeYap(true); kaldir(); seritKoy(); } });
    var bas = kur('h2', s.bas, { margin: '4px 0 0', maxWidth: '20em', fontSize: 'clamp(24px,5vw,34px)', lineHeight: '1.25', fontWeight: '700', color: yazi, letterSpacing: 'normal' }); bas.id = 'kbBas';
    var alt = kur('p', s.alt, { margin: '0', maxWidth: '32em', color: sonuk, fontSize: '18px' }); alt.id = 'kbAlt';
    var yol = kur('div', '', { position: 'relative', width: 'min(240px,60vw)', height: '4px', borderRadius: '4px', overflow: 'hidden', background: koyu ? 'rgba(255,255,255,.14)' : 'rgba(20,32,43,.12)', flex: 'none' }), dolu = kur('span', '', { position: 'absolute', top: '0', bottom: '0', left: '0', width: '38%', borderRadius: '4px', background: vurgu });
    yol.setAttribute('aria-hidden', 'true'); yol.appendChild(dolu);
    var py = kur('p', SOZ.yaz + ' ', { margin: '6px 0 0', color: sonuk, fontSize: '16px' }), pa = kur('a', POSTA, { display: 'inline-block', padding: '10px 2px', color: vurgu, fontWeight: '600', textDecoration: 'underline', whiteSpace: 'nowrap' }); pa.href = 'mailto:' + POSTA; py.appendChild(pa);
    var ys = kur('p', '', { margin: '0', fontSize: '16px' });
    SOZ.yasal.forEach(function (y) { var a = kur('a', y[0], { display: 'inline-block', padding: '10px 12px', color: sonuk, textDecoration: 'underline' }); a.href = (CATI ? KOK : 'https://kahyon.com.tr/') + (EN ? 'en/' : '') + y[1]; ys.appendChild(a); });
    [logo, bas, alt, yol, py, ys].forEach(function (x) { kutu.appendChild(x); });
    document.body.appendChild(kutu); document.documentElement.style.overflow = 'hidden'; document.documentElement.style.scrollbarGutter = 'auto';
    if (kutu.showModal) {   // arkadaki sayfaya klavye ve ekran okuyucuyla da geçilmez; içeriği yerinde durur
      kutu.addEventListener('cancel', function (o) { o.preventDefault(); });
      kutu.addEventListener('close', function () { if (kutu === this && this.isConnected) try { this.showModal(); } catch (e) { /* yok say */ } });
      try { kutu.showModal(); } catch (e) { kutu.setAttribute('open', ''); }
      bas.tabIndex = -1; bas.style.outline = 'none'; try { bas.focus({ preventScroll: true }); } catch (e) { /* yok say */ }
    } else kutu.setAttribute('open', '');
    if (!sakin() && dolu.animate) dolu.animate([{ transform: 'translateX(-110%)' }, { transform: 'translateX(290%)' }], { duration: 2400, iterations: Infinity, easing: 'ease-in-out' });
    gosterildi = true;
  }
  function bak() {
    var istek;
    try { istek = fetch(KOK + 'bakim.json?t=' + Date.now(), { cache: 'no-store', credentials: 'omit' }); } catch (e) { return plan(); }
    istek.then(function (y) { if (!y.ok) throw 0; return y.json(); }).then(function (d) {
      if (!d || typeof d !== 'object') throw 0;
      if (d.acik === true) { sonDosya = d; if (icerdeMi()) { gosterildi = true; seritKoy(); } else yaz(d); plan(); }
      else { if (icerdeMi()) icerdeYap(false); if (gosterildi) location.reload(); }
    }).catch(function () { if (gosterildi) plan(); });   // hata: hiçbir şey yapma (kutu zaten açıksa yalnız yeniden bak)
  }
  function plan() { if (sayac) clearTimeout(sayac); sayac = setTimeout(bak, 60000); }
  bak();
})();
