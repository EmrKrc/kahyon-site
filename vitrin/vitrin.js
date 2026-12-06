/* Kahyon vitrin · ortak betik: bölüm ayracı, görünme, üst menü, başa dön, konum kuralı. Her sayfada yüklenir. */
(function(){
  function el(t,c,h){var e=document.createElement(t);if(c)e.className=c;if(h!=null)e.innerHTML=h;return e;}
  function ik(ad){return '<svg class="ik" aria-hidden="true"><use href="#s-'+ad+'"/></svg>';}
  function kac(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;');}
  var azHareket=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  function oklar(kap,sec){ /* sekme düğmelerinde sağ ve sol ok tuşu */
    kap.addEventListener('keydown',function(e){
      if(e.key!=='ArrowRight'&&e.key!=='ArrowLeft')return;
      var d=[].slice.call(kap.querySelectorAll('[role=tab]')), i=d.indexOf(document.activeElement); if(i<0)return;
      e.preventDefault(); i=(i+(e.key==='ArrowRight'?1:d.length-1))%d.length; sec(i); kap.querySelectorAll('[role=tab]')[i].focus();
    });
  }

  /* Örgü yerleşim: kartlar sütunlara sırayla dağıtılır (1. sütun 01-04-07, 2. sütun 02-05-08, 3. sütun 03-06-09).
     Bir kart açılınca yalnız kendi sütunu kayar; yan kartların altında boşluk kalmaz, numara sırası bozulmaz.
     Sütun sayısı kabın CSS ızgarasından okunur (ekran genişliğine göre 4/3/2/1); değişince yeniden dağıtılır. */
  function orgu(kap,ara){
    var kartlar=[].slice.call(kap.children), n=0;
    kap.classList.add('orgu'); kap.style.setProperty('--orgu-ara',(ara||16)+'px');
    function diz(){
      kap.style.gridTemplateColumns='';
      var m=getComputedStyle(kap).gridTemplateColumns.split(' ').filter(function(x){return x&&x!=='none';}).length||1;
      /* son satırda tek kart kalmasın: sütun azaltılır (satır sayısı en çok bir artarsa). 4 kart 3+1 değil 2+2 */
      var L=kartlar.length, c=Math.min(m,Math.max(1,L));
      if(c===m&&m>2&&L%m===1){ for(var k=m-1;k>=2;k--){ if(L%k!==1&&Math.ceil(L/k)-Math.ceil(L/m)<=1){c=k;break;} } }
      if(c!==m) kap.style.gridTemplateColumns='repeat('+c+',minmax(0,1fr))';
      if(c===n)return; n=c; m=c;
      while(kap.firstChild)kap.removeChild(kap.firstChild);
      var S=[]; for(var i=0;i<n;i++){var d=document.createElement('div');d.className='orgu-sutun';S.push(d);kap.appendChild(d);}
      kartlar.forEach(function(k,i){S[i%n].appendChild(k);});
    }
    /* kapalı kartlar eşit boyda: başlık kısımları en uzun olana eşitlenir, satırlar hizalı durur */
    var sonG=-1;
    function esitle(){
      var g=kap.clientWidth; if(g===sonG)return; sonG=g;
      var B=kartlar.map(function(k){return k.querySelector(':scope > button');}).filter(Boolean);
      B.forEach(function(b){b.style.minHeight='';});
      if(n<2)return;
      var m=0; B.forEach(function(b){m=Math.max(m,b.getBoundingClientRect().height);});
      B.forEach(function(b){b.style.minHeight=Math.ceil(m)+'px';});
    }
    diz(); esitle();
    /* sütun sayısı yerleşim bittikten sonra okunur (boyut değişiminde bir kare bekle) */
    var bekle=function(){ setTimeout(function(){ diz(); esitle(); },0); };
    if(window.ResizeObserver) new ResizeObserver(bekle).observe(kap); else window.addEventListener('resize',bekle);
  }

  window.KV={el:el,ik:ik,kac:kac,oklar:oklar,az:azHareket,orgu:orgu};

  /* bölüm ayraçları: düz çizgi (insan ekip) · mühür · noktalı çizgi (dijital ekip) */
  var MUHUR='<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="22" fill="#021219" stroke="#70E4C0" stroke-opacity=".5"/><path d="M24 9.5 A14.5 14.5 0 0 0 24 38.5" fill="none" stroke="#70E4C0" stroke-width="2.6" stroke-linecap="round"/><g fill="#9CF7DA"><circle cx="29.6" cy="10.6" r="1.5"/><circle cx="34.6" cy="13.8" r="1.5"/><circle cx="37.8" cy="18.7" r="1.5"/><circle cx="38.5" cy="24" r="2.2" fill="#fff"/><circle cx="37.8" cy="29.3" r="1.5"/><circle cx="34.6" cy="34.2" r="1.5"/><circle cx="29.6" cy="37.4" r="1.5"/></g><path d="M19.5 16 V32 M21 24.5 L28.5 16 M23.5 22.5 L29 32" fill="none" stroke="#E9FFF8" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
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
  var bekleyen=false;
  function kaydi(){
    bekleyen=false;
    var y=window.scrollY, boy=document.documentElement.scrollHeight-window.innerHeight;
    ust.classList.toggle('kaydi',y>12);
    cubuk.style.transform='scaleX('+(boy>0?Math.min(1,y/boy):0)+')';
    if(window.__bd) window.__bd();
  }
  window.addEventListener('scroll',function(){ if(!bekleyen){bekleyen=true;requestAnimationFrame(kaydi);} },{passive:true});
  window.addEventListener('resize',kaydi); kaydi();

  /* telefon menüsü: bağlantıya basınca ve dışarı tıklayınca kapanır */
  var mm=document.getElementById('mobilmenu');
  mm.addEventListener('click',function(e){ if(e.target.closest('nav a')) mm.removeAttribute('open'); });
  /* menüden aynı sayfanın bağlantısına basılırsa sayfa yenilenmez: yumuşakça en üste kayar. Başka sayfaya geçince yeni sayfa en üstten açılır. */
  document.addEventListener('click',function(e){
    var a=e.target.closest&&e.target.closest('.ust nav a[href]'); if(!a||e.defaultPrevented||e.ctrlKey||e.metaKey||e.shiftKey) return;
    var u=new URL(a.getAttribute('href'),location.href);
    if(u.origin===location.origin&&u.pathname===location.pathname&&!u.hash){
      e.preventDefault(); mm.removeAttribute('open'); window.scrollTo({top:0,behavior:azHareket?'auto':'smooth'});
    }
  });
  document.addEventListener('click',function(e){ if(mm.open&&!mm.contains(e.target)) mm.removeAttribute('open'); });
  document.addEventListener('keydown',function(e){ if(e.key==='Escape'&&mm.open){mm.removeAttribute('open');mm.querySelector('summary').focus();} });

  /* Konum kuralı: yenilemede (F5) sayfa en baştan açılır. Dışarıdan #bölüm ile gelen ilk açılış o bölüme gider,
     sonra adresteki #bölüm silinir ki yenileme oraya atlamasın. Menü tıklaması adrese #bölüm bırakmaz. */
  if('scrollRestoration' in history) history.scrollRestoration='manual';
  var gezinme=(performance.getEntriesByType&&performance.getEntriesByType('navigation')[0]||{}).type;
  function adresiTemizle(){ if(location.hash&&history.replaceState) history.replaceState(null,'',location.pathname+location.search); }
  function bolumeGit(kimlik,yumusak){
    var h=document.getElementById(kimlik); if(!h) return false;
    /* hedef bölümün kendisi değil başlığıdır: ayraç ve üst boşluk ekranın üstünde kalır, başlık menünün hemen altına gelir */
    var hedef=h.querySelector('.ustyazi')||h, ust=document.getElementById('ust').offsetHeight;
    var y=kimlik==='ust-bolum'?0:Math.max(0,hedef.getBoundingClientRect().top+window.scrollY-ust-28);
    window.scrollTo({top:y,behavior:(yumusak&&!azHareket)?'smooth':'instant'}); return true;
  }
  /* başa dön düğmesi: bir ekran aşağı inince belirir; iletişim kartları ve alt bilgi ekrandayken çekilir */
  var bd=document.getElementById('basadon'), altta=0;
  function bdGoster(){ bd.classList.toggle('gorunur',window.scrollY>window.innerHeight*.9&&altta===0); }
  window.__bd=bdGoster; window.addEventListener('scroll',bdGoster,{passive:true});
  if('IntersectionObserver' in window){
    var bio=new IntersectionObserver(function(es){es.forEach(function(e){e.target.__g=e.isIntersecting;});altta=[].filter.call(document.querySelectorAll('.posta,footer'),function(x){return x.__g;}).length;bdGoster();});
    [].forEach.call(document.querySelectorAll('.posta,footer'),function(x){bio.observe(x);});
  }
  bd.addEventListener('click',function(){ window.scrollTo({top:0,behavior:azHareket?'auto':'smooth'}); });
  if(gezinme==='navigate'&&!location.hash){ window.scrollTo(0,0); }
  if(gezinme==='reload'){ adresiTemizle(); window.scrollTo({top:0,behavior:'instant'}); }
  else if(location.hash.length>1 && gezinme!=='back_forward'){
    var ilk=location.hash.slice(1);
    setTimeout(function(){ bolumeGit(ilk,false); adresiTemizle(); },80);
  }
  document.addEventListener('click',function(e){
    var a=e.target.closest&&e.target.closest('a[href^="#"]'); if(!a) return;
    var kimlik=a.getAttribute('href').slice(1); if(!kimlik) return;
    if(bolumeGit(kimlik,true)){ e.preventDefault(); adresiTemizle(); }
  });
})();
