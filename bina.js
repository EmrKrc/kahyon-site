/* Kahyon vitrin · dijital ofis binası, 3. sürüm (1212f). Temsili gösterim; canlı veri yok. Dış istek yok, kütüphane yok (Canvas 2B).
   Işık Türkiye saatine göre (Europe/Istanbul, UTC+3; ziyaretçinin saat diliminden bağımsız); azaltılmış harekette tek sabit kare; görünür değilken çizim durur. */
(function(){
var sec=document.getElementById('bina');if(!sec)return;
var cv=document.getElementById('bn-cv');if(!cv||!cv.getContext)return;
var az=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
var EN=document.documentElement.lang==='en',X=(EN&&window.KV_EN&&window.KV_EN.bina)||null;
/* arayüz metinleri: Türkçe varsayılan; İngilizce sayfada en/veri-bina.js değerleri üstüne yazar (mantık ve çizim tek, yalnız metin tablosu dile göre) */
var U={esit:'Eşit',firma:'FİRMA',denetim:'DENETİM',kat:'Kat ',denT:'Denetim',pickT:'Bir kat seçin',pickD:'Bir kata, Denetim bölümüne ya da firmaya dokunun. Masalar burada açılır.',
 firmT:'Müşteri firma',firmD:'Belgeler buradan gelir, karar burada verilir. Dosya hazırlanınca öneriyle birlikte buraya döner.',
 karar:'Karar sizde',kararF:'Bütün katların ve Denetim bölümünün üstünde kurucular, yani insan vardır.',kararD:'Dijital ofis hazırlığı yapar ve size sunar; para, imza ve dışarıya gönderim kararı her zaman insandadır.',
 scn:'Senaryo ',stepAria:function(n){return n+'. adım: '},out:'Çıktı: ',next:'Sonraki adım',modes:['Katlar','Dosyanın yolculuğu','Firma olarak deneyin'],
 srDen:'Bağımsız Denetim bölümü, ana binanın en üst katında',srFirm:'Müşteri firma binası, yan bina',
 srT1a:'Dosya yolculuğu, beş senaryo; her biri firmadan başlar ve firmaya döner: ',srT1b:'. Temiz teslimde karar gerekmez; eksik koli, eksik belge ve okunamayan belgede firmaya tek ve net istek ya da karar gider; Bağımsız Denetim sonradan örnekleyerek kontrol eder. Rakamlar temsilidir.',
 srT2:'Pencere ışıkları gündüz ve gece görünümüne göre değişir. Gösterim temsilidir.',
 tur:'Ofisi gez',onc:'Önceki',son:'Sonraki',dur:'Durdur',durak:function(n,t){return 'Durak '+n+' / '+t},
 gir:'Ne girer',cik:'Ne çıkar',kar:'Sizde kalan',al:'Ne alır',bak:'Neye bakar',ur:'Ne üretir',kon:'Kontrol eden'};
if(X)for(var uk in X.U)U[uk]=X.U[uk];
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
  ['Hatlar arası koordinasyon masası','c','İki hat arasında kalan işi alır ve ilgili hatta ulaştırır.'],
  ['Günlük koordinasyon masası','c','Ofisin günlük koordinasyonunu yürütür.'],
  ['Planlama ve kapasite masası','c','Takımlar arasındaki iş yükünü dengeler ve istisna dosyaları üste taşır.'],
  ['Genel takip ve risk masası','k','Riskli ve istisna konuları değerlendirir, size öneri olarak sunar; kararı kendisi vermez.']]},
 {ad:'Bağımsız Denetim',ne:'Ana binanın en üst katı, altın tonlu camla ayrıca işaretli. Kuruculara bağlıdır, Genel takip ve risk masası dahil herkesi denetler; bulgularını doğrudan kuruculara bildirir.',m:[
  ['Başdenetçi','c','Denetimin başıdır; önemli bulguyu doğrudan kuruculara bildirir.'],
  ['Üst denetçiler','b','Para, belge ve yetki konularında bağımsız kontrol yapar.'],
  ['Denetim masaları','c','Gecikme, akış ve kalite kayıtlarını tarar, bulguları toplar.']]},
 {ad:'Müşteri firma',firm:1,ne:'Belgeler buradan gelir, karar burada verilir.',m:[]}
];
/* ofis turu (kat başına: ne girer, ne çıkar, sizde kalan karar) ve masa iş kartı (ne alır, neye bakar, ne üretir, kim kontrol eder).
   Metinler yukarıdaki kat ve masa açıklamalarından türetilmiştir; açıklamada karşılığı olmayan alan boş bırakılır ve kartta gösterilmez. */
var TUR=[
 {g:'Firmadan gelen belge.',c:'Okunmuş, karşılaştırılmış ve kayda işlenmiş dosya; uyuşmazlık varsa durdurulan dosya.',k:'Fark çıkarsa ne yapılacağına siz karar verirsiniz.'},
 {g:'Kat 1’de hazırlanan iş.',c:'Bağımsız kontrol kaydı ve durdurulan dosyanın düzeltme takibi.',k:'Onay ve ret sizde kalır.'},
 {g:'Masanın ve ekip yönetim masasının çözemediği, takılan iş.',c:'Sıradaki masaya taşınan dosya; kapasite ve kaynak kararı.',k:'Para, imza ve dışarıya gönderim kararı sizdedir.'},
 {g:'Riskli ve istisna konular.',c:'Size sunulan öneri.',k:'Son karar sizde kalır.'},
 {g:'Gecikme, akış ve kalite kayıtları; para, belge ve yetki konuları.',c:'Bulgular; önemli bulgu doğrudan kuruculara bildirilir.',k:'Dosyanızdaki onay ve karar yine sizde kalır.'}];
var IS=[
 [['Gelen belge','Belgenin türü ve eksiği','Açılmış dosya','Kat 2 · Bağımsız kontrol'],
  ['Dosyadaki belge','Belgedeki alanlar','Okunan alanlar ve her alanın sayfa notu','Kat 2 · Bağımsız kontrol'],
  ['Okunan bilgi','Bağımsız kaynakla uyuşup uyuşmadığı','Uyuşmazlık varsa durdurulan dosya','Kat 2 · Bağımsız kontrol'],
  ['Kontrolden geçen bilgi','','Kayda işlenmiş bilgi','Bağımsız Denetim']],
 [['Hazırlanan iş','İşin tamamı, baştan','Bağımsız kontrol kaydı','Bağımsız Denetim'],
  ['Takımın günlük işi','İş dengesi ve durdurulan dosyanın düzeltmesi','Düzeltme takibi','Bağımsız Denetim']],
 [['Masanın ve ekip yönetim masasının çözemediği dosya','Takılan dosya','','Bağımsız Denetim'],
  ['Hattaki dosyalar','Sıradaki masaya gidip gitmediği','Sahipsiz işin işareti ve ilgili masaya taşınması','Bağımsız Denetim'],
  ['','Hattın kapasitesi ve kaynağı','Kapasite ve kaynak kararı','Bağımsız Denetim']],
 [['İki hat arasında kalan iş','İşin hangi hatta ait olduğu','İlgili hatta ulaşan iş','Bağımsız Denetim'],
  ['Hat sorumlularının işi','Günlük koordinasyon','','Bağımsız Denetim'],
  ['Takımların iş yükü','Takımlar arasındaki denge','Üste taşınan istisna dosya','Bağımsız Denetim'],
  ['Riskli ve istisna konular','Konunun değerlendirmesi','Size sunulan öneri; kararı kendisi vermez','Bağımsız Denetim']],
 [['Denetim bulguları','Önemli bulgu','Kuruculara doğrudan bildirim','Kurucular'],
  ['','Para, belge ve yetki konuları','Bağımsız kontrol','Kurucular'],
  ['Gecikme, akış ve kalite kayıtları','Kayıtların taranması','Toplanan bulgular','Kurucular']]];
var KISA=[['Belge kabul','Okuma','Karşılaştırma','Kayıt'],['Bağımsız kontrol','Ekip yönetimi'],['Birim yönetimi','Hat koordinasyon','Hat yönetimi'],['Hatlar arası','Günlük koordinasyon','Planlama','Genel takip ve risk'],['Başdenetçi','Üst denetçiler','Denetim masaları'],[]];
/* senaryolar: her adım f (çıkış) → to (varış); st: g yeşil (yolunda) · y sarı (bekliyor) · r kırmızı (sorun var); fm firma penceresi işareti */
var LB={FIRMA:'Firma',KABUL:'Kat 1 · Belge kabul',OKUMA:'Kat 1 · Okuma',KARS:'Kat 1 · Karşılaştırma',KAYIT:'Kat 1 · Kayıt',KONTROL:'Kat 2 · Bağımsız kontrol',HAT:'Kat 3 · Hat koordinasyon',RISK:'Kat 4 · Genel takip ve risk',DEN0:'Denetim · Başdenetçi',DEN1:'Denetim · Üst denetçiler',DEN2:'Denetim · Denetim masaları'};
var SCN=[
 {ad:'Temiz teslim',kis:'Temiz',ton:'g',steps:[
  {f:'FIRMA',to:'KABUL',t:'Teslim gelir',d:'Firmanızın yetkilisi irsaliye ve teslim fişini portala ekler; belge kabul masası dosyayı açar.',c:'açılan dosya · irsaliye 22 koli yazıyor',x:'İrsaliye: 22 koli'},
  {f:'KABUL',to:'OKUMA',t:'Belge okunur',d:'Okuma masası alanları okur ve her alanın hangi sayfadan alındığını not eder.',c:'alanlar ve sayfa kanıtı',x:'Sayfa kanıtıyla okundu'},
  {f:'OKUMA',to:'KARS',t:'Üç kaynak aynı',d:'Sipariş 22, irsaliye 22, sayım 22 koli: fark yok.',c:'karşılaştırma tablosu · fark yok',x:'22 / 22 / 22 koli',cmp:1,bd:'Eşit'},
  {f:'KARS',to:'KONTROL',t:'Bağımsız kontrol onaylar',d:'Hazırlayandan ayrı masa aynı belgeleri baştan sayar ve onaylar.',c:'bağımsız kontrol kaydı · onaylandı',x:'Onaylandı'},
  {f:'KONTROL',to:'HAT',t:'Kalite kapısı',d:'Dosya tamam, kanıtlar ekli: kapıdan geçer.',c:'kapıdan geçti · kanıtlar ekli',x:'Kanıtlar tam'},
  {f:'HAT',to:'FIRMA',t:'Dosya kapanır',d:'Dosya kapanır; firmanıza “teslim kayda geçti” bilgisi gider. Karar gerekmez.',c:'teslim kayda geçti · karar gerekmez',x:'Teslim kayda geçti',fm:'ok'}]},
 {ad:'Eksik koli',kis:'Koli',ton:'r',steps:[
  {f:'FIRMA',to:'KABUL',t:'Teslim gelir',d:'Firmanızın yetkilisi irsaliye ve teslim fişini portala ekler; belge kabul masası dosyayı açar.',c:'açılan dosya · irsaliye 22 koli yazıyor',x:'İrsaliye: 22 koli'},
  {f:'KABUL',to:'OKUMA',t:'Belge okunur',d:'Okuma masası alanları okur ve her alanın hangi sayfadan alındığını not eder.',c:'alanlar ve sayfa kanıtı',x:'Sayfa kanıtıyla okundu'},
  {f:'OKUMA',to:'KARS',t:'Fark bulunur',d:'Sipariş 22, irsaliye 22, sayım 20 koli: fark kırmızıyla işaretlenir.',c:'karşılaştırma tablosu · 2 koli eksik',x:'22 / 22 / 20 koli',cmp:1,bd:'−2',st:'r'},
  {f:'KARS',to:'KONTROL',t:'Ayrı gözle kontrol',d:'Hazırlayandan bağımsız masa aynı belgeleri baştan sayar ve farkı doğrular.',c:'bağımsız kontrol kaydı · fark doğrulandı',x:'Fark doğrulandı',st:'r'},
  {f:'KONTROL',to:'HAT',t:'Kalite kapısı',d:'Dosya tamam mı, kanıtlar ekli mi? Tamamsa kapıdan geçer, eksikse geri döner.',c:'kapıdan geçti · kanıtlar ekli',x:'Kanıtlar tam',st:'r'},
  {f:'HAT',to:'RISK',t:'Öneri hazırlanır',d:'“Tedarikçiden 2 koli için düzeltme faturası ya da eksik tutanağı istensin” önerisi ve tutanak taslağı hazırlanır.',c:'öneri + tutanak taslağı',x:'Öneri hazır',st:'r'},
  {f:'RISK',to:'FIRMA',t:'Karar sizde',d:'Dosya öneriyle birlikte size döner; kabul, iade ya da tedarikçiye yazmak sizin kararınız.',c:'karar sizde · Bağımsız Denetim sonradan örnekler, dosyaya dokunmaz',x:'Karar sizde',st:'y',fm:'star'}]},
 {ad:'Eksik belge',kis:'Belge',ton:'y',steps:[
  {f:'FIRMA',to:'KABUL',t:'Teslim gelir',d:'Firmanızdan irsaliye gelir; teslim fişi ekte yok.',c:'açılan dosya · teslim fişi eksik',x:'Teslim fişi yok',st:'y'},
  {f:'KABUL',to:'KABUL',t:'Dosya beklemeye alınır',d:'Dosya “firmadan bekleniyor” durumuna geçer; eksik belge tahmin edilmez.',c:'durum: firmadan bekleniyor',x:'Firmadan bekleniyor',st:'y'},
  {f:'KABUL',to:'FIRMA',t:'Firmaya tek istek',d:'Firmanıza tek ve net istek gider: teslim fişi gerekli, çünkü teslim edilen koli sayısı onsuz doğrulanamaz.',c:'istek: teslim fişi (nedeniyle birlikte)',x:'Teslim fişi istendi',st:'y',fm:'ask'},
  {f:'FIRMA',to:'KABUL',t:'Belge gelir',d:'Firmanızın yetkilisi teslim fişini portala ekler; dosya kaldığı yerden sürer.',c:'dosya yeniden açıldı · eksik tamam',x:'Teslim fişi geldi'},
  {f:'KABUL',to:'KARS',t:'Okunur ve karşılaştırılır',d:'Belgeler okunur; sipariş, irsaliye ve sayım yan yana konur: fark yok.',c:'karşılaştırma tablosu · fark yok',x:'22 / 22 / 22 koli',cmp:1,bd:'Eşit'},
  {f:'KARS',to:'KONTROL',t:'Akış sürer',d:'Bağımsız kontrol onaylar; dosya normal akışla kalite kapısına gider.',c:'bağımsız kontrol kaydı · onaylandı',x:'Onaylandı'}]},
 {ad:'Okunamayan belge',kis:'Okuma',ton:'r',steps:[
  {f:'FIRMA',to:'KABUL',t:'Teslim gelir',d:'Firmanızdan irsaliye fotoğrafı gelir; belge kabul masası dosyayı açar.',c:'açılan dosya · irsaliye fotoğrafı',x:'İrsaliye fotoğrafı'},
  {f:'KABUL',to:'OKUMA',t:'Belge okunamaz',d:'Fotoğraf bulanık, ikinci sayfa eksik: okuma masası “okunamadı” der, tahmin etmez.',c:'okunamadı · hiçbir alan doldurulmadı',x:'Okunamadı',bd:'?',st:'r'},
  {f:'OKUMA',to:'OKUMA',t:'Dosya bekler',d:'Dosya “firmadan bekleniyor” durumuna geçer; kayıt ve karşılaştırma başlamaz.',c:'durum: firmadan bekleniyor',x:'Firmadan bekleniyor',st:'y'},
  {f:'OKUMA',to:'FIRMA',t:'Yeniden çekim istenir',d:'Firmanıza net istek gider: irsaliyenin iki sayfası da düz ve aydınlık yeniden çekilsin.',c:'istek: irsaliye yeniden çekim',x:'Yeniden çekim istendi',st:'y',fm:'ask'},
  {f:'FIRMA',to:'OKUMA',t:'Net fotoğraf gelir',d:'Yeni fotoğraf gelir; alanlar okunur ve her alan sayfa kanıtıyla işlenir.',c:'alanlar ve sayfa kanıtı',x:'Okundu'},
  {f:'OKUMA',to:'KARS',t:'Akış sürer',d:'Karşılaştırma yapılır; fark yoksa dosya bağımsız kontrole ilerler.',c:'karşılaştırma tablosu · fark yok',x:'22 / 22 / 22 koli',cmp:1,bd:'Eşit'}]},
 {ad:'Denetim örneklemi',kis:'Denetim',ton:'g',steps:[
  {f:'FIRMA',to:'KAYIT',t:'Kapanmış teslim',d:'Firmanızın daha önce temiz kapanmış bir teslimi kayıt masasında durur.',c:'kapalı dosya · karar gerekmemişti',x:'Kapalı dosya'},
  {f:'KAYIT',to:'DEN2',t:'Örnek seçilir',d:'Denetim masaları kapanmış dosyalar arasından örnek seçer; dosyaya dokunmaz, kopyasını okur.',c:'örneklem kaydı',x:'Örneğe alındı'},
  {f:'DEN2',to:'DEN1',t:'Baştan kontrol',d:'Üst denetçiler sipariş, irsaliye ve sayımı hazırlayandan bağımsız yeniden karşılaştırır.',c:'denetim karşılaştırması',x:'22 / 22 / 22 koli',cmp:1,bd:'Eşit'},
  {f:'DEN1',to:'DEN0',t:'Tutarlı çıkar',d:'Üç kaynak tutarlı; bulgu yok. Başdenetçi sonucu onaylar.',c:'bulgu yok',x:'Tutarlı'},
  {f:'DEN0',to:'DEN0',t:'Kayda geçer',d:'Sonuç denetim kaydına yazılır; kuruculara görünür.',c:'denetim kaydı · tutarlı',x:'Kayda geçti'},
  {f:'DEN0',to:'FIRMA',t:'Firmaya bilgi',d:'Firmanıza “teslim bağımsız kontrolden de geçti” bilgisi gider; sizden bir şey beklenmez.',c:'bilgi · işlem gerekmez',x:'Denetimden de geçti',fm:'ok'}]}
];
if(X){S=X.S;K=X.K;KISA=X.KISA;LB=X.LB;SCN=X.SCN;if(X.TUR)TUR=X.TUR;if(X.IS)IS=X.IS}
var ADIM=SCN[0].steps;
var $=function(i){return document.getElementById(i)},stage=$('bn-stage'),tabs=$('bn-tabs'),plan=$('bn-plan'),dk=$('bn-dk');
var ctx=cv.getContext('2d'),W=600,H=440,dpr=1,FONT='600 14px system-ui,sans-serif',FONTB='700 14px system-ui,sans-serif';

/* ---------- tema: tuval renkleri (sahne koyu-teal paletle yazıldı) iki temaya eşlenir ----------
   Koyu: Gece mavisi. Açık: sahnenin tamamı açık tondadır (açık gök, soluk tepeler, beyaz zemin, krem gövde, yeşil pencere, bal rengi üst kat);
   ana yüzeyler çizim yerinde açık renkle verilir (AC ile, '!' önekli renk eşlemeden geçmez), kalan ayrıntılar aşağıdaki eşlemeyle açılır.
   Her fillStyle/strokeStyle/addColorStop rengi tek yerden geçer; sıcak (sarı/kırmızı) durum renkleri korunur. */
var TEMA={acik:false},TCACHE={},TCN=0;
function temaOku(){var t=document.documentElement.getAttribute('data-tema');TEMA.acik=t?t==='acik':!(window.matchMedia&&matchMedia('(prefers-color-scheme: dark)').matches);TCACHE={};TCN=0}
function toHSL(r,g,b){r/=255;g/=255;b/=255;var mx=Math.max(r,g,b),mn=Math.min(r,g,b),l=(mx+mn)/2,h=0,s=0,d=mx-mn;if(d){s=l>.5?d/(2-mx-mn):d/(mx+mn);h=mx===r?(g-b)/d+(g<b?6:0):mx===g?(b-r)/d+2:(r-g)/d+4;h*=60}return [h,s,l]}
function fromHSL(h,s,l){function f(n){var k=(n+h/30)%12,a=s*Math.min(l,1-l);return Math.round(255*(l-a*Math.max(-1,Math.min(k-3,9-k,1))))}return [f(0),f(8),f(4)]}
function mapRGB(r,g,b){
  if(r===28&&g===39&&b===51)return [r,g,b];
  var q=toHSL(r,g,b),h=q[0],s=q[1],l=q[2],warm=s>.3&&(h<70||h>=335);
  if(TEMA.acik){
    if(l>.88)return [r,g,b];
    if(warm)return l>.62?fromHSL(h,s*.9,l*.78):[r,g,b];
    if(l<.1)return [28,39,51];
    if(s>.45&&h>=125&&h<=178&&l>.5)return [30,138,104];
    return fromHSL(160,Math.min(.16,s*.25),Math.max(.2,Math.min(.95,1-l*.75)));
  }
  if(warm||l>.88||s<.08||(r===95&&g===201&&b===162))return [r,g,b];
  if(h>=125&&h<=178&&s>.45)return fromHSL(160,s*.72,l);
  return fromHSL(h>=170&&h<=215?214:h,s*.6,l);
}
var RGBA=/^rgba?\(\s*([\d.]+)[ ,]+([\d.]+)[ ,]+([\d.]+)(?:[ ,\/]+([\d.]+%?))?\s*\)$/,HEX=/^#([0-9a-f]{3}|[0-9a-f]{6})$/i;
function mapC(c){
  if(typeof c!=='string')return c;
  if(c.charCodeAt(0)===33)return c.slice(1);
  var k=TCACHE[c];if(k!==undefined)return k;
  var m=RGBA.exec(c),r,g,b,a=1;
  if(m){r=+m[1];g=+m[2];b=+m[3];if(m[4]!==undefined)a=m[4];}
  else{m=HEX.exec(c);if(!m)return c;var x=m[1];if(x.length===3)x=x[0]+x[0]+x[1]+x[1]+x[2]+x[2];r=parseInt(x.slice(0,2),16);g=parseInt(x.slice(2,4),16);b=parseInt(x.slice(4,6),16)}
  var o=mapRGB(r,g,b),res=a===1?'rgb('+o[0]+','+o[1]+','+o[2]+')':'rgba('+o[0]+','+o[1]+','+o[2]+','+a+')';
  if(TCN>3000){TCACHE={};TCN=0}TCACHE[c]=res;TCN++;return res;
}
(function(){
  var P=CanvasRenderingContext2D.prototype;
  ['fillStyle','strokeStyle'].forEach(function(n){var d=Object.getOwnPropertyDescriptor(P,n);Object.defineProperty(ctx,n,{configurable:true,get:function(){return d.get.call(ctx)},set:function(v){d.set.call(ctx,mapC(v))}})});
  var G=CanvasGradient.prototype,ac=G.addColorStop;G.addColorStop=function(o,c){return ac.call(this,o,mapC(c))};
})();
temaOku();
/* AC(açık, koyu): açık temada açık rengi eşlemesiz ('!') verir, koyu temada eski rengi */
function AC(a,k){return TEMA.acik?'!'+a:k}
window.addEventListener('kahyon-tema',function(){temaOku();try{timeUpdate();if(!running||az)draw()}catch(e){}});

try{var ff=getComputedStyle(document.body).fontFamily;FONT='600 14px '+ff;FONTB='700 14px '+ff}catch(e){}
/* ---------- geometri ---------- */
var Y0=6,LH=60,LP=66,FD=800;
var MB={x0:-125,x1:125,z0:-90,z1:90,n:4},AB={x0:-125,x1:125,z0:-90,z1:90,n:1},FB={x0:232,x1:332,z0:-72,z1:12,n:2},DOORZ=-30; /* denetim = ana binanın 5. (taç) katı: aynı taban */
var TOP=Y0+4*LP;           /* ana çatı */
var vis=[1,1,1,1,1,1,1],visG=[1,1,1,1,1,1,1];
var sel=-1,cut=-1,journey=-1,jt=0,jh=0,jpath=null,jfrom=null,deskTag=null,obst=[],lastPills=[];
var cam={yaw:-.52,pitch:.42,zoom:.8,tx:95,ty:128},goal={yaw:-.52,pitch:.42,zoom:.8,tx:95,ty:128};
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
var EDGE='rgba(95,201,162,.30)',EDGE2='rgba(95,201,162,.95)';
/* kutu: görünen yüzler (kamera konumuna göre), yüz başına aydınlatma */
function box(x0,y0,z0,x1,y1,z1,alb,o){
  o=o||{};var al=o.al==null?1:o.al,id=o.id,ed=o.edge||EDGE,A=tintc(alb),LA=TEMA.acik?(o.la||mapRGB(alb[0]|0,alb[1]|0,alb[2]|0)):null;
  var sx=[],i,f;
  function face(c,fac,e){
    /* açık tema: yüzler arası fark küçük tutulur (0,84–1), gövde açık kalır */
    var p=quadW(c[0],c[1],c[2],c[3]);poly(p,LA?'!'+rgb(LA,.84+.16*Math.min(1,fac/1.05),al):rgb(A,fac,al),e===0?null:ed,al<1?al:null);ctx.globalAlpha=1;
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
  /* fc: yüz adı. Taç kat (denetim): aynı hücre ritmi, daha geniş ve altın tonlu cam bandı */
  var crown=b===AB,len=(fc==='z0'||fc==='z1')?b.x1-b.x0:b.z1-b.z0,n=Math.max(3,Math.round(len/31)),ratio=litRatio(kk),ng=sky.ng,j,u0,u1,v0=y0+LH*(crown?.26:.32),v1=y0+LH*(crown?.74:.68),e=.5;
  var f=fc==='z0'?FN.nz:fc==='z1'?FN.pz:fc==='x1'?FN.px:FN.nx;
  function pt(u,y){
    if(fc==='z0')return [lerp(b.x0,b.x1,u),y,b.z0-e];if(fc==='z1')return [lerp(b.x0,b.x1,u),y,b.z1+e];
    if(fc==='x1')return [b.x1+e,y,lerp(b.z0,b.z1,u)];return [b.x0-e,y,lerp(b.z0,b.z1,u)];
  }
  for(j=0;j<n;j++){
    u0=(j+(crown?.12:.27))/n;u1=(j+(crown?.88:.73))/n;
    if(i===0&&b===MB&&fc==='z0'&&Math.abs(lerp(b.x0,b.x1,(u0+u1)/2))<DW/2+6)continue; /* giriş kapısının önü */
    var p=quadW(pt(u0,v0),pt(u0,v1),pt(u1,v1),pt(u1,v0));
    var lit=hash(j,i)<ratio*1.02;
    var col=crown?rgb(mix([58,74,60],[158,148,92],sky.day*.55),f*1.2+.12):rgb(mix([14,58,68],[62,150,150],sky.day*.5),f*1.15+.1);
    if(lit&&ng>.05)col=crown?rgb(mix([96,88,50],[238,208,128],ng*.8),1):rgb(mix([18,70,80],[150,240,212],ng*.8),1);
    if(TEMA.acik)col='!'+rgb(crown?[196,140,34]:[34,138,106],.86+.16*Math.min(1,f));
    poly(p,col,crown?'rgba(226,192,120,.55)':null);
  }
}
/* gerçek giriş kapısı: çerçeve, iki kanat, kapı üstü sundurma; ana bina ön yüzü ve yol tarafı */
var DW=34;
function door(b,y,fc,c,w,h){
  var z=fc==='z0',e=.7,nt=sky.ng,lt=AC('#1B6B52',rgb(mix([10,38,44],[120,92,40],nt*.8),1)),h2=w/2;
  function pt(u,yy){return z?[c+u,yy,b.z0-e]:[b.x1+e,yy,c+u]}
  poly(quadW(pt(-h2,y),pt(-h2,y+h),pt(h2,y+h),pt(h2,y)),lt,'rgba(226,192,120,.85)');
  var a=P.apply(null,pt(0,y)),d=P.apply(null,pt(0,y+h));
  ctx.strokeStyle='rgba(226,192,120,.5)';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(a[0],a[1]);ctx.lineTo(d[0],d[1]);ctx.stroke();
  /* sundurma */
  if(z)box(c-h2-6,y+h+3,b.z0-12,c+h2+6,y+h+6,b.z0,[150,124,66],{edge:'rgba(255,226,150,.7)'});
  else box(b.x1,y+h+3,c-h2-6,b.x1+12,y+h+6,c+h2+6,[150,124,66],{edge:'rgba(255,226,150,.7)'});
}
function drawBuilding(b,base,kBase,levels,yb){
  var i,vi,y,lift;
  for(i=0;i<levels;i++){
    var gi=base+i;vi=vis[gi];if(vi<.03)continue;
    lift=(1-vi)*16;y=yb+i*LP+lift;
    var crown=b===AB,kk=kBase+i,alb=crown?[44,112,110]:[22,82,88],la=crown?[251,238,206]:[253,252,248];
    ctx.globalAlpha=1;
    if(gi===cut){drawCut(b,gi,kk,y-lift);continue}
    var al=vi,fid=crown?4:i,on=(sel===fid);
    if(crown)box(b.x0-4.6,y-.2,b.z0-4.6,b.x1+4.6,y+2.8,b.z1+4.6,[190,152,74],{al:al,id:fid,edge:'rgba(255,226,150,.8)'}); /* altın silme: taç katın tabanı */
    var r=box(b.x0,y,b.z0,b.x1,y+LH,b.z1,alb,{al:al,id:fid,la:la,edge:on?EDGE2:(crown?'rgba(226,192,120,.55)':EDGE),noTop:true});
    if(al>.9){if(r.z0)windows(b,y,kk,i,'z0');if(r.z1)windows(b,y,kk,i,'z1');if(r.x1)windows(b,y,kk,i,'x1');if(r.x0)windows(b,y,kk,i,'x0')}
    /* kat plakası: sundurma gibi dışa taşar, derinlik verir; taç katta altın çerçeve */
    box(b.x0-4,y+LH,b.z0-4,b.x1+4,y+LP,b.z1+4,crown?[58,120,112]:[40,118,120],{al:al,id:fid,la:crown?[238,206,130]:[224,234,229],edge:crown?'rgba(255,226,150,.85)':'rgba(95,201,162,.35)'});
    if(i===0&&b===MB&&al>.9){
      if(r.z0)door(b,y,'z0',0,DW,38);
      if(r.x1)door(b,y,'x1',DOORZ,16,30);
    }
  }
}
/* ---------- firma binası: Türkiye saatine göre pencere ışığı ---------- */
function firmRatio(){
  var h=TR.h,d=TR.dow;if(d===0||d===6)return 0;
  if(h>=8&&h<8.5)return .3;
  if(h>=8.5&&h<18.5)return h<9?.55:(h>=12&&h<13.5)?.7:.9;
  if(h>=18.5&&h<20)return .22;
  return 0;
}
function firmWin(b,y0,i,fc,rat){
  var len=(fc==='z0'||fc==='z1')?b.x1-b.x0:b.z1-b.z0,n=Math.max(3,Math.round(len/28)),e=.5,j,v0=y0+LH*.22,v1=y0+LH*.78;
  var f=fc==='z0'?FN.nz:fc==='z1'?FN.pz:fc==='x1'?FN.px:FN.nx;
  function pt(u,y){
    if(fc==='z0')return [lerp(b.x0,b.x1,u),y,b.z0-e];if(fc==='z1')return [lerp(b.x0,b.x1,u),y,b.z1+e];
    if(fc==='x1')return [b.x1+e,y,lerp(b.z0,b.z1,u)];return [b.x0-e,y,lerp(b.z0,b.z1,u)];
  }
  for(j=0;j<n;j++){
    var u0=(j+.14)/n,u1=(j+.86)/n;
    if(i===0&&fc==='x0'&&Math.abs(lerp(b.z0,b.z1,(u0+u1)/2)-DOORZ)<16)continue;
    var p=quadW(pt(u0,v0),pt(u0,v1),pt(u1,v1),pt(u1,v0));
    var lit=rat>0&&hash(j+(fc==='x0'?2:0),i+(fc==='z1'?5:0))<rat;
    var col=lit?rgb([250,226,160],.9+.1*hash(j,i+3)):rgb(mix([14,58,68],[62,150,150],sky.day*.5),f*1.15+.1);
    if(TEMA.acik)col='!'+rgb(lit?[226,180,88]:[150,172,184],.9+.1*Math.min(1,f));
    poly(p,col,lit?'rgba(255,240,200,.55)':'rgba(95,201,162,.22)');
  }
}
function firmDoor(b,y0,rat){
  var x=b.x0-.7,h=36,w=22,lt=rat>0?rgb([140,110,56],1):AC('#4F5D6B',rgb([8,30,36],1));
  poly(quadW([x,y0,DOORZ-w/2],[x,y0+h,DOORZ-w/2],[x,y0+h,DOORZ+w/2],[x,y0,DOORZ+w/2]),lt,rat>0?'rgba(226,192,120,.85)':'rgba(95,201,162,.45)');
  var a=P(x,y0,DOORZ),d=P(x,y0+h,DOORZ);ctx.strokeStyle='rgba(226,192,120,.45)';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(a[0],a[1]);ctx.lineTo(d[0],d[1]);ctx.stroke();
  box(b.x0-12,y0+h+3,DOORZ-w/2-6,b.x0,y0+h+6,DOORZ+w/2+6,[40,118,120],{edge:'rgba(95,201,162,.45)'});
  if(sky.ng>.3){/* tek güvenlik ışığı */
    pj(b.x0-1,y0+h+14,DOORZ);var rr=16*PS,g=ctx.createRadialGradient(PX,PY,0,PX,PY,rr);g.addColorStop(0,'rgba(255,226,160,'+(.55*sky.ng)+')');g.addColorStop(1,'rgba(255,226,160,0)');
    ctx.fillStyle=g;ctx.fillRect(PX-rr,PY-rr,rr*2,rr*2);ctx.fillStyle='rgba(255,236,190,.95)';ctx.fillRect(PX-1.5,PY-1.5,3,3);
  }
}
function drawFirm(){
  var b=FB,i,vi,y,lift,rat=firmRatio(),A=[26,92,96];
  for(i=0;i<2;i++){
    vi=vis[5+i];if(vi<.03)continue;
    lift=(1-vi)*16;y=ly0(i)+lift;
    var r=box(b.x0,y,b.z0,b.x1,y+LH,b.z1,A,{al:vi,id:5,la:[244,247,246],edge:sel===5?EDGE2:EDGE,noTop:true});
    if(vi>.9){['z0','z1','x1','x0'].forEach(function(f){if(r[f])firmWin(b,y,i,f,rat)})}
    box(b.x0-3,y+LH,b.z0-3,b.x1+3,y+LP,b.z1+3,[40,118,120],{al:vi,id:5,la:[220,229,226],edge:'rgba(95,201,162,.35)'});
    if(i===0&&r.x0&&vi>.9)firmDoor(b,y,rat);
  }
}
/* firma penceresinde adım sonucu: yıldız (karar), onay (bilgi), soru işareti (istek) */
function firmMark(){
  var js=J[journey];if(!js||!js.fm||!(jt>=1||az)||camP[0]>=FB.x0)return;
  var a=az?1:Math.min(1,jh/.5),y0=ly0(1),xx=FB.x0-.9,ok=js.fm==='ok';
  var p=quadW([xx,y0+LH*.22,-44],[xx,y0+LH*.78,-44],[xx,y0+LH*.78,-16],[xx,y0+LH*.22,-16]);
  ctx.globalAlpha=a;poly(p,ok?'rgba(8,56,46,.96)':'rgba(70,46,6,.96)',ok?'#5FC9A2':'#E2C078');
  pj(xx,y0+LH*.5,DOORZ);var sx=PX,sy=PY,r=Math.max(10,Math.min(18,10*PS*1.1)),g=ctx.createRadialGradient(sx,sy,0,sx,sy,r*2.6);
  g.addColorStop(0,ok?'rgba(95,201,162,.4)':'rgba(226,192,120,.45)');g.addColorStop(1,'rgba(0,0,0,0)');ctx.fillStyle=g;ctx.fillRect(sx-r*3,sy-r*3,r*6,r*6);
  if(js.fm==='star')star(sx,sy,r*1.05,'#E2C078');
  else if(ok){ctx.strokeStyle='#5FC9A2';ctx.lineWidth=Math.max(2.5,r*.28);ctx.lineCap='round';ctx.lineJoin='round';ctx.beginPath();ctx.moveTo(sx-r*.6,sy+r*.05);ctx.lineTo(sx-r*.15,sy+r*.5);ctx.lineTo(sx+r*.65,sy-r*.5);ctx.stroke()}
  else{ctx.fillStyle=AC('#FFEFC4','#F3DDA6');ctx.font='700 '+Math.round(Math.max(16,r*1.7))+'px '+(FONT.split('px ')[1]||'sans-serif');ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('?',sx,sy+1);ctx.textAlign='left'}
  ctx.globalAlpha=1;
}
/* ---------- kat içi ---------- */
function layout(k){
  var n=K[k].m.length;
  if(n===2)return [[-62,0],[62,0]];
  if(n===3)return [[-62,-32],[62,-32],[0,34]];
  return [[-62,-30],[62,-30],[-62,36],[62,36]];
}
function dpos(k,j,b,y0){var l=layout(k)[j],cx=(b.x0+b.x1)/2,cz=(b.z0+b.z1)/2;return [cx+l[0],y0,cz+l[1]]}
var selDesk=-1;
function tokenPos(k,b,y0,t,off){
  var L=layout(k),cx=(b.x0+b.x1)/2,cz=(b.z0+b.z1)/2,n=L.length,seg=0,tot=0,i,P=[],T=[];
  for(i=0;i<n;i++){var a=L[i],c=L[(i+1)%n];var dd=Math.hypot(a[0]-c[0],a[1]-c[1]);T.push(dd/30+.7);tot+=T[i]}
  t=((t+off*tot)%tot+tot)%tot;
  for(i=0;i<n;i++){if(t<T[i]){var a2=L[i],c2=L[(i+1)%n],u=Math.max(0,(t-.35)/(T[i]-.7));u=Math.min(1,u);u=u*u*(3-2*u);return [cx+lerp(a2[0],c2[0],u),cz+lerp(a2[1],c2[1],u),i,u]}t-=T[i]}
  return [cx,cz]
}
var TIME=0;
function drawCut(b,gi,kk,y0){
  var cx=(b.x0+b.x1)/2,m=K[kk].m,L=layout(kk),i,j;
  var fl=quadW([b.x0,y0+LH*0,b.z0],[b.x0,y0,b.z1],[b.x1,y0,b.z1],[b.x1,y0,b.z0]);
  /* zemin */
  poly(quadW([b.x0-4,y0,b.z0-4],[b.x0-4,y0,b.z1+4],[b.x1+4,y0,b.z1+4],[b.x1+4,y0,b.z0-4]),AC('#FBFCFB',rgb(tintc([14,64,70]),FN.py+.1)),EDGE2);
  ctx.strokeStyle='rgba(95,201,162,.12)';ctx.lineWidth=1;ctx.beginPath();
  for(i=b.x0+25;i<b.x1;i+=25){pj(i,y0,b.z0);ctx.moveTo(PX,PY);pj(i,y0,b.z1);ctx.lineTo(PX,PY)}
  for(i=b.z0+30;i<b.z1;i+=30){pj(b.x0,y0,i);ctx.moveTo(PX,PY);pj(b.x1,y0,i);ctx.lineTo(PX,PY)}
  ctx.stroke();
  /* uzak duvarlar (içten görünür, yarı saydam) */
  var W4=[['z0',b.z0,camP[2]>=b.z0],['z1',b.z1,camP[2]<=b.z1],['x0',b.x0,camP[0]>=b.x0],['x1',b.x1,camP[0]<=b.x1]];
  W4.forEach(function(w){
    if(!w[2])return;var f=w[0],q,fac=.9;
    if(f==='z0'||f==='z1')q=quadW([b.x0,y0,w[1]],[b.x0,y0+LH,w[1]],[b.x1,y0+LH,w[1]],[b.x1,y0,w[1]]);
    else q=quadW([w[1],y0,b.z0],[w[1],y0+LH,b.z0],[w[1],y0+LH,b.z1],[w[1],y0,b.z1]);
    poly(q,AC('rgba(226,235,231,.72)',rgb(tintc([20,76,84]),fac*(f==='z1'||f==='x1'?FN.nz:FN.nx)+.05,.62)),EDGE);
    /* pencere şeridi */
    var nn=f==='z0'||f==='z1'?7:5,u;
    for(u=0;u<nn;u++){var u0=(u+.2)/nn,u1=(u+.8)/nn,pp;
      function pt(uu,yy){return (f==='z0'||f==='z1')?[lerp(b.x0,b.x1,uu),yy,w[1]]:[w[1],yy,lerp(b.z0,b.z1,uu)]}
      pp=quadW(pt(u0,y0+LH*.35),pt(u0,y0+LH*.72),pt(u1,y0+LH*.72),pt(u1,y0+LH*.35));
      poly(pp,'rgba(95,201,162,'+(.07+.1*sky.day)+')',null);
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
      box(px-w,y,pz-d,px+w,y+1.6,pz+d,s2,{edge:'rgba(95,201,162,.7)'});return}
    var j3=it.j,mm=m[j3],st=mm[1],dx=it.x,dz=it.z,on=(selDesk===j3&&sel===kk),ja=journey>=0&&J[journey]&&J[journey].sel===kk&&J[journey].desk===j3;if(ja){on=true;st=J[journey].st==='r'?'r':J[journey].st==='y'?'b':'c'}
    var ho=on?'rgba(226,192,120,.95)':'rgba(95,201,162,.4)';
    box(dx-26,y0,dz-14,dx+26,y0+14,dz+14,[34,104,110],{id:'d'+j3,edge:ho});
    box(dx-9,y0+14,dz-2,dx+9,y0+16,dz+2,[30,90,96],{});
    var on2=st!=='b'||ja,glow=sky.ng>.4?on2:true,sc=st==='r'?[229,100,90]:(st==='k'||st==='b')?[242,196,107]:[79,227,177];
    if(sky.ng>.5&&st==='b'&&!ja)sc=[24,52,58];
    box(dx-9,y0+16,dz-1.6,dx+9,y0+30,dz+1.6,sc,{id:'d'+j3,edge:'rgba(0,0,0,.25)'});
    /* masa lambası: ince ayak ve başlık; çalışan masada yanar */
    box(dx+19,y0+14,dz+8,dx+20.4,y0+25,dz+9.4,[34,104,110],{});
    box(dx+14.5,y0+25,dz+6,dx+21.5,y0+27.4,dz+11,on2?[242,196,107]:[34,104,110],{edge:on2?'rgba(226,192,120,.9)':null});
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
var J=[]; /* geçerli senaryonun adımları: yol noktaları (dünya), kat, masa */
var STN={KABUL:[0,0],OKUMA:[0,1],KARS:[0,2],KAYIT:[0,3],KONTROL:[1,0],HAT:[2,1],RISK:[3,3],DEN0:[4,0],DEN1:[4,1],DEN2:[4,2]};
function spos(n){var s=STN[n],p=dpos(s[0],s[1],s[0]===4?AB:MB,ly0(s[0]));return [p[0],p[1]+40,p[2]]}
function FDp(){return [FB.x0-2,ly0(0)+22,DOORZ]}
function FWp(){return [FB.x0-1,ly0(1)+LH*.5,DOORZ]}
function route(f,t){
  var a,b;
  if(f==='FIRMA'){a=FDp();b=spos(t);return [a,[185,Math.max(b[1],a[1])+16,DOORZ],[96,b[1]+14,DOORZ],b]}
  a=spos(f);
  if(t==='FIRMA'){b=FWp();var yt=Math.max(a[1],b[1])+26;return [a,[a[0],yt,a[2]],[110,yt,DOORZ],b]}
  b=spos(t);if(f===t)return [a,a];
  if(Math.abs(a[1]-b[1])<5)return [a,b];
  return [a,[a[0],b[1]+10,a[2]],b];
}
function jbuild(){
  SCN.forEach(function(sc){
    sc.J=sc.steps.map(function(s){
      var pts=route(s.f,s.to),mv=Math.max(.9,Math.min(3.4,plen(pts)/110)),toF=s.to==='FIRMA',stn=toF?STN[s.f]:STN[s.to],st=s.st||'g';
      s.m=(s.f===s.to?LB[s.to]:LB[s.f]+' → '+LB[s.to]);s.k=toF?'':LB[s.to];
      return {pts:pts,sel:stn[0],desk:toF?-1:stn[1],mv:mv,st:st,tc:st==='y'?1:st==='r'?2:0,cmp:s.cmp,bd:s.bd,fm:s.fm,toF:toF};
    });
  });
  J=SCN[0].J;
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
  ctx.fillStyle=o.fill||'#F4F8F5';ctx.fill();ctx.lineWidth=1.2;ctx.strokeStyle=o.edge||'#5FC9A2';ctx.stroke();
  ctx.beginPath();ctx.moveTo(x0+w-f,y0);ctx.lineTo(x0+w-f,y0+f);ctx.lineTo(x0+w,y0+f);ctx.closePath();ctx.fillStyle=o.fold||'#E4E8EC';ctx.fill();ctx.stroke();
  ctx.strokeStyle=o.ink||'rgba(28,39,51,.5)';ctx.lineWidth=Math.max(1,w*.06);ctx.beginPath();
  for(var i=0;i<4;i++){var ly=y0+h*(.4+i*.14);ctx.moveTo(x0+w*.16,ly);ctx.lineTo(x0+w*(i===3?.5:.84),ly)}
  ctx.stroke();ctx.restore();
}
function badge(x,y,text,k){
  ctx.font=FONTB;var w=ctx.measureText(text).width+14,h=22;
  ctx.fillStyle=k==='r'?'#B3261E':k==='g'?AC('#1B6B52','#5FC9A2'):AC('#F0C560','#E2C078');ctx.beginPath();if(ctx.roundRect)ctx.roundRect(x-w/2,y-h/2,w,h,11);else ctx.rect(x-w/2,y-h/2,w,h);ctx.fill();
  ctx.fillStyle=k==='r'?'#FFFFFF':k==='g'?AC('#FFFFFF','#1A1405'):'#1A1405';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(text,x,y+.5);ctx.textAlign='left';
}
var jtag=null,jpap=null;
function drawJToken(it){
  var js=J[journey],pw=Math.max(26,Math.min(38,15*SC*1.6)),c=js.st,fl=c==='y'?'#FFF6D6':c==='r'?'#FFE6E2':'#F4F8F5',ed=c==='y'?'#E2C078':c==='r'?'#E5645A':'#5FC9A2';
  var fold=c==='y'?'#E7C37A':c==='r'?'#E8A59E':'#E4E8EC',ink=c==='y'?'rgba(110,70,0,.55)':c==='r'?'rgba(120,30,25,.55)':'rgba(28,39,51,.5)';
  var al=js.toF&&jt>=1?(az?0:Math.max(0,1-jh/.6)):1;
  pj(it.x,it.y,it.z);var sx=PX,sy=PY;
  pj(it.x,it.y-40,it.z);ctx.fillStyle='rgba(0,8,12,'+(.25*al)+')';ctx.beginPath();ctx.ellipse(PX,PY,pw*.5,pw*.2,0,0,6.283);ctx.fill();
  if(js.cmp){/* üç kaynak yan yana: sipariş · irsaliye · sayım */
    var a=az?1:Math.min(1,Math.max(0,(jt-.5)*2.4));
    paper(sx-pw*1.35,sy+3,pw*.9,{al:a*al,rot:-.12});
    paper(sx+pw*1.35,sy+3,pw*.9,c==='y'?{al:a*al,rot:.12,fill:fl,edge:ed,fold:fold,ink:ink}:c==='r'?{al:a*al,rot:.12,fill:fl,edge:ed,fold:fold,ink:ink}:{al:a*al,rot:.12});
  }
  if(al>.02)paper(sx,sy,pw,{al:al,fill:fl,edge:ed,fold:fold,ink:ink});
  if(js.bd&&al>.5)badge(sx+pw*.62,sy-pw*.78,js.bd,js.bd===U.esit?'g':js.st);
  jtag=[sx,sy];jpap=[sx,sy,pw];
}
var trailAmb=[];
function drawTrail(){
  var n=trail.length/3|0;if(n<2||journey<0)return;
  ctx.lineCap='round';ctx.lineWidth=Math.max(2,2.2*SC);
  for(var i=1;i<n;i++){var a=i/n;pj(trail[i*3-3],trail[i*3-2],trail[i*3-1]);var x0=PX,y0=PY;pj(trail[i*3],trail[i*3+1],trail[i*3+2]);
    var tc=trailAmb[i];ctx.strokeStyle=(tc===1?'rgba(226,192,120,':tc===2?'rgba(229,100,90,':'rgba(95,201,162,')+(.12+a*a*.6)+')';ctx.beginPath();ctx.moveTo(x0,y0);ctx.lineTo(PX,PY);ctx.stroke()}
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
  var AK=TEMA.acik,g=ctx.createLinearGradient(0,0,0,H);g.addColorStop(0,AK?'!#DCEAE4':rgb(sky.t));g.addColorStop(AK?.62:1,AK?'!#F4F8F6':rgb(sky.b));ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
  var pxr=W*.62,yb=Math.max(H*.40,Math.min(H*.72,H*.60-(cam.ty-165)*.2)),sc=H/430,x,a,i;
  var a0=cam.yaw-W/2/pxr-.1,a1=cam.yaw+W/2/pxr+.1;
  function sx(a){return W/2+(a-cam.yaw)*pxr}
  /* yıldız */
  if(sky.ng>.05){ctx.fillStyle='rgba(233,255,248,'+(.7*sky.ng)+')';
    for(i=0;i<STARS.length;i++){var s=STARS[i];for(var m=-1;m<=1;m++){x=sx(s.a+m*6.2832);if(x>-2&&x<W+2)ctx.fillRect(x,s.y*yb*.9,s.s,s.s)}}}
  /* güneş ya da ay */
  var dsa=sky.day>.1||sky.ng<.9;
  var ang=sky.az*.8,ex=sx(ang),ey=yb-(sky.el)*H*.34;
  if(sky.ng<.98&&sky.day>.02||sky.ng<.7){ctx.fillStyle=AK?'!rgba(240,197,96,.5)':'rgba(255,236,190,'+(.9*(1-sky.ng))+')';ctx.beginPath();ctx.arc(ex,ey,13*sc+5,0,6.283);ctx.fill()}
  else if(sky.ng>=.7){ex=sx(-.9);ey=yb-H*.30;ctx.fillStyle='rgba(222,240,238,.85)';ctx.beginPath();ctx.arc(ex,ey,10*sc+4,0,6.283);ctx.fill();ctx.fillStyle=rgb(sky.t);ctx.beginPath();ctx.arc(ex+5,ey-3,9*sc+3,0,6.283);ctx.fill()}
  /* Uludağ silüeti */
  var far=mix(sky.b,[3,36,44],.55+.2*sky.ng);
  ctx.fillStyle=AK?'!#D6E3DD':rgb(far);ctx.beginPath();ctx.moveTo(0,H);
  for(x=0;x<=W+8;x+=8){a=cam.yaw+(x-W/2)/pxr;ctx.lineTo(x,yb-ridgeH(a)*sc*.9)}
  ctx.lineTo(W,H);ctx.closePath();ctx.fill();
  /* Bursa: alçak şehir sırası */
  var near=mix(sky.b,[2,24,30],.8),nearC=AK?'!#C6D6CE':rgb(near);ctx.fillStyle=nearC;
  for(i=0;i<CITY.length;i++){var c=CITY[i];for(var m2=-1;m2<=1;m2++){var aa=c.a+m2*6.2832;if(aa<a0||aa>a1)continue;
    var bx=sx(aa),bw=Math.max(3,c.w*pxr),bh=c.h*sc;ctx.fillRect(bx,yb-bh+2,bw,bh+H);
    if(sky.ng>.25&&c.l>.45){ctx.fillStyle='rgba(242,214,150,'+(.8*sky.ng)+')';ctx.fillRect(bx+bw*.3,yb-bh*.6,2,2);if(c.l>.75)ctx.fillRect(bx+bw*.7,yb-bh*.3,2,2);ctx.fillStyle=nearC}}}
  ctx.fillStyle=AK?'!#E6EEEA':nearC;ctx.fillRect(0,yb+2,W,H);
  /* ufuk buğusu */
  var hz=ctx.createLinearGradient(0,yb-30*sc,0,yb+10);hz.addColorStop(0,AK?'!rgba(244,248,246,0)':rgb(sky.b,1,0));hz.addColorStop(1,AK?'!rgba(244,248,246,.6)':rgb(mix(sky.b,[200,220,200],.15),1,.35));ctx.fillStyle=hz;ctx.fillRect(0,yb-30*sc,W,40*sc);
  return yb;
}
/* ---------- zemin ve gölge ---------- */
var PLC=[100,0],PLR=335;
function plate(){
  var pts=[],i,a;
  for(i=0;i<56;i++){a=i/56*6.2832;pj(PLC[0]+Math.cos(a)*PLR,0,PLC[1]+Math.sin(a)*PLR);pts.push(PX,PY)}
  var th=11*SC/ (SC||1)*Math.max(.6,SC*1.1);
  ctx.save();ctx.translate(0,th);poly(pts,AC('#C9D6D0',rgb([2,20,26])),'rgba(95,201,162,.18)');ctx.restore();
  pj(PLC[0],0,PLC[1]);var cx=PX,cy=PY,rr=PLR*PS;
  var g=ctx.createRadialGradient(cx,cy,0,cx,cy,rr*1.1);g.addColorStop(0,AC('#FFFFFF',rgb(mix([10,64,70],[14,80,84],sky.day))));g.addColorStop(1,AC('#EFF4F1',rgb([4,34,40])));
  poly(pts,g,'rgba(95,201,162,.38)');
  ctx.save();ctx.beginPath();ctx.moveTo(pts[0],pts[1]);for(i=2;i<pts.length;i+=2)ctx.lineTo(pts[i],pts[i+1]);ctx.closePath();ctx.clip();
  ctx.strokeStyle='rgba(95,201,162,.09)';ctx.lineWidth=1;ctx.beginPath();
  for(i=-300;i<=400;i+=40){pj(i,0,-320);ctx.moveTo(PX,PY);pj(i,0,320);ctx.lineTo(PX,PY)}
  for(i=-320;i<=320;i+=40){pj(-260,0,i);ctx.moveTo(PX,PY);pj(420,0,i);ctx.lineTo(PX,PY)}
  ctx.stroke();
  /* ön girişten yürüme yolu ve firma ile bina arasındaki yol */
  poly(quadW([-20,.2,MB.z0-4],[-20,.2,MB.z0-40],[20,.2,MB.z0-40],[20,.2,MB.z0-4]),'rgba(95,201,162,.10)','rgba(226,192,120,.25)');
  poly(quadW([MB.x1,.2,DOORZ-9],[MB.x1,.2,DOORZ+9],[FB.x0,.2,DOORZ+9],[FB.x0,.2,DOORZ-9]),'rgba(95,201,162,.10)',null);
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
  poly(o,AC('rgba(28,39,51,.10)','rgba(0,10,14,'+(.14+.26*sky.inten)+')'),null);
}
function shadows(){
  var ht=0,i;for(i=0;i<5;i++)ht=Math.max(ht,vis[i]>.5?ly0(i)+LP:0);
  if(ht>0)shadowOf(MB,ht*Math.max(.3,vis[0]>.5?1:.3));
  var tt=0;for(i=0;i<2;i++)tt=Math.max(tt,vis[5+i]>.5?ly0(i)+LP:0);
  if(tt>0)shadowOf(FB,tt);
}
function star(x,y,r,fill){
  ctx.beginPath();for(var i=0;i<10;i++){var a=-1.5708+i*.6283,rr=i%2?r*.45:r;ctx.lineTo(x+Math.cos(a)*rr,y+Math.sin(a)*rr)}ctx.closePath();ctx.fillStyle=fill;ctx.fill()
}
var starHit=null;
function roof(){
  /* kurucu yıldızı yalnız katlar görünümünde; yolculukta karar işareti firma penceresindedir */
  if(journey>=0||cut===4){starHit=null;return}
  var bob=az?0:Math.sin(TIME*1.6)*3;pj(0,TOP+LP+30+bob,0);var sx=PX,sy=PY,r=Math.max(10,Math.min(17,10*PS*1.1));
  var act=sel===-2;
  var g=ctx.createRadialGradient(sx,sy,0,sx,sy,r*(act?3.6:2.6));g.addColorStop(0,'rgba(226,192,120,'+(act?.45:.2)+')');g.addColorStop(1,'rgba(226,192,120,0)');ctx.fillStyle=g;ctx.fillRect(sx-r*4,sy-r*4,r*8,r*8);
  star(sx,sy,r*(act?1.18:1),'#E2C078');
  starHit=[sx,sy,Math.max(24,r*1.6)];
}
/* ---------- etiketler ---------- */
var placed=[];
function hitAny(x,y,w,h){for(var q=0;q<placed.length;q++){var o=placed[q];if(x<o[0]+o[2]+3&&x+w+3>o[0]&&y<o[1]+o[3]+3&&y+h+3>o[1])return true}return false}
function drawPill(text,x,y,w,h,col,al){
  ctx.globalAlpha=al;ctx.fillStyle=AC('rgba(255,255,255,.97)','rgba(1,23,31,.86)');ctx.strokeStyle=col;ctx.lineWidth=TEMA.acik?1.5:1;
  ctx.beginPath();if(ctx.roundRect)ctx.roundRect(x,y,w,h,h/2);else ctx.rect(x,y,w,h);ctx.fill();ctx.stroke();
  ctx.fillStyle=AC('#1C2733','#F4F8F5');ctx.font=FONT;ctx.textBaseline='middle';ctx.textAlign='left';ctx.fillText(text,x+9,y+h/2+.5);ctx.globalAlpha=1;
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
/* bina tabelası (FİRMA): yapının yazısıdır, etiket sayılmaz; etiketler tabelalardan kaçınır */
function sign(b,txt,top,id,on){
  pj((b.x0+b.x1)/2,top+4,(b.z0+b.z1)/2);ctx.font=FONTB;var w=Math.ceil(ctx.measureText(txt).width)+14,h=22,x=PX-w/2,y=PY-h-6;
  x=Math.max(4,Math.min(W-w-4,x));y=Math.max(4,y);
  ctx.fillStyle=AC('rgba(255,255,255,.97)','rgba(1,23,31,.88)');ctx.strokeStyle=on?'#5FC9A2':'rgba(95,201,162,.6)';ctx.lineWidth=TEMA.acik?1.5:1;
  ctx.beginPath();if(ctx.roundRect)ctx.roundRect(x,y,w,h,6);else ctx.rect(x,y,w,h);ctx.fill();ctx.stroke();
  ctx.fillStyle=AC('#1C2733','#F4F8F5');ctx.textAlign='left';ctx.textBaseline='middle';ctx.fillText(txt,x+7,y+h/2+.5);
  placed.push([x,y,w,h]);hits.push([id,[x,y,x+w,y,x+w,y+h,x,y+h]]);
}
function signs(){
  if(vis[5]>.5&&vis[6]>.5)sign(FB,U.firma,ly0(1)+LP,5,sel===5);
}
var rect=[];
function labels(){
  placed=obst.slice();lastPills=[];
  signs();
  if(journey>=0&&J[journey]){
    var js=J[journey],A=ADIM[journey],col=js.st==='y'?'#E2C078':js.st==='r'?'#E5645A':'#5FC9A2';
    if(jpap)placed.push([jpap[0]-jpap[2]*(js.cmp?1.9:.7),jpap[1]-jpap[2]*1.1,jpap[2]*(js.cmp?3.8:1.4),jpap[2]*1.7]);
    if(jtag)place(A.x,jtag[0],jtag[1]-jpap[2]*.75,col,8);
    if(js.desk>=0&&deskTag)place(A.k,deskTag[0],deskTag[1],'rgba(95,201,162,.6)',6);
    return;
  }
  var overview=cut<0&&journey<0;
  if(cut<0){
    var names=[U.kat+'1',U.kat+'2',U.kat+'3',U.kat+'4',U.denT],i;
    /* kat etiketi: binanın ekrandaki yan kenarını oluşturan köşenin, o katın orta yüksekliğindeki noktasına hizalanır ve gövdenin DIŞINDA durur;
       böylece etiket kendi katının hizasındadır ve pencereleri örtmez. Firma binası hangi yandaysa etiketler öbür yana geçer.
       Dokunma alanı dikeyde 44 px'e (komşu etikete değmeyecek kadar) genişler. */
    var lp=[],cx4=[MB.x0-4,MB.x0-4,MB.x1+4,MB.x1+4],cz4=[MB.z0-4,MB.z1+4,MB.z0-4,MB.z1+4],c4;
    pj((FB.x0+FB.x1)/2,60,(FB.z0+FB.z1)/2);var fsx=PX;pj(0,60,0);var sag=fsx<PX;
    for(i=0;i<5;i++){var mx=sag?-1e9:1e9,my=0;for(c4=0;c4<4;c4++){pj(cx4[c4],ly0(i)+LH*.5,cz4[c4]);if(sag?PX>mx:PX<mx){mx=PX;my=PY}}lp.push([mx,my])}
    var gap=Math.abs(lp[1][1]-lp[0][1]),hh=Math.max(13,Math.min(22,gap/2));
    for(i=0;i<5;i++){
      var r=pill(names[i],lp[i][0]+(sag?8:-8),lp[i][1],sel===i?(i===4?'#E2C078':'#5FC9A2'):(i===4?'rgba(226,192,120,.7)':'rgba(95,201,162,.4)'),overview?1:.0,sag?'l':'r');
      if(overview){var ym=r[1]+r[3]/2;hits.push([i,[r[0]-6,ym-hh,r[0]+r[2]+6,ym-hh,r[0]+r[2]+6,ym+hh,r[0]-6,ym+hh]])}}
  }else{
    cutLabels.slice().sort(function(a,b){return (b[3]?1:0)-(a[3]?1:0)}).forEach(function(l){pill(l[2],l[0],l[1],l[3]?'#E2C078':(l[4]==='k'||l[4]==='b'?'#E2C078':'rgba(95,201,162,.5)'),1,'c',true)});
  }
}
/* ---------- ana çizim ---------- */
function draw(){
  hits=[];setCam();lightFaces();
  ctx.setTransform(dpr,0,0,dpr,0,0);ctx.globalAlpha=1;ctx.clearRect(0,0,W,H);
  backdrop();
  plate();
  /* sıra: kameraya uzak olan firma önce */
  var camOnMain=camP[0]<140;
  function mainB(){drawBuilding(MB,0,0,4,Y0);drawBuilding(AB,4,4,1,TOP)}
  if(camOnMain){drawFirm();mainB()}else{mainB();drawFirm()}
  ctx.globalAlpha=1;
  jtag=jpap=null;
  roof();
  firmMark();
  drawTrail();
  if(journey>=0){var jp=jpos();drawJToken({x:jp[0],y:jp[1],z:jp[2]})}
  labels();
}
/* ---------- kamera hedefleri ---------- */
function floorZoom(b){var k=Math.min(W/560,H/430),w=b.x1-b.x0;return Math.max(1.2,Math.min(2.9,Math.min(.7*W/(w*k),.62*H/(190*k))))}
/* yolculukta firma ve ana bina birlikte kadrajda kalır; kamera etkin kata hafifçe kayar */
function fitJourney(o,js){
  var pts=[],xs=[MB.x0-6,MB.x1+6],zs=[MB.z0-6,MB.z1+6],fx=[FB.x0-6,FB.x1+6],fz=[FB.z0-6,FB.z1+6],i,j;
  for(i=0;i<2;i++)for(j=0;j<2;j++){pts.push([xs[i],0,zs[j]],[xs[i],Math.min(TOP+LP+34,ly0(js.sel)+LP*2+8),zs[j]],[fx[i],0,fz[j]],[fx[i],ly0(1)+LP+34,fz[j]])}
  var fy=ly0(js.sel)+30,cx=100,cy=lerp(175,fy,.3);
  o.tx=lerp(cx,0,.1);o.ty=cy;o.pitch=.58;
  var yw=goal.yaw,c=Math.cos(yw),s2=Math.sin(yw),cP=Math.cos(o.pitch),sP=Math.sin(o.pitch),kk=Math.min(W/560,H/430),mTop=H<420?36:40,mBot=H<420?22:26,z=1,n;
  for(n=0;n<3;n++){
    var mx=1,up=1,dn=1;
    pts.forEach(function(p){var dx=p[0]-o.tx,y1=p[1]-o.ty,xr=c*dx+s2*p[2],zr=-s2*dx+c*p[2],u=y1*cP+zr*sP,zc=zr*cP-y1*sP,sc=FD/(FD+zc)*kk;
      mx=Math.max(mx,Math.abs(xr*sc));if(u>0)up=Math.max(up,u*sc);else dn=Math.max(dn,-u*sc)});
    z=Math.max(.5,Math.min(2.4,Math.min((W/2-14)/mx,(H*.52-mTop)/up,(H*.48-mBot)/dn)));
    var st=(H*.52-mTop)-up*z,sb=(H*.48-mBot)-dn*z;o.ty-=(st-sb)/2/(cP*kk*z);
  }
  o.zoom=z;
}
function setGoal(){
  var o=goal;
  if(sel>=0&&sel<4){o.tx=0;o.ty=ly0(sel)+26;o.zoom=floorZoom(MB);o.pitch=.62}
  else if(sel===4){o.tx=0;o.ty=TOP+30;o.zoom=floorZoom(AB);o.pitch=.62}
  else if(sel===5){o.tx=232;o.ty=62;o.zoom=1.5;o.pitch=.5}
  else if(sel===-2){o.tx=95;o.ty=215;o.zoom=.8;o.pitch=.42}
  else{o.tx=W<520?72:95;o.ty=W<520?128:156;o.zoom=W<520?.6:.7;o.pitch=.42}
  if(journey>=0&&J[journey])fitJourney(o,J[journey]);
  if(az){cam.tx=o.tx;cam.ty=o.ty;cam.zoom=o.zoom;cam.pitch=o.pitch}
  var vg=[1,1,1,1,1,1,1],i;
  var cs2=sel;if(journey>=0&&J[journey])cs2=J[journey].sel;
  if(cs2>=0&&cs2<=4){var gh=journey>=0||tur>=0?.2:0;for(i=0;i<5;i++)vg[i]=i<=cs2?1:gh}
  visG=vg;
  cut=cs2>=0&&cs2<=4?cs2:-1;sec.classList.toggle('ic',cut>=0);
  if(az){for(i=0;i<7;i++)vis[i]=vg[i]}
}
/* ---------- panel ---------- */
var modeTabs=[];
function setMode(m){
  modeTabs.forEach(function(b,i){b.setAttribute('aria-pressed',i===m)});
  if(m!==2)dleave();
  if(m!==0)turBit();
  $('bn-kat').hidden=m!==0;$('bn-yol').hidden=m!==1;$('bn-dene').hidden=m!==2;sec.classList.toggle('yol',m===1);sec.classList.toggle('dene',m===2);$('bn-arka').hidden=m!==2;obstacles();
  if(m===2){elle=true;stopJ(true);dmode=true;dsecim=null;dgo(0,false)}else if(m===1){stopJ(true);sel=-1;selDesk=-1;useScn(0);fixH();jstep(0,true);oynat(0,0)}else{stopJ(true);journey=-1;jt=0;jtag=null;if(sel<0)pickClear()}
}
function pickClear(){$('bn-ft').textContent=U.pickT;$('bn-fd').textContent=U.pickD;plan.hidden=true;dk.hidden=true;gc.hidden=true;setGoal();redraw()}
/* ---------- ofis turu: Kat 1 → Kat 4 → Denetim. Kendiliğinden başlamaz; "Ofisi gez" ile başlar, sahneye dokununca ya da "Durdur" ile durur.
   Düğmeler bir kez kurulur (yeniden çizilmez), böylece klavye odağı kaybolmaz. Azaltılmış harekette kendiliğinden ilerlemez. ---------- */
var tur=-1,turZ=0,turOto=false,turIc=false,turEl=document.createElement('div'),gc=document.createElement('dl'),tB={};
function satirlar(dl,ciftler){dl.innerHTML='';ciftler.forEach(function(c){if(!c[1])return;var dt=document.createElement('dt'),dd=document.createElement('dd');dt.textContent=c[0];dd.textContent=c[1];dl.appendChild(dt);dl.appendChild(dd)})}
(function(){
  turEl.className='bn-tur';turEl.setAttribute('role','group');turEl.setAttribute('aria-label',U.tur);gc.className='bn-gc';gc.hidden=true;
  function dg(ad,yazi,f){var b=document.createElement('button');b.type='button';b.textContent=yazi;b.onclick=f;turEl.appendChild(b);tB[ad]=b}
  dg('bas',U.tur,function(){turGit(0,true);tB.son.focus()});tB.bas.className='bn-turbas';
  dg('onc',U.onc,function(){turGit(tur-1,false)});
  tB.say=document.createElement('span');turEl.appendChild(tB.say);
  dg('son',U.son,function(){turGit(tur+1,false)});
  dg('dur',U.dur,function(){turBit();tB.bas.focus()});
  tabs.parentNode.insertBefore(turEl,tabs);plan.parentNode.insertBefore(gc,plan);
})();
function turCiz(){
  var v=tur>=0;tB.bas.hidden=v;tB.onc.hidden=tB.son.hidden=tB.dur.hidden=tB.say.hidden=!v;
  if(v){tB.onc.disabled=tur===0;tB.son.disabled=tur===4;tB.say.textContent=(tur+1)+' / 5';tB.say.setAttribute('aria-label',U.durak(tur+1,5))}
}
function turDur(){clearTimeout(turZ);turOto=false}
function turBit(){if(tur<0)return;turDur();tur=-1;turCiz();setGoal();redraw()}
/* durakların pano boyu farklı: en uzununa sabitlenir ki tur ilerlerken sayfa zıplamasın (yalnız başlarken ve genişlik değişince ölçülür) */
var turW=-1;
function turBoy(){
  var k=$('bn-kat'),w=k.offsetWidth,mx=0,n;if(!w||w===turW)return;turW=w;k.style.minHeight='';turIc=true;
  for(n=0;n<5;n++){pick(n);mx=Math.max(mx,k.offsetHeight)}
  turIc=false;k.style.minHeight=mx+'px';
}
function turGit(i,oto){
  i=Math.max(0,Math.min(4,i));turDur();if(tur<0){tur=i;turCiz()}turBoy();tur=i;turOto=!!oto&&!az;turIc=true;pick(i);turIc=false;turCiz();
  if(turOto&&i<4)turZ=setTimeout(function(){if(tur>=0&&turOto)turGit(tur+1,true)},7000);else turOto=false;
}
turCiz();
var tabB=[];tabs.style.gridTemplateColumns='repeat(5,auto)';
[3,2,1,0,4].forEach(function(i){
  var b=document.createElement('button');b.type='button';b.setAttribute('aria-pressed','false');
  b.textContent=i===4?U.denT:U.kat+(i+1);b.style.padding='0 2px';b.style.whiteSpace='nowrap';b.onclick=function(){pick(i)};tabs.appendChild(b);tabB[i]=b;
});
function marks(){tabB.forEach(function(b,i){b.setAttribute('aria-pressed',i===sel)});$('bn-star').setAttribute('aria-pressed',sel===-2)}
function pick(i){
  if(journey>=0||dmode){stopJ(true);journey=-1;jtag=null;modeTabs[0].onclick()}
  if(!turIc)turBit();
  sel=i;selDesk=-1;marks();setGoal();redraw();lastInput=TIME;var k=K[i],tt=TUR[i];
  $('bn-ft').textContent=(i<4?U.kat+(i+1)+' · ':'')+k.ad;$('bn-fd').textContent=k.ne;
  gc.hidden=!tt;if(tt)satirlar(gc,[[U.gir,tt.g],[U.cik,tt.c],[U.kar,tt.k]]);
  plan.innerHTML='';
  if(k.firm){plan.hidden=true;dk.hidden=false;dk.className='bn-desk';dk.innerHTML='<b></b><span></span>';dk.firstChild.textContent=U.firmT;dk.lastChild.textContent=U.firmD;return}
  plan.hidden=false;dk.hidden=true;
  k.m.forEach(function(m,j){
    var b=document.createElement('button');b.type='button';b.className=S[m[1]][0];b.setAttribute('aria-pressed','false');
    b.innerHTML='<b></b><small><i class="bn-dot '+S[m[1]][0]+'"></i>'+S[m[1]][1]+'</small>';b.firstChild.textContent=m[0];
    b.onclick=function(){desk(j);if(dk.getBoundingClientRect().bottom>innerHeight)dk.scrollIntoView({block:'nearest'})};plan.appendChild(b);
  });
}
function desk(j){
  var m=K[sel].m[j];selDesk=j;gc.hidden=true;gc.hidden=true;gc.hidden=true;gc.hidden=true;
  [].forEach.call(plan.children,function(b,x){b.setAttribute('aria-pressed',x===j)});
  dk.hidden=false;dk.className='bn-desk '+S[m[1]][0];dk.innerHTML='<b></b><span></span>';
  dk.firstChild.textContent=m[0];dk.lastChild.textContent=m[2];
  /* masanın iş kartı: ne alır, neye bakar, ne üretir, kim kontrol eder */
  var is=IS[sel]&&IS[sel][j];if(is){var dl=document.createElement('dl');dl.className='bn-is';satirlar(dl,[[U.al,is[0]],[U.bak,is[1]],[U.ur,is[2]],[U.kon,is[3]]]);dk.appendChild(dl)}
  turDur();redraw();
}
function starPick(){
  turBit();gc.hidden=true;
  if(journey>=0||dmode){stopJ(true);journey=-1;jtag=null;modeTabs[0].onclick()}
  sel=-2;selDesk=-1;marks();setGoal();redraw();plan.hidden=true;
  $('bn-ft').textContent=U.karar;$('bn-fd').textContent=U.kararF;
  dk.hidden=false;dk.className='bn-desk k';dk.innerHTML='<b></b><span></span>';dk.firstChild.textContent=U.karar;dk.lastChild.textContent=U.kararD;
}
$('bn-star').onclick=starPick;
/* ---------- "Firma olarak deneyin": firmanın telefonu + binada eşzamanlı yolculuk ----------
   Ziyaretçi firma rolündedir. Telefondaki her dokunuş binadaki dosyayı aynı anda hareket ettirir; alt yazı o anda binada olanı anlatır.
   Adım değişince tek yöntem: odak yeni adımın başlığına gider (aria-live yok). Azaltılmış harekette akış yok, her adımda "Devam". */
var D={mod:'Firma olarak deneyin',tel:'Firmanın telefonu: örnek ekran',dosya:'İrsaliye · Örnek Gıda',ted:'Örnek Gıda Ltd.',
 adim:'Adım ',kimde:'Kimde: ',ilr:'Dosya ilerlemesi',icerik:'Ekran içeriği',arkaBas:'BİNADA ŞU AN',
 dur:{g:'Tamam',y:'Bekliyor',r:'Sorun'},devam:'Devam',yukle:'İrsaliyeyi yükleyin',bastan:'Baştan deneyin',bas:'Baştan',
 irsB:'İRSALİYE',tarih:'Tarih',miktar:'Miktar',ted2:'Tedarikçi',urun:'Ürün',urunD:'Zeytinyağı, 1 L',
 sip:'SİPARİŞ',irs:'İRSALİYE',depo:'DEPO',koli:'koli',fark:'Fark: 2 koli.',farkK:'Kırmızı: sorun var.',ikinci:'İkinci kontrol de aynı farkı gördü.',
 siparis:'Sipariş: ',irsaliye:'İrsaliye: ',depoK:'Depo kaydı: ',bildirim:'BİLDİRİM',
 soru:'2 koli eksik görünüyor. Ne yapılsın?',secAria:'İki seçenekten birini seçin',
 sec:[{id:'ek',ad:'Tedarikçiden ek sevk istensin',kisa:'Tedarikçiden ek sevk istenmesi'},{id:'dz',ad:'Depo kaydı düzeltilsin',kisa:'Depo kaydının düzeltilmesi'}],
 logAria:'Denetim kaydı',logSon:'Kararınız kaydedildi; denetim kaydı:',logKarar:'Karar: ',
 log:[['Belge geldi','Firma'],['Okundu, kayda hazırlandı','Dijital ekip'],['Karşılaştırıldı: 2 koli fark','Dijital ekip'],['Bağımsız kontrol: fark doğrulandı','Kontrol'],['Firmaya tek soru soruldu','Kahyon']],siz:'Siz',
 x:['İrsaliye: 22 koli','Sayfa kanıtıyla okundu','22 / 22 / 20 koli','Fark doğrulandı','Karar sizde'],
 srT3:'Firma olarak deneyin: telefonda irsaliyeyi yüklersiniz; bina aynı anda dosyayı okuma, karşılaştırma ve bağımsız kontrol masalarından gezdirir. Sipariş 22, irsaliye 22, depo kaydı 20 koli çıkar; firmaya iki seçenekli tek soru gelir, seçiminizden sonra dosya hemen kapanmaz: tedarikçi cevabı ve eksik ürünün teslimi beklenir, kontrol masası düzeltmeyi doğrular; dosya ancak ondan sonra kapanır ve denetim kaydı görünür. Rakamlar temsilidir.',
 p:[
  {t:'Yeni irsaliye',kim:'Firma',r:'y',rm:'Bekliyor',m:'Depodan gelen irsaliyenin fotoğrafını yükleyin. Gerisini dijital ekip hazırlar.',a:'Yan bina firmadır: belge buradan çıkacak. Telefondan başlatın.'},
  {t:'Belge alındı',kim:'Dijital ekip',r:'y',rm:'Hazırlanıyor',m:'İrsaliye dosyaya bağlandı; dijital ekip hazırlıyor.',a:'Belge firmadan çıkıp ana binanın birinci katına, belge kabul masasına geldi.'},
  {t:'Okunuyor',kim:'Dijital ekip',r:'y',rm:'Hazırlanıyor',m:'Alanlar okunuyor; her alan belgedeki yeriyle birlikte not ediliyor.',a:'Okuma masası alanları okur ve her alanın hangi sayfadan alındığını not eder.'},
  {t:'Karşılaştırıldı',kim:'Dijital ekip',r:'r',rm:'Sorun: fark var',m:'Üç kayıt yan yana: irsaliye siparişle aynı, depo kaydı eksik.',a:'Dijital ekip sipariş, irsaliye ve depo kaydını yan yana koydu; farkı kırmızıyla işaretledi.'},
  {t:'Bağımsız kontrol',kim:'Kontrol',r:'r',rm:'Sorun doğrulandı',m:'Başka bir masa aynı üç kaydı yeniden saydı ve aynı sonuca vardı.',a:'Hazırlayandan farklı bir masa aynı belgeleri baştan saydı ve farkı doğruladı.'},
  {t:'Karar sizde',kim:'Siz',r:'y',rm:'Sizi bekliyor',m:'Dosya öneriyle birlikte size döndü. Ekip sizin yerinize seçim yapmaz.',a:'Dosya binadan firmaya döndü; bildirim telefonunuza düştü. Seçimi ekip yapmaz.'},
  ],
 /* seçime göre devam eden adımlar: dosya, kontrol masası düzeltmeyi doğrulamadan kapanmaz (s: üstteki 8 parçalı çubukta hangi parça) */
 tail:{
  ek:[
   {t:'Tedarikçiden ek sevk istendi',kim:'Siz',r:'y',rm:'Tedarikçi cevabı bekleniyor',m:'Seçiminize göre ek sevk yazısı hazırlandı; yetkiliniz tedarikçiye gönderdi. Dosya açık kalır ve cevabı bekler.',a:'Kayıt masası ek sevk yazısını hazırladı; gönderen firmanın yetkilisidir. Dosya kapanmadı; tedarikçinin cevabını bekliyor.',x:'Tedarikçi cevabı bekleniyor',s:5},
   {t:'Tedarikçi cevap verdi',kim:'Tedarikçi',r:'y',rm:'Ürün bekleniyor',m:'Tedarikçi, eksik 2 kolinin gönderileceğini bildirdi. Cevap tek başına dosyayı kapatmaz; ürün gelip doğrulanmalı.',a:'Tedarikçinin cevabı dosyaya işlendi. Eksik ürün henüz gelmediği için dosya açık duruyor.',x:'Cevap geldi, ürün bekleniyor',s:5},
   {t:'Eksik ürün teslim alındı',kim:'Depo',r:'y',rm:'Doğrulama bekliyor',m:'Eksik 2 koli depoya ulaştı ve sayıldı. Düzeltmeyi hazırlayan değil, kontrol masası doğrular.',a:'Depo 2 koliyi saydı; sayım kaydı belge kabul masasında dosyaya bağlandı, doğrulama için kontrol masasına gidiyor.',x:'2 koli teslim alındı',s:5},
   {t:'Düzeltme doğrulandı',kim:'Kontrol',r:'g',rm:'Doğrulandı',m:'Kontrol masası, hazırlayandan bağımsız olarak üç kaydı yeniden saydı: sipariş, irsaliye ve depo 22 / 22 / 22.',a:'Hazırlayandan farklı bir masa teslim alınan kolileri ve belgeleri baştan saydı; düzeltmeyi doğruladı.',x:'22 / 22 / 22 doğrulandı',s:6,k:'uc'},
   {t:'Dosya kapandı',kim:'Kahyon',r:'g',rm:'Tamam',m:'',a:'Doğrulama tamamlandıktan sonra dosya kapandı ve firmaya döndü; her adım denetim kaydında. Karar sizde kaldı.',x:'Dosya kapandı',s:7,k:'log'}],
  dz:[
   {t:'Depo kaydı düzeltildi',kim:'Depo',r:'y',rm:'Doğrulama bekliyor',m:'Seçiminiz dosyaya işlendi. Depo sorumlunuz kaydı 20 yerine 22 olarak düzeltti; düzeltme belgesi eklendi. Düzelten kendi işini onaylamaz; dosya doğrulamaya kadar açık kalır.',a:'Depo sorumlunuz kaydı düzeltti, düzeltme belgesi dosyaya eklendi. Dosya kapanmadı; kontrol masasının doğrulaması bekleniyor.',x:'Düzeltme yazıldı',s:5},
   {t:'Düzeltme doğrulandı',kim:'Kontrol',r:'g',rm:'Doğrulandı',m:'Kontrol masası düzeltme belgesini ve kayıtları bağımsız olarak yeniden kontrol etti: sipariş, irsaliye ve depo 22 / 22 / 22.',a:'Hazırlayandan farklı bir masa düzeltilen kaydı belgelerle karşılaştırdı ve doğruladı.',x:'22 / 22 / 22 doğrulandı',s:6,k:'uc'},
   {t:'Dosya kapandı',kim:'Kahyon',r:'g',rm:'Tamam',m:'',a:'Doğrulama tamamlandıktan sonra dosya kapandı ve firmaya döndü; her adım denetim kaydında. Karar sizde kaldı.',x:'Dosya kapandı',s:7,k:'log'}]},
 logT:{
  ek:[['Ek sevk yazısı tedarikçiye gönderildi','Siz'],['Tedarikçi cevap verdi','Tedarikçi'],['Eksik 2 koli teslim alındı','Depo'],['Düzeltme doğrulandı: 22 / 22 / 22','Kontrol'],['Dosya kapandı','Kahyon']],
  dz:[['Depo kaydı düzeltildi, doğrulama bekleniyor','Depo'],['Düzeltme doğrulandı: 22 / 22 / 22','Kontrol'],['Dosya kapandı','Kahyon']]}};
if(X&&X.D)D=X.D;
/* firma olarak deneme: ilk beş adım ortak; karardan sonrası seçime göre iki dal (ek sevk / depo kaydı düzeltme). İki dal da kontrol masasının doğrulamasıyla biter. */
var DS={steps:[
 {f:'FIRMA',to:'KABUL'},{f:'KABUL',to:'OKUMA'},{f:'OKUMA',to:'KARS',cmp:1,bd:'−2',st:'r'},{f:'KARS',to:'KONTROL',st:'r'},
 {f:'KONTROL',to:'FIRMA',st:'y',fm:'star'}]};
var DT={
 ek:[{f:'FIRMA',to:'KAYIT',st:'y'},{f:'KAYIT',to:'KAYIT',st:'y'},{f:'FIRMA',to:'KABUL',st:'y'},{f:'KABUL',to:'KONTROL'},{f:'KONTROL',to:'FIRMA',fm:'ok'}],
 dz:[{f:'FIRMA',to:'KAYIT',st:'y'},{f:'KAYIT',to:'KONTROL'},{f:'KONTROL',to:'FIRMA',fm:'ok'}]};
function dJ(s){
  var pts=route(s.f,s.to),mv=Math.max(.9,Math.min(3.4,plen(pts)/110)),toF=s.to==='FIRMA',stn=toF?STN[s.f]:STN[s.to],st=s.st||'g';
  s.m=(s.f===s.to?LB[s.to]:LB[s.f]+' → '+LB[s.to]);s.k=toF?'':LB[s.to];
  return {pts:pts,sel:stn[0],desk:toF?-1:stn[1],mv:mv,st:st,tc:st==='y'?1:st==='r'?2:0,cmp:s.cmp,bd:s.bd,fm:s.fm,toF:toF};
}
DS.steps.forEach(function(s,i){s.t=D.p[i+1].t;s.x=D.x[i]});
DS.J=DS.steps.map(dJ);
var DSB={};
function dBranch(k){
  if(!DSB[k]){
    var t=DT[k].map(function(s,i){var o={},q;for(q in s)o[q]=s[q];o.t=D.tail[k][i].t;o.x=D.tail[k][i].x;return o});
    DSB[k]={steps:DS.steps.concat(t),J:DS.J.concat(t.map(dJ))};
  }
  return DSB[k];
}
var dmode=false,dp=0,dsecim=null,dtimer=0,ddue=0,dpend=false,dhold=false,drem=0,SEGN=[0,0,1,2,3,4],DSEG=8,den=$('bn-dene'),arka=$('bn-arka');
function dIc(k){return '<svg class="ik" aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">'+(k==='g'?'<path d="M5 12l4 4 10-11"/>':k==='y'?'<circle cx="12" cy="12" r="9"/><path d="M12 11v6 M12 7.500v.01"/>':'<path d="M12 4l9 16H3z M12 10v4 M12 17v.01"/>')+'</svg>'}
function dKoli(n){return n+' '+D.koli}
function dFark(m){return '<p class="dn-fark">'+dIc('r')+'<span>'+m+'</span></p>'}
function dKutu(a,n,d){return '<div class="dn-kutu" data-d="'+d+'"><small>'+a+'</small><b>'+n+'</b><em>'+D.koli+'</em></div>'}
function dPh(p){return p<6?D.p[p]:D.tail[dsecim][p-6]}
function dSon(){return dp>=6&&dp===5+D.tail[dsecim].length}
function dSeg(p){return p<6?SEGN[p]:D.tail[dsecim][p-6].s}
function dBody(p){
  var P=dPh(p),m=P.m,h='<p>'+m+'</p>';
  if(p===0||p===1)h+='<div class="dn-belge"><small>'+D.irsB+'</small><b>'+D.ted+'</b><span>'+dKoli(22)+'</span></div>';
  else if(p===2)h+='<dl class="dn-alanlar"><div class="dn-alan"><dt>'+D.tarih+'</dt><dd>03.11.2026</dd></div><div class="dn-alan"><dt>'+D.miktar+'</dt><dd>'+dKoli(22)+'</dd></div><div class="dn-alan"><dt>'+D.ted2+'</dt><dd>'+D.ted+'</dd></div><div class="dn-alan"><dt>'+D.urun+'</dt><dd>'+D.urunD+'</dd></div></dl>';
  else if(p===3)h+='<div class="dn-uc">'+dKutu(D.sip,22,'g')+dKutu(D.irs,22,'g')+dKutu(D.depo,20,'r')+'</div>'+dFark('<b>'+D.fark+'</b> '+D.farkK);
  else if(p===4)h+='<ul class="dn-liste"><li>'+dIc('g')+D.siparis+dKoli(22)+'</li><li>'+dIc('g')+D.irsaliye+dKoli(22)+'</li><li>'+dIc('r')+D.depoK+dKoli(20)+'</li></ul>'+dFark('<b>'+D.ikinci+'</b>');
  else if(p===5)h='<blockquote class="dn-soru"><small>'+D.bildirim+'</small>'+D.soru+'</blockquote>';
  else if(P.k==='uc')h+='<div class="dn-uc">'+dKutu(D.sip,22,'g')+dKutu(D.irs,22,'g')+dKutu(D.depo,22,'g')+'</div>';
  else if(P.k==='log'){var ses=D.sec.filter(function(s){return s.id===dsecim})[0],lg=D.log.concat([[D.logKarar+(ses?ses.kisa:''),D.siz]],D.logT[dsecim]);
    h='<p>'+D.logSon+'</p><ol class="dn-log" aria-label="'+D.logAria+'">'+lg.map(function(l,i){return '<li><span class="dn-logno" aria-hidden="true">'+(i+1)+'</span><span class="dn-logmetin">'+l[0]+'<em>'+l[1]+'</em></span></li>'}).join('')+'</ol>'}
  return h;
}
function drender(odak){
  var P=dPh(dp),son=dSon(),sg=dSeg(dp),inside=den.contains(document.activeElement),k=son?'g':P.r;
  var h='<div class="dn-tel" role="group" aria-label="'+D.tel+'"><div class="dn-uygust"><b class="dn-uyg">Kahyon</b><span class="dn-dosya">'+D.dosya+'</span></div>'+
   '<div class="dn-ilr"><span class="dn-seg" aria-hidden="true">';
  for(var i=0;i<DSEG;i++)h+='<i data-s="'+(son||i<sg?'g':i===sg?'s':'b')+'"></i>';
  h+='</span><div class="dn-ilr2"><span class="dn-sayac">'+D.adim+(sg+1)+' / '+DSEG+'</span>'+(dp>0?'<button type="button" class="dn-bas-dg" data-dbas="1">'+D.bas+'</button>':'')+'</div></div>'+
   '<div class="dn-icerik" id="dn-icerik" role="region" tabindex="0" aria-label="'+D.icerik+'"><div class="dn-ust"><span class="dn-kim">'+D.kimde+'<b>'+P.kim+'</b></span>'+
   '<span class="dn-durum" data-d="'+k+'">'+dIc(k)+(son?D.dur.g:P.rm)+'</span></div><h3 id="dn-bas" tabindex="-1">'+P.t+'</h3>'+dBody(dp)+'</div><div class="dn-alt">';
  if(dp===0)h+='<button type="button" class="dn-dg ana" data-dyukle="1">'+D.yukle+'</button>';
  else if(dp===5)h+='<div class="dn-secenek" role="group" aria-label="'+D.secAria+'">'+D.sec.map(function(s){return '<button type="button" class="dn-dg sec" data-dsec="'+s.id+'">'+s.ad+'</button>'}).join('')+'</div>';
  else if(son)h+='<button type="button" class="dn-dg ana" data-dbas="1">'+D.bastan+'</button>';
  else h+='<button type="button" class="dn-dg ana" data-ddev="1">'+D.devam+'</button>';
  den.innerHTML=h+'</div>';
  arka.setAttribute('data-d',son?'g':P.r);arka.innerHTML='<small>'+D.arkaBas+'</small>';arka.appendChild(document.createTextNode(P.a));
  if(odak||inside){var b=$('dn-bas');if(b)b.focus({preventScroll:true})}
}
function dsched(ms){clearTimeout(dtimer);ddue=Date.now()+ms;dpend=true;dtimer=setTimeout(function(){dpend=false;dgo(dp+1,false)},ms)}
function dstop(){clearTimeout(dtimer);dpend=false;dhold=false}
function dgo(p,user){
  dstop();dp=p;var B=dsecim?dBranch(dsecim):DS;ADIM=B.steps;J=B.J;
  if(p===0){journey=-1;jt=0;jh=0;jtag=null;trail=[];trailAmb=[];sel=-1;selDesk=-1}
  else{var i=p-1;if(i===0){trail=[];trailAmb=[]}journey=i;jt=az?1:0;jh=az?1:0;sel=-1;selDesk=-1;
    if(az){var q,k,t;for(var s0=0;s0<=i;s0++)for(k=0;k<=24;k++){t=k/24;q=pathAt(J[s0].pts,t);trailPush(q,J[s0].tc)}}}
  marks();setGoal();redraw();lastInput=TIME;drender(user);
  if(!az&&(p===1||p===2))dsched(J[p-1].mv*1000+2400);
}
function dpause(){if(!dmode||!dpend||dhold)return;dhold=true;clearTimeout(dtimer);drem=Math.max(300,ddue-Date.now())}
function dresume(){if(!dmode||!dhold)return;dhold=false;dsched(drem)}
function dleave(){
  if(!dmode)return;dmode=false;dstop();den.hidden=true;arka.hidden=true;den.innerHTML='';sec.classList.remove('dene');
  ADIM=SCN[SCI].steps;J=SCN[SCI].J;
}
den.addEventListener('click',function(e){
  var b=e.target.closest('button');if(!b||!den.contains(b))return;
  if(b.hasAttribute('data-dyukle')||b.hasAttribute('data-ddev')){dgo(dp+1,true);return}
  if(b.hasAttribute('data-dsec')){dsecim=b.getAttribute('data-dsec');dgo(6,true);return}
  if(b.hasAttribute('data-dbas')){dsecim=null;dgo(0,true);return}
});
/* senaryo paneli: başlık, senaryo çipleri, adım çipleri, etkin adım kartı */
var yl=$('bn-adim'),ak=$('bn-ak'),scnc=$('bn-scnc'),jbtn=[],scb=[],jtimer=0,jplay=false,jcur=0,jsc=0,jdue=0,jrem=0,jhold=false,SCI=0;
var TON=X?X.TON:{g:'yolunda',y:'bekliyor',r:'sorun var'};
SCN.forEach(function(sc,i){
  var b=document.createElement('button');b.type='button';b.textContent=sc.kis;b.setAttribute('aria-pressed','false');b.dataset.t=sc.ton;
  b.setAttribute('aria-label',U.scn+(i+1)+': '+sc.ad);b.onclick=function(){scnPick(i)};scnc.appendChild(b);scb.push(b);
});
function useScn(s){
  SCI=s;ADIM=SCN[s].steps;J=SCN[s].J;
  $('bn-scnt').textContent=U.scn+(s+1)+'/'+SCN.length+' · '+SCN[s].ad;
  scb.forEach(function(b,i){b.setAttribute('aria-pressed',i===s)});
  yl.innerHTML='';jbtn=[];yl.style.gridTemplateColumns='repeat('+ADIM.length+',1fr)';
  ADIM.forEach(function(a,i){
    var li=document.createElement('li'),b=document.createElement('button');b.type='button';b.setAttribute('aria-pressed','false');b.dataset.st=J[i].st;
    b.textContent=String(i+1);b.setAttribute('aria-label',U.stepAria(i+1)+a.t);
    b.onclick=function(){if(az){jstep(i,false)}else oynat(SCI,i)};li.appendChild(b);yl.appendChild(li);jbtn.push(b);
  });
}
function fillAk(a,i,e,jj){
  e=e||ak;jj=jj||J;e.className='bn-ak '+(jj[i]?jj[i].st:'g');e.innerHTML='<b></b><small></small><span></span><em></em>';
  e.children[0].textContent=(i+1)+'. '+a.t;e.children[1].textContent=a.m;e.children[2].textContent=a.d;e.children[3].textContent=U.out+a.c;
}
/* kart yüksekliği adımdan adıma değişmesin: bütün senaryoların en uzun adımına göre sabitle */
/* Ölçüm tek yerleşim hesabıyla yapılır: bütün adımların kopyası görünmez bir ölçü kutusuna dizilir, en uzunu okunur (eskiden her adım için
   kart yeniden doldurulup sayfanın yerleşimi ~30 kez zorlanıyordu). Kart genişliği değişmedikçe yeniden ölçülmez. */
var fixW=-1;
function fixH(){
  if($('bn-yol').hidden)return;var w=ak.offsetWidth;if(!w||w===fixW)return;fixW=w;
  var kutu=document.createElement('div'),mx=0,i;kutu.setAttribute('aria-hidden','true');
  kutu.style.cssText='position:absolute;left:0;top:0;visibility:hidden;pointer-events:none;contain:layout style;width:'+w+'px';
  SCN.forEach(function(sc){sc.steps.forEach(function(a,n){var d=document.createElement('div');fillAk(a,n,d,sc.J);kutu.appendChild(d)})});
  ak.parentNode.appendChild(kutu);
  for(i=0;i<kutu.children.length;i++)mx=Math.max(mx,kutu.children[i].offsetHeight);
  ak.parentNode.removeChild(kutu);ak.style.minHeight=mx+'px';
}
function stopJ(keep){jplay=false;jhold=false;clearTimeout(jtimer);var p=$('bn-oynat');if(p)p.textContent=U.next}
function jstep(i,silent){
  if(i===0){trail=[];trailAmb=[]}journey=i;jt=az?1:0;jh=az?1:0;sel=-1;selDesk=-1;marks();
  jbtn.forEach(function(b,x){b.setAttribute('aria-pressed',x===i);b.dataset.bitti=x<i?'1':''});
  fillAk(ADIM[i],i);
  if(az){/* hareket yok: önceki adımların izi ve bu adımın yolu doğrudan çizilir */
    var q,k,t;for(var s0=0;s0<=i;s0++)for(k=0;k<=24;k++){t=k/24;q=pathAt(J[s0].pts,t);trailPush(q,J[s0].tc)}}
  setGoal();redraw();lastInput=TIME
}
/* Düğme yok; senaryolar sırayla kendiliğinden döner. Azaltılmış harekette elle "Sonraki adım". */
function stepMs(s,i){var n=SCN[s].steps.length;return Math.round(SCN[s].J[i].mv*1000)+2300+(i===n-1?1500:0)}
function jsched(ms){clearTimeout(jtimer);jdue=Date.now()+ms;jtimer=setTimeout(jnext,ms)}
function jnext(){if(!jplay)return;var i=jcur+1,s=jsc;if(i>=SCN[s].steps.length){i=0;s=(s+1)%SCN.length}go(s,i)}
function go(s,i){jsc=s;jcur=i;if(SCI!==s)useScn(s);jstep(i,false);jsched(stepMs(s,i))}
function oynat(s,i){if(az)return;jplay=true;jhold=false;go(s||0,i||0)}
/* bölüm görünmezken zamanlayıcı da durur, görününce kaldığı yerden sürer */
function jpause(){if(!jplay||jhold)return;jhold=true;clearTimeout(jtimer);jrem=Math.max(300,jdue-Date.now())}
function jresume(){if(!jplay||!jhold)return;jhold=false;jsched(jrem)}
function scnPick(s){useScn(s);fixH();if(az)jstep(0,false);else oynat(s,0)}
$('bn-oynat').hidden=!az;
$('bn-oynat').onclick=function(){var i=journey+1;if(i>=ADIM.length){useScn((SCI+1)%SCN.length);i=0}jstep(i,false)};
U.modes.forEach(function(t,i){
  var b=document.createElement('button');b.type='button';b.textContent=t;b.setAttribute('aria-pressed',i===0);
  b.onclick=function(){setMode(i)};$('bn-mod').appendChild(b);modeTabs.push(b);
});
modeTabs[0].onclick=function(){dleave();$('bn-dene').hidden=true;modeTabs.forEach(function(b,i){b.setAttribute('aria-pressed',i===0)});$('bn-kat').hidden=false;$('bn-yol').hidden=true;sec.classList.remove('yol');obstacles();journey=-1;jt=0;jtag=null;stopJ(true);if(sel<0)pickClear();else{setGoal();redraw()}};
/* ekran okuyucu: düz liste */
(function(){var ul=$('bn-sr');if(!ul)return;
  K.forEach(function(k,i){var li=document.createElement('li');li.textContent=(i<4?U.kat+(i+1):i===4?U.srDen:U.srFirm)+' · '+k.ad+(k.m.length?': '+k.m.map(function(m){return m[0]+' ('+S[m[1]][1].toLowerCase()+')'}).join(', '):': '+k.ne)+'.';ul.appendChild(li)});
  var t1=U.srT1a+SCN.map(function(s,i){return (i+1)+') '+s.ad}).join('; ')+U.srT1b;
  [t1,D.srT3,U.srT2].forEach(function(t){var li=document.createElement('li');li.textContent=t;ul.appendChild(li)})})();
/* ---------- döngü ---------- */
var running=false,visible=false,raf=0,last=0,acc=0,pend=false,ema=0,nfr=0,lowQ=false;
function redraw(){if(az){if(!pend){pend=true;requestAnimationFrame(function(){pend=false;timeUpdate();draw()})}}}
var TR={h:12,dow:2};
function timeUpdate(){
  /* Türkiye saati (UTC+3, yaz saati yok); ziyaretçinin saat diliminden bağımsız */
  var d=new Date(Date.now()+10800000);
  TR.h=d.getUTCHours()+d.getUTCMinutes()/60;TR.dow=d.getUTCDay();hr=TR.h;skyAt(TEMA.acik?12:hr); /* açık tema: sahne hep gündüz ışığında (gece göğü açık sayfada koyu blok olurdu) */
}
function adv(dt){
  TIME+=dt;
  var a=1-Math.exp(-dt*(drag?16:5.2)),i;
  for(i in goal)cam[i]+=(goal[i]-cam[i])*a;
  for(i=0;i<7;i++)vis[i]+=(visG[i]-vis[i])*(1-Math.exp(-dt*6));par.sx+=(par.x-par.sx)*(1-Math.exp(-dt*4));par.sy+=(par.y-par.sy)*(1-Math.exp(-dt*4));
  if(journey>=0&&jt<1){var q=jpos();trailPush(q,J[journey].tc)}
  if(journey>=0&&jt>=1)jh+=dt;
  if(!drag&&TIME-lastInput>3.5&&sel===-1&&journey<0)goal.yaw+=dt*.06;
  if(journey>=0&&jt<1)jt=Math.min(1,jt+dt/J[journey].mv);
  if(Math.floor(TIME)!==lastHr){lastHr=Math.floor(TIME);timeUpdate()}
}
function frame(now){
  raf=0;if(!visible||document.hidden){running=false;return}
  raf=requestAnimationFrame(frame);
  var dt=Math.min(.08,(now-last)/1000);if(dt<(lowQ?.04:.022))return;last=now;
  var t0=performance.now();
  adv(dt);
  draw();
  /* yavaş cihaz: çizim kare başına sürekli 16 ms'yi aşarsa kare sıklığı ~25'e iner ve çözünürlük 1x'e çekilir (görünüm aynı, akıcılık korunur) */
  if(!lowQ&&++nfr>40){ema=ema?ema*.9+(performance.now()-t0)*.1:performance.now()-t0;if(ema>16){lowQ=true;if(dpr>1)size()}}
}
function run(){if(az){redraw();return}if(visible&&!document.hidden&&!raf){running=true;last=performance.now();raf=requestAnimationFrame(frame)}}
/* ---------- boyut ---------- */
function obstacles(){
  obst=[];var sr=stage.getBoundingClientRect();
  ['.bn-legend','.bn-star','.bn-arka'].forEach(function(q){var e=stage.querySelector(q);if(!e)return;var cs3=getComputedStyle(e);if(cs3.display==='none')return;var r=e.getBoundingClientRect();if(r.width)obst.push([r.left-sr.left,r.top-sr.top,r.width,r.height])});
}
function size(){
  var r=stage.getBoundingClientRect();W=Math.max(200,Math.round(r.width));H=Math.max(200,Math.round(r.height));
  dpr=lowQ?1:Math.min(window.devicePixelRatio||1,W<520?1.5:2);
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
  if(e.target.closest('button'))return;turDur();var p=rel(e);drag={x:e.clientX,y:e.clientY,yaw:goal.yaw,pit:goal.pitch,t:e.pointerType,px:p[0],py:p[1]};moved=false;lastInput=TIME;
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
  if(!moved&&!dmode){var h=hitAt(d.px,d.py);
    if(h==='star')starPick();
    else if(typeof h==='number'){if(journey>=0){modeTabs[0].onclick()}pick(h)}
    else if(typeof h==='string'&&h[0]==='d'&&sel>=0)desk(+h.slice(1));
  }
}
stage.addEventListener('pointerleave',function(){par.x=par.y=0});stage.addEventListener('pointerup',endDrag);stage.addEventListener('pointercancel',function(){drag=null;stage.classList.remove('drag')});
stage.addEventListener('keydown',function(e){
  var k=e.key;if(k==='ArrowLeft'||k==='ArrowRight'){goal.yaw+=(k==='ArrowLeft'?-.18:.18);lastInput=TIME;if(az){cam.yaw=goal.yaw;redraw()}e.preventDefault()}
  else if(k==='Escape'&&(sel!==-1||journey>=0||dmode)){modeTabs[0].onclick();sel=-1;marks();pickClear()}
});
/* ışık düğmesi */
/* ---------- başlangıç ---------- */
jbuild();timeUpdate();useScn(0);
if(az){cam.yaw=goal.yaw=-.52}
size();marks();setGoal();
if(window.ResizeObserver){var boyBek=0;new ResizeObserver(function(){if(!boyBek){boyBek=1;requestAnimationFrame(function(){boyBek=0;size()})}}).observe(stage)}else addEventListener('resize',size);
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(function(){fixW=-1;fixH()});
var otoOldu=false,elle=false;stage.addEventListener('pointerdown',function(){elle=true},{once:true});$('bn-mod').addEventListener('click',function(e){if(e.isTrusted)elle=true});$('bn-kat').addEventListener('click',function(){elle=true});/* tur ya da kat seçildiyse yolculuk araya girmez */function ilkOto(){if(otoOldu||elle||az)return;otoOldu=true;modeTabs[1].onclick()}
if('IntersectionObserver' in window)new IntersectionObserver(function(es){es.forEach(function(e){visible=e.isIntersecting;sec.classList.toggle('dur',!visible);if(visible){run();ilkOto();if(!document.hidden){jresume();dresume()}}else{jpause();dpause();turDur()}})},{threshold:.45}).observe(stage);else{visible=true;run()}
document.addEventListener('visibilitychange',function(){sec.classList.toggle('dur',document.hidden||!visible);if(document.hidden){jpause();dpause();turDur()}else{if(visible){jresume();dresume()}run()}});
sec.classList.add('hazir');
window.KahyonBina={dene:function(){elle=true;var st=$('bn-stage');setMode(2);try{st.scrollIntoView({block:'center',behavior:az?'auto':'smooth'})}catch(e){}var b=$('dn-bas');if(b)b.focus({preventScroll:true})}};
window.__bina={adv:function(sec){var n=Math.round(sec/.04),k;for(k=0;k<n;k++)adv(.04);draw()},pills:function(){return lastPills},cost:function(){var t=performance.now();for(var i=0;i<60;i++)draw();return (performance.now()-t)/60},get fps(){return TIME},sel:function(i){pick(i)},j:function(sc,i){modeTabs[1].onclick();stopJ(true);useScn(sc);fixH();jstep(i||0)},yaw:function(y){goal.yaw=y;cam.yaw=y;redraw()},state:function(){return {scn:SCI,step:journey,play:jplay,hold:jhold,due:jdue-Date.now()}}};
})();
