/* KAHYON çatı sitesi · tema + "incinin yolculuğu" + örnek olay
   Logo ölçüleri burada YOK: inci, sayfadaki .yuva öğelerini ölçerek konumlanır.
   Logo değişince yalnız img/kahyon-logo.svg değişir ve sayfalar yeniden üretilir. */
(function () {
  'use strict';
  var d = document, h = d.documentElement, w = window;

  /* ---- Yolculuk ayarları (tek yer) ---- */
  var GIR = 0.56;      /* durak, ekran yüksekliğinin bu oranına gelince inci oturur */
  var TUT = 0.22;      /* oturduktan sonra bu kadar ekran boyu yerinde kalır */
  var EN_AZ = 0.3;     /* iki durak arası en kısa yol (ekran boyu), en çok 260 px */
  var EN_KISA = 0.1;   /* bir durakta en az bu kadar ekran boyu kalınır (sayfa sonu sıkışınca) */
  var CIKIS = 0.12;    /* duraktan oluğa yatay çıkış / oluktan durağa giriş süresi (ekran boyu) */
  var ANAHTAR = 'kahyon_site_tema', sonOda = '';

  h.classList.add('js');

  /* ---- Ekran boyu: açılıştaki değer dondurulur ----
     Telefonda çubuklar kaydırırken kapanınca ekran uzar; ona bağlı ölçüler (logo, boşluk, incinin yolu) büyümesin diye
     dokunmatikte yalnız genişlik değişince (telefon dönünce) yeniden okunur. Fareli ekranda pencere boyu değişince hemen uyar. */
  var dokunMq = w.matchMedia('(pointer: coarse)'), ekranG = 0, ekranY = 0, donduZ = 0;
  function ekranBoyu() {
    var g = w.innerWidth, y = w.innerHeight;
    if (!y) return ekranY;
    if (ekranY && g !== ekranG) donduZ = Date.now();   /* bazı telefonlar dönünce önce genişliği, hemen ardından yüksekliği bildirir */
    else if (ekranY && dokunMq.matches && Date.now() - donduZ > 700) return ekranY;
    ekranG = g;
    if (y !== ekranY) { ekranY = y; h.style.setProperty('--eh', (y / 100).toFixed(3) + 'px'); }
    return ekranY;
  }
  ekranBoyu();

  /* ---- Eski #çapa bağlantıları yeni sayfalarına gider (yalnız ana sayfada; okuma sayfalarının kendi çapaları var) ---- */
  (function () {
    if (!/(^|\/)(index\.html)?$/.test(location.pathname)) return;
    var c = location.hash.slice(1), o = 'https://kahyonofis.com.tr/' + (/^en/i.test(h.lang || '') ? 'en/' : '');   /* Kahyon Ofis kendi adresinde */
    var m = { bina: o + '#bina', sorun: o + '#sorun', akis: o + '#akis', once: o + '#once', sabah: o + '#sabah', herkes: o + '#herkes', digerleri: o + '#digerleri', model: o + 'cozumler.html#model', ornek: o + 'cozumler.html#ornek', sektorler: o + 'cozumler.html#sektorler', departmanlar: o + 'departmanlar.html', ekip: o + 'ekip.html', guven: o + 'ekip.html#guven', baslangic: o + 'ucretlendirme.html#baslangic', ucret: o + 'ucretlendirme.html#ucret', ogrenci: 'ogrenciler.html', ogrenciler: 'ogrenciler.html', ucretlendirme: o + 'ucretlendirme.html', cozumler: o + 'cozumler.html', sorular: o + 'sorular.html', sss: o + 'sorular.html' };
    if (c && Object.prototype.hasOwnProperty.call(m, c)) location.replace(m[c]);
  })();

  /* ---- Tema ---- */
  var koyuMq = w.matchMedia('(prefers-color-scheme: dark)');
  function kayitli() { try { var t = localStorage.getItem(ANAHTAR); return t === 'acik' || t === 'koyu' ? t : null; } catch (e) { return null; } }
  var oturumTema = null;   /* depolama kapalıysa seçim bu sayfada kalır */
  function temaUygula() {
    var t = kayitli() || oturumTema || (koyuMq.matches ? 'koyu' : 'acik');
    h.setAttribute('data-tema', t);
    var dg = d.getElementById('tema');
    if (dg) dg.setAttribute('aria-label', dg.getAttribute(t === 'koyu' ? 'data-acik' : 'data-koyu'));
    renkMeta();
  }
  /* tarayıcı çubuğu da odanın rengine bürünür (telefonda adres çubuğu) */
  function renkMeta() {
    var m = d.querySelector('meta[name="theme-color"]'), v = w.getComputedStyle(h).getPropertyValue(sonGece ? '--z-oyun' : sonOda ? '--z-' + sonOda : '--zemin').trim();
    if (m && v) m.setAttribute('content', v);
  }
  temaUygula();
  if (koyuMq.addEventListener) koyuMq.addEventListener('change', temaUygula);
  w.addEventListener('storage', temaUygula);

  /* ---- İnci ---- */
  var azMq = w.matchMedia('(prefers-reduced-motion: reduce)');
  var BOY = 120;   /* incinin sabit kutusu (px); boyu transform ölçeğiyle değişir, yerleşim yeniden hesaplanmaz */
  var inci, golge_, isik_, sonTr = '', sonOp = {}, top_, D = [], sahneler = [], vh = 0, vw = 0, raf = 0, acik = false, sonDolu = null;
  var solSerit = 10, sagSerit = 380, seritR = 7, bolumler = [], sayUst = 0, sayAlt = 0, adY = [], yapisik = null, giris = false, yakan = null, yandi = false, gece = null, sonGece = false;
  var sayim, kutular = [], n1, n2, adlar = [], adGor = [], sonA = -1, sonB = -1, sonC = -1;

  function sinir(v, a, b) { return v < a ? a : v > b ? b : v; }
  function yumusak(v) { v = sinir(v, 0, 1); return v * v * (3 - 2 * v); }

  function olc() {
    var yh = w.innerHeight, yw = h.clientWidth, s = w.pageYOffset, i, o;
    vh = ekranBoyu();   /* telefonda çubuk açılıp kapanınca yol sıçramaz */
    vw = yw;
    bolumler = sahneler.map(function (e) {
      var r = e.getBoundingClientRect(), g = e.nextElementSibling, alt = r.bottom + s;
      if (g && g.classList.contains('oyun')) { var gr = g.getBoundingClientRect(); alt = gr.top + s + gr.height / 2; gece = [gr.top + s, gr.bottom + s]; }   /* akşama dönen bölüm: önceki renk, üst kenar ekrandan çıkana kadar kalır */
      return { u: r.top + s, a: alt, ad: e.getAttribute('data-sahne') };
    });
    if (sayim) { var sr = sayim.getBoundingClientRect(); sayUst = sr.top + s; sayAlt = sr.bottom + s; adY = adlar.map(function (e) { return e.getBoundingClientRect().top + s; }); }
    if (!acik) return;
    var enCok = Math.max(0, h.scrollHeight - Math.max(vh, yh)), en = Math.min(EN_AZ * vh, 260);
    var oda = d.querySelector('.oda'), sol = oda ? oda.getBoundingClientRect().left : 24;
    /* oluk: içerik sütununun dışındaki boş kenar; inci yalnız burada yol alır */
    solSerit = sol - Math.min(sol / 2, 46);
    seritR = sinir(sol / 2 - 5, 6, 24);
    sagSerit = vw / 2 + Math.max(260, vw * 0.21);
    [].forEach.call(d.querySelectorAll('.acilis h1,.acilis .alt,.acilis .yollar a'), function (el) {   /* sağ oluk açılış yazısının dışında kalır */
      var kr = d.createRange(); kr.selectNodeContents(el);
      sagSerit = Math.max(sagSerit, kr.getBoundingClientRect().right + seritR + 10);
    });
    sagSerit = Math.min(vw - solSerit, sagSerit);
    var olay = d.querySelector('.olay'), or = olay ? olay.getBoundingClientRect() : null, ilkS = olay ? olay.previousElementSibling.getBoundingClientRect() : null;
    var ikiSutun = or && ilkS && or.left > ilkS.right;
    var ortaSerit = ikiSutun ? (ilkS.right + or.left) / 2 : vw - solSerit;   /* iki sütun arası boşluk; tek sütunda sağ kenar */
    if (ikiSutun) seritR = Math.max(6, Math.min(seritR, (or.left - ilkS.right) / 2 - 6));   /* iki sütun arasındaki olukta inci iki yana da değmez */
    function serit(ad, girer) { return ad === 'sag' ? sagSerit : ad === 'orta' ? (girer && !ikiSutun ? solSerit : ortaSerit) : ad === 'ara' ? (ikiSutun ? ortaSerit : solSerit) : solSerit; }
    var oncekiBolum = null, els = [].slice.call(d.querySelectorAll('.yuva'));
    /* oyun: ipin ucu ile logo geniş ekranda yan yana, telefonda alt alta; inci önce yukarıda olana uğrar */
    for (i = 1; i < els.length; i++) if (els[i].hasAttribute('data-sira') && els[i - 1].hasAttribute('data-sira') && els[i].getBoundingClientRect().top < els[i - 1].getBoundingClientRect().top) { o = els[i]; els[i] = els[i - 1]; els[i - 1] = o; }
    D = []; yakan = null;
    els.forEach(function (el) {
      var r = el.getBoundingClientRect();
      if (!r.width) return;
      var tut = parseFloat(el.getAttribute('data-tut')), bolum = el.closest('section'), bant = null;
      if (bolum && bolum !== oncekiBolum && oncekiBolum) {   /* bölümün ilk durağı: oluk değişimi yalnız iki bölüm arasındaki boş koridorda */
        var br = bolum.getBoundingClientRect(), pay = parseFloat(w.getComputedStyle(bolum).paddingTop) || 100;
        bant = [br.top + s - pay * 0.75, br.top + s + pay * 0.75];   /* oluk değişimi yalnız bu boş koridorda */
      }
      if (el.getAttribute('data-gir') === 'orta' && !ikiSutun && or) bant = [ilkS.bottom + s + 8, or.top + s - 8];   /* tek sütun: iki blok arasındaki boşlukta karşıya geçer */
      if (bolum) oncekiBolum = bolum;
      D.push({
        el: el, x: r.left + r.width / 2, y: r.top + r.height / 2 + s, r: r.width / 2, tut: (isNaN(tut) ? TUT : tut) * vh,
        g: parseFloat(el.getAttribute('data-g')) || 0, isik: parseFloat(el.getAttribute('data-isik')) || 0,
        cx: serit(el.getAttribute('data-cik')), gx: serit(el.getAttribute('data-gir'), 1), bant: bant,
        v: parseFloat(el.getAttribute('data-var')) || GIR, en: (parseFloat(el.getAttribute('data-en')) || 0) * vh || en, sira: el.hasAttribute('data-sira'),
        erir: el.hasAttribute('data-erir'), ust: el.hasAttribute('data-ust') ? r.width * 0.9 : 0
      });
      if (el.hasAttribute('data-yak')) yakan = D[D.length - 1];
    });
    for (i = 0; i < D.length; i++) {
      o = D[i];
      o.b = i ? Math.max(o.y - o.v * vh, D[i - 1].a + o.en) : -1e9;   /* varış */
      o.a = i ? o.b + o.tut : 0;                                     /* ayrılış */
    }
    /* sayfa sonu: son durağa mutlaka varılır */
    for (i = D.length - 1; i > 0; i--) {
      o = D[i];
      var tavan = i === D.length - 1 ? enCok : D[i + 1].b - D[i + 1].en;
      if (o.a > tavan) o.a = tavan;
      if (o.b > o.a - EN_KISA * vh) o.b = o.a - EN_KISA * vh;
    }
    /* oyuna giden bağlantı, incinin ipin ucuna konduğu yerde durur: sayfa oraya varınca fener yanar */
    if (yakan) { var oy = yakan.el.closest('.oyun'); oy.style.scrollMarginTop = Math.round(oy.getBoundingClientRect().top + s - yakan.b - 12) + 'px'; }
  }

  function ciz() {
    raf = 0;
    if (!acik || !D.length) return;
    var s = w.pageYOffset, n = D.length, i = 0;
    while (i < n - 1 && s >= D[i + 1].b) i++;
    odaBak(s); olayCiz(s);
    var A = D[i], p = { x: A.x, y: A.y - s, r: A.r }, x = p.x, y = p.y, r = p.r, g = A.g, hv = 0, ac = 0, dolu = A, isik = A.isik, op = A.erir ? 0 : 1, satir = true;
    if (i < n - 1 && s > A.a) {
      var B = D[i + 1], q = { x: B.x, y: B.y - s, r: B.r }, L = B.b - A.a, t = sinir((s - A.a) / L, 0, 1);
      var t1 = Math.min(0.2, CIKIS * vh / L), t3 = t1, u, v;
      var xa = A.cx, xb = B.gx;
      if (A.sira && B.sira) {   /* suyun üstündeki uzun yanal yol: her parça boyu kadar sürer, inci hep aynı hızla gider */
        var y1 = Math.abs(xa - p.x), y3 = Math.abs(q.x - xb), top = y1 + y3 + Math.abs(q.y - p.y);
        t1 = sinir(y1 / top, 0.15, 0.6); t3 = sinir(y3 / top, 0.15, 0.6);
      }
      var rs = sinir(Math.max(p.r, q.r), 6, seritR);
      if (t < t1) {                       /* 1 · duraktan oluğa: kendi satırında yana kayar */
        u = yumusak(t / t1);
        var uk = A.erir ? yumusak((u - 0.22) / 0.78) : u;
        x = p.x + (xa - p.x) * (A.ust ? yumusak((u - 0.35) / 0.65) : uk); y = p.y - A.ust * yumusak(u / 0.35); r = p.r + (rs - p.r) * uk;
        isik = A.isik * (1 - u); g = A.g + (1 - A.g) * u; op = A.erir ? yumusak(u / 0.2) : 1;
      } else if (t > 1 - t3) {            /* 3 · oluktan durağa: hedefin satırında yana kayar */
        u = yumusak((t - 1 + t3) / t3);
        var ug = B.erir ? yumusak(u / 0.78) : u;
        x = xb + (q.x - xb) * (B.ust ? yumusak(u / 0.65) : ug); y = q.y - B.ust * (1 - yumusak((u - 0.65) / 0.35)); r = rs + (q.r - rs) * ug;
        isik = B.isik * u; g = 1 + (B.g - 1) * u; op = B.erir ? 1 - yumusak((u - 0.8) / 0.2) : 1;
      } else {                            /* 2 · olukta aşağı iner */
        v = (t - t1) / (1 - t1 - t3); satir = false; op = 1;
        var ya = p.y - A.ust, yb = q.y - B.ust, dy = yb - ya, k = Math.min(1, 0.8 * vh / Math.max(1, Math.abs(dy)));
        y = ya + dy * (v + (yumusak(v) - v) * k);
        x = xa; r = rs; y = sinir(y, r + 2, vh - r - 2); isik = 0; g = 1;
        if (xa !== xb) x = B.bant ? xa + (xb - xa) * yumusak((y + s - B.bant[0]) / (B.bant[1] - B.bant[0])) : xb;
      }
      hv = Math.sin(Math.PI * t);
      ac = ((x - p.x) + (y - p.y) * 0.5) / Math.max(10, r) * 57.3;
      /* eriyen durakta (mühür) logonun kendi noktası, inci solarken belirir; öbür her anda yuvalar boştur */
      dolu = (t > 1 - t3 && B.erir && u > 0.88) ? B : (t < t1 && A.erir && u < 0.1) ? A : null;
    }
    if (yakan && (s >= yakan.b - 1) !== yandi) { yandi = !yandi; yakan.el.closest('.oyun').classList.toggle('yandi', yandi); }   /* inci ipin ucuna konunca fener yanar */
    var st = inci.style;
    /* durakta ve yana kayarken inci sayfaya yapışıktır: sayfayla birlikte kayar, yuvasından düşmez */
    if (giris) satir = false;   /* giriş canlandırması sağdan gelir; sayfaya yapışık olsa yatay taşma yapar */
    if (satir !== yapisik) { inci.classList.toggle('yapisik', satir); yapisik = satir; }
    if (satir) y += s;
    var tr = 'translate3d(' + (x - r).toFixed(2) + 'px,' + (y - r).toFixed(2) + 'px,0) scale(' + (2 * r / BOY).toFixed(4) + ')';
    if (tr !== sonTr) { st.transform = tr; if (!sonTr) inci.classList.add('hazir'); sonTr = tr; }   /* ilk konum yazılınca görünür */
    opak('inci', inci, op); opak('g', top_, g); opak('h', golge_, hv); opak('isik', isik_, isik);
    var donus = ac ? 'rotate(' + ac.toFixed(1) + 'deg)' : '';
    if (donus !== sonOp.donus) { top_.style.transform = donus; sonOp.donus = donus; }
    if ((isik > 0.02) !== sonOp.isikli) { sonOp.isikli = isik > 0.02; inci.classList.toggle('isikli', sonOp.isikli); }
    if (dolu !== sonDolu) {
      if (sonDolu) sonDolu.el.classList.remove('dolu');
      if (dolu) dolu.el.classList.add('dolu');
      sonDolu = dolu;
    }
  }
  if (location.hostname === '127.0.0.1') w.kahyonDuraklar = function () { return D.map(function (o) { return [Math.round(o.b), Math.round(o.a)]; }); };
  /* opaklık yalnız değişince yazılır; ayrı katmanlar olduğu için yeniden boyama gerekmez */
  function opak(ad, el, v) { var s = v.toFixed(2); if (sonOp[ad] !== s) { el.style.opacity = s; sonOp[ad] = s; } }
  function iste() { if (!raf) raf = w.requestAnimationFrame(ciz); }
  function yenile() { olc(); iste(); }

  /* ---- Sahne rengi: ekranın ortasındaki bölüm ---- */
  function odaBak(s) {
    var oda = '', j, orta = s + vh * 0.5;
    for (j = 0; j < bolumler.length; j++) if (bolumler[j].u < orta && bolumler[j].a > orta) oda = bolumler[j].ad;
    var gc = !!gece && gece[0] < orta && gece[1] > orta;
    if (gc !== sonGece) { sonGece = gc; renkMeta(); }
    if (oda !== sonOda) { if (oda) h.setAttribute('data-oda', oda); else h.removeAttribute('data-oda'); sonOda = oda; renkMeta(); }
  }

  /* ---- Örnek olay: kaydırmayla sayılır (22 koli → depo 20 sayar → 2 fark) ---- */
  function olayCiz(s) {
    if (!sayim) return;
    var ust = sayUst - s, j;
    if (ust > vh * 1.6 || sayAlt - s < -vh * 1.2) return;
    var p = sinir((vh * 0.9 - ust) / (vh * 0.5), 0, 1);
    var a = Math.round(sinir(p / 0.38, 0, 1) * 22), b = Math.round(sinir((p - 0.42) / 0.34, 0, 1) * 20), c = p > 0.84 ? 1 : 0;
    if (a !== sonA || b !== sonB || c !== sonC) {
      for (j = 0; j < kutular.length; j++) { var sn = j >= a ? 'k0' : (j < b || (c && j >= 20) ? '' : 'k1'); if (kutular[j].className !== sn) kutular[j].className = sn; }
      if (a !== sonA) n1.textContent = a; if (b !== sonB) n2.textContent = b;
      sayim.classList.toggle('a-var', a > 0); sayim.classList.toggle('b-var', p > 0.42); sayim.classList.toggle('c-var', !!c);
      sonA = a; sonB = b; sonC = c;
    }
    for (j = 0; j < adlar.length; j++) { var gr = adY[j] - s < vh * 0.88; if (gr !== adGor[j]) { adGor[j] = gr; adlar[j].classList.toggle('gor', gr); } }
  }
  function olaySon() {
    if (!sayim) return;
    for (var j = 0; j < kutular.length; j++) kutular[j].className = '';
    n1.textContent = '22'; n2.textContent = '20';
    sonA = sonB = sonC = -1;
  }

  function hareketAyarla() {
    acik = !azMq.matches && !!inci;   /* yuvası olmayan sayfada (okuma sayfaları) inci ve hareket yoktur */
    h.classList.toggle('hareket', acik);
    if (!acik) {
      if (sonDolu) { sonDolu.el.classList.remove('dolu'); sonDolu = null; }
      olaySon(); olc(); odaBak(w.pageYOffset);
      return;
    }
    yenile();
  }

  function kur() {
    var dg = d.getElementById('tema');
    if (dg) dg.addEventListener('click', function () {
      var yeni = h.getAttribute('data-tema') === 'koyu' ? 'acik' : 'koyu';
      try { localStorage.setItem(ANAHTAR, yeni); } catch (e) { }
      oturumTema = yeni;
      h.classList.add('tema-gecis');
      temaUygula();
      w.requestAnimationFrame(function () { w.requestAnimationFrame(function () { h.classList.remove('tema-gecis'); }); });
    });
    temaUygula();

    sahneler = [].slice.call(d.querySelectorAll('[data-sahne]'));
    sayim = d.querySelector('.sayim');
    if (sayim) {
      kutular = [].slice.call(sayim.querySelectorAll('.koliler i'));
      n1 = sayim.querySelector('.n1'); n2 = sayim.querySelector('.n2');
      adlar = [].slice.call(d.querySelectorAll('.olay .ad'));
      if (!n1 || !n2) sayim = null;
    }
    if (d.querySelector('.yuva')) {   /* yuvası olmayan sayfada (okuma sayfaları) inci hiç oluşmaz */
      inci = d.createElement('div');
      inci.className = 'inci';
      inci.setAttribute('aria-hidden', 'true');
      inci.innerHTML = '<em></em><u></u><b><i></i></b>';
      isik_ = inci.childNodes[0]; golge_ = inci.childNodes[1]; top_ = inci.childNodes[2].firstChild;
      d.body.appendChild(inci);
    }
    sahneler.forEach(function (e) {   /* sahne zemini: sabit katman, yalnız opaklığı değişir */
      var z = d.createElement('div'); z.className = 'zemin'; z.setAttribute('data-z', e.getAttribute('data-sahne')); z.setAttribute('aria-hidden', 'true'); d.body.appendChild(z);
    });
    if (inci && w.pageYOffset < 8 && !azMq.matches) {
      h.classList.add('giris'); giris = true;
      w.setTimeout(function () { h.classList.remove('giris'); giris = false; yenile(); }, 1400);
    }

    var gol = d.querySelector('.gol');   /* fenerin titremesi yalnız göl ekrandayken çalışır; yanık parça önceden hazırlanır ki takılmasın */
    if (gol && w.IntersectionObserver) new IntersectionObserver(function (l) {
      var g = l[l.length - 1].isIntersecting, yn = gol.querySelector('.yanik');
      gol.parentNode.classList.toggle('ekranda', g);
      if (g && yn && yn.decode) yn.decode().catch(function () { });
    }, { rootMargin: '50% 0px' }).observe(gol);

    hareketAyarla();
    if (azMq.addEventListener) azMq.addEventListener('change', hareketAyarla);
    w.addEventListener('scroll', function () { if (acik) iste(); else odaBak(w.pageYOffset); }, { passive: true });
    w.addEventListener('resize', yenile);
    w.addEventListener('orientationchange', yenile);
    w.addEventListener('load', function () {
      yenile();
      var oy = location.hash === '#meger-bendim' && acik && yakan ? yakan.el.closest('.oyun') : null;   /* adresle doğrudan gelen de aynı yerde durur */
      if (oy && Math.abs(oy.getBoundingClientRect().top) < vh * 0.6) w.scrollTo({ top: yakan.b + 12, behavior: 'auto' });
    });
    w.addEventListener('pageshow', function () { temaUygula(); yenile(); });
    w.addEventListener('beforeprint', function () { h.classList.remove('hareket'); olaySon(); h.setAttribute('data-tema', 'acik'); });
    w.addEventListener('afterprint', function () { temaUygula(); hareketAyarla(); });
    if (d.fonts && d.fonts.ready) d.fonts.ready.then(yenile);
    if (w.ResizeObserver) new ResizeObserver(yenile).observe(d.body);
  }
  /* ---- Yukarı çık oku (bütün sayfalarda) ----
     Telefonda, tablette ve dar pencerede aşağı okurken gizlenir (kenar boşluğu düğmeye yetmiyor, yazıyı örtmesin), yukarı kaydırınca görünür; altbilgide yerini sabit düğmeye bırakır. */
  function okKur() {
    var en = /^en/i.test(h.lang || ''), ad = en ? 'Back to top' : 'Yukarı çık', ayak = d.querySelector('.alt-bilgi');
    var CIZIM = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 19V5M6 11l6-6 6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
    function cik() {
      w.scrollTo({ top: 0, behavior: azMq.matches ? 'auto' : 'smooth' });
      var ust = d.querySelector('.ad-yazi'); if (ust) ust.focus({ preventScroll: true });
    }
    var ok = d.createElement('button'); ok.type = 'button'; ok.className = 'yukari'; ok.setAttribute('aria-label', ad); ok.title = ad; ok.innerHTML = CIZIM;
    ok.addEventListener('click', cik); d.body.appendChild(ok);
    if (ayak) {
      var alt = d.createElement('button'); alt.type = 'button'; alt.className = 'yukari-alt'; alt.innerHTML = CIZIM; alt.appendChild(d.createTextNode(ad));
      alt.addEventListener('click', cik); ayak.insertBefore(alt, ayak.firstChild);
    }
    var son = w.pageYOffset, asagi = true, gor = null, bek = 0;
    function bak() {
      bek = 0;
      var y = w.pageYOffset; if (y > son + 2) asagi = true; else if (y < son - 2) asagi = false; son = y;
      var g = y > ekranY * 0.9 && !(ayak && ayak.getBoundingClientRect().top < w.innerHeight - 24) && (w.innerWidth >= 1300 || !asagi);
      if (g !== gor) { gor = g; ok.classList.toggle('gorunur', g); }
    }
    function ist() { if (!bek) bek = w.requestAnimationFrame(bak); }
    w.addEventListener('scroll', ist, { passive: true }); w.addEventListener('resize', ist); bak();
  }

  function basla() { kur(); okKur(); }
  if (d.readyState === 'loading') d.addEventListener('DOMContentLoaded', basla); else basla();
})();

/* ---------- Göl ışıkları ve şaşkın adam (02.01.2027) ----------
   Kıyı: göl resmi (ışıklar yanık) yerinde durur; üstüne ışıksız çizimden kesilmiş parçalar konur (saydamsız duvar + altında dar şeritler).
   Parçalar resmi hazır olunca ve göl ekranda değilken devreye girer; resim geç gelirse ya da hiç gelmezse kıyı yanık kalır, gözün önünde kararma olmaz.
   Adam: ışıklar yanıkken ve logo görünürken, her yanışta bir kez şaşırır. */
(function (w, d) {
  'use strict';
  function basla() {
    var h = d.documentElement, oy = d.querySelector('.oyun'), gol = oy && oy.querySelector('.gol'), yn = gol && gol.querySelector('.yanik'), logo = oy && oy.querySelector('.oyunlogo');
    if (!yn || !w.IntersectionObserver || !w.MutationObserver || !w.matchMedia || !w.Promise) return;
    var kok = yn.getAttribute('src').replace(/[^\/]*$/, '');   /* img/ (İngilizce sayfada ../img/) */
    var dikMq = w.matchMedia('(max-width:899px) and (orientation:portrait)');
    var golde = null, logoda = false, yakin = false, yandi = oy.classList.contains('yandi'), kaplar = {}, sKur = false, kareler = null, oynadi = false;
    /* dosya, resmin eni, boyu, çerçevenin geniş resimdeki yeri (sol, üst, en, boy), şeritler: [yer, en, resimdeki x, resimdeki y, gecikme sn] yakından uzağa, duvar: [yer, en, resimdeki x, resimdeki y] */
    var KIYI = {
      yat: ['oyun-kiyi.webp',2888,1010,0,0,2880,1359,[[1720,296,0,338,.25],[1539,245,300,338,.309],[1387,216,549,338,.359],[1952,266,769,338,.36],[2154,193,1039,338,.405],[1175,276,1236,338,.461],[2283,190,1516,338,.468],[971,268,1710,338,.535],[2409,323,1982,338,.558],[725,310,2309,338,.64],[2668,216,2623,338,.68],[468,321,0,676,.757],[236,296,325,676,.876],[-4,304,625,676,1]],[-4,2888,0,0]],
      dik: ['oyun-kiyi-dik.webp',1088,1010,1360,60,1080,1240,[[1720,296,0,338,.25],[1539,245,300,338,.414],[1387,216,549,338,.553],[1952,266,769,338,.554],[2154,193,0,676,.68],[1356,95,197,676,.798],[2283,161,296,676,.855],[2409,35,461,676,1]],[1356,1088,0,0]]
    }, UST = 236, BOY = 334;
    /* dosya, resmin eni, boyu, logodaki yer (x, y, en, boy; 1024 ölçüsünde), kare eni, boyu, kareler: [resimdeki x, y, başlangıç sn, süre sn] */
    var SASKIN = ['meger-bendim-saskin.webp', 816, 390, 362, 0, 272, 390, 136, 195, [[0,0,0,.05],[136,0,.05,.05],[272,0,.1,.05],[408,0,.15,.06],[544,0,.21,.08],[680,0,.29,.06],[0,195,.35,.05],[136,195,.4,.05],[272,195,.45,.06],[408,195,.51,1.04],[544,195,1.55,.06],[680,195,1.61,.06]]];

    function hazirla(im) { return im.decode ? im.decode() : new Promise(function (tamam, olmadi) { im.onload = tamam; im.onerror = olmadi; }); }
    function yuzde(a, b) { return (b ? a / b * 100 : 0).toFixed(4) + '%'; }
    function hareketli() { return h.classList.contains('hareket'); }

    function kiyiKur(ad) {   /* şeritlerin resmi gelip açılınca şeritler sayfaya konur */
      if (kaplar[ad]) return;
      var k = KIYI[ad], im = new Image(), kap = kaplar[ad] = d.createElement('div');
      kap.className = 'kiyi ' + ad; kap.setAttribute('aria-hidden', 'true'); im.src = kok + k[0];
      hazirla(im).then(function () {
        k[7].concat([k[8]]).forEach(function (p, n) {   /* önce şeritler (yakından uzağa), en üste duvar */
          var i = d.createElement('i'), s = i.style;
          s.left = yuzde(p[0] - k[3], k[5]); s.top = yuzde(UST - k[4], k[6]); s.width = yuzde(p[1], k[5]); s.height = yuzde(BOY, k[6]);
          s.backgroundImage = 'url("' + im.src + '")'; s.backgroundSize = yuzde(k[1], p[1]) + ' ' + yuzde(k[2], BOY);
          s.backgroundPosition = yuzde(p[2], k[1] - p[1]) + ' ' + yuzde(p[3], k[2] - BOY);
          if (n < k[7].length) s.setProperty('--t', p[4] + 's'); else i.className = 'duvar';
          kap.appendChild(i);
        });
        gol.insertBefore(kap, yn); kap.hazir = true; dene();
      }).catch(function () { /* resim gelmedi: kıyı yanık kalır */ });
    }
    function dene() {   /* hazır parçalar yalnız göl ekranda değilken (ya da ışıklar zaten yanıkken) devreye girer; telefon çevrilince öbür düzen hemen girer */
      var ad, biri = false;
      for (ad in kaplar) if (kaplar[ad].acik) biri = true;
      for (ad in kaplar) if (kaplar[ad].hazir && !kaplar[ad].acik && (golde === false || yandi || biri)) { kaplar[ad].acik = true; kaplar[ad].classList.add('acik'); }
    }

    function saskinKur() {
      if (!logo || sKur || !logo.animate) return;
      sKur = true; var im = new Image(); im.src = kok + SASKIN[0];
      hazirla(im).then(function () {
        var NS = 'http://www.w3.org/2000/svg', g = d.createElementNS(NS, 'g');
        g.setAttribute('class', 'saskin'); g.setAttribute('aria-hidden', 'true');
        SASKIN[9].forEach(function (k) {
          var s = d.createElementNS(NS, 'svg'), r = d.createElementNS(NS, 'image');
          s.setAttribute('x', SASKIN[3]); s.setAttribute('y', SASKIN[4]); s.setAttribute('width', SASKIN[5]); s.setAttribute('height', SASKIN[6]);
          s.setAttribute('viewBox', k[0] + ' ' + k[1] + ' ' + SASKIN[7] + ' ' + SASKIN[8]);
          r.setAttribute('href', im.src); r.setAttribute('width', SASKIN[1]); r.setAttribute('height', SASKIN[2]);
          s.appendChild(r); g.appendChild(s);
        });
        (logo.querySelector('g') || logo).appendChild(g);
        kareler = SASKIN[9].map(function (k, n) {   /* her kare kendi sırasında, kendi süresi kadar görünür; hareketler şimdiden kurulur ki başlatmak sayfaya yük olmasın */
          var a = g.childNodes[n].animate([{ opacity: 1 }, { opacity: 1 }], { delay: 260 + k[2] * 1000, duration: k[3] * 1000 });
          a.cancel(); return a;
        });
        sasir(0);
      }).catch(function () { /* resim gelmedi: adam şaşırmaz, logo aynen kalır */ });
    }
    function sasir(yeniYandi) {   /* ışıklar yanıkken ve logo görünürken, her yanışta bir kez */
      if (!kareler || oynadi || !yandi || !logoda || !hareketli()) return;
      oynadi = true; kareler.forEach(function (a) { a.play(); if (!yeniYandi) a.currentTime = 110; });   /* logo sonradan göründüyse 0,15 sn'de başlar */
    }
    function sus() { oynadi = false; if (kareler) kareler.forEach(function (a) { a.cancel(); }); }

    function yukle() { if (yakin && hareketli()) { kiyiKur(dikMq.matches ? 'dik' : 'yat'); saskinKur(); } }
    new IntersectionObserver(function (l) { if (l[l.length - 1].isIntersecting) { yakin = true; yukle(); } }, { rootMargin: '300% 0px' }).observe(gol);   /* göle üç ekran kala resimler istenir */
    new IntersectionObserver(function (l) { golde = l[l.length - 1].isIntersecting; dene(); }).observe(gol);
    if (logo) new IntersectionObserver(function (l) { logoda = l[l.length - 1].intersectionRatio >= 0.59; sasir(0); }, { threshold: 0.6 }).observe(logo);   /* logonun en az beşte üçü görünürken */
    new MutationObserver(function () {   /* .yandi'yi kahyon.js koyar ve kaldırır; burada yalnız izlenir */
      var y = oy.classList.contains('yandi');
      if (y === yandi) return;
      yandi = y;
      if (y) { dene(); w.setTimeout(function () { sasir(1); }, 140); }   /* fenerin yandığı kareye iş eklenmez: adam 0,14 + 0,26 = 0,4 sn sonra irkilir */
      else sus();
    }).observe(oy, { attributes: true, attributeFilter: ['class'] });
    new MutationObserver(function () { if (hareketli()) yukle(); else sus(); }).observe(h, { attributes: true, attributeFilter: ['class'] });   /* hareket sonradan açılırsa ya da kapanırsa */
    if (dikMq.addEventListener) dikMq.addEventListener('change', yukle);
  }
  if (d.readyState === 'loading') d.addEventListener('DOMContentLoaded', basla); else basla();
})(window, document);

/* ---------- Geri gelince kaldığı yer (02.01.2027) ----------
   Başka sayfaya gidip geri dönen kişi sayfayı bıraktığı yerde, açtığı bölümleri açık bulur. Çoğu tarayıcı bunu kendisi yapar; sayfa bellekten atıldıysa burası yapar.
   Yalnız bu sekmenin geçmiş kaydına iki küçük bilgi yazılır: kaydırma yeri ve açık bölümlerin sırası. Sunucuya bir şey gitmez. */
(function (w, d) {
  'use strict';
  var H = w.history, P = w.performance, tur = (P && P.getEntriesByType && P.getEntriesByType('navigation')[0] || {}).type;
  if (!H || !H.replaceState) return;
  function kartlar() { return [].slice.call(d.querySelectorAll('main .sk, main details')); }
  function acik(x) { return x.tagName === 'DETAILS' ? x.open : x.classList.contains('acik'); }
  function yaz() {
    try { H.replaceState(Object.assign({}, H.state, { kaldi: { y: Math.round(w.scrollY), a: kartlar().map(function (x) { return acik(x) ? 1 : 0; }).join('') } }), ''); } catch (e) { /* yok say */ }
  }
  w.addEventListener('pagehide', yaz);
  d.addEventListener('visibilitychange', function () { if (d.visibilityState === 'hidden') yaz(); });
  /* Yenilemede tarayıcı yalnız daha önce yazılmış kaydı geri verir; bu yüzden kaydırma ve dokunma durunca da yazılır. */
  var bekleyen = 0, surer = false;
  function sonraYaz() { if (surer) return; w.clearTimeout(bekleyen); bekleyen = w.setTimeout(yaz, 400); }
  w.addEventListener('scroll', sonraYaz, { passive: true });
  d.addEventListener('click', sonraYaz, { passive: true });
  var k = (tur === 'back_forward' || tur === 'reload') && H.state && H.state.kaldi;      // telefon arka plandaki sekmeyi bellekten atınca dönüşte sayfayı yeniler
  if (!k || typeof k.y !== 'number') return;
  surer = true; w.setTimeout(function () { surer = false; }, 4700);
  var bas = Date.now(), dur = false, acildi = !/1/.test(k.a || '');
  ['wheel', 'touchstart', 'keydown', 'mousedown'].forEach(function (o) { w.addEventListener(o, function () { dur = true; surer = false; }, { passive: true, once: true }); });
  function koy() {
    if (dur) return;
    var L = kartlar();
    if (!acildi && L.length === k.a.length && d.readyState !== 'loading') {
      acildi = true;
      L.forEach(function (x, i) { if (k.a.charAt(i) !== '1' || acik(x)) return; if (x.tagName === 'DETAILS') x.open = true; else { var b = x.querySelector('button[aria-expanded]'); if (b) b.click(); } });
    }
    var en = d.documentElement.scrollHeight - w.innerHeight, y = Math.min(k.y, en);
    if (Math.abs(w.scrollY - y) > 1) w.scrollTo({ top: y, behavior: 'instant' });
    if (Date.now() - bas < (d.readyState === 'complete' ? 700 : 4000)) w.setTimeout(koy, 60); else surer = false;      // geç gelen yazı ve resim sayfayı uzatabilir
  }
  /* defer betik 'interactive' anında koşar: soruları karta çeviren betik daha çalışmamıştır, o yüzden beklenir */
  if (d.readyState === 'complete') koy(); else d.addEventListener('DOMContentLoaded', koy);
})(window, document);
