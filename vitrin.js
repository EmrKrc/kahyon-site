/* Kahyon vitrin · ortak betik: bölüm ayracı, görünme, üst menü, başa dön, konum kuralı. Her sayfada yüklenir. */
(function(){
  function el(t,c,h){var e=document.createElement(t);if(c)e.className=c;if(h!=null)e.innerHTML=h;return e;}
  function ik(ad){return '<svg class="ik" aria-hidden="true"><use href="#s-'+ad+'"/></svg>';}
  function kac(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;');}
  var azHareket=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  /* Kaydırma yardımcısı (13.12): dokunmatik yüzey ya da parmakla sayfa hâlâ kayarken tarayıcı kendi "yumuşak kaydırma"sını iptal ediyordu;
     düğme ilk basışta çalışmıyor gibi görünüyordu. Önce süren kayma bir karede durdurulur, sonra kaydırma kare kare yapılır (her basış kesin işler). */
  function kay(y,yumusak){
    var h=document.documentElement, b=h.style.scrollBehavior;
    h.style.scrollBehavior='auto'; h.style.overflow='hidden';
    requestAnimationFrame(function(){
      h.style.overflow='';
      var bas=window.scrollY, fark=y-bas, sure=(!yumusak||azHareket)?0:Math.min(600,Math.max(260,Math.abs(fark)*0.25)), t0=performance.now(), dur=false;
      function kes(){ dur=true; }
      window.addEventListener('wheel',kes,{passive:true,once:true}); window.addEventListener('touchstart',kes,{passive:true,once:true});
      function adim(an){
        if(dur){ h.style.scrollBehavior=b; return; }
        var o=sure?Math.min(1,(an-t0)/sure):1, e=o<.5?4*o*o*o:1-Math.pow(-2*o+2,3)/2;
        window.scrollTo(0,Math.round(bas+fark*e));
        if(o<1) requestAnimationFrame(adim); else { h.style.scrollBehavior=b; window.removeEventListener('wheel',kes); window.removeEventListener('touchstart',kes); }
      }
      requestAnimationFrame(adim);
    });
  }
  window.__kay=kay;
  function oklar(kap,sec){ /* sekme düğmelerinde sağ ve sol ok tuşu; Home ilk, End son sekme */
    kap.addEventListener('keydown',function(e){
      if(e.key!=='ArrowRight'&&e.key!=='ArrowLeft'&&e.key!=='Home'&&e.key!=='End')return;
      var d=[].slice.call(kap.querySelectorAll('[role=tab]')), i=d.indexOf(document.activeElement); if(i<0)return;
      e.preventDefault(); i=e.key==='Home'?0:e.key==='End'?d.length-1:(i+(e.key==='ArrowRight'?1:d.length-1))%d.length; sec(i); kap.querySelectorAll('[role=tab]')[i].focus();
    });
  }

  /* Satır hizalı kart ızgarası: kartlar satır satır dizilir (01 02 03 / 04 05 06); alt-ızgara (subgrid) aynı satırdaki
     kartların başlık ve cevap boylarını eşit tutar. Son satırda tek kart kalmasın diye gerekirse sütun azaltılır. */
  function orgu(kap,gap,esit){
    var L=kap.children.length, bekliyor=false;
    function diz(){
      kap.style.gridTemplateColumns='';
      var m=getComputedStyle(kap).gridTemplateColumns.split(' ').filter(function(x){return x&&x!=='none';}).length||1;
      var c=Math.min(m,Math.max(1,L));
      if(c===m&&m>2&&L%m===1){ for(var k=m-1;k>=2;k--){ if(L%k!==1&&Math.ceil(L/k)-Math.ceil(L/m)<=1){c=k;break;} } }
      if(c!==m) kap.style.gridTemplateColumns='repeat('+c+',minmax(0,1fr))';
    }
    /* Kartlar üstten hizalıdır (açılan kart komşusunu uzatmaz); aynı satırdaki kartların başlık/sorun parçaları eşit boyda olsun diye
       en yüksek olana yükseltilir. Önce hepsi sıfırlanır, sonra tek seferde ölçülür, sonra tek seferde yazılır (düzen zorlaması tek kez). */
    function esitle(){
      if(!esit||!esit.length) return;
      var h=[]; [].forEach.call(kap.children,function(k){ if(k.hidden) return; esit.forEach(function(q){ var e=k.querySelector(q); if(e) h.push({e:e,q:q,k:k}); }); });
      h.forEach(function(x){ x.e.style.minHeight=''; });
      h.forEach(function(x){ x.t=x.k.offsetTop; x.h=x.e.getBoundingClientRect().height; });
      var en={}; h.forEach(function(x){ var a=x.q+'|'+x.t; if(!(en[a]>=x.h)) en[a]=x.h; });
      h.forEach(function(x){ x.e.style.minHeight=Math.ceil(en[x.q+'|'+x.t])+'px'; });
    }
    function yenile(){ if(bekliyor) return; bekliyor=true; requestAnimationFrame(function(){ bekliyor=false; diz(); esitle(); }); }
    diz(); esitle(); var sonW=kap.clientWidth;
    /* yalnız genişlik değişince yeniden hesaplanır: ızgaranın kendi yükseklik değişimi ikinci bir düzen hesabını tetiklemesin */
    var bekle=function(){ if(kap.clientWidth===sonW) return; sonW=kap.clientWidth; yenile(); };
    if(window.ResizeObserver) new ResizeObserver(bekle).observe(kap); else window.addEventListener('resize',bekle);
    if(document.fonts&&document.fonts.ready) document.fonts.ready.then(yenile);
    window.addEventListener('load',yenile);
    return yenile;
  }
  /* Açılır kart: tek ortak anahtar (sorular .sk/.acik, departmanlar .d/.genis). Açılıp kapanma yumuşaklığı CSS'te (grid-template-rows geçişi). */
  function ac(k,v){
    k.classList.toggle(k.classList.contains('sk')?'acik':'genis',v);
    var b=k.querySelector('button'); if(b) b.setAttribute('aria-expanded',v?'true':'false');
  }
  function acikMi(k){ return k.classList.contains('acik')||k.classList.contains('genis'); }

  /* dil: sayfanın <html lang> değeri 'en' ise İngilizce metin; aynı betik iki dili destekler (veri tabloları en/veri-*.js içinde) */
  var EN=document.documentElement.lang==='en';
  function t(tr,en){return EN&&en!=null?en:tr;}
  window.KV={el:el,ik:ik,kac:kac,oklar:oklar,az:azHareket,orgu:orgu,ac:ac,acikMi:acikMi,en:EN,t:t,L:window.KV_EN||{}};

  /* bölüm ayraçları: düz çizgi (insan ekip) · mühür · noktalı çizgi (dijital ekip) */
  var MUHUR='<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="22" fill="#1E8A68"/><path d="M24 9.5 A14.5 14.5 0 0 0 24 38.5" fill="none" stroke="#FFFFFF" stroke-width="2.6" stroke-linecap="round"/><g fill="#CDEFE2"><circle class="lg-n" style="--i:0" cx="29.6" cy="10.6" r="1.7"/><circle class="lg-n" style="--i:1" cx="34.6" cy="13.8" r="1.7"/><circle class="lg-n" style="--i:2" cx="37.8" cy="18.7" r="1.7"/><circle class="lg-n" style="--i:4" cx="37.8" cy="29.3" r="1.7"/><circle class="lg-n" style="--i:5" cx="34.6" cy="34.2" r="1.7"/><circle class="lg-n" style="--i:6" cx="29.6" cy="37.4" r="1.7"/></g><circle class="lg-hale" style="--i:3" cx="38.5" cy="24" r="2.7" fill="none" stroke="#CDEFE2" stroke-width="1.2"/><circle class="lg-ak" style="--i:3" cx="38.5" cy="24" r="2.7" fill="#FFFFFF" stroke="#14664D" stroke-width="1.1"/><path d="M19.5 16 V32 M21 24.5 L28.5 16 M23.5 22.5 L29 32" fill="none" stroke="#FFFFFF" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  [].forEach.call(document.querySelectorAll('main section:not(.acilis)'),function(b){
    var a=el('div','ayrac',MUHUR); a.setAttribute('aria-hidden','true'); b.insertBefore(a,b.firstChild);
  });

  /* kaydırınca görünme */
  var gorler=document.querySelectorAll('.gor,.ayrac');
  if('IntersectionObserver' in window && !azHareket){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('acik');io.unobserve(e.target);}});},{rootMargin:'0px 0px -6% 0px',threshold:.06});
    [].forEach.call(gorler,function(g){io.observe(g);});
  } else [].forEach.call(gorler,function(g){g.classList.add('acik');});

  /* üst menü: çizgi ve okuma ilerlemesi */
  var ust=document.getElementById('ust'), cubuk=document.getElementById('ilerleme');
  var bekleyen=false, boy=-1;
  /* sayfa boyu yalnız değişince ölçülür (her kaydırma karesinde scrollHeight okumak yerleşimi zorluyordu) */
  function boyOlc(){ boy=document.documentElement.scrollHeight-window.innerHeight; }
  if(window.ResizeObserver) new ResizeObserver(function(){ boy=-1; }).observe(document.body);
  function kaydi(){
    bekleyen=false;
    if(boy<0||!window.ResizeObserver) boyOlc();
    var y=window.scrollY;
    ust.classList.toggle('kaydi',y>12);
    cubuk.style.transform='scaleX('+(boy>0?Math.min(1,y/boy):0)+')';
    if(window.__bd) window.__bd();
  }
  window.addEventListener('scroll',function(){ if(!bekleyen){bekleyen=true;requestAnimationFrame(kaydi);} },{passive:true});
  window.addEventListener('resize',function(){ boy=-1; kaydi(); }); kaydi();

  /* telefon menüsü: bağlantıya basınca ve dışarı tıklayınca kapanır */
  var mm=document.getElementById('mobilmenu');
  mm.addEventListener('click',function(e){ if(e.target.closest('nav a')) mm.removeAttribute('open'); });
  /* menüden aynı sayfanın bağlantısına basılırsa sayfa yenilenmez: yumuşakça en üste kayar. Başka sayfaya geçince yeni sayfa en üstten açılır. */
  document.addEventListener('click',function(e){
    var a=e.target.closest&&e.target.closest('.ust nav a[href]'); if(!a||e.defaultPrevented||e.ctrlKey||e.metaKey||e.shiftKey) return;
    var u=new URL(a.getAttribute('href'),location.href);
    if(u.origin===location.origin&&u.pathname===location.pathname&&!u.hash){
      e.preventDefault(); mm.removeAttribute('open'); kay(0,true);
    }
  });
  document.addEventListener('click',function(e){ if(mm.open&&!mm.contains(e.target)) mm.removeAttribute('open'); });
  document.addEventListener('keydown',function(e){ if(e.key==='Escape'&&mm.open){mm.removeAttribute('open');mm.querySelector('summary').focus();} });

  /* Konum kuralı: yenilemede (F5) sayfa en baştan açılır. Dışarıdan #bölüm ile gelen ilk açılış o bölüme gider,
     sonra adresteki #bölüm silinir ki yenileme oraya atlamasın. Menü tıklaması adrese #bölüm bırakmaz. */
  if('scrollRestoration' in history) history.scrollRestoration='manual';
  var gezinme=(performance.getEntriesByType&&performance.getEntriesByType('navigation')[0]||{}).type;
  function adresiTemizle(){ if(location.hash&&history.replaceState) history.replaceState(history.state,'',location.pathname+location.search); }
  function bolumeGit(kimlik,yumusak){
    var h=document.getElementById(kimlik); if(!h) return false;
    /* hedef bölümün kendisi değil başlığıdır: ayraç ve üst boşluk ekranın üstünde kalır, başlık menünün hemen altına gelir */
    var hedef=h.querySelector('.ustyazi')||h, ust=document.getElementById('ust').offsetHeight;
    var y=kimlik==='ust-bolum'?0:Math.max(0,hedef.getBoundingClientRect().top+window.scrollY-ust-28);
    kay(y,yumusak); return true;
  }
  /* başa dön düğmesi: bir ekran aşağı inince belirir ve en aşağıda da kalır (13.12: alt bilgiye gelince soluyordu, basış boşa gidiyordu).
     Alt bilgi ekrandayken düğme alt bilginin üstüne kalkar, bağlantıları örtmez. */
  var bd=document.getElementById('basadon'), altta=0;
  var ayak=document.querySelector('footer');
  /* Alt bilgiye gelince köşedeki düğme yerini alt bilginin içindeki sabit "Başa dön" bağlantısına bırakır: bağlantıları örtmez, solarken bile tıklanır. */
  if(ayak&&!ayak.querySelector('.ayak-basa')){
    var ab=document.createElement('button'); ab.type='button'; ab.className='ayak-basa'; ab.innerHTML='<span aria-hidden="true">↑</span> '+(EN?'Back to top':'Başa dön');
    ab.addEventListener('click',function(){ kay(0,true); }); ayak.appendChild(ab);
  }
  /* telefonda aşağı doğru okurken düğme gizlenir (fiyat gibi sağ alttaki yazıyı örtmesin); yukarı kaydırınca görünür */
  var bdSon=window.scrollY, bdAsagi=0;
  function bdGoster(){
    var ust=ayak?ayak.getBoundingClientRect().top:Infinity, y=window.scrollY;
    if(y>bdSon+2)bdAsagi=1; else if(y<bdSon-2)bdAsagi=0; bdSon=y;
    bd.classList.toggle('gorunur',y>window.innerHeight*.9&&ust>window.innerHeight-60&&(window.innerWidth>620||!bdAsagi));
  }
  window.__bd=bdGoster; /* kaydırmada kaydi() (rAF) bdGoster'i zaten çağırır: ikinci dinleyici gereksiz yerleşim okuması yapıyordu */
  if('IntersectionObserver' in window){
    var bio=new IntersectionObserver(function(es){es.forEach(function(e){e.target.__g=e.isIntersecting;});altta=[].filter.call(document.querySelectorAll('.posta,footer'),function(x){return x.__g;}).length;bdGoster();});
    [].forEach.call(document.querySelectorAll('.posta,footer'),function(x){bio.observe(x);});
  }
  bd.addEventListener('click',function(){ kay(0,true); });
  if(gezinme==='navigate'&&!location.hash){ window.scrollTo(0,0); }
  if(gezinme==='reload'){ adresiTemizle(); if(!(history.state&&history.state.kaldi)) window.scrollTo({top:0,behavior:'instant'}); } /* yeri geri.js koyar */
  else if(location.hash.length>1 && gezinme!=='back_forward'){
    var ilk=location.hash.slice(1);
    setTimeout(function(){ bolumeGit(ilk,false); adresiTemizle(); },80);
  }
  document.addEventListener('click',function(e){
    var a=e.target.closest&&e.target.closest('a[href^="#"]'); if(!a) return;
    var kimlik=a.getAttribute('href').slice(1); if(!kimlik||kimlik==='icerik') return; /* İçeriğe geç: odağı tarayıcı taşır */
    if(bolumeGit(kimlik,true)){ e.preventDefault(); adresiTemizle(); }
  });
})();
