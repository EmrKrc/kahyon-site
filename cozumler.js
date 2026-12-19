/* Kahyon vitrin · çözümler: sektör sekmeleri ve "kim ne görür" */
var SEKTORLER=[
 /* adim: "Biz ne yaparız" şemasının dört adımı · es: her sorunun şemada yaktığı adım (0'dan sayılır) */
 {ad:'Gıda',ik:'damla',sorun:[
   'Zincir marketten itiraz gelir. İmzalı teslim fişi, randevu ve sıcaklık kaydı ayrı yerlerde aranır.',
   'Denetim haftasında formlar, sertifikalar ve analiz sonuçları baştan toplanır.',
   'Tedarikçinin sertifikası dolmuştur. Kimse fark etmemiştir.'],
  biz:'Parti ve teslim kayıtlarını tek dosyada tutarız. Tarihleri takvime alırız.',
  adim:['Sertifika ve parti kaydı','Son kullanma ve sertifika takvimi','Teslim kanıtı tek dosyada','Denetim klasörü hazır'],es:[2,3,1]},
 {ad:'Tekstil',ik:'tekstil',sorun:[
   'Alıcı marka sosyal uygunluk denetimine gelir. Puantaj, eğitim ve İSG kayıtları baştan toplanır.',
   'Kumaş ya da boya tedarikçisinin test raporu eskimiştir. Sevkiyattan hemen önce fark edilir.',
   'Numune onayı alıcıda mı, sizde mi bekliyor; bilinmez. Kesim başlayamaz.'],
  biz:'Denetim belgelerini hazır tutarız. Onay sırasını ve belge sürelerini izleriz.',
  adim:['Tedarikçi test raporları takvimde','Numune onay sırası kayıtlı','Denetim belge paketi hazır','Sevkiyat belgeleri karşılaştırılır'],es:[2,0,1]},
 {ad:'Otomotiv yan sanayi',ik:'cark',sorun:[
   'Ana firma şikâyet bildirir. Cevap süresi işler, belgeler farklı kişilerdedir.',
   'Her ana firmanın tedarikçi portalı ayrı bir belge paketi ister.',
   'Sevk bildirimi, irsaliye ve fatura birbirini tutmaz. İş geri döner.'],
  biz:'Belgeleri tek dosyada toplarız. Cevap süresini hatırlatırız. Raporu siz yazarsınız.',
  adim:['Sevk bildirimi, irsaliye, fatura karşılaştırılır','Şikâyet belgeleri tek dosyada','Cevap süresi hatırlatılır','Müşteri portalı için belge paketi'],es:[2,3,0]},
 {ad:'Makine ve metal',ik:'anahtar',sorun:[
   'Kumpasın ya da mastarın kalibrasyon tarihi geçmiştir. Müşteri denetiminde ortaya çıkar.',
   'Müşteri ölçü raporu ya da malzeme sertifikası ister. Belge sevkiyat günü aranır.',
   'Arıza kaydı sözlü kalır. Kim baktı, ne zaman kapandı, belli olmaz.'],
  biz:'Her ekipmana tek kart açarız. Sevkiyat belgelerini siparişle birlikte tutarız.',
  adim:['Ekipman kartı ve kalibrasyon tarihleri','Arıza kaydı: atama ve fotoğrafla kapanış','Malzeme sertifikası siparişe bağlı','Sevkiyat belge paketi hazır'],es:[0,3,1]},
 {ad:'Mermer ve ihracat',ik:'tas',sorun:[
   'Fatura, çeki listesi ve taşıma belgesinde ağırlık ya da alıcı adı tutmaz. Belge geri döner.',
   'Menşe ve dolaşım belgelerinin tarihleri ayrı ayrı izlenir.',
   'Her ülke ve her alıcı farklı belge ister.'],
  biz:'Belgeleri yola çıkmadan birbiriyle karşılaştırırız. Tarihleri hatırlatırız.',
  adim:['Ülkeye ve alıcıya göre belge listesi','Belgeler birbiriyle karşılaştırılır','Gümrük ve menşe tarihleri takvimde','Sevkiyat dosyası kapanır'],es:[1,2,0]},
 {ad:'İnşaat ve taahhüt',ik:'vinc',sorun:[
   'Hakediş dosyasının eki eksik çıkar. Dosya geri döner.',
   'Taşeron işçisinin sigorta ya da İSG belgesi eksiktir. Şantiye kapısında fark edilir.',
   'Şantiye günlüğü, tutanak ve fotoğraflar farklı telefonlarda durur.'],
  biz:'Hakediş evrakının eksiğini listeleriz. Taşeron belgelerini izleriz. Tutar ve onay sizde kalır.',
  adim:['Taşeron belgeleri takvimde','Şantiye evrakı tek dosyada','Hakediş ekleri: eksik listesi','Kabul tutanağı ve garanti süreleri'],es:[2,0,1]},
 {ad:'Lojistik ve depo',ik:'kamyon',sorun:[
   'Çok sayıda şoför ve araç belgesinin süresi ayrı ayrı dolar.',
   'Teslimde hasar ya da eksik çıkar. Fotoğraf, imza ve tutanak sonradan aranır.',
   'İrsaliyede yazan ile depoda sayılan aynı değildir. Fark kimsenin masasında durmaz.'],
  biz:'Belge sürelerini izleriz. Teslim kanıtını şoförün telefonundan alırız.',
  adim:['Şoför ve araç belgeleri takvimde','Sefer, irsaliye ve kapıda plaka kaydı','Teslim: fotoğraf, imza, tutanak','Sayım ile irsaliye karşılaştırılır'],es:[0,2,3]},
 {ad:'Perakende ve market',ik:'siparis',sorun:[
   'Sistem 50 diyor, rafta 42 var. Farkın nerede başladığı bilinmiyor.',
   'Son kullanma tarihi yaklaşan ürün rafta kalıyor; fire ay sonunda görülüyor.',
   'Şubeler arası transfer ve tedarikçi iadesi kâğıtta kalıyor; belgeler birbirini tutmuyor.'],
  biz:'Stokun asıl kaynağı sizin kasa ve stok programınızdır; biz evrakı ve farkı izleriz. Reyon görevlisi telefonla barkod okutur, mağaza müdürü yalnız farkı görür.',
  adim:['Mal kabulde irsaliye, sayım ve fatura','Son kullanma ve fire takvimi','Şube transferi ve iade kayıtlı','Sayım farkı müdürün önünde'],es:[3,1,2]},
 {ad:'Genel üretim',ik:'fabrika',sorun:[
   'Ay sonunda mali müşavire belge yetiştirmek ayrı bir mesai olur.',
   'Mali mühür, ruhsat, sigorta, periyodik kontrol tarihleri tek kişinin aklındadır.',
   '“Bu iş kimde kaldı?” sorusunun cevabı telefonla aranır.'],
  biz:'Süreli işleri tek takvime alırız. Müşaviriniz için ay sonu paketini hazırlarız.',
  adim:['Dağınık belgeler tek yerde toplanır','Süreli işler tek takvimde','Ay sonu müşavir paketi','İş kimde, herkes görür'],es:[2,1,3]}
];
var SLUG=['gida','tekstil','otomotiv','makine','mermer','insaat','lojistik','perakende','genel-uretim'];
var BIRIMLER=[
 {ad:'Depo',gorur:'Sipariş 22, irsaliye 22, sayılan 20 koli.',yapar:'20 koliyi kabul eder. Eksik 2 koliyi not eder. Fotoğraf dosyada durur.'},
 {ad:'Satın alma',gorur:'Aynı farkı ve depodaki fotoğrafı.',yapar:'Tedarikçiye eksik teslim sorusu hazır gelir. Gönderme kararı sizde.'},
 {ad:'Finans',gorur:'Bu teslimde 2 koli eksik olduğunu.',yapar:'Fatura 22 koli gelirse fark uyarısı çıkar. Ödemeden önce kontrol edilir.'}
];

/* İngilizce sayfada veri tablosu en/veri-cozumler.js'ten gelir; mantık aynıdır */
if(window.KV&&KV.en&&KV.L.cozumler){SEKTORLER=KV.L.cozumler.SEKTORLER;BIRIMLER=KV.L.cozumler.BIRIMLER;}

(function(){
  var K=window.KV, el=K.el, ik=K.ik, kac=K.kac, oklar=K.oklar, azHareket=K.az;

  /* sektörler: sorun satırı <-> şema adımı */
  var sek=document.getElementById('sekmeler'), panel=document.getElementById('sektor-panel');
  function sektorGoster(i){
    [].forEach.call(sek.children,function(b,k){b.setAttribute('aria-selected',k===i?'true':'false');b.tabIndex=k===i?0:-1;});
    var s=SEKTORLER[i];
    panel.innerHTML='<div class="sektor"><ol class="sorunlar">'+s.sorun.map(function(x,k){
        return '<li><button type="button" aria-pressed="false"><span class="sn">0'+(k+1)+'</span><span>'+kac(x)+'</span><span class="bag" aria-hidden="true">'+ik('ok')+'</span></button></li>';}).join('')+
      '</ol><div class="bizyapariz"><div class="bizust"><div class="simge">'+ik(s.ik)+'</div><div><div class="et">'+K.t('BİZ NE YAPARIZ','WHAT WE DO')+'</div><p>'+kac(s.biz)+'</p></div></div>'+
      '<ol class="sema" aria-label="'+K.t('Adım adım','Step by step')+'">'+s.adim.map(function(x,k){return '<li><i>'+(k+1)+'</i><span>'+kac(x)+'</span></li>';}).join('')+'</ol>'+
      (SLUG[i]?'<a class="sk-ayrinti" href="sektor/'+SLUG[i]+'.html#ornek">'+K.t(kac(s.ad)+' için örnek dosyayı görün →','See a sample file: '+kac(s.ad)+' →')+'</a>':'')+'</div></div>';
    panel.setAttribute('aria-labelledby','sekme-'+i);
    var dugmeler=panel.querySelectorAll('.sorunlar button'), adimlar=panel.querySelectorAll('.sema li');
    function yak(k){
      [].forEach.call(dugmeler,function(d,n){d.setAttribute('aria-pressed',n===k?'true':'false');});
      [].forEach.call(adimlar,function(a,n){a.classList.toggle('yan',n===s.es[k]);a.classList.toggle('gecti',n<s.es[k]);});
    }
    [].forEach.call(dugmeler,function(d,k){
      d.addEventListener('click',function(){yak(k);});
      d.addEventListener('mouseenter',function(){yak(k);});
      d.addEventListener('focus',function(){yak(k);});
    });
    yak(0);
  }
  SEKTORLER.forEach(function(s,i){
    var b=el('button','sekme',ik(s.ik)+'<span class="sad">'+kac(s.ad)+'</span>');b.type='button';b.id='sekme-'+i;b.setAttribute('role','tab');
    b.addEventListener('click',function(){sektorGoster(i);});
    sek.appendChild(b);
  });
  oklar(sek,sektorGoster);
  sektorGoster(0);

  /* somut örnek: hangi birim ne görür */
  var bk=document.getElementById('birimler'), bp=document.getElementById('birim-panel');
  function birimGoster(i){
    [].forEach.call(bk.querySelectorAll('[role=tab]'),function(b,k){b.setAttribute('aria-selected',k===i?'true':'false');b.tabIndex=k===i?0:-1;});
    var x=BIRIMLER[i];
    bp.innerHTML='<div class="bsatir"><b>'+K.t('NE GÖRÜR','WHAT THEY SEE')+'</b><span>'+kac(x.gorur)+'</span></div><div class="bsatir"><b>'+K.t('NE OLUR','WHAT HAPPENS')+'</b><span>'+kac(x.yapar)+'</span></div>';
    bp.setAttribute('aria-labelledby','birim-'+i);
  }
  BIRIMLER.forEach(function(x,i){
    var b=el('button','birim',kac(x.ad));b.type='button';b.id='birim-'+i;b.setAttribute('role','tab');b.setAttribute('aria-controls','birim-panel');
    b.addEventListener('click',function(){birimGoster(i);});
    bk.appendChild(b);
  });
  oklar(bk,birimGoster);
  birimGoster(0);

})();
