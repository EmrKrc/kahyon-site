/* Kahyon · panelden yayınlanan kısa içerik (duyuru şeridi, ana başlığın altındaki cümle, fotoğraf bandı, ek sorular, sayfa metinleri, fiyatlar).
   Sayfanın kendi metni VARSAYILANDIR: sunucu kapalıysa, geç kalırsa (4 sn), yanıt bozuksa ya da içerik boşsa sayfa aynen kalır.
   Sayfa açılırken önce SON KOPYA (localStorage) uygulanır, aynı anda sunucuya sorulur; yanıt kopyadan farklıysa AYNI AÇILIŞTA uygulanır (2 Ocak 2027).
   Yalnız düz metin (textContent), https ve izinli alan adına bağlantı, kendi sunucumuzdaki görsel. HTML ya da betik asla çalışmaz.
   Sayfa metinleri (data-m): kayıtlı özgün metin özeti sayfadakiyle AYNIYSA uygulanır; sayfanın kendi metni sonradan değiştiyse eski özel metin sessizce basılmaz.
   Fiyatlar (data-f): YALNIZ canlı yanıttan uygulanır, yerel kopyaya yazılmaz; yanıt yoksa sayfadaki fiyat kalır (eski kopyayla yanlış fiyat gösterilemez).
   Giden istekte çerez, kimlik ya da sayfa adresi yoktur. */
(function () {
  'use strict';
  var API = 'https://api.kahyonmasa.com.tr', AD = 'kahyon_site_icerik', dil = /^en/i.test(document.documentElement.lang || '') ? 'en' : 'tr';
  var ALAN = /(^|\.)(kahyon\.com\.tr|kahyonofis\.com\.tr|kahyonmasa\.com\.tr|kahyon\.com|linkedin\.com|instagram\.com|osym\.gov\.tr|meb\.gov\.tr)$/;
  var GORSEL = /^\/v1\/icerik\/gorsel\/[0-9a-f]{40}\.(webp|jpg|png)$/;
  function metin(x, n) { return typeof x === 'string' && x.length <= n && !/[<>]/.test(x) ? x : ''; }
  function bag(x) { try { var u = new URL(x); return u.protocol === 'https:' && !u.username && !u.port && ALAN.test(u.hostname) ? u.href : ''; } catch (e) { return ''; } }
  function el(ad, sinif, yazi) { var e = document.createElement(ad); if (sinif) e.className = sinif; if (yazi) e.textContent = yazi; return e; }
  function stil(e, o) { for (var k in o) e.style[k] = o[k]; return e; }
  /* sayfadaki özgün metnin özeti: bosluklar tek bosluk, FNV-1a 32 bit, UTF-16 birimleri (sunucudaki katalog_uret.py ile birebir aynı) */
  function ozet(t) {
    t = t.replace(/[ \t\n\r\f\v\u00a0]+/g, ' ').replace(/^ | $/g, ''); var h = 0x811C9DC5, i;
    for (i = 0; i < t.length; i++) { h ^= t.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; }
    return ('00000000' + (h >>> 0).toString(16)).slice(-8);
  }
  /* yalnız tek metin düğümü olan ögede (yanında süs simgesi olabilir) o düğümün metni değişir; başka düğüme dokunulmaz */
  function metinDugumu(e) {
    var d = null, n = 0, c;
    for (c = e.firstChild; c; c = c.nextSibling) if (c.nodeType === 3 && /\S/.test(c.nodeValue)) { d = c; n++; }
    return n === 1 ? d : null;
  }
  var ORJ = typeof WeakMap === 'function' ? new WeakMap() : null;      /* değiştirilen düğümün sayfadaki özgün metni */
  /* yenile=true (yeni yanıt son kopyadan farklıysa): önce hepsi özgününe döner, sonra yeni kayıt uygulanır; böylece geri alınan/yanlış metin aynı açılışta düzelir */
  function metinler(m, yenile) {
    if (!yenile && (!m || typeof m !== 'object')) return;
    var L = document.querySelectorAll('[data-m]'), i, e, r, d, v, orj;
    for (i = 0; i < L.length; i++) {
      e = L[i]; d = metinDugumu(e); if (!d) continue;
      if (ORJ && ORJ.has(d)) { orj = ORJ.get(d); if (yenile) d.nodeValue = orj; } else orj = d.nodeValue;
      r = m && typeof m === 'object' ? m[e.getAttribute('data-m')] : null;
      if (!r || typeof r !== 'object' || typeof r.t !== 'string' || typeof r.o !== 'string' || !r.t || r.t.length > 600 || /[<>]/.test(r.t)) continue;
      if (r.o !== ozet(orj) && r.o !== e.getAttribute('data-mo')) continue;          /* sayfanın kendi metni değişmiş: özel metin basılmaz. data-mo: sayfa metni bilerek düzeltildi, panelin bildiği önceki özet de geçerlidir */
      if (ORJ && !ORJ.has(d)) ORJ.set(d, orj);
      v = orj; d.nodeValue = v.match(/^\s*/)[0] + r.t + v.match(/\s*$/)[0];
    }
  }
  /* fiyatlar: yalnız canlı yanıttan; sayı tam sayı ve makul aralıkta olmalı */
  function binlik(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, dil === 'en' ? ',' : '.'); }
  function fiyatlar(f) {
    if (!f || typeof f !== 'object') return;
    var L = document.querySelectorAll('[data-f]'), i, e, k, v, s;
    for (i = 0; i < L.length; i++) {
      e = L[i]; k = e.getAttribute('data-f'); v = f[k];
      if (typeof v !== 'number' || v % 1 !== 0 || v < 1 || v > 10000000 || e.children.length) continue;
      if (k === 'deneme_indirim') { if (v > 99) continue; s = dil === 'en' ? v + '%' : '%' + v; }
      else s = e.getAttribute('data-fb') === 'sayi' ? binlik(v) : binlik(v) + (dil === 'en' ? ' TRY' : ' TL');
      e.textContent = s;
    }
  }
  /* yenile=true iken uygula yeniden çalışır: önce önceki eklemeler kaldırılır, alt cümle özgününe döner */
  var EKLER = [], ALT = null;
  function temizle() {
    EKLER.forEach(function (n) { if (n.parentNode) n.parentNode.removeChild(n); }); EKLER = [];
    if (ALT) { ALT.e.textContent = ALT.t; ALT = null; }
  }
  /* kişi dokunduysa ya da aşağı indiyse sayfa kaymaz: yalnız yazılar yerinde değişir, şerit ve bant sonraki açılışa kalır */
  var dokundu = false;
  ['pointerdown', 'keydown', 'wheel', 'touchstart'].forEach(function (a) { window.addEventListener(a, function () { dokundu = true; }, { once: true, passive: true }); });
  function uygula(ic, yenile, sade) {
    if (yenile && !sade) temizle();
    if (sade && ALT) { ALT.e.textContent = ALT.t; ALT = null; }
    var d = ic && typeof ic === 'object' ? ic[dil] : null;
    if (!d || typeof d !== 'object') { if (yenile) metinler(null, true); return; }
    var ust = document.querySelector('header.ust'), acilis = document.getElementById('ust-bolum'), i, x;
    metinler(d.m, yenile);
    /* ana başlığın altındaki cümle */
    var p = document.querySelector('[data-yuva="alt_cumle"]'), c = metin(d.alt_cumle, 320);
    if (p && c) { if (!ALT) ALT = { e: p, t: p.textContent }; p.textContent = c; }
    if (sade) return;
    /* duyuru şeridi */
    var s = d.serit && typeof d.serit === 'object' ? d.serit : null, sm = s ? metin(s.metin, 140) : '';
    if (ust && sm) {
      var serit = stil(el('div', 'yuva-serit'), { padding: '9px 16px', textAlign: 'center', font: '600 15px/1.45 var(--f-etiket,inherit)', background: 'var(--kart)', color: 'var(--ink)', borderBottom: '1px solid var(--cizgi)', overflowWrap: 'anywhere' });
      serit.setAttribute('role', 'note'); serit.appendChild(el('span', '', sm));
      var b = bag(s.baglanti);
      if (b) { var a = stil(el('a', '', metin(s.baglanti_metni, 40) || (dil === 'en' ? 'Details' : 'Ayrıntı')), { marginLeft: '10px', color: 'inherit', textDecoration: 'underline', textUnderlineOffset: '3px' }); a.href = b; a.rel = 'noopener'; serit.appendChild(a); }
      ust.parentNode.insertBefore(serit, ust); EKLER.push(serit);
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
      if (n) { var bolum = el('section', 'yuva-bant'); bolum.setAttribute('aria-label', dil === 'en' ? 'Photos' : 'Fotoğraflar'); bolum.appendChild(kap); acilis.parentNode.insertBefore(bolum, acilis.nextSibling); EKLER.push(bolum); }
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
      if (m) { var sb = stil(el('section', 'yuva-sss'), { padding: '8px 0 56px' }); sk.appendChild(liste); sb.appendChild(sk); son.appendChild(sb); EKLER.push(sb); }
    }
  }
  var kayit = null;                                       /* şu an sayfada uygulanmış içerik (ham yazı) */
  try { kayit = localStorage.getItem(AD); if (kayit) uygula(JSON.parse(kayit)); } catch (e) { kayit = null; /* kopya yok ya da bozuk: sayfa aynen kalır */ }
  /* yeni içerik hemen sorulur; 'no-cache': tarayıcının sakladığı eski yanıt kullanılmaz, sunucuya 'değişti mi' diye sorulur */
  function sor() {
    if (!window.fetch || navigator.onLine === false) return;
    var d = window.AbortController ? new AbortController() : null, zm = d ? setTimeout(function () { d.abort(); }, 4000) : 0;
    fetch(API + '/v1/icerik/kahyon', { cache: 'no-cache', credentials: 'omit', referrerPolicy: 'no-referrer', signal: d ? d.signal : undefined }).then(function (y) { if (!y.ok) throw 0; return y.text(); }).then(function (t) {
      clearTimeout(zm);
      var j = JSON.parse(t), ic = j && j.icerik;
      if (!ic || typeof ic !== 'object' || t.length > 120000) return;
      fiyatlar(j.fiyat);                                  /* yalnız bu canlı yanıttan, kopyaya yazılmaz */
      var yeni = Object.keys(ic).length ? JSON.stringify(ic) : null;
      if (yeni !== kayit) { uygula(ic, true, dokundu || (window.pageYOffset || 0) > 40); kayit = yeni; }      /* panelde yeni yayın ya da geri alma: bu açılışta görünür; aynıysa sayfaya dokunulmaz */
      try {
        localStorage.removeItem(AD + '_s');                 /* eski sürümün anahtarı, artık okunmuyor */
        if (yeni) localStorage.setItem(AD, yeni); else localStorage.removeItem(AD);
      } catch (e) { /* depo kapalı */ }
    }).catch(function () { clearTimeout(zm); });
  }
  sor();
  window.addEventListener('pageshow', function (e) { if (e.persisted) sor(); });      /* Geri ile bellekten dönen sayfa */
})();
