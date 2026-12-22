/* Kahyon · e-posta bağlantısı yedeği (07.12.2026)
   Bilgisayarda e-posta uygulaması tanımlı değilse "mailto:" bağlantısı hiçbir şey açmaz ve ziyaretçi "bozuk" sanır.
   Tıklamadan sonra sayfa odağını kaybetmezse (uygulama açılmadıysa) küçük bir kutu çıkar:
   adresi kopyala · Gmail'de yaz · Outlook'ta yaz · Kapat. Kendi stilini taşır; her sayfada tek başına çalışır. */
(function () {
  'use strict';
  var kutu = null, son = null;
  var EN = document.documentElement.lang === 'en';
  function t(tr, en) { return EN ? en : tr; }
  var css = '' +
    '.kp-kutu{position:fixed;left:50%;bottom:max(16px,env(safe-area-inset-bottom));transform:translateX(-50%);z-index:9999;' +
    'width:min(560px,calc(100vw - 24px));background:var(--yuzey);color:var(--ink);border:1px solid var(--cizgi2);border-radius:16px;' +
    'box-shadow:0 18px 48px rgba(var(--shd),calc(var(--shda)*.45));padding:18px 18px 14px;font:16px/1.5 inherit;font-family:inherit}' +
    '.kp-kutu h2{font-size:18px;line-height:1.3;margin:0 0 4px;color:var(--ink);max-width:none;width:auto;letter-spacing:normal;text-wrap:wrap}' +
    '.kp-kutu p{margin:0 0 12px;color:var(--sus);font-size:16px}' +
    '.kp-kutu b{color:var(--vurgu);font-weight:650;overflow-wrap:anywhere}' +
    '.kp-dugmeler{display:flex;flex-wrap:wrap;gap:8px}' +
    '.kp-dugmeler a,.kp-dugmeler button{display:inline-flex;align-items:center;justify-content:center;min-height:44px;padding:0 16px;' +
    'border-radius:12px;border:1px solid var(--cizgi2);background:transparent;color:var(--ink);font:inherit;font-size:16px;font-weight:600;' +
    'text-decoration:none;cursor:pointer}' +
    '.kp-dugmeler .kp-ana{background:var(--ana);border-color:var(--ana);color:var(--ana-ustu)}' +
    '.kp-dugmeler a:hover,.kp-dugmeler button:hover{border-color:var(--ana)}' +
    '.kp-dugmeler a:focus-visible,.kp-dugmeler button:focus-visible{outline:3px solid var(--odak);outline-offset:2px}' +
    '.kp-durum{min-height:24px;margin:10px 0 0 !important;font-size:14px !important;color:var(--sus)}' +
    '@media print{.kp-kutu{display:none !important}}' +
    '@media (prefers-reduced-motion:no-preference){.kp-kutu{animation:kp-gir .18s ease-out}}' +
    '@keyframes kp-gir{from{opacity:0;transform:translate(-50%,8px)}to{opacity:1;transform:translate(-50%,0)}}';

  function stilEkle() {
    if (document.getElementById('kp-stil')) return;
    var s = document.createElement('style'); s.id = 'kp-stil'; s.textContent = css; document.head.appendChild(s);
  }
  function el(ad, ozellik, metin) {
    var e = document.createElement(ad);
    for (var k in ozellik || {}) e.setAttribute(k, ozellik[k]);
    if (metin) e.textContent = metin;
    return e;
  }
  function kopyala(t) {
    if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(t).then(function () { return true; }, function () { return eski(t); });
    return Promise.resolve(eski(t));
  }
  function eski(t) {
    try { var a = el('textarea'); a.value = t; a.style.cssText = 'position:fixed;opacity:0'; document.body.appendChild(a); a.select(); var ok = document.execCommand('copy'); a.remove(); return ok; } catch (e) { return false; }
  }
  function kapat() { if (kutu) { kutu.remove(); kutu = null; if (son) son.focus(); } }
  function goster(adres, konu, govde) {
    kapat(); stilEkle();
    var gm = 'https://mail.google.com/mail/?view=cm&fs=1&to=' + encodeURIComponent(adres) + (konu ? '&su=' + encodeURIComponent(konu) : '') + (govde ? '&body=' + encodeURIComponent(govde) : '');
    var ol = 'https://outlook.live.com/mail/0/deeplink/compose?to=' + encodeURIComponent(adres) + (konu ? '&subject=' + encodeURIComponent(konu) : '') + (govde ? '&body=' + encodeURIComponent(govde) : '');
    kutu = el('div', { class: 'kp-kutu', role: 'dialog', 'aria-modal': 'false', 'aria-labelledby': 'kp-bas' });
    kutu.appendChild(el('h2', { id: 'kp-bas' }, t('E-posta uygulamanız açılmadı mı?', 'Did your email app not open?')));
    var p = el('p'); p.appendChild(document.createTextNode(t('Kendi e-postanızdan şu adrese yazabilirsiniz: ', 'You can write to this address from your own email: '))); p.appendChild(el('b', null, adres)); kutu.appendChild(p);
    var d = el('div', { class: 'kp-dugmeler' });
    var kb = el('button', { type: 'button', class: 'kp-ana' }, t('Adresi kopyala', 'Copy address'));
    var g = el('a', { href: gm, target: '_blank', rel: 'noopener noreferrer' }, t('Gmail’de yaz', 'Write in Gmail'));
    var o = el('a', { href: ol, target: '_blank', rel: 'noopener noreferrer' }, t('Outlook’ta yaz', 'Write in Outlook'));
    var x = el('button', { type: 'button', 'aria-label': t('Kutuyu kapat', 'Close the box') }, t('Kapat', 'Close'));
    d.appendChild(kb); d.appendChild(g); d.appendChild(o); d.appendChild(x); kutu.appendChild(d);
    var durum = el('p', { class: 'kp-durum', role: 'status', 'aria-live': 'polite' }); kutu.appendChild(durum);
    kb.addEventListener('click', function () { kopyala(adres).then(function (ok) { durum.textContent = ok ? t('Adres kopyalandı: ', 'Address copied: ') + adres : t('Kopyalanamadı. Adres: ', 'Could not copy. Address: ') + adres; }); });
    x.addEventListener('click', kapat);
    document.body.appendChild(kutu);
    kb.focus();
  }
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && kutu) kapat(); });
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href^="mailto:"]');
    if (!a || e.defaultPrevented) return;
    var h = a.getAttribute('href'), adres = decodeURIComponent(h.slice(7).split('?')[0]);
    var m = /[?&]subject=([^&]*)/i.exec(h), konu = m ? decodeURIComponent(m[1]) : '';
    var g = /[?&]body=([^&]*)/i.exec(h), govde = g ? decodeURIComponent(g[1]) : '';   /* hazır sorular (22.12): yedek kutudaki Gmail/Outlook bağlantısına da taşınır */
    son = a;
    var acildi = false;
    function isaret() { acildi = true; }
    window.addEventListener('blur', isaret, { once: true });
    document.addEventListener('visibilitychange', isaret, { once: true });
    setTimeout(function () {
      window.removeEventListener('blur', isaret); document.removeEventListener('visibilitychange', isaret);
      if (!acildi && document.visibilityState === 'visible' && document.hasFocus()) goster(adres, konu, govde);
    }, 1200);
  });
})();
