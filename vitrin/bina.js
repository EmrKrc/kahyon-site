/* Kahyon vitrin · dijital ofis binası, 2. sürüm. Temsili gösterim; canlı veri yok. Dış istek yok, kütüphane yok (Canvas 2B).
   Işık ziyaretçinin saatine göre; azaltılmış harekette tek sabit kare; görünür değilken çizim durur. */
(function(){
var sec=document.getElementById('bina');if(!sec)return;
var cv=document.getElementById('bn-cv');if(!cv||!cv.getContext)return;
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
var KISA=[['Belge kabul','Okuma','Karşılaştırma','Kayıt'],['Bağımsız kontrol','Ekip yönetimi'],['Birim yönetimi','Hat koordinasyon','Hat yönetimi'],['Günlük koordinasyon','Planlama','Genel takip ve risk'],['Başdenetçi','Üst denetçiler','Denetim masaları']];
var ADIM=[
 {t:'Teslim gelir',m:'Kat 1 · Belge kabul masası',d:'Tır kapıda. İrsaliye ve kantar fişinin fotoğrafı ya da PDF’i portala düşer; belge kabul masası dosyayı açar.',c:'açılan dosya · irsaliye 48 koli yazıyor',x:'İrsaliye: 48 koli',k:'Kat 1 · Belge kabul'},
 {t:'Belge okunur',m:'Kat 1 · Okuma masası',d:'İrsaliye, kantar fişi ve sipariş eşlenir. Okuma masası alanları okur ve her alanın hangi sayfadan alındığını not eder.',c:'alanlar ve sayfa kanıtı',x:'Sayfa kanıtıyla okundu',k:'Kat 1 · Okuma'},
 {t:'Karşılaştırma',m:'Kat 1 · Karşılaştırma masası',d:'Sipariş 50, irsaliye 48, depo sayımı 46 koli: üç kaynak yan yana. Fark kehribar renkle işaretlenir.',c:'karşılaştırma tablosu · 2 koli eksik (irsaliye 48 / sayım 46)',x:'50 / 48 / 46 koli',k:'Kat 1 · Karşılaştırma'},
 {t:'Ayrı gözle kontrol',m:'Kat 2 · Bağımsız kontrol masası',d:'Hazırlayandan bağımsız masa aynı belgeleri baştan sayar ve farkı doğrular.',c:'bağımsız kontrol kaydı · fark doğrulandı',x:'Fark doğrulandı',k:'Kat 2 · Bağımsız kontrol'},
 {t:'Ekip lideri ve kalite kapısı',m:'Kat 3 · Hat koordinasyon masası',d:'Dosya tamam mı, kanıtlar ekli mi? Eksik kalırsa dosya geri döner; tamamsa kapıdan geçer.',c:'kapıdan geçti · kanıtlar ekli',x:'Kanıtlar tam',k:'Kat 3 · Hat koordinasyon'},
 {t:'Öneri hazırlanır',m:'Kat 4 · Genel takip ve risk masası',d:'“Tedarikçiden 2 koli için düzeltme faturası ya da eksik tutanağı istensin” önerisi, tutanak taslağı ve fotoğraflarla birlikte hazırlanır.',c:'öneri + tutanak taslağı',x:'Öneri hazır',k:'Kat 4 · Genel takip ve risk'},
 {t:'Karar sizde',m:'En üst · yıldız',d:'Tek ekranda görürsünüz: kabul et, iade et ya da tedarikçiye yaz. Kahyon karar vermez, hazırlar. Sonradan Bağımsız Denetim örnekleyerek kontrol eder; dosyaya dokunmaz.',c:'sizin kararınız',x:'Karar sizde',k:''}];
var $=function(i){return document.getElementById(i)},stage=$('bn-stage'),tabs=$('bn-tabs'),plan=$('bn-plan'),dk=$('bn-dk');
var ctx=cv.getContext('2d'),W=600,H=440,dpr=1,FONT='600 14px system-ui,sans-serif',FONTB='700 14px system-ui,sans-serif';
try{var ff=getComputedStyle(document.body).fontFamily;FONT='600 14px '+ff;FONTB='700 14px '+ff}catch(e){}
/* ---------- geometri ---------- */
var Y0=6,LH=60,LP=66,FD=800;
var MB={x0:-125,x1:125,z0:-90,z1:90,n:4},TB={x0:155,x1:265,z0:-55,z1:55,n:3};
var TOP=Y0+4*LP;           /* ana çatı */
var vis=[1,1,1,1,1,1,1],visG=[1,1,1,1,1,1,1];
var sel=-1,cut=-1,journey=-1,jt=0,jh=0,jpath=null,jfrom=null,deskTag=null,obst=[],lastPills=[];
var cam={yaw:-.52,pitch:.42,zoom:.8,tx:70,ty:128},goal={yaw:-.52,pitch:.42,zoom:.8,tx:70,ty:128};
var hits=[],hov=-1,lastInput=-99,drag=null,moved=false;
var hr=13,lastHr=0,par={x:0,y:0,sx:0,sy:0},trail=[];
/* ---------- renk ve ışık ---------- */
function lerp(a,b,t){return a+(b-a)*t}
function mix(a,b,t){return [lerp(a[0],b[0],t),lerp(a[1],b[1],t),lerp(a[2],b[2],t)]}
function rgb(c,f,a){f=f==null?1:f;var r=Math.max(0,Math.min(255,c[0]*f))|0,g=Math.max(0,Math.min(255,c[1]*f))|0,b=Math.max(0,Math.min(255,c[2]*f))|0;return a==null||a>=1?'rgb('+r+','+g+','+b+')':'rgba('+r+','+g+','+b+','+a+')'}
var KEYS=[
 [0,[1,15,20],[5,48,58],.17,0,1],[5,[1,15,20],[5,48,58],.17,0,1],[6.6,[18,62,72],[150,118,78],.55,0,.55],[9,[10,70,80],[58,154,140],1,1,0],
 [16,[10,70,80],[58,154,140],1,1,0],[18.4,[22,60,70],[170,116,74],.6,0,.5],[20.6,[1,15,20],[5,48,58],.17,0,1],[24,[1,15,20],[5,48,58],.17,0,1]];
var sky={t:[1,15,20],b:[5,48,58],inten:.2,ng:1,day:0};
function skyAt(h){
  var i=0;while(i<KEYS.length-2&&h>KEYS[i+1][0])i++;
  var a=KEYS[i],b=KEYS[i+1],t=Math.max(0,Math.min(1,(h-a[0])/(b[0]-a[0])));t=t*t*(3-2*t);
  sky={t:mix(a[1],b[1],t),b:mix(a[2],b[2],t),inten:lerp(a[3],b[3],t),day:lerp(a[4],b[4],t),ng:lerp(a[5],b[5],t)};
  var tt=Math.max(0,Math.min(1,(h-6)/12));
  var el,azm;
  if(sky.day>.02||(h>6&&h<18.5)){el=lerp(.62,1.08,Math.sin(Math.PI*tt));azm=lerp(-1.15,1.2,tt)}else{el=.9;azm=-.7}
  sky.el=el;sky.az=azm;
  var ce=Math.cos(el);sky.L=[Math.sin(azm)*ce,Math.sin(el),-Math.cos(azm)*ce];
  sky.amb=lerp(.34,.40,sky.day);
  sky.tint=mix([150,185,255],[255,252,238],Math.min(1,sky.inten*1.1));
}
var FN={};
function lightFaces(){
  var L=sky.L,d=.72*sky.inten,a=sky.amb;
  function f(n){return a+d*Math.max(0,n[0]*L[0]+n[1]*L[1]+n[2]*L[2])}
  FN.px=f([1,0,0]);FN.nx=f([-1,0,0]);FN.py=f([0,1,0])+.12;FN.pz=f([0,0,1]);FN.nz=f([0,0,-1]);
}
function tintc(c){return [c[0]*sky.tint[0]/255,c[1]*sky.tint[1]/255,c[2]*sky.tint[2]/255]}
/* ---------- izdüşüm ---------- */
var cs,sn,cp,sp,SC,CX,CY,camP=[0,0,0];
function setCam(){
  var yw=cam.yaw+par.sx*.08,pt=cam.pitch+par.sy*.03;cs=Math.cos(yw);sn=Math.sin(yw);cp=Math.cos(pt);sp=Math.sin(pt);
  var k=Math.min(W/560,H/430);SC=k*cam.zoom;CX=W/2;CY=H*.52;
  camP[0]=cam.tx+sn*FD*cp;camP[1]=cam.ty+FD*sp;camP[2]=-cs*FD*cp;
}
var PX=0,PY=0,PZ=0,PS=1;
function pj(x,y,z){
  var dx=x-cam.tx,dz=z,y1=y-cam.ty;
  var xr=cs*dx+sn*dz,zr=-sn*dx+cs*dz;
  var up=y1*cp+zr*sp,zc=zr*cp-y1*sp;
  var s=FD/(FD+zc);PS=s*SC;PX=CX+xr*PS;PY=CY-up*PS;PZ=zc;
}
function poly(pts,fill,stroke,al){
  ctx.beginPath();ctx.moveTo(pts[0],pts[1]);for(var i=2;i<pts.length;i+=2)ctx.lineTo(pts[i],pts[i+1]);ctx.closePath();
  if(al!=null)ctx.globalAlpha=al;
  if(fill){ctx.fillStyle=fill;ctx.fill()}
  if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=1;ctx.stroke()}
}
function P(x,y,z){pj(x,y,z);return [PX,PY]}
function quadW(a,b,c,d){var p=[],q;for(var i=0;i<4;i++){q=arguments[i];pj(q[0],q[1],q[2]);p.push(PX,PY)}return p}
var EDGE='rgba(79,227,177,.30)',EDGE2='rgba(79,227,177,.95)';
/* kutu: görünen yüzler (kamera konumuna göre), yüz başına aydınlatma */
function box(x0,y0,z0,x1,y1,z1,alb,o){
  o=o||{};var al=o.al==null?1:o.al,id=o.id,ed=o.edge||EDGE,A=tintc(alb);
  var sx=[],i,f;
  function face(c,fac,e){
    var p=quadW(c[0],c[1],c[2],c[3]);poly(p,rgb(A,fac,al),e===0?null:ed,al<1?al:null);ctx.globalAlpha=1;
    if(id!=null)hits.push([id,p]);
    return p;
  }
  var X0=[x0,y0,z0],r={};
  function C(ix,iy,iz){return [ix?x1:x0,iy?y1:y0,iz?z1:z0]}
  var vx1=camP[0]>x1,vx0=camP[0]<x0,vy=camP[1]>y1&&!o.noTop,vz1=camP[2]>z1,vz0=camP[2]<z0;
  if(vz0)r.z0=face([C(0,0,0),C(0,1,0),C(1,1,0),C(1,0,0)],FN.nz);
  if(vz1)r.z1=face([C(0,0,1),C(1,0,1),C(1,1,1),C(0,1,1)],FN.pz);
  if(vx1)r.x1=face([C(1,0,0),C(1,1,0),C(1,1,1),C(1,0,1)],FN.px);
  if(vx0)r.x0=face([C(0,0,0),C(0,0,1),C(0,1,1),C(0,1,0)],FN.nx);
  if(vy)r.top=face([C(0,1,0),C(0,1,1),C(1,1,1),C(1,1,0)],FN.py);
  return r;
}
/* ---------- bina ---------- */
function ly0(i){return Y0+i*LP}
function litRatio(k){var m=K[k].m,c=0;m.forEach(function(x){if(x[1]!=='b')c++});return c/m.length}
function hash(j,i){return ((j*7+i*13+5)%10)/10}
function windows(b,y0,kk,i,fc,r){
  /* fc: yüz adı; r: kutunun görünen yüzü çokgeni (yalnız doğrulama için) */
  var len=(fc==='z0'||fc==='z1')?b.x1-b.x0:b.z1-b.z0,n=Math.max(3,Math.round(len/31)),ratio=litRatio(kk),ng=sky.ng,j,u0,u1,v0=y0+LH*.32,v1=y0+LH*.68,e=.5;
  for(j=0;j<n;j++){
    u0=(j+.27)/n;u1=(j+.73)/n;var a,bb,c,d;
    function pt(u,y){
      if(fc==='z0')return [lerp(b.x0,b.x1,u),y,b.z0-e];if(fc==='z1')return [lerp(b.x0,b.x1,u),y,b.z1+e];
      if(fc==='x1')return [b.x1+e,y,lerp(b.z0,b.z1,u)];return [b.x0-e,y,lerp(b.z0,b.z1,u)];
    }
    var p=quadW(pt(u0,v0),pt(u0,v1),pt(u1,v1),pt(u1,v0));
    var lit=hash(j,i)<ratio*1.02;
    var f=fc==='z0'?FN.nz:fc==='z1'?FN.pz:fc==='x1'?FN.px:FN.nx;
    var col=rgb(mix([14,58,68],[62,150,150],sky.day*.5),f*1.15+.1);
    if(lit&&ng>.05){col=rgb(mix([18,70,80],[150,240,212],ng*.8),1)}
    poly(p,col,null);
  }
}
function drawBuilding(b,base,kBase,levels){
  var i,vi,y,lift;
  for(i=0;i<levels;i++){
    var gi=base+i;vi=vis[gi];if(vi<.03)continue;
    lift=(1-vi)*16;y=ly0(i)+lift;
    var kk=kBase+(b===TB?0:i);if(b===TB)kk=4;
    var alb=[22,82,88];
    ctx.globalAlpha=1;
    if(gi===cut){drawCut(b,gi,kk,y-lift);continue}
    var al=vi;
    var fid=b===TB?4:i,on=(sel===fid);
    var r=box(b.x0,y,b.z0,b.x1,y+LH,b.z1,alb,{al:al,id:fid,edge:on?EDGE2:EDGE,noTop:true});
    if(al>.9){if(r.z0)windows(b,y,kk,i,'z0');if(r.z1)windows(b,y,kk,i,'z1');if(r.x1)windows(b,y,kk,i,'x1');if(r.x0)windows(b,y,kk,i,'x0')}
    if(on){ctx.globalAlpha=.9;ctx.strokeStyle=EDGE2;ctx.lineWidth=2;
      ['z0','z1','x1','x0'].forEach(function(k){});ctx.globalAlpha=1}
    /* kat plakası: sundurma gibi dışa taşar, derinlik verir */
    box(b.x0-4,y+LH,b.z0-4,b.x1+4,y+LP,b.z1+4,[40,118,120],{al:al,id:fid,edge:'rgba(156,247,218,.35)'});
    if(i===0){/* kapı */
      if(camP[2]<b.z0&&b===MB&&al>.9){var d=quadW([-14,y,b.z0-.6],[-14,y+30,b.z0-.6],[14,y+30,b.z0-.6],[14,y,b.z0-.6]);poly(d,rgb([8,30,36],1),'rgba(242,196,107,.7)')}
    }
  }
}
/* ---------- kat içi ---------- */
function layout(k){
  var n=K[k].m.length;
  if(k===4)return [[-26,-32],[26,-32],[0,30]];
  if(n===2)return [[-62,0],[62,0]];
  if(n===3)return [[-62,-32],[62,-32],[0,34]];
  return [[-62,-30],[62,-30],[-62,36],[62,36]];
}
function dpos(k,j,b,y0){var l=layout(k)[j],cx=(b.x0+b.x1)/2;return [cx+l[0],y0,l[1]]}
var selDesk=-1;
function tokenPos(k,b,y0,t,off){
  var L=layout(k),cx=(b.x0+b.x1)/2,n=L.length,seg=0,tot=0,i,P=[],T=[];
  for(i=0;i<n;i++){var a=L[i],c=L[(i+1)%n];var dd=Math.hypot(a[0]-c[0],a[1]-c[1]);T.push(dd/30+.7);tot+=T[i]}
  t=((t+off*tot)%tot+tot)%tot;
  for(i=0;i<n;i++){if(t<T[i]){var a2=L[i],c2=L[(i+1)%n],u=Math.max(0,(t-.35)/(T[i]-.7));u=Math.min(1,u);u=u*u*(3-2*u);return [cx+lerp(a2[0],c2[0],u),cx+lerp(a2[1],c2[1],u),i,u]}t-=T[i]}
  return [cx,0]
}
var TIME=0;
function drawCut(b,gi,kk,y0){
  var cx=(b.x0+b.x1)/2,m=K[kk].m,L=layout(kk),i,j;
  var fl=quadW([b.x0,y0+LH*0,b.z0],[b.x0,y0,b.z1],[b.x1,y0,b.z1],[b.x1,y0,b.z0]);
  /* zemin */
  poly(quadW([b.x0-4,y0,b.z0-4],[b.x0-4,y0,b.z1+4],[b.x1+4,y0,b.z1+4],[b.x1+4,y0,b.z0-4]),rgb(tintc([14,64,70]),FN.py+.1),EDGE2);
  ctx.strokeStyle='rgba(112,228,192,.12)';ctx.lineWidth=1;ctx.beginPath();
  for(i=b.x0+25;i<b.x1;i+=25){pj(i,y0,b.z0);ctx.moveTo(PX,PY);pj(i,y0,b.z1);ctx.lineTo(PX,PY)}
  for(i=b.z0+30;i<b.z1;i+=30){pj(b.x0,y0,i);ctx.moveTo(PX,PY);pj(b.x1,y0,i);ctx.lineTo(PX,PY)}
  ctx.stroke();
  /* uzak duvarlar (içten görünür, yarı saydam) */
  var W4=[['z0',b.z0,camP[2]>=b.z0],['z1',b.z1,camP[2]<=b.z1],['x0',b.x0,camP[0]>=b.x0],['x1',b.x1,camP[0]<=b.x1]];
  W4.forEach(function(w){
    if(!w[2])return;var f=w[0],q,fac=.9;
    if(f==='z0'||f==='z1')q=quadW([b.x0,y0,w[1]],[b.x0,y0+LH,w[1]],[b.x1,y0+LH,w[1]],[b.x1,y0,w[1]]);
    else q=quadW([w[1],y0,b.z0],[w[1],y0+LH,b.z0],[w[1],y0+LH,b.z1],[w[1],y0,b.z1]);
    poly(q,rgb(tintc([20,76,84]),fac*(f==='z1'||f==='x1'?FN.nz:FN.nx)+.05,.62),EDGE);
    /* pencere şeridi */
    var nn=f==='z0'||f==='z1'?7:5,u;
    for(u=0;u<nn;u++){var u0=(u+.2)/nn,u1=(u+.8)/nn,pp;
      function pt(uu,yy){return (f==='z0'||f==='z1')?[lerp(b.x0,b.x1,uu),yy,w[1]]:[w[1],yy,lerp(b.z0,b.z1,uu)]}
      pp=quadW(pt(u0,y0+LH*.35),pt(u0,y0+LH*.72),pt(u1,y0+LH*.72),pt(u1,y0+LH*.35));
      poly(pp,'rgba(112,228,192,'+(.07+.1*sky.day)+')',null);
    }
  });
  /* masalar ve dosyalar uzaktan yakına */
  var items=[];deskTag=null;
  m.forEach(function(d,j2){var p=dpos(kk,j2,b,y0);pj(p[0],y0+10,p[2]);items.push({j:j2,x:p[0],z:p[2],zc:PZ})});
  var toks=[];
  for(i=0;i<2;i++){var tp=tokenPos(kk,b,y0,az?i*3:TIME,az?0:i*.5);if(az)tp=tokenPos(kk,b,y0,0,i*.5);pj(tp[0],y0+30,tp[1]);toks.push({tok:1,x:tp[0],z:tp[1],zc:PZ-8,y:y0+28+Math.sin(TIME*3+i)*1.5,i:i})}
  var jt0=null;
  items=items.concat(toks).sort(function(a,b2){return b2.zc-a.zc});
  var lbl=[];
  items.forEach(function(it){
    if(it.tok){var s2=it.i?[200,255,240]:[233,255,248];var px=it.x,pz=it.z,y=it.y,w=5,d=6.5;
      /* gölge */
      poly(quadW([px-w,y0+.4,pz-d],[px-w,y0+.4,pz+d],[px+w,y0+.4,pz+d],[px+w,y0+.4,pz-d]),'rgba(0,0,0,.22)',null);
      box(px-w,y,pz-d,px+w,y+1.6,pz+d,s2,{edge:'rgba(79,227,177,.7)'});return}
    var j3=it.j,mm=m[j3],st=mm[1],dx=it.x,dz=it.z,on=(selDesk===j3&&sel===(kk===4?4:kk)),ja=journey>=0&&J[journey]&&J[journey].desk===j3;if(ja){on=true;st=J[journey].amb?'k':'c'}
    var ho=on?'rgba(242,196,107,.95)':'rgba(112,228,192,.4)';
    box(dx-26,y0,dz-14,dx+26,y0+14,dz+14,[34,104,110],{id:'d'+j3,edge:ho});
    box(dx-9,y0+14,dz-2,dx+9,y0+16,dz+2,[30,90,96],{});
    var on2=st==='c'||st==='k',glow=sky.ng>.4?on2:true,sc=st==='k'?[242,196,107]:st==='c'?[79,227,177]:[70,115,122];
    if(sky.ng>.5&&st==='b')sc=[24,52,58];
    box(dx-9,y0+16,dz-1.6,dx+9,y0+30,dz+1.6,sc,{id:'d'+j3,edge:'rgba(0,0,0,.25)'});
    if(on2&&sky.ng>.2){pj(dx,y0+24,dz);var rr=26*PS,g=ctx.createRadialGradient(PX,PY,0,PX,PY,rr);g.addColorStop(0,rgb(sc,1,.30*sky.ng));g.addColorStop(1,rgb(sc,1,0));ctx.fillStyle=g;ctx.fillRect(PX-rr,PY-rr,rr*2,rr*2)}
    pj(dx,y0+34,dz);if(ja)deskTag=[PX,PY-4];lbl.push([PX,PY-6,KISA[kk][j3],on,st])
  });
  /* yakın duvarlar: alçak korkuluk */
  [['z0',b.z0,camP[2]<b.z0],['z1',b.z1,camP[2]>b.z1],['x1',b.x1,camP[0]>b.x1],['x0',b.x0,camP[0]<b.x0]].forEach(function(w){
    if(!w[2])return;var f=w[0];
    if(f==='z0')box(b.x0,y0,b.z0-3,b.x1,y0+9,b.z0,[22,82,88],{noTop:false});
    else if(f==='z1')box(b.x0,y0,b.z1,b.x1,y0+9,b.z1+3,[22,82,88],{});
    else if(f==='x1')box(b.x1,y0,b.z0,b.x1+3,y0+9,b.z1,[22,82,88],{});
    else box(b.x0-3,y0,b.z0,b.x0,y0+9,b.z1,[22,82,88],{});
  });
  cutLabels=lbl;
}
var cutLabels=[];
/* ---------- yolculuk ---------- */
var J=[]; /* her adım: yol noktaları (dünya), kat, masa */
function jbuild(){
  var y1=ly0(0),y2=ly0(1),y3=ly0(2),y4=ly0(3);
  function up(p,y){return [p[0],y+40,p[2]]}
  var tr=[0,34,-186],kp=[0,y1+58,-132],dr=[0,y1+44,-96];
  var d00=up(dpos(0,0,MB,y1),y1),d01=up(dpos(0,1,MB,y1),y1),d02=up(dpos(0,2,MB,y1),y1);
  var k20=up(dpos(1,0,MB,y2),y2),k21=up(dpos(1,1,MB,y2),y2),h1=up(dpos(2,1,MB,y3),y3),g2=up(dpos(3,2,MB,y4),y4),star=[45,TOP+70,0];
  function rise(a,y){return [a[0],y,a[2]]}
  J=[{pts:[tr,kp,dr,d00],sel:0,desk:0,mv:2.6,truck:1},
     {pts:[d00,d01],sel:0,desk:1,mv:1.8},
     {pts:[d01,d02],sel:0,desk:2,mv:1.8,amb:1,cmp:1},
     {pts:[d02,rise(d02,y2+50),k20],sel:1,desk:0,mv:2.2,amb:1},
     {pts:[k20,k21,rise(k21,y3+50),h1],sel:2,desk:1,mv:2.6,amb:1},
     {pts:[h1,rise(h1,y4+50),g2],sel:3,desk:2,mv:2.2,amb:1},
     {pts:[g2,rise(g2,TOP+40),[45,TOP+36,0]],sel:3,desk:-1,mv:2.8,amb:1,star:1}];
}
function plen(p){var l=0,i;for(i=1;i<p.length;i++)l+=Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1],p[i][2]-p[i-1][2]);return l}
function pathAt(p,t){
  t=Math.max(0,Math.min(1,t));t=t*t*(3-2*t);
  var L=plen(p),d=t*L,i,s;
  for(i=1;i<p.length;i++){s=Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1],p[i][2]-p[i-1][2]);
    if(d<=s||i===p.length-1){var u=s?Math.min(1,d/s):1;return [lerp(p[i-1][0],p[i][0],u),lerp(p[i-1][1],p[i][1],u),lerp(p[i-1][2],p[i][2],u)]}d-=s}
}
function jpos(){var st=J[journey];if(!st)return [0,0,0];var q=pathAt(st.pts,jt);if(jt>=1&&!az)q[1]+=Math.sin(TIME*4)*1.4;return q}
/* belge: köşesi kıvrık küçük kağıt (ekran boyutlu) */
function paper(x,y,w,o){
  o=o||{};var h=w*1.3,x0=x-w/2,y0=y-h/2,f=w*.32;
  ctx.save();ctx.globalAlpha=o.al==null?1:o.al;
  if(o.rot){ctx.translate(x,y);ctx.rotate(o.rot);ctx.translate(-x,-y)}
  ctx.fillStyle='rgba(0,8,12,.35)';ctx.fillRect(x0+2,y0+3,w,h);
  ctx.beginPath();ctx.moveTo(x0,y0);ctx.lineTo(x0+w-f,y0);ctx.lineTo(x0+w,y0+f);ctx.lineTo(x0+w,y0+h);ctx.lineTo(x0,y0+h);ctx.closePath();
  ctx.fillStyle=o.fill||'#F4F8F5';ctx.fill();ctx.lineWidth=1.2;ctx.strokeStyle=o.edge||'#4FE3B1';ctx.stroke();
  ctx.beginPath();ctx.moveTo(x0+w-f,y0);ctx.lineTo(x0+w-f,y0+f);ctx.lineTo(x0+w,y0+f);ctx.closePath();ctx.fillStyle=o.fold||'#B9D8CC';ctx.fill();ctx.stroke();
  ctx.strokeStyle=o.ink||'rgba(1,60,70,.5)';ctx.lineWidth=Math.max(1,w*.06);ctx.beginPath();
  for(var i=0;i<4;i++){var ly=y0+h*(.4+i*.14);ctx.moveTo(x0+w*.16,ly);ctx.lineTo(x0+w*(i===3?.5:.84),ly)}
  ctx.stroke();ctx.restore();
}
function badge(x,y,text){
  ctx.font=FONTB;var w=ctx.measureText(text).width+14,h=22;
  ctx.fillStyle='#F2C46B';ctx.beginPath();if(ctx.roundRect)ctx.roundRect(x-w/2,y-h/2,w,h,11);else ctx.rect(x-w/2,y-h/2,w,h);ctx.fill();
  ctx.fillStyle='#1A1405';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(text,x,y+.5);ctx.textAlign='left';
}
var jtag=null,jpap=null;
function drawJToken(it){
  var js=J[journey],pw=Math.max(26,Math.min(38,15*SC*1.6)),amb=!!js.amb,fl=amb?'#FFF1D0':'#F4F8F5',ed=amb?'#F2C46B':'#4FE3B1';
  pj(it.x,it.y,it.z);var sx=PX,sy=PY;
  pj(it.x,it.y-40,it.z);ctx.fillStyle='rgba(0,8,12,.25)';ctx.beginPath();ctx.ellipse(PX,PY,pw*.5,pw*.2,0,0,6.283);ctx.fill();
  if(js.cmp){/* üç kaynak yan yana: sipariş · irsaliye · sayım */
    var a=az?1:Math.min(1,Math.max(0,(jt-.5)*2.4));
    paper(sx-pw*1.35,sy+3,pw*.9,{al:a,rot:-.12});
    paper(sx+pw*1.35,sy+3,pw*.9,{al:a,rot:.12,fill:'#FFF1D0',edge:'#F2C46B',fold:'#E7C37A',ink:'rgba(110,70,0,.55)'});
  }
  paper(sx,sy,pw,{fill:fl,edge:ed,fold:amb?'#E7C37A':'#B9D8CC',ink:amb?'rgba(110,70,0,.55)':'rgba(1,60,70,.5)'});
  if(js.amb&&!js.star)badge(sx+pw*.62,sy-pw*.78,'−2');
  jtag=[sx,sy];jpap=[sx,sy,pw];
}
function truck(){
  /* kapıdaki tır: yalnız ilk adımda */
  if(journey!==0)return;var y=2;
  function bx(x0,y0,x1,y1,z0,z1,c){box(x0,y0,z0,x1,y1,z1,c,{edge:'rgba(156,247,218,.45)'})}
  bx(-11,y,11,y+30,-176,-118,[48,104,112]);
  bx(-10,y,10,y+22,-200,-178,[40,150,128]);
  bx(-9,y+14,9,y+21,-201,-199,[170,230,220]);
  [[-12,-186],[12,-186],[-12,-130],[12,-130]].forEach(function(w){bx(w[0]-1.5,y,w[0]+1.5,y+9,w[1]-6,w[1]+6,[10,24,28])});
}
var trailAmb=[];
function drawTrail(){
  var n=trail.length/3|0;if(n<2||journey<0)return;
  ctx.lineCap='round';ctx.lineWidth=Math.max(2,2.2*SC);
  for(var i=1;i<n;i++){var a=i/n;pj(trail[i*3-3],trail[i*3-2],trail[i*3-1]);var x0=PX,y0=PY;pj(trail[i*3],trail[i*3+1],trail[i*3+2]);
    ctx.strokeStyle=(trailAmb[i]?'rgba(242,196,107,':'rgba(112,255,208,')+(.12+a*a*.6)+')';ctx.beginPath();ctx.moveTo(x0,y0);ctx.lineTo(PX,PY);ctx.stroke()}
}
function trailPush(q,amb){var n=trail.length;if(n>=3&&Math.hypot(q[0]-trail[n-3],q[1]-trail[n-2],q[2]-trail[n-1])<5)return;trail.push(q[0],q[1],q[2]);trailAmb[trail.length/3-1]=amb;if(trail.length>900){trail.splice(0,3);trailAmb.shift()}}
/* ---------- arka plan ---------- */
function rnd(n){var s=n*9301+49297;s=(s*233280)%233280;return Math.abs(Math.sin(s))}
var CITY=[],STARS=[];
(function(){for(var i=0;i<150;i++){var a=i/150*6.2832+(rnd(i)-.5)*.03;CITY.push({a:a,w:.012+rnd(i+3)*.016,h:5+rnd(i+9)*12,l:rnd(i+17)})}
  for(i=0;i<70;i++)STARS.push({a:rnd(i+40)*6.2832,y:rnd(i+77),s:.6+rnd(i+5)*1.1})})();
function wrap(a){a=a%6.2832;if(a>3.1416)a-=6.2832;if(a<-3.1416)a+=6.2832;return a}
function ridgeH(a){return 46+34*Math.sin(a*2+1)+17*Math.sin(a*5+.3)+8*Math.sin(a*11)+78*Math.exp(-Math.pow(wrap(a-.55),2)/.07)}
function backdrop(){
  var g=ctx.createLinearGradient(0,0,0,H);g.addColorStop(0,rgb(sky.t));g.addColorStop(1,rgb(sky.b));ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
  var pxr=W*.62,yb=Math.max(H*.40,Math.min(H*.72,H*.60-(cam.ty-165)*.2)),sc=H/430,x,a,i;
  var a0=cam.yaw-W/2/pxr-.1,a1=cam.yaw+W/2/pxr+.1;
  function sx(a){return W/2+(a-cam.yaw)*pxr}
  /* yıldız */
  if(sky.ng>.05){ctx.fillStyle='rgba(233,255,248,'+(.7*sky.ng)+')';
    for(i=0;i<STARS.length;i++){var s=STARS[i];for(var m=-1;m<=1;m++){x=sx(s.a+m*6.2832);if(x>-2&&x<W+2)ctx.fillRect(x,s.y*yb*.9,s.s,s.s)}}}
  /* güneş ya da ay */
  var dsa=sky.day>.1||sky.ng<.9;
  var ang=sky.az*.8,ex=sx(ang),ey=yb-(sky.el)*H*.34;
  if(sky.ng<.98&&sky.day>.02||sky.ng<.7){ctx.fillStyle='rgba(255,236,190,'+(.9*(1-sky.ng))+')';ctx.beginPath();ctx.arc(ex,ey,13*sc+5,0,6.283);ctx.fill()}
  else if(sky.ng>=.7){ex=sx(-.9);ey=yb-H*.30;ctx.fillStyle='rgba(222,240,238,.85)';ctx.beginPath();ctx.arc(ex,ey,10*sc+4,0,6.283);ctx.fill();ctx.fillStyle=rgb(sky.t);ctx.beginPath();ctx.arc(ex+5,ey-3,9*sc+3,0,6.283);ctx.fill()}
  /* Uludağ silüeti */
  var far=mix(sky.b,[3,36,44],.55+.2*sky.ng);
  ctx.fillStyle=rgb(far);ctx.beginPath();ctx.moveTo(0,H);
  for(x=0;x<=W+8;x+=8){a=cam.yaw+(x-W/2)/pxr;ctx.lineTo(x,yb-ridgeH(a)*sc*.9)}
  ctx.lineTo(W,H);ctx.closePath();ctx.fill();
  /* Bursa: alçak şehir sırası */
  var near=mix(sky.b,[2,24,30],.8);ctx.fillStyle=rgb(near);
  for(i=0;i<CITY.length;i++){var c=CITY[i];for(var m2=-1;m2<=1;m2++){var aa=c.a+m2*6.2832;if(aa<a0||aa>a1)continue;
    var bx=sx(aa),bw=Math.max(3,c.w*pxr),bh=c.h*sc;ctx.fillRect(bx,yb-bh+2,bw,bh+H);
    if(sky.ng>.25&&c.l>.45){ctx.fillStyle='rgba(242,214,150,'+(.8*sky.ng)+')';ctx.fillRect(bx+bw*.3,yb-bh*.6,2,2);if(c.l>.75)ctx.fillRect(bx+bw*.7,yb-bh*.3,2,2);ctx.fillStyle=rgb(near)}}}
  ctx.fillStyle=rgb(near);ctx.fillRect(0,yb+2,W,H);
  /* ufuk buğusu */
  var hz=ctx.createLinearGradient(0,yb-30*sc,0,yb+10);hz.addColorStop(0,rgb(sky.b,1,0));hz.addColorStop(1,rgb(mix(sky.b,[200,220,200],.15),1,.35));ctx.fillStyle=hz;ctx.fillRect(0,yb-30*sc,W,40*sc);
  return yb;
}
/* ---------- zemin ve gölge ---------- */
var PLC=[70,0],PLR=335;
function plate(){
  var pts=[],i,a;
  for(i=0;i<56;i++){a=i/56*6.2832;pj(PLC[0]+Math.cos(a)*PLR,0,PLC[1]+Math.sin(a)*PLR);pts.push(PX,PY)}
  var th=11*SC/ (SC||1)*Math.max(.6,SC*1.1);
  ctx.save();ctx.translate(0,th);poly(pts,rgb([2,20,26]),'rgba(79,227,177,.18)');ctx.restore();
  pj(PLC[0],0,PLC[1]);var cx=PX,cy=PY,rr=PLR*PS;
  var g=ctx.createRadialGradient(cx,cy,0,cx,cy,rr*1.1);g.addColorStop(0,rgb(mix([10,64,70],[14,80,84],sky.day)));g.addColorStop(1,rgb([4,34,40]));
  poly(pts,g,'rgba(79,227,177,.38)');
  ctx.save();ctx.beginPath();ctx.moveTo(pts[0],pts[1]);for(i=2;i<pts.length;i+=2)ctx.lineTo(pts[i],pts[i+1]);ctx.closePath();ctx.clip();
  ctx.strokeStyle='rgba(112,228,192,.09)';ctx.lineWidth=1;ctx.beginPath();
  for(i=-300;i<=400;i+=40){pj(i,0,-320);ctx.moveTo(PX,PY);pj(i,0,320);ctx.lineTo(PX,PY)}
  for(i=-320;i<=320;i+=40){pj(-260,0,i);ctx.moveTo(PX,PY);pj(420,0,i);ctx.lineTo(PX,PY)}
  ctx.stroke();
  /* giriş yolu */
  poly(quadW([-16,.2,-92],[-16,.2,-330],[16,.2,-330],[16,.2,-92]),'rgba(156,247,218,.07)',null);
  shadows();
  ctx.restore();
}
function hull(p){p.sort(function(a,b){return a[0]-b[0]||a[1]-b[1]});var lo=[],up=[],i;
  function cr(o,a,b){return (a[0]-o[0])*(b[1]-o[1])-(a[1]-o[1])*(b[0]-o[0])}
  for(i=0;i<p.length;i++){while(lo.length>1&&cr(lo[lo.length-2],lo[lo.length-1],p[i])<=0)lo.pop();lo.push(p[i])}
  for(i=p.length-1;i>=0;i--){while(up.length>1&&cr(up[up.length-2],up[up.length-1],p[i])<=0)up.pop();up.push(p[i])}
  lo.pop();up.pop();return lo.concat(up)}
function shadowOf(b,h){
  var L=sky.L,pts=[],ys=[0,h],i,j,k;
  for(i=0;i<2;i++)for(j=0;j<2;j++)for(k=0;k<2;k++){var x=j?b.x1+6:b.x0-6,z=k?b.z1+6:b.z0-6,y=ys[i];pts.push([x-L[0]*y/L[1],z-L[2]*y/L[1]])}
  var hh=hull(pts),o=[];hh.forEach(function(q){pj(q[0],0,q[1]);o.push(PX,PY)});
  poly(o,'rgba(0,10,14,'+(.14+.26*sky.inten)+')',null);
}
function shadows(){
  var ht=0,i;for(i=0;i<4;i++)ht=Math.max(ht,vis[i]>.5?ly0(i)+LP:0);
  if(ht>0)shadowOf(MB,ht*Math.max(.3,vis[0]>.5?1:.3));
  var tt=0;for(i=0;i<3;i++)tt=Math.max(tt,vis[4+i]>.5?ly0(i)+LP:0);
  if(tt>0)shadowOf(TB,tt);
}
function star(x,y,r,fill){
  ctx.beginPath();for(var i=0;i<10;i++){var a=-1.5708+i*.6283,rr=i%2?r*.45:r;ctx.lineTo(x+Math.cos(a)*rr,y+Math.sin(a)*rr)}ctx.closePath();ctx.fillStyle=fill;ctx.fill()
}
var starHit=null;
function roof(){
  var v=cut<0?vis[3]:0;if(v>.03){
    ctx.globalAlpha=v;
    var dy=(1-v)*16;
    box(60,TOP+dy,-34,100,TOP+dy+9,10,[30,90,96],{al:v});
    ctx.globalAlpha=1}
  /* Karar sizde yıldızı */
  var bob=az?0:Math.sin(TIME*1.6)*3;pj(45,TOP+70+bob,0);var sx=PX,sy=PY,r=Math.max(10,Math.min(19,11*PS*1.1));
  var act=(sel===-2||(journey===3&&jt>.5));
  var g=ctx.createRadialGradient(sx,sy,0,sx,sy,r*(act?3.6:2.6));g.addColorStop(0,'rgba(242,196,107,'+(act?.5:.28)+')');g.addColorStop(1,'rgba(242,196,107,0)');ctx.fillStyle=g;ctx.fillRect(sx-r*4,sy-r*4,r*8,r*8);
  star(sx,sy,r*(act?1.18:1),'#F2C46B');
  starHit=[sx,sy,Math.max(24,r*1.6)];
}
/* ---------- etiketler ---------- */
var placed=[];
function hitAny(x,y,w,h){for(var q=0;q<placed.length;q++){var o=placed[q];if(x<o[0]+o[2]+3&&x+w+3>o[0]&&y<o[1]+o[3]+3&&y+h+3>o[1])return true}return false}
function drawPill(text,x,y,w,h,col,al){
  ctx.globalAlpha=al;ctx.fillStyle='rgba(1,23,31,.86)';ctx.strokeStyle=col;ctx.lineWidth=1;
  ctx.beginPath();if(ctx.roundRect)ctx.roundRect(x,y,w,h,h/2);else ctx.rect(x,y,w,h);ctx.fill();ctx.stroke();
  ctx.fillStyle='#F4F8F5';ctx.font=FONT;ctx.textBaseline='middle';ctx.textAlign='left';ctx.fillText(text,x+9,y+h/2+.5);ctx.globalAlpha=1;
}
function pill(text,x,y,col,al,align,avoid){
  ctx.font=FONT;var w=ctx.measureText(text).width+16,h=26,px=align==='r'?x-w:align==='l'?x:x-w/2;
  px=Math.max(4,Math.min(W-w-4,px));y=Math.max(h/2+2,Math.min(H-h/2-2,y));
  if(avoid){for(var q=0;avoid!=='p'&&q<placed.length;q++){var o=placed[q];if(px<o[0]+o[2]+2&&px+w+2>o[0]&&y-h/2<o[1]+o[3]+2&&y+h/2+2>o[1])return null}placed.push([px,y-h/2,w,h])}
  drawPill(text,px,y-h/2,w,h,col,al);
  return [px,y-h/2,w,h];
}
/* yolculuk etiketi: çapa çevresinde çakışmayan ilk yeri bulur; sahne dışına taşmaz */
function place(text,ax,ay,col,gap){
  ctx.font=FONT;var w=Math.ceil(ctx.measureText(text).width)+18,h=28,g=gap==null?12:gap,i,k,x,y,c,best=null,tries=[];
  c=[[ax-w/2,ay-h-g],[ax-w/2,ay+g],[ax+g+6,ay-h/2],[ax-w-g-6,ay-h/2]];
  for(k=0;k<4;k++)for(i=0;i<c.length;i++)tries.push([c[i][0]+(i<2?(k%2?1:-1)*Math.ceil(k/2)*w*.45:0),c[i][1]+(i>1?(k%2?1:-1)*Math.ceil(k/2)*(h+4):0)]);
  for(i=0;i<tries.length;i++){x=Math.max(6,Math.min(W-w-6,tries[i][0]));y=Math.max(6,Math.min(H-h-6,tries[i][1]));if(!hitAny(x,y,w,h)){best=[x,y];break}}
  if(!best){best=[Math.max(6,Math.min(W-w-6,c[0][0])),Math.max(6,Math.min(H-h-6,c[0][1]))]}
  placed.push([best[0],best[1],w,h]);lastPills.push([best[0],best[1],w,h,text]);
  drawPill(text,best[0],best[1],w,h,col,1);return best;
}
var rect=[];
function labels(){
  placed=obst.slice();lastPills=[];
  if(journey>=0&&J[journey]){
    var js=J[journey],A=ADIM[journey],col=js.amb?'#F2C46B':'#4FE3B1';
    if(jpap)placed.push([jpap[0]-jpap[2]*(js.cmp?1.9:.7),jpap[1]-jpap[2]*1.1,jpap[2]*(js.cmp?3.8:1.4),jpap[2]*1.7]);
    if(jtag)place(A.x,jtag[0],jtag[1]-jpap[2]*.75,col,8);
    if(js.desk>=0&&deskTag&&!js.star)place(A.k,deskTag[0],deskTag[1],'rgba(112,228,192,.6)',6);
    if(js.star&&(jt>=1||az)&&(jh>.5||az)){var tp=towerTop();if(tp)place('Bağımsız Denetim · sonradan örneklem',tp[0],tp[1],'#4FE3B1',10)}
    return;
  }
  var overview=cut<0&&journey<0;
  if(cut<0){
    var names=['Kat 1','Kat 2','Kat 3','Kat 4'],i;
    for(i=0;i<5;i++){var y=i===4?ly0(1)+30:ly0(i)+30,xx=i===4?TB.x1:MB.x0;pj(i===4?TB.x1+6:MB.x0-6,y,0);
      var lx=i===4?Math.min(W-6,PX+10):Math.max(6,PX-10);
      var r=pill(i===4?'Denetim':names[i],lx,PY,sel===i?'#4FE3B1':'rgba(112,228,192,.4)',overview?1:.0,i===4?'l':'r');
      if(overview)hits.push([i,[r[0],r[1],r[0]+r[2],r[1],r[0]+r[2],r[1]+r[3],r[0],r[1]+r[3]]])}
  }else{
    cutLabels.slice().sort(function(a,b){return (b[3]?1:0)-(a[3]?1:0)}).forEach(function(l){pill(l[2],l[0],l[1],l[3]?'#F2C46B':(l[4]==='k'?'#F2C46B':'rgba(112,228,192,.5)'),1,'c',true)});
  }
}
function towerTop(){pj((TB.x0+TB.x1)/2,ly0(2)+LP,0);return [PX,PY]}
/* Bağımsız Denetim kulesi: yolculuk sonunda kısa örneklem ışığı (dosyaya dokunmaz) */
function towerPulse(){
  var js=J[journey];if(!js||!js.star||!(jt>=1||az))return;
  var a=az?1:Math.min(1,jh/.6);if(a<=0)return;
  var cx=(TB.x0+TB.x1)/2,ph=az?.4:(jh*.7)%1,i;
  for(i=0;i<2;i++){var q=(ph+i*.5)%1,y=ly0(0)+q*(ly0(2)+LP-ly0(0));
    var p=quadW([TB.x0-6,y,TB.z0-6],[TB.x0-6,y,TB.z1+6],[TB.x1+6,y,TB.z1+6],[TB.x1+6,y,TB.z0-6]);
    poly(p,'rgba(79,227,177,'+(.16*a*(1-Math.abs(q-.5)))+')','rgba(112,255,208,'+(.7*a*(1-Math.abs(q-.5)))+')')}
}
/* ---------- ana çizim ---------- */
function draw(){
  hits=[];setCam();lightFaces();
  ctx.setTransform(dpr,0,0,dpr,0,0);ctx.globalAlpha=1;ctx.clearRect(0,0,W,H);
  backdrop();
  plate();
  /* sıra: kameraya uzak olan kule önce */
  var camOnMain=camP[0]<140;
  function mainB(){drawBuilding(MB,0,0,4)}
  function towerB(){drawBuilding(TB,4,4,3)}
  var gm=vis[0]<1||sel>=0&&sel<4?1:1;
  if(camOnMain){towerGhost(towerB);mainB()}else{mainB();towerGhost(towerB)}
  ctx.globalAlpha=1;
  jtag=jpap=null;truck();
  roof();
  drawTrail();
  if(journey>=0){var jp=jpos();drawJToken({x:jp[0],y:jp[1],z:jp[2]});towerPulse()}
  labels();
}
function towerGhost(fn){fn()}
/* ---------- kamera hedefleri ---------- */
function floorZoom(b){var k=Math.min(W/560,H/430),w=b.x1-b.x0;return Math.max(1.2,Math.min(2.9,Math.min(.7*W/(w*k),.62*H/(190*k))))}
/* yolculukta bütün bina (kule ve yıldız dahil) kadrajda kalır; kamera etkin kata hafifçe kayar */
function fitJourney(o,js){
  var ex=js.truck?[0,0,-204]:null,pts=[],xs=[MB.x0-6,MB.x1+6],zs=[MB.z0-6,MB.z1+6],i,j,k;
  for(i=0;i<2;i++)for(j=0;j<2;j++){pts.push([xs[i],0,zs[j]],[xs[i],TOP+10,zs[j]],[i?TB.x1+6:TB.x0-6,0,j?TB.z1:TB.z0],[i?TB.x1+6:TB.x0-6,ly0(2)+LP,j?TB.z1:TB.z0])}
  pts.push([45,TOP+70+22,0]);if(ex)pts.push(ex);
  var fy=js.star?TOP+30:ly0(js.sel)+30,cx=70,cy=lerp(165,fy,.3);
  o.tx=lerp(cx,0,.18);o.ty=cy;o.pitch=.58;
  var yw=goal.yaw,c=Math.cos(yw),s2=Math.sin(yw),cP=Math.cos(o.pitch),sP=Math.sin(o.pitch),kk=Math.min(W/560,H/430),mTop=H<420?40:46,mBot=H<420?24:30,z=1,n;
  for(n=0;n<3;n++){
    var mx=1,up=1,dn=1;
    pts.forEach(function(p){var dx=p[0]-o.tx,y1=p[1]-o.ty,xr=c*dx+s2*p[2],zr=-s2*dx+c*p[2],u=y1*cP+zr*sP,zc=zr*cP-y1*sP,sc=FD/(FD+zc)*kk;
      mx=Math.max(mx,Math.abs(xr*sc));if(u>0)up=Math.max(up,u*sc);else dn=Math.max(dn,-u*sc)});
    z=Math.max(.55,Math.min(2.4,Math.min((W/2-14)/mx,(H*.52-mTop)/up,(H*.48-mBot)/dn)));
    /* üst ve alt boşluğu dengele: hedefi kaydır */
    var st=(H*.52-mTop)-up*z,sb=(H*.48-mBot)-dn*z;o.ty-=(st-sb)/2/(cP*kk*z);
  }
  o.zoom=z;
}
function setGoal(){
  var o=goal;
  if(sel>=0&&sel<4){o.tx=0;o.ty=ly0(sel)+26;o.zoom=floorZoom(MB);o.pitch=.62}
  else if(sel===4){o.tx=210;o.ty=ly0(1)+26;o.zoom=floorZoom(TB);o.pitch=.6}
  else if(sel===-2){o.tx=40;o.ty=190;o.zoom=.95;o.pitch=.42}
  else{o.tx=70;o.ty=128;o.zoom=.8;o.pitch=.42}
  if(journey>=0&&J[journey])fitJourney(o,J[journey]);
  if(az){cam.tx=o.tx;cam.ty=o.ty;cam.zoom=o.zoom;cam.pitch=o.pitch}
  var vg=[1,1,1,1,1,1,1];
  var cs2=sel;if(journey>=0&&J[journey])cs2=J[journey].sel;
  if(cs2>=0&&cs2<4){var gh=journey>=0?.2:0;for(var i=0;i<4;i++)vg[i]=i<=cs2?1:gh;vg[4]=vg[5]=vg[6]=journey>=0&&J[journey]&&J[journey].star?.7:.3}
  else if(cs2===4){vg[5]=1;vg[4]=1;vg[6]=0;for(i=0;i<4;i++)vg[i]=.2}
  visG=vg;
  cut=cs2>=0&&cs2<4?cs2:cs2===4?5:-1;sec.classList.toggle('ic',cut>=0);
  if(az){for(i=0;i<7;i++)vis[i]=vg[i]}
}
/* ---------- panel ---------- */
var modeTabs=[];
function setMode(m){
  modeTabs.forEach(function(b,i){b.setAttribute('aria-pressed',i===m)});
  $('bn-kat').hidden=m!==0;$('bn-yol').hidden=m!==1;sec.classList.toggle('yol',m===1);obstacles();
  if(m===1){stopJ(true);sel=-1;selDesk=-1;fixH();jstep(0,true);oynat(0)}else{stopJ(true);journey=-1;jt=0;jtag=null;if(sel<0)pickClear()}
}
function pickClear(){$('bn-ft').textContent='Bir kat seçin';$('bn-fd').textContent='Binadaki bir kata ya da yukarıdaki düğmelerden birine dokunun. O kattaki masalar burada açılır.';plan.hidden=true;dk.hidden=true;setGoal();redraw()}
var tabB=[];
[3,2,1,0,4].forEach(function(i){
  var b=document.createElement('button');b.type='button';b.setAttribute('aria-pressed','false');
  b.textContent=i===4?'Denetim':'Kat '+(i+1);b.onclick=function(){if(sel===i&&false)return;pick(i)};tabs.appendChild(b);tabB[i]=b;
});
function marks(){tabB.forEach(function(b,i){b.setAttribute('aria-pressed',i===sel)});$('bn-star').setAttribute('aria-pressed',sel===-2)}
function pick(i){
  if(journey>=0){stopJ(true);journey=-1;jtag=null;modeTabs[0].onclick()}
  sel=i;selDesk=-1;marks();setGoal();redraw();lastInput=TIME;var k=K[i];
  $('bn-ft').textContent=(i===4?'':'Kat '+(i+1)+' · ')+k.ad;$('bn-fd').textContent=k.ne;
  plan.hidden=false;plan.innerHTML='';dk.hidden=true;
  k.m.forEach(function(m,j){
    var b=document.createElement('button');b.type='button';b.className=S[m[1]][0];b.setAttribute('aria-pressed','false');
    b.innerHTML='<b></b><small><i class="bn-dot '+S[m[1]][0]+'"></i>'+S[m[1]][1]+'</small>';b.firstChild.textContent=m[0];
    b.onclick=function(){desk(j)};plan.appendChild(b);
  });
}
function desk(j){
  var m=K[sel].m[j];selDesk=j;
  [].forEach.call(plan.children,function(b,x){b.setAttribute('aria-pressed',x===j)});
  dk.hidden=false;dk.className='bn-desk '+S[m[1]][0];dk.innerHTML='<b></b><span></span>';
  dk.firstChild.textContent=m[0];dk.lastChild.textContent=m[2];redraw();
}
function starPick(){
  if(journey>=0){stopJ(true);journey=-1;jtag=null;modeTabs[0].onclick()}
  sel=-2;selDesk=-1;marks();setGoal();redraw();plan.hidden=true;
  $('bn-ft').textContent='Karar sizde';$('bn-fd').textContent='Bütün katların ve Bağımsız Denetim kulesinin üstünde kurucular, yani insan vardır.';
  dk.hidden=false;dk.className='bn-desk k';dk.innerHTML='<b>Karar sizde</b><span>Dijital ofis hazırlığı yapar ve size sunar; para, imza ve dışarıya gönderim kararı her zaman insandadır.</span>';
}
$('bn-star').onclick=starPick;
/* yolculuk paneli */
var yl=$('bn-adim'),jbtn=[],jtimer=0,jplay=false,ST=[4600,4600,5200,4600,4600,4800,6800];
ADIM.forEach(function(a,i){
  var li=document.createElement('li'),b=document.createElement('button');b.type='button';b.setAttribute('aria-pressed','false');
  b.innerHTML='<b></b><small></small><span></span><em></em>';
  b.children[0].textContent=(i+1)+'. '+a.t;b.children[1].textContent=a.m;b.children[2].textContent=a.d;b.children[3].textContent='Çıktı: '+a.c;
  b.onclick=function(){if(az){jstep(i,false)}else oynat(i)};li.appendChild(b);yl.appendChild(li);jbtn.push(b);
});
/* panel yüksekliği adımdan adıma değişmesin: en uzun açık adıma göre sabitle */
function fixH(){
  if($('bn-yol').hidden)return;var cur=-1,mx=0;jbtn.forEach(function(b,x){if(b.getAttribute('aria-pressed')==='true')cur=x});
  yl.style.minHeight='';
  jbtn.forEach(function(b,x){jbtn.forEach(function(c,y){c.setAttribute('aria-pressed',y===x)});mx=Math.max(mx,yl.offsetHeight)});
  jbtn.forEach(function(c,y){c.setAttribute('aria-pressed',y===cur)});yl.style.minHeight=mx+'px';
}
function stopJ(keep){jplay=false;clearTimeout(jtimer);var p=$('bn-oynat');if(p)p.textContent=az?'Sonraki adım':'Baştan izle'}
function jstep(i,silent){
  if(i===0){trail=[];trailAmb=[]}journey=i;jt=az?1:0;jh=az?1:0;sel=-1;selDesk=-1;marks();
  jbtn.forEach(function(b,x){b.setAttribute('aria-pressed',x===i);b.dataset.bitti=x<i?'1':''});
  if(az){/* hareket yok: önceki adımların izi ve bu adımın yolu doğrudan çizilir */
    var q,k,t;for(var s0=0;s0<=i;s0++)for(k=0;k<=24;k++){t=k/24;q=pathAt(J[s0].pts,t);trailPush(q,J[s0].amb)}}
  setGoal();redraw();lastInput=TIME
}
/* 12.12 başkan: düğme yok, yolculuk hep kendiliğinden döner (son adımdan sonra kısa ara, baştan). Azaltılmış harekette elle "Sonraki adım". */
function oynat(bas){if(az)return;clearTimeout(jtimer);jplay=true;
  (function go(i){if(!jplay)return;jstep(i,false);jtimer=setTimeout(function(){go(i<ADIM.length-1?i+1:0)},ST[i]+(i===ADIM.length-1?1600:0))})(bas||0)}
$('bn-oynat').hidden=!az;
$('bn-oynat').onclick=function(){jstep((journey+1)%ADIM.length,false)};
['Katlar','Dosyanın yolculuğu'].forEach(function(t,i){
  var b=document.createElement('button');b.type='button';b.textContent=t;b.setAttribute('aria-pressed',i===0);
  b.onclick=function(){setMode(i)};$('bn-mod').appendChild(b);modeTabs.push(b);
});
modeTabs[0].onclick=function(){modeTabs.forEach(function(b,i){b.setAttribute('aria-pressed',i===0)});$('bn-kat').hidden=false;$('bn-yol').hidden=true;sec.classList.remove('yol');obstacles();journey=-1;jt=0;jtag=null;stopJ(true);if(sel<0)pickClear();else{setGoal();redraw()}};
/* ekran okuyucu: düz liste */
(function(){var ul=$('bn-sr');if(!ul)return;
  K.forEach(function(k,i){var li=document.createElement('li');li.textContent=(k.tower?'Bağımsız Denetim kulesi':'Kat '+(i+1))+' · '+k.ad+': '+k.m.map(function(m){return m[0]+' ('+S[m[1]][1].toLowerCase()+')'}).join(', ')+'.';ul.appendChild(li)});
  [['Dosya yolculuğu, yedi adım: teslim gelir; belge okunur; sipariş, irsaliye ve sayım karşılaştırılır (2 koli fark); ayrı gözle kontrol edilir; ekip lideri ve kalite kapısından geçer; öneri hazırlanır; karar sizde kalır. Bağımsız Denetim sonradan örneklem kontrolü yapar. Rakamlar temsilidir.'],['Gece yalnızca çalışan masaların ışığı yanar. Gösterim temsilidir.']].forEach(function(t){var li=document.createElement('li');li.textContent=t[0];ul.appendChild(li)})})();
/* ---------- döngü ---------- */
var running=false,visible=false,raf=0,last=0,acc=0,pend=false;
function redraw(){if(az){if(!pend){pend=true;requestAnimationFrame(function(){pend=false;timeUpdate();draw()})}}}
function timeUpdate(){
  var d=new Date(),h=d.getHours()+d.getMinutes()/60;
  hr=h;skyAt(hr);
}
function frame(now){
  raf=0;if(!visible||document.hidden){running=false;return}
  raf=requestAnimationFrame(frame);
  var dt=Math.min(.08,(now-last)/1000);if(dt<.022)return;last=now;TIME+=dt;
  var a=1-Math.exp(-dt*(drag?16:5.2)),i;
  for(i in goal)cam[i]+=(goal[i]-cam[i])*a;
  for(i=0;i<7;i++)vis[i]+=(visG[i]-vis[i])*(1-Math.exp(-dt*6));par.sx+=(par.x-par.sx)*(1-Math.exp(-dt*4));par.sy+=(par.y-par.sy)*(1-Math.exp(-dt*4));
  if(journey>=0&&jt<1){var q=jpos();trailPush(q,J[journey].amb)}
  if(journey>=0&&jt>=1)jh+=dt;
  if(!drag&&TIME-lastInput>3.5&&sel===-1&&journey<0)goal.yaw+=dt*.06;
  if(journey>=0&&jt<1)jt=Math.min(1,jt+dt/J[journey].mv);
  if(Math.floor(TIME)!==lastHr){lastHr=Math.floor(TIME);timeUpdate()}
  draw();
}
function run(){if(az){redraw();return}if(visible&&!document.hidden&&!raf){running=true;last=performance.now();raf=requestAnimationFrame(frame)}}
/* ---------- boyut ---------- */
function obstacles(){
  obst=[];var sr=stage.getBoundingClientRect();
  ['.bn-legend','.bn-star'].forEach(function(q){var e=stage.querySelector(q);if(!e)return;var cs3=getComputedStyle(e);if(cs3.display==='none')return;var r=e.getBoundingClientRect();if(r.width)obst.push([r.left-sr.left,r.top-sr.top,r.width,r.height])});
}
function size(){
  var r=stage.getBoundingClientRect();W=Math.max(200,Math.round(r.width));H=Math.max(200,Math.round(r.height));
  dpr=Math.min(window.devicePixelRatio||1,W<520?1.5:2);
  cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr);cv.style.width=W+'px';cv.style.height=H+'px';
  obstacles();setGoal();if(az){setGoal()}redraw();if(!$('bn-yol').hidden)fixH();
}
/* ---------- girdi ---------- */
function inPoly(p,x,y){var c=false,n=p.length,i,j=n-2;for(i=0;i<n;i+=2){if(((p[i+1]>y)!==(p[j+1]>y))&&(x<(p[j]-p[i])*(y-p[i+1])/(p[j+1]-p[i+1])+p[i]))c=!c;j=i}return c}
function hitAt(x,y){
  if(starHit&&Math.hypot(x-starHit[0],y-starHit[1])<starHit[2])return 'star';
  for(var i=hits.length-1;i>=0;i--){var h=hits[i],p=h[1];if(inPoly(p,x,y))return h[0]}
  return null;
}
function rel(e){var r=cv.getBoundingClientRect();return [e.clientX-r.left,e.clientY-r.top]}
stage.addEventListener('pointerdown',function(e){
  if(e.target.closest('button'))return;var p=rel(e);drag={x:e.clientX,y:e.clientY,yaw:goal.yaw,pit:goal.pitch,t:e.pointerType,px:p[0],py:p[1]};moved=false;lastInput=TIME;
  try{stage.setPointerCapture(e.pointerId)}catch(x){}
});
stage.addEventListener('pointermove',function(e){
  if(!drag){if(e.pointerType==='mouse'){var p=rel(e),h=hitAt(p[0],p[1]);stage.style.cursor=h!=null?'pointer':'grab';par.x=p[0]/W*2-1;par.y=p[1]/H*2-1}return}
  var dx=e.clientX-drag.x,dy=e.clientY-drag.y;
  if(!moved&&Math.abs(dx)+Math.abs(dy)<7)return;moved=true;stage.classList.add('drag');lastInput=TIME;
  goal.yaw=drag.yaw+dx*.0075;
  if(drag.t==='mouse')goal.pitch=Math.max(.2,Math.min(.9,drag.pit+dy*.004));
  if(az){cam.yaw=goal.yaw;cam.pitch=goal.pitch;redraw()}
});
function endDrag(e){
  if(!drag)return;var d=drag;drag=null;stage.classList.remove('drag');
  if(!moved){var h=hitAt(d.px,d.py);
    if(h==='star')starPick();
    else if(typeof h==='number'){if(journey>=0){modeTabs[0].onclick()}pick(h)}
    else if(typeof h==='string'&&h[0]==='d'&&sel>=0)desk(+h.slice(1));
  }
}
stage.addEventListener('pointerleave',function(){par.x=par.y=0});stage.addEventListener('pointerup',endDrag);stage.addEventListener('pointercancel',function(){drag=null;stage.classList.remove('drag')});
stage.addEventListener('keydown',function(e){
  var k=e.key;if(k==='ArrowLeft'||k==='ArrowRight'){goal.yaw+=(k==='ArrowLeft'?-.18:.18);lastInput=TIME;if(az){cam.yaw=goal.yaw;redraw()}e.preventDefault()}
  else if(k==='Escape'&&(sel!==-1||journey>=0)){modeTabs[0].onclick();sel=-1;marks();pickClear()}
});
/* ışık düğmesi */
/* ---------- başlangıç ---------- */
jbuild();timeUpdate();
if(az){cam.yaw=goal.yaw=-.52}
size();marks();setGoal();
if(window.ResizeObserver)new ResizeObserver(function(){size()}).observe(stage);else addEventListener('resize',size);
var otoOldu=false,elle=false;stage.addEventListener('pointerdown',function(){elle=true},{once:true});$('bn-mod').addEventListener('click',function(e){if(e.isTrusted)elle=true});function ilkOto(){if(otoOldu||elle||az)return;otoOldu=true;modeTabs[1].onclick()}
if('IntersectionObserver' in window)new IntersectionObserver(function(es){es.forEach(function(e){visible=e.isIntersecting;sec.classList.toggle('dur',!visible);if(visible){run();ilkOto()}})},{threshold:.45}).observe(stage);else{visible=true;run()}
document.addEventListener('visibilitychange',function(){if(!document.hidden)run()});
sec.classList.add('hazir');
window.__bina={pills:function(){return lastPills},cost:function(){var t=performance.now();for(var i=0;i<60;i++)draw();return (performance.now()-t)/60},get fps(){return TIME},sel:function(i){pick(i)},j:function(i){modeTabs[1].onclick();jstep(i)},yaw:function(y){goal.yaw=y;cam.yaw=y;redraw()}};
})();
