/* Kahyon vitrin · departmanlar: 21 kart */
var DEPARTMANLAR=[
 {ad:'Satın Alma ve Tedarik',ik:'kutu',
  sorun:'Sipariş, irsaliye ve fatura birbirini tutmuyor; farkı ay sonunda görüyoruz.',
  biz:'Dört belgeyi kalem kalem karşılaştırırız. Farkı ve eksik belgeyi işaretleyip önünüze koyarız.',
  ornek:'İrsaliyede 22 koli yazıyor, depoda 20 sayıldı. Fark aynı dosyada satın almaya ve finansa görünür.',
  siz:'Tedarikçi seçimi, sipariş ve ödeme.'},
 {ad:'Lojistik ve Sevkiyat',ik:'kamyon',
  sorun:'Teslimde eksik çıkınca kanıtı sonradan arıyoruz.',
  biz:'Her seferin teslim kanıtını tek dosyada toplarız. Günlük sevk listesini, belgesi geçerli şoför ve araç listesiyle birlikte hazırlarız. Belgelerin süresini dolmadan hatırlatırız.',
  ornek:'Şoför hasarlı koliyi telefonuyla çeker, adedi ve sebebini yazar. Tutanak taslağı dosyada kendiliğinden oluşur.',
  siz:'Rota ve araç atama kararı.'},
 {ad:'Depo ve Stok',ik:'depo',
  sorun:'Sayım farkını da son kullanma tarihini de geç fark ediyoruz.',
  biz:'Sayım tutanağını stok listenizle karşılaştırırız. Parti ve son kullanma takvimini tutarız. “Kaç tane var, nerede?” sorusunu herkes telefondan sorar; bilgi sizin kendi programınızdan gelir, ikinci bir stok tutmayız.',
  ornek:'Eski parti rafta dururken yeni parti sevke ayrılırsa uyarı düşer. Ne yapılacağına depo sorumlunuz karar verir.',
  siz:'Fiziksel sayım ve stok düzeltmesi.'},
 {ad:'Satış ve Sipariş',ik:'siparis',
  sorun:'Sipariş e-postadan, telefondan, mesajdan geliyor; biri hep gözden kaçıyor.',
  biz:'Siparişleri tek listede toplarız. Sipariş, sevk irsaliyesi, teslim fişi ve faturayı karşılaştırırız.',
  ornek:'Müşteri bir teslimata itiraz eder. İmzalı teslim fişi, randevu ve yazışmalar tek pakette önünüze gelir; itirazı siz gönderirsiniz.',
  siz:'Fiyat, iskonto ve sipariş kabulü.'},
 {ad:'Dış Ticaret',ik:'kure',
  sorun:'Faturadaki küçük bir fark yüzünden belge geri dönüyor.',
  biz:'Belgeleri gönderilmeden önce birbiriyle karşılaştırırız: alıcı adı, miktar, ağırlık, numaralar tutuyor mu?',
  ornek:'Faturada brüt ağırlık 24.300 kg, çeki listesinde 24.030 kg yazıyor. Fark, belge yola çıkmadan işaretlenir.',
  siz:'Gümrük beyanı müşavirinizde; teslim ve ödeme şekli sizde.'},
 {ad:'Finans ve Muhasebe',ik:'belge',
  sorun:'Fatura hangi onayda bekliyor, bilmiyoruz; ay sonunda müşavire belge yetiştirmek ayrı mesai.',
  biz:'Belgelerin onay sırasını izleriz. Müşaviriniz için ay sonu paketini düzenli hazırlarız.',
  ornek:'Aynı fatura numarası ikinci kez gelirse uyarı düşer. Tutarları yalnız sizin yetkiliniz görür.',
  siz:'Muhasebe kaydı, beyanname ve ödeme.'},
 {ad:'İnsan Kaynakları',ik:'kisi',
  sorun:'Özlük dosyasındaki eksik denetimde çıkıyor; başvurular kapıda, kâğıtta kalıyor.',
  biz:'Özlük dosyasının tamlığını, izin kayıtlarını ve puantaj hazırlığını tutarız. Çalışan kalan iznini ve belgelerini telefonundan görür; stajyer dosyasını ve staj defterini de tutarız.',
  ornek:'Aday, kapıdaki QR kodu telefonuyla okutur ve özgeçmişini yükler. Başvuru doğrudan İK\'nın önüne düşer.',
  siz:'İşe alım, ücret ve izin onayı.'},
 {ad:'İş Sağlığı ve Güvenliği',ik:'baret',
  sorun:'Uzmanın yazdığı önlem defterde kalıyor; yapıldı mı, bilmiyoruz.',
  biz:'Her önlemi sorumlusu, son tarihi ve kanıt fotoğrafıyla takip ederiz. Eğitim ve kontrol tarihlerini tek takvimde tutarız.',
  ornek:'Çalışan, makinenin yanındaki QR kodu okutur ve kazaya ramak kalan olayı bildirir. Kayıt fotoğrafıyla İSG sorumlusuna gider.',
  siz:'Risk değerlendirmesi ve teknik görüş uzmanınızda.'},
 {ad:'Kalite ve Gıda Güvenliği',ik:'kalkan',
  sorun:'Vardiya formları imzasız kalıyor; denetimden önce her şeyi baştan topluyoruz.',
  biz:'Formlar eksiksiz mi, bakarız. Kalibrasyon, analiz ve sertifika tarihlerini izleriz. Temizlik ve hijyen kayıtlarını da tutarız: temizlenen alan karekodla işaretlenir.',
  ornek:'Denetim günü klasörü: denetim türünü seçersiniz; kontrol listesi, belgeler ve eksikler tek yerde önünüze gelir.',
  siz:'Limitleri siz belirlersiniz; satışa açma kararı sizde.'},
 {ad:'Hukuk ve Sözleşmeler',ik:'terazi',
  sorun:'Sözleşmenin yenileme tarihi geçtikten sonra aklımıza geliyor.',
  biz:'Şirket belgelerinizi güncel bir kasada tutarız. Her sözleşmeye kısa bir özet kartı hazırlar, tarihleri hatırlatırız. Genel kurul, tescil ve vekâletname sürelerini de izleriz.',
  ornek:'Bir müşteri imza sirküleri ve vergi levhası ister. Güncel paket hazırdır; süreli bir bağlantıyla paylaşırsınız.',
  siz:'Hukuki görüş vermeyiz; yorum avukatınızda.'},
 {ad:'İdari İşler',ik:'bina',
  sorun:'Muayene, sigorta, ruhsat tarihleri son gün aklımıza geliyor; malzeme de bitince fark ediliyor.',
  biz:'Bütün süreli işleri tek takvime alır, son günden önce evrak listesiyle önünüze getiririz. Güvenlik, ziyaretçi, araç, arıza, zimmet, temizlik ve yemek kayıtlarını düzenli tutarız. Temizlik, mutfak, kırtasiye ve iş güvenliği malzemesini bitmeden izler, talebi hazırlarız.',
  ornek:'Kapıdaki görevli gelen aracın plakasını telefonla çeker. Kayıtlı araçsa bilgiler kendiliğinden gelir; içeride kim var, tek ekranda görünür.',
  siz:'Hizmet firması seçimi, sipariş onayı ve bütçe.'},
 {ad:'Üretim Planlama',ik:'cark',
  sorun:'Üretim kaydında hammadde partisi eksik kalıyor; iz sürmek zorlaşıyor.',
  biz:'Üretim kayıtları eksiksiz mi, bakarız. Vardiya formlarından günlük üretim özetini çıkarırız. Vardiya devri ve arıza notu bir sonraki vardiyanın ekranına düşer.',
  ornek:'Formda hammadde parti numarası boşsa dosya kapanmaz; eksik alan ilgili kişiye sorulur.',
  siz:'Planlama, reçete ve makine ayarı.'},
 {ad:'Çevre ve Sürdürülebilirlik',ik:'yaprak',
  sorun:'Atık kayıtları ve izin tarihleri ayrı dosyalarda; denetimden önce toparlıyoruz.',
  biz:'Çevre belgelerinizi tek kasada toplarız. İzin ve ölçüm tarihlerini hatırlatırız.',
  ornek:'Atığınızı alan firmanın lisans süresi dolmak üzereyse önceden haber veririz. Yıllık beyan için veri paketini hazırlarız.',
  siz:'Beyanı çevre görevliniz verir.'},
 {ad:'Hammadde ve Süt Toplama',ik:'damla',
  sorun:'Analiz sonucunu o günkü kabulle eşleştiremiyoruz.',
  biz:'Sonuçları numune numarasıyla üreticiye ve o günkü kabule bağlarız.',
  ornek:'Tankerin toplamı ile üretici kayıtlarının toplamı tutmuyorsa fark işaretlenir. Sınır dışı sonuç kalite sorumlunuza bildirilir.',
  siz:'Kabul ya da ret kararı.'},
 {ad:'Pazarlama ve Kurumsal İletişim',ik:'megafon',
  sorun:'Ambalaj onayı kimde bekliyor, bilen yok.',
  biz:'Onay sırasını ve her sürümü kayıtlı tutarız. Görsel ve müzik kullanım haklarının bitiş tarihini izleriz.',
  ornek:'Bir görselin kullanım hakkı bitmek üzereyse “bu görseli kullanmayın” uyarısı önceden gelir.',
  siz:'İçerik, tasarım ve bütçe.'},
 {ad:'Bilgi İşlem',ik:'ekran',
  sorun:'Mali mühür ya da alan adı süresi dolunca iş duruyor.',
  biz:'Mali mühür, e-imza, alan adı ve lisans sürelerini tek takvimde tutar, dolmadan hatırlatırız. Aynı firma için iki ayrı cari kart açılmışsa ya da kayıtta eksik bilgi varsa işaretleriz.',
  ornek:'Mali mührün bitmesine az kaldıysa hatırlatma her gün gelir. Hiçbir şifrenizi istemeyiz.',
  siz:'Sistem kurulumu ve yönetimi.'},
 {ad:'Yönetim ve Raporlama',ik:'grafik',
  sorun:'Bu iş kimde kaldı, diye herkesi telefonla arıyoruz.',
  biz:'Açık işleri, bekleyen kararları ve gecikenleri kısa bir özetle sunarız. Toplantıda alınan kararları kim, neyi, ne zamana kadar yapacak diye takip ederiz.',
  ornek:'Yıllık yükümlülük takvimi taslağı: ruhsat, sigorta, eğitim ve bildirim tarihleri tek sayfada. Tarihleri siz ya da uzmanınız doğrular.',
  siz:'Strateji ve yatırım kararı.'},
 {ad:'Yatırım ve Proje',ik:'vinc',
  sorun:'Hakediş dosyasının eki eksik çıkıyor, dosya geri dönüyor.',
  biz:'Hakediş ve proje evrakı eksiksiz mi, bakarız. Teminat ve garanti sürelerini izleriz.',
  ornek:'Dosyada ölçü krokisi ya da şantiye günlüğü yoksa eksik listesinde görünür.',
  siz:'Hakediş onayı ve tutar.'},
 {ad:'Teknik ve Bakım',ik:'anahtar',
  sorun:'Aynı makinenin bakımı, kalibrasyonu ve periyodik kontrolü üç ayrı listede duruyor.',
  biz:'Her ekipman için tek kart açarız. Bütün tarihler ve iş emirleri o kartta toplanır.',
  ornek:'Bu ay yapılan kontrol kaydedilir; bir sonraki tarih kendiliğinden belirlenir, siz onaylarsınız.',
  siz:'Bakımın kendisi ve teknik karar.'},
 {ad:'İç Denetim',ik:'buyutec',
  sorun:'Bulguyu yazıyoruz ama kapandı mı, izleyemiyoruz.',
  biz:'Denetim takvimini tutarız. Her bulguyu sorumlusu, son tarihi ve kanıtıyla takip ederiz.',
  ornek:'İç denetçiniz bizim yaptığımız işi de inceleyebilir: iş geçmişi ve erişim kaydı ona açıktır.',
  siz:'Denetim görüşünü denetçiniz yazar.'},
 {ad:'Müşteri Hizmetleri',ik:'kulaklik',
  sorun:'Şikâyet her yerden geliyor; hangisi cevaplandı, belli değil.',
  biz:'Her talebi tek kayıtta toplarız: numarası, sorumlusu ve durumu bellidir.',
  ornek:'Aynı şikâyet üç ayrı partide tekrar ederse sorunun kaynağı ayrıca incelenir. Cevap taslağını biz hazırlar, siz onaylarsınız.',
  siz:'Müşteriyle görüşme ve tazminat kararı.'}
];

/* İngilizce sayfada veri tabloları en/veri-departmanlar.js'ten gelir; mantık aynıdır */
if(window.KV&&KV.en&&KV.L.departmanlar){DEPARTMANLAR=KV.L.departmanlar.DEPARTMANLAR;}

(function(){
  var K=window.KV, el=K.el, ik=K.ik, kac=K.kac, oklar=K.oklar, azHareket=K.az;

  /* departman kartları: her kart yalnız kendisi açılır ve kapanır; komşu kartlara dokunulmaz */
  var dep=document.getElementById('dep'), hepsi=document.getElementById('hepsi');
  DEPARTMANLAR.forEach(function(d,i){
    var no=('0'+(i+1)).slice(-2), k=el('article','d');
    k.innerHTML='<button type="button" aria-expanded="false" aria-controls="dic-'+i+'">'+
      '<span class="dbas"><span class="simge">'+ik(d.ik)+'</span><span class="dad"><span class="no">'+no+'</span><h3>'+kac(d.ad)+'</h3></span><span class="arti">'+ik('arti')+'</span></span>'+
      '<span class="sorun">“'+kac(d.sorun)+'”</span></button>'+
      '<div class="ic" id="dic-'+i+'"><div>'+
      '<div class="satir"><b>'+K.t('BİZ NE YAPARIZ','WHAT WE DO')+'</b>'+kac(d.biz)+'</div>'+
      '<div class="satir or"><b>'+K.t('ÖRNEK','EXAMPLE')+'</b>'+kac(d.ornek)+'</div>'+
      '<div class="satir si"><b>'+K.t('SİZDE KALIR','YOU DECIDE')+'</b>'+kac(d.siz)+'</div>'+
      '</div></div>';
    k.querySelector('button').addEventListener('click',function(){
      var durum=!k.classList.contains('genis'); ac(k,durum); hepsiYazi();
      if(durum) setTimeout(function(){ /* açılan kart ekranda kalsın; sayfa zıplamasın */
        var r=k.getBoundingClientRect();
        if(r.bottom>window.innerHeight-12) window.scrollBy({top:Math.min(r.bottom-window.innerHeight+24,r.top-96),behavior:azHareket?'auto':'smooth'});
      },400);
    });
    dep.appendChild(k);
  });
  if(K.orgu) K.orgu(dep,16);
  /* arama ve sektöre göre süzgeç: yalnız gösterilen kartları daraltır, içeriği değiştirmez */
  var SEKTOR=(K.en&&K.L.departmanlar&&K.L.departmanlar.SEKTOR)||{'Gıda':[0,1,2,3,5,6,7,8,9,11,12,13,18,20],'Tekstil':[0,1,2,3,4,5,6,7,11,12,18,20],'Otomotiv yan sanayi':[0,1,2,3,4,5,6,7,8,11,12,18,19,20],
   'Makine ve metal':[0,2,3,4,5,6,7,11,12,18,20],'Mermer ve ihracat':[0,1,2,3,4,5,6,7,12,18],'İnşaat ve taahhüt':[0,1,5,6,7,9,10,12,17,18],
   'Lojistik ve depo':[1,2,3,5,6,7,10,18,20],'Perakende ve market':[0,1,2,3,5,6,7,10,14,20],'Genel üretim':[0,2,3,5,6,7,8,11,12,18,20]};
  var ara=document.getElementById('ara'), sek=document.getElementById('sek'), say=document.getElementById('bulsay'), yok=document.getElementById('bulyok');
  Object.keys(SEKTOR).forEach(function(s){var o=document.createElement('option');o.value=s;o.textContent=s;sek.appendChild(o);});
  function kat(s){return String(s).toLocaleLowerCase(K.en?'en':'tr').replace(/[^a-zçğıöşü0-9 ]+/g,' ');}
  var kartlar=[].slice.call(dep.children), metin=DEPARTMANLAR.map(function(d){return kat([d.ad,d.sorun,d.biz,d.ornek,d.siz].join(' '));});
  function suz(){
    var q=kat(ara.value).trim().split(/\s+/).filter(Boolean), s=sek.value, liste=s?SEKTOR[s]:null, n=0;
    kartlar.forEach(function(k,i){
      var ok=(!liste||liste.indexOf(i)>=0)&&q.every(function(w){return metin[i].indexOf(w)>=0;});
      k.hidden=!ok; if(ok)n++;
    });
    say.textContent=(q.length||s)?(K.en?n+' of '+DEPARTMANLAR.length+' departments shown.':DEPARTMANLAR.length+' departmandan '+n+' tanesi gösteriliyor.'):'';
    yok.hidden=n>0;
  }
  ara.addEventListener('input',suz); sek.addEventListener('change',suz);
  try{var qs=new URLSearchParams(location.search).get('sektor');if(qs&&SEKTOR[qs]){sek.value=qs;suz();}}catch(e){}
  function ac(k,durum){k.classList.toggle('genis',durum);k.querySelector('button').setAttribute('aria-expanded',durum?'true':'false');}
  function hepsiYazi(){
    var tum=dep.querySelectorAll('.d.genis').length===dep.querySelectorAll('.d:not([hidden])').length;
    hepsi.setAttribute('aria-pressed',tum?'true':'false');hepsi.textContent=tum?K.t('Tümünü kapat','Close all'):K.t('Tümünü aç','Open all');
  }
  hepsi.addEventListener('click',function(){
    var d=hepsi.getAttribute('aria-pressed')!=='true';
    [].forEach.call(dep.querySelectorAll('.d:not([hidden])'),function(k){ac(k,d);});
    hepsiYazi();
  });

})();
