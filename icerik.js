/* Kahyon · panelden yayınlanan kısa içerik (duyuru şeridi, ana başlığın altındaki cümle, fotoğraf bandı, ek sorular).
   Sayfanın kendi metni VARSAYILANDIR: sunucu kapalıysa, geç kalırsa (1,5 sn), yanıt bozuksa ya da içerik boşsa sayfa aynen kalır.
   Zıplama olmasın diye içerik yalnız SON KOPYADAN (localStorage) ve sayfa açılırken uygulanır; yeni yanıt bir sonraki açılışta görünür.
   Yalnız düz metin (textContent), https ve izinli alan adına bağlantı, kendi sunucumuzdaki görsel. HTML ya da betik asla çalışmaz.
   Giden istekte çerez, kimlik ya da sayfa adresi yoktur. */
(function () {
  'use strict';
  var API = 'https://api.kahyonmasa.com.tr', AD = 'kahyon_site_icerik', dil = /^en/i.test(document.documentElement.lang || '') ? 'en' : 'tr';
  var ALAN = /(^|\.)(kahyon\.com\.tr|kahyonmasa\.com\.tr|kahyon\.com|linkedin\.com|instagram\.com|osym\.gov\.tr|meb\.gov\.tr)$/;
  var GORSEL = /^\/v1\/icerik\/gorsel\/[0-9a-f]{40}\.(webp|jpg|png)$/;
  function metin(x, n) { return typeof x === 'string' && x.length <= n && !/[<>]/.test(x) ? x : ''; }
  function bag(x) { try { var u = new URL(x); return u.protocol === 'https:' && !u.username && !u.port && ALAN.test(u.hostname) ? u.href : ''; } catch (e) { return ''; } }
  function el(ad, sinif, yazi) { var e = document.createElement(ad); if (sinif) e.className = sinif; if (yazi) e.textContent = yazi; return e; }
  function stil(e, o) { for (var k in o) e.style[k] = o[k]; return e; }
  function uygula(ic) {
    var d = ic && typeof ic === 'object' ? ic[dil] : null; if (!d || typeof d !== 'object') return;
    var ust = document.querySelector('header.ust'), acilis = document.getElementById('ust-bolum'), i, x;
    /* ana başlığın altındaki cümle */
    var p = document.querySelector('[data-yuva="alt_cumle"]'), c = metin(d.alt_cumle, 320);
    if (p && c) p.textContent = c;
    /* duyuru şeridi */
    var s = d.serit && typeof d.serit === 'object' ? d.serit : null, sm = s ? metin(s.metin, 140) : '';
    if (ust && sm) {
      var serit = stil(el('div', 'yuva-serit'), { padding: '9px 16px', textAlign: 'center', font: '600 15px/1.45 var(--f-etiket,inherit)', background: 'var(--kart)', color: 'var(--ink)', borderBottom: '1px solid var(--cizgi)', overflowWrap: 'anywhere' });
      serit.setAttribute('role', 'note'); serit.appendChild(el('span', '', sm));
      var b = bag(s.baglanti);
      if (b) { var a = stil(el('a', '', metin(s.baglanti_metni, 40) || (dil === 'en' ? 'Details' : 'Ayrıntı')), { marginLeft: '10px', color: 'inherit', textDecoration: 'underline', textUnderlineOffset: '3px' }); a.href = b; a.rel = 'noopener'; serit.appendChild(a); }
      ust.parentNode.insertBefore(serit, ust);
    }
    /* fotoğraf bandı (yalnız ana sayfa) */
    if (acilis && Array.isArray(d.bant) && d.bant.length) {
      var kap = stil(el('div', 'kap'), { display: 'grid', gap: '18px', gridTemplateColumns: 'repeat(auto-fit,minmax(min(240px,100%),1fr))', padding: '8px 0 40px' }), n = 0;
      for (i = 0; i < d.bant.length && i < 3; i++) {
        x = d.bant[i]; if (!x || !GORSEL.test(x.dosya) || !metin(x.alt, 160)) continue;
        var f = stil(el('figure'), { margin: '0', display: 'grid', gap: '8px' }), img = stil(el('img'), { width: '100%', height: 'auto', aspectRatio: (+x.en > 0 && +x.boy > 0) ? x.en + ' / ' + x.boy : '4 / 3', borderRadius: 'var(--r,16px)', background: 'var(--cizgi)', display: 'block' });
        img.alt = x.alt; img.loading = 'lazy'; img.decoding = 'async'; img.referrerPolicy = 'no-referrer'; if (+x.en > 0) img.width = +x.en; if (+x.boy > 0) img.height = +x.boy; img.src = API + x.dosya;
        f.appendChild(img); if (metin(x.aciklama, 160)) f.appendChild(stil(el('figcaption', '', x.aciklama), { color: 'var(--sus)', fontSize: '15px' }));
        kap.appendChild(f); n++;
      }
      if (n) { var bolum = el('section', 'yuva-bant'); bolum.setAttribute('aria-label', dil === 'en' ? 'Photos' : 'Fotoğraflar'); bolum.appendChild(kap); acilis.parentNode.insertBefore(bolum, acilis.nextSibling); }
    }
    /* ek sorular (yalnız sorular sayfası) */
    var son = document.querySelector('main details.sss') ? document.querySelector('main') : null;
    if (son && Array.isArray(d.sss) && d.sss.length) {
      var sk = el('div', 'kap'), liste = stil(el('div'), { display: 'grid', gap: '12px', maxWidth: '860px' }), m = 0;
      sk.appendChild(el('h2', '', dil === 'en' ? 'More questions' : 'Ek sorular'));
      for (i = 0; i < d.sss.length && i < 5; i++) {
        x = d.sss[i]; if (!x || !metin(x.soru, 140) || !metin(x.cevap, 500)) continue;
        var dt = el('details', 'sss'), sum = el('summary'), ok = el('i', 'ok'); ok.setAttribute('aria-hidden', 'true');
        sum.appendChild(el('span', '', x.soru)); sum.appendChild(ok); dt.appendChild(sum); dt.appendChild(el('p', '', x.cevap)); liste.appendChild(dt); m++;
      }
      if (m) { var sb = stil(el('section', 'yuva-sss'), { padding: '8px 0 56px' }); sk.appendChild(liste); sb.appendChild(sk); son.appendChild(sb); }
    }
  }
  try { var kayit = localStorage.getItem(AD); if (kayit) uygula(JSON.parse(kayit)); } catch (e) { /* kopya yok ya da bozuk: sayfa aynen kalır */ }
  /* yeni içerik sayfa yüklendikten sonra, boş anda sorulur; yalnız bir sonraki açılış için saklanır */
  function sor() {
    if (!window.fetch || navigator.onLine === false) return;
    var d = window.AbortController ? new AbortController() : null, zm = d ? setTimeout(function () { d.abort(); }, 1500) : 0;
    fetch(API + '/v1/icerik/kahyon', { credentials: 'omit', referrerPolicy: 'no-referrer', signal: d ? d.signal : undefined }).then(function (y) { if (!y.ok) throw 0; return y.text(); }).then(function (t) {
      clearTimeout(zm);
      var j = JSON.parse(t), ic = j && j.icerik;
      if (!ic || typeof ic !== 'object' || t.length > 40000) return;
      try { if (Object.keys(ic).length) localStorage.setItem(AD, JSON.stringify(ic)); else localStorage.removeItem(AD); } catch (e) { /* depo kapalı */ }
    }).catch(function () { clearTimeout(zm); });
  }
  function bosAnda() { if (window.requestIdleCallback) requestIdleCallback(sor, { timeout: 4000 }); else setTimeout(sor, 1200); }
  if (document.readyState === 'complete') bosAnda(); else window.addEventListener('load', bosAnda);
})();
