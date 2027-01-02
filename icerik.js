/* Kahyon · yönetim panelinden yayınlanan kısa yazılar (23.12, 2. sürüm): duyuru şeridi, ana başlığın altındaki cümle, fotoğraf bandı, sayfa metinleri.
   Sayfanın kendi metni VARSAYILANDIR: sunucu kapalıysa, geç kalırsa (4 sn), yanıt bozuksa ya da içerik boşsa sayfa aynen kalır.
   Sayfa açılırken önce SON KOPYA (localStorage) uygulanır, aynı anda sunucuya sorulur; yanıt kopyadan farklıysa AYNI AÇILIŞTA uygulanır (2 Ocak 2027).
   Yalnız düz metin, https ve izinli alan adına bağlantı, kendi sunucumuzdaki görsel. HTML ya da betik asla çalışmaz.
   Sayfa metinleri (data-m): kayıtlı özgün metnin özeti sayfadakiyle AYNIYSA uygulanır; sayfanın kendi metni sonradan değiştiyse eski özel metin basılmaz.
   Giden istekte çerez, kimlik ya da sayfa adresi yoktur. İçerik kodu "cati"dir (kahyon.com.tr); Kahyon Ofis ve Masadayım kendi kopyalarını taşır. Hukuk metinleri ve hata sayfası bu dosyayı yüklemez. */
(function () {
  'use strict';
  var API = 'https://api.kahyonmasa.com.tr', SITE = 'cati', AD = 'kahyon_cati_icerik', D = document, EN = /^en/i.test(D.documentElement.lang || ''), dil = EN ? 'en' : 'tr';
  var ALAN = /(^|\.)(kahyon\.com\.tr|kahyonofis\.com\.tr|kahyonmasa\.com\.tr|kahyon\.com|linkedin\.com|instagram\.com|osym\.gov\.tr|meb\.gov\.tr)$/;
  var GORSEL = /^\/v1\/icerik\/gorsel\/[0-9a-f]{40}\.(webp|jpg|png)$/;
  function metin(x, n) { return typeof x === 'string' && x.length <= n && !/[<>]/.test(x) ? x : ''; }
  function bag(x) { try { var u = new URL(x); return u.protocol === 'https:' && !u.username && !u.port && ALAN.test(u.hostname) ? u.href : ''; } catch (e) { return ''; } }
  function el(ad, sinif, yazi) { var e = D.createElement(ad); if (sinif) e.className = sinif; if (yazi) e.textContent = yazi; return e; }
  /* sayfadaki özgün metnin özeti: boşluklar tek boşluk, FNV-1a 32 bit, UTF-16 birimleri */
  function ozet(t) {
    t = t.replace(/[ \t\n\r\f\v\u00a0]+/g, ' ').replace(/^ | $/g, ''); var h = 0x811C9DC5, i;
    for (i = 0; i < t.length; i++) { h ^= t.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; }
    return ('00000000' + (h >>> 0).toString(16)).slice(-8);
  }
  /* yalnız tek metin düğümü olan ögede (yanında ok ya da nokta olabilir) o düğümün metni değişir; başka düğüme dokunulmaz */
  function metinDugumu(e) {
    var d = null, n = 0, c;
    for (c = e.firstChild; c; c = c.nextSibling) if (c.nodeType === 3 && /\S/.test(c.nodeValue)) { d = c; n++; }
    return n === 1 ? d : null;
  }
  var DEGISEN = [], EKLER = [], ALT = null;      /* değiştirilen düğümler ve özgün hâlleri: düzeltme yayınında önce hepsi özgününe döner */
  function metinler(m) {
    if (!m || typeof m !== 'object') return;
    [].forEach.call(D.querySelectorAll('[data-m]'), function (e) {
      var r = m[e.getAttribute('data-m')], d = metinDugumu(e), v;
      if (!d || !r || typeof r !== 'object' || typeof r.o !== 'string' || !r.t || !metin(r.t, 600)) return;
      v = d.nodeValue; if (r.o !== ozet(v) && r.o !== e.getAttribute('data-mo')) return;      /* data-mo: sayfa metni bilerek düzeltildi, panelin bildiği önceki özet de geçerlidir */
      DEGISEN.push([d, v]); d.nodeValue = v.match(/^\s*/)[0] + r.t + v.match(/\s*$/)[0];
    });
  }
  /* kişi dokunduysa ya da aşağı indiyse sayfa kaymaz: yalnız yazılar yerinde değişir, şerit ve bant sonraki açılışa kalır */
  var dokundu = false;
  ['pointerdown', 'keydown', 'wheel', 'touchstart'].forEach(function (a) { window.addEventListener(a, function () { dokundu = true; }, { once: true, passive: true }); });
  function temizle(sade) {
    DEGISEN.forEach(function (x) { x[0].nodeValue = x[1]; }); DEGISEN = [];
    if (!sade) { EKLER.forEach(function (n) { if (n.parentNode) n.parentNode.removeChild(n); }); EKLER = []; }
    if (ALT) { ALT.e.textContent = ''; ALT.n.forEach(function (n) { ALT.e.appendChild(n); }); ALT = null; }
  }
  function uygula(ic, sade) {
    temizle(sade);
    var d = ic && typeof ic === 'object' ? ic[dil] : null; if (!d || typeof d !== 'object') return;
    metinler(d.m);
    var p = D.querySelector('[data-yuva="alt_cumle"]'), c = metin(d.alt_cumle, 320);
    if (p && c) { ALT = { e: p, n: [].slice.call(p.childNodes) }; p.textContent = c; }
    if (sade) return;
    var ust = D.querySelector('header.ust'), s = d.serit && typeof d.serit === 'object' ? d.serit : null, sm = s ? metin(s.metin, 140) : '';
    if (ust && sm) {
      var serit = el('div', 'duyuru'), b = bag(s.baglanti); serit.setAttribute('role', 'note'); serit.appendChild(el('span', '', sm));
      if (b) { var a = el('a', '', metin(s.baglanti_metni, 40) || (EN ? 'Details' : 'Ayrıntı')); a.href = b; a.rel = 'noopener'; serit.appendChild(D.createTextNode(' ')); serit.appendChild(a); }
      ust.parentNode.insertBefore(serit, ust); EKLER.push(serit);
    }
    /* fotoğraf bandı: yalnız ana sayfada, Masadayım bölümünden sonra */
    var once = D.getElementById('yol'), kap = el('div', 'oda');
    if (once && Array.isArray(d.bant)) {
      d.bant.slice(0, 3).forEach(function (x) {
        if (!x || !GORSEL.test(x.dosya) || !metin(x.alt, 160)) return;
        var f = el('figure'), g = el('img'); g.alt = x.alt; g.loading = 'lazy'; g.decoding = 'async'; g.referrerPolicy = 'no-referrer';
        if (+x.en > 0 && +x.boy > 0) { g.width = +x.en; g.height = +x.boy; }
        g.src = API + x.dosya; f.appendChild(g); if (metin(x.aciklama, 160)) f.appendChild(el('figcaption', '', x.aciklama)); kap.appendChild(f);
      });
      if (kap.firstChild) { var bolum = el('section', 'sahne bant'); bolum.setAttribute('aria-label', EN ? 'Photos' : 'Fotoğraflar'); bolum.appendChild(kap); once.parentNode.insertBefore(bolum, once); EKLER.push(bolum); }
    }
  }
  var kayit = null;                                       /* şu an sayfada uygulanmış içerik (ham yazı) */
  try { kayit = localStorage.getItem(AD); if (kayit) uygula(JSON.parse(kayit)); } catch (e) { kayit = null; /* kopya yok ya da bozuk: sayfa aynen kalır */ }
  /* 'no-cache': tarayıcının sakladığı eski yanıt kullanılmaz, sunucuya 'değişti mi' diye sorulur */
  function sor() {
    if (!window.fetch || navigator.onLine === false) return;
    var d = window.AbortController ? new AbortController() : null, zm = d ? setTimeout(function () { d.abort(); }, 4000) : 0;
    fetch(API + '/v1/icerik/' + SITE, { cache: 'no-cache', credentials: 'omit', referrerPolicy: 'no-referrer', signal: d ? d.signal : undefined }).then(function (y) { if (!y.ok) throw 0; return y.text(); }).then(function (t) {
      clearTimeout(zm);
      var j = JSON.parse(t), ic = j && j.icerik; if (!ic || typeof ic !== 'object' || t.length > 120000) return;
      var yeni = Object.keys(ic).length ? JSON.stringify(ic) : null;
      if (yeni !== kayit) { uygula(ic, dokundu || (window.pageYOffset || 0) > 40); kayit = yeni; }            /* panelde yeni yayın ya da geri alma: bu açılışta görünür; aynıysa sayfaya dokunulmaz */
      try {
        localStorage.removeItem(AD + '_s');                 /* eski sürümün anahtarı, artık okunmuyor */
        if (yeni) localStorage.setItem(AD, yeni); else localStorage.removeItem(AD);
      } catch (e) { /* depo kapalı */ }
    }).catch(function () { clearTimeout(zm); });
  }
  sor();
  window.addEventListener('pageshow', function (e) { if (e.persisted) sor(); });      /* Geri ile bellekten dönen sayfa */
})();
