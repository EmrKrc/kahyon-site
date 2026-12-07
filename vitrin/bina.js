/* Kahyon vitrin · dijital ofis binası. Temsili gösterim; canlı veri yok. Dış istek yok. */
(function(){
var sec=document.getElementById('bina');if(!sec)return;
var az=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
var S={c:['c','Çalışıyor'],b:['','Bekliyor'],k:['k','Kararınız gerekiyor']};
var K=[
 {ad:'Uzman masaları',ne:'Dosyanın hazırlandığı kat. Her masa tek bir işi yapar ve yaptığını kaydeder.',m:[
  ['Belge kabul','c','Gelen belgeyi alır, türünü ve eksiğini kontrol eder, dosyayı açar.'],
  ['Okuma','c','Belgedeki alanları okur ve her alanın hangi sayfadan alındığını not eder.'],
  ['Karşılaştırma','b','Okunan bilgiyi bağımsız kaynakla karşılaştırır; uyuşmazlık varsa dosyayı durdurur.'],
  ['Kayıt','c','Kontrolden geçen bilgiyi kayda işler.']]},
 {ad:'Kontrol ve ekip yönetim masaları',ne:'Hazırlanan işin, hazırlayandan ayrı bir gözle kontrol edildiği ve takımların yönetildiği kat.',m:[
  ['Bağımsız kontrol','c','Hazırlanan işi, hazırlayan masadan ayrı olarak baştan kontrol eder.'],
  ['Ekip yönetim masası','b','Takımın günlük işini dengeler ve durdurulan dosyanın düzeltmesini takip eder.']]},
 {ad:'Hat ve birim yönetim masaları',ne:'Birimlerin ve hattın yönetim masalarının bulunduğu kat. Takılan iş buraya çıkar.',m:[
  ['Birim yönetim masası','c','Biriminin sorumlusudur; masa ve ekip yönetim masası çözemezse takılan dosyaya bakar.'],
  ['Hat koordinasyon masası','c','Hattaki dosyaların sıradaki masaya gidip gitmediğini izler; sahipsiz kalan işi işaretler ve ilgili masaya taşır.'],
  ['Hat yönetim masası','b','Hattın sorumlusudur; kapasite ve kaynak kararlarını verir.']]},
 {ad:'Üst yönetim',ne:'İstisna konuların değerlendirildiği kat. Bu masalar öneri hazırlar; son karar sizde kalır.',m:[
  ['Günlük koordinasyon masası','c','Günlük koordinasyonu yürütür; hat sorumlularının işini birbirine bağlar.'],
  ['Planlama ve kapasite masası','c','Takımlar arasındaki iş yükünü dengeler ve istisna dosyaları üste taşır.'],
  ['Genel takip ve risk masası','k','Riskli ve istisna konuları değerlendirir, size öneri olarak sunar; kararı kendisi vermez.']]},
 {ad:'Bağımsız Denetim',ne:'Ayrı kuledir. Kuruculara bağlıdır, Genel takip ve risk masası dahil herkesi denetler ve bulgularını doğrudan kuruculara bildirir.',tower:1,m:[
  ['Başdenetçi','c','Denetimin başıdır; önemli bulguyu doğrudan kuruculara bildirir.'],
  ['Üst denetçiler','b','Para, belge ve yetki konularında bağımsız kontrol yapar.'],
  ['Denetim masaları','c','Gecikme, akış ve kalite kayıtlarını tarar, bulguları toplar.']]}
];
var started=false;
function start(){
  if(started)return;started=true;
  var $=function(i){return document.getElementById(i)},stage=$('bn-stage'),turn=$('bn-turn'),bld=$('bn-bld'),
      tabs=$('bn-tabs'),plan=$('bn-plan'),dk=$('bn-dk'),sel=-1,floors=[],tabB=[];
  K.forEach(function(k,i){
    var f=document.createElement('div');f.className='bn-floor'+(k.tower?' tw':'');f.dataset.i=i;
    var lab=k.tower?'Denetim':'Kat '+(i+1);
    var l=k.tower?'':'<span class="bn-lights">'+k.m.map(function(m){return '<i class="bn-dot '+S[m[1]][0]+'"></i>'}).join('')+'</span>';
    f.innerHTML='<div class="bn-face bn-f"><span>'+lab+'</span>'+l+'</div><div class="bn-face bn-b"><span>'+lab+'</span>'+l+'</div><div class="bn-face bn-r"></div><div class="bn-face bn-l"></div><div class="bn-face bn-t"></div>';
    bld.appendChild(f);floors.push(f);
  });
  [3,2,1,0,4].forEach(function(i){
    var b=document.createElement('button');b.type='button';b.setAttribute('aria-pressed','false');
    b.textContent=i===4?'Denetim':'Kat '+(i+1);b.onclick=function(){pick(i)};tabs.appendChild(b);tabB[i]=b;
  });
  function place(){floors.forEach(function(f,i){
    var up=(sel>=0&&sel<4&&i<4&&i>sel)?-22:0;
    f.style.setProperty('--y',(i===4?31:105-i*70+up)+'px');
    f.classList.toggle('on',i===sel);tabB[i].setAttribute('aria-pressed',i===sel);
  });$('bn-star').setAttribute('aria-pressed',sel===-2)}
  function pick(i){
    sel=i;place();var k=K[i];
    $('bn-ft').textContent=(i===4?'':'Kat '+(i+1)+' · ')+k.ad;$('bn-fd').textContent=k.ne;
    plan.hidden=false;plan.innerHTML='';dk.hidden=true;
    k.m.forEach(function(m,j){
      var b=document.createElement('button');b.type='button';b.className=S[m[1]][0];b.setAttribute('aria-pressed','false');
      b.innerHTML='<b></b><small><i class="bn-dot '+S[m[1]][0]+'"></i>'+S[m[1]][1]+'</small>';b.firstChild.textContent=m[0];
      b.onclick=function(){desk(j)};plan.appendChild(b);
    });
  }
  function desk(j){
    var m=K[sel].m[j];
    [].forEach.call(plan.children,function(b,x){b.setAttribute('aria-pressed',x===j)});
    dk.hidden=false;dk.className='bn-desk '+S[m[1]][0];dk.innerHTML='<b></b><span></span>';
    dk.firstChild.textContent=m[0];dk.lastChild.textContent=m[2];
  }
  $('bn-star').onclick=function(){
    sel=-2;place();plan.hidden=true;
    $('bn-ft').textContent='Karar sizde';$('bn-fd').textContent='Bütün katların ve Bağımsız Denetim kulesinin üstünde kurucular, yani insan vardır.';
    dk.hidden=false;dk.className='bn-desk k';dk.innerHTML='<b>Karar sizde</b><span>Dijital ofis hazırlığı yapar ve size sunar; para, imza ve dışarıya gönderim kararı her zaman insandadır.</span>';
  };
  /* çevirme (azaltılmış harekette yok) */
  if(!az){
    var ry=-32,rx=-20,dr=null,moved=false;
    stage.addEventListener('pointerdown',function(e){if(e.target.closest('.bn-star'))return;dr={x:e.clientX,y:e.clientY,ry:ry,rx:rx};moved=false});
    addEventListener('pointermove',function(e){
      if(!dr)return;var dx=e.clientX-dr.x,dy=e.clientY-dr.y;
      if(!moved&&Math.abs(dx)+Math.abs(dy)<7)return;moved=true;stage.classList.add('drag');
      ry=dr.ry+dx*.45;rx=Math.max(-42,Math.min(-8,dr.rx-dy*.2));
      turn.style.setProperty('--ry',ry+'deg');turn.style.setProperty('--rx',rx+'deg');
    });
    var end=function(){dr=null;stage.classList.remove('drag')};
    addEventListener('pointerup',end);addEventListener('pointercancel',end);
    bld.addEventListener('click',function(e){var t=e.target.closest('.bn-floor');if(t&&!moved)pick(+t.dataset.i)});
  }else{
    bld.addEventListener('click',function(e){var t=e.target.closest('.bn-floor');if(t)pick(+t.dataset.i)});
  }
  place();sec.classList.add('hazir');
  if('IntersectionObserver' in window)new IntersectionObserver(function(es){es.forEach(function(e){sec.classList.toggle('dur',!e.isIntersecting)})}).observe(stage);
}
if('IntersectionObserver' in window){
  var io=new IntersectionObserver(function(es){if(es[0].isIntersecting){io.disconnect();start()}},{rootMargin:'200px 0px'});io.observe(sec);
}else start();
})();
