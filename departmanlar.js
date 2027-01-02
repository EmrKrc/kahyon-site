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
  sorun:'Sayım farkını da tüketim tarihini de geç fark ediyoruz.',
  biz:'Sayım tutanağını stok listenizle karşılaştırırız. Parti ve tüketim tarihi takvimini tutarız. “Kaç tane var, nerede?” sorusunu herkes telefondan sorar; bilgi sizin kendi programınızdan gelir, ikinci bir stok tutmayız.',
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
  ornek:'Aynı fatura numarası ikinci kez gelirse uyarı düşer. Tutarları sizde yalnız yetkiliniz, bizde yalnız kurucu görür.',
  siz:'Muhasebe kaydı, beyanname ve ödeme.'},
 {ad:'İnsan Kaynakları',ik:'kisi',
  sorun:'Özlük dosyasındaki eksik denetimde çıkıyor; başvurular kapıda, kâğıtta kalıyor.',
  biz:'Özlük dosyasının tamlığını, izin kayıtlarını ve puantaj hazırlığını tutarız. Çalışan kalan iznini ve belgelerini telefonundan görür. Sırada: stajyer dosyası ve staj defteri.',
  ornek:'Aday, kapıdaki karekodu telefonuyla okutur ve özgeçmişini başvuru formuyla gönderir; portala girmez. Başvuru doğrudan İK\'nın önüne düşer.',
  siz:'İşe alım, ücret ve izin onayı.'},
 {ad:'İş Sağlığı ve Güvenliği',ik:'baret',
  sorun:'Uzmanın yazdığı önlem defterde kalıyor; yapıldı mı, bilmiyoruz.',
  biz:'Her önlemi sorumlusu, son tarihi ve kanıt fotoğrafıyla takip ederiz. Eğitim ve kontrol tarihlerini tek takvimde tutarız.',
  ornek:'Çalışan, makinenin yanındaki karekodu okutur ve kazaya ramak kalan olayı bildirir. Kayıt fotoğrafıyla İSG sorumlusuna gider.',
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

/* Durum etiketi (kart sırasıyla): yol haritasındaki duruma göre; belge karşılaştırma kullanıma hazır, tarih/hatırlatma ve rol ekranları geliştiriliyor, yol haritasında karşılığı olmayanlar planlandı */
var DURUM=['gel','gel','gel','gel','gel','gel','gel','gel','gel','gel','gel','gel','gel','plan','gel','gel','gel','plan','gel','gel','plan'];

/* İngilizce sayfada veri tabloları en/veri-departmanlar.js'ten gelir; mantık aynıdır */
if(window.KV&&KV.en&&KV.L.departmanlar){DEPARTMANLAR=KV.L.departmanlar.DEPARTMANLAR;}

(function(){
  var K=window.KV, el=K.el, ik=K.ik, kac=K.kac, oklar=K.oklar, azHareket=K.az;

  /* departman kartları: her kart yalnız kendisi açılır ve kapanır; komşu kartlara dokunulmaz */
  var dep=document.getElementById('dep'), hepsi=document.getElementById('hepsi');
  var statik=document.getElementById('dep-statik'); if(statik&&statik.parentNode) statik.parentNode.removeChild(statik); /* HTML'deki liste yalnız JS'siz okuyucular ve arama motorları içindir; kartlar gelince kalkar */
  DEPARTMANLAR.forEach(function(d,i){
    var no=('0'+(i+1)).slice(-2), k=el('article','d');
    k.innerHTML='<button type="button" aria-expanded="false" aria-controls="dic-'+i+'">'+
      '<span class="dbas"><span class="simge">'+ik(d.ik)+'</span><span class="dad"><span class="no">'+no+'</span><h3 aria-level="2">'+kac(d.ad)+'</h3></span><span class="arti">'+ik('arti')+'</span></span>'+
      '<span class="sorun">“'+kac(d.sorun)+'”</span>'+(DURUM[i]==='gel'?'':'<span class="dr" data-d="'+DURUM[i]+'">'+K.t({hazir:'Kullanıma hazır',plan:'Planlandı'}[DURUM[i]],{hazir:'Available',plan:'Planned'}[DURUM[i]])+'</span>')+'</button>'+
      '<div class="ic" id="dic-'+i+'"><div>'+
      '<div class="satir"><b>'+K.t('BİZ NE YAPARIZ','WHAT WE DO')+'</b>'+kac(d.biz)+'</div>'+
      '<div class="satir or"><b>'+K.t('ÖRNEK','EXAMPLE')+'</b>'+kac(d.ornek)+'</div>'+
      '<div class="satir si"><b>'+K.t('SİZDE KALIR','YOU DECIDE')+'</b>'+kac(d.siz)+'</div>'+
      '</div></div>';
    k.querySelector('button').addEventListener('click',function(){
      var durum=!K.acikMi(k); K.ac(k,durum); hepsiYazi();
      if(durum&&!window.geriDonus) setTimeout(function(){ /* açılan kart ekranda kalsın; sayfa zıplamasın */
        var r=k.getBoundingClientRect();
        if(r.bottom>window.innerHeight-12) window.scrollBy({top:Math.min(r.bottom-window.innerHeight+24,r.top-96),behavior:azHareket?'auto':'smooth'});
      },400);
    });
    dep.appendChild(k);
  });
  /* arama ve sektöre göre süzgeç: yalnız gösterilen kartları daraltır, içeriği değiştirmez */
  var SEKTOR=(K.en&&K.L.departmanlar&&K.L.departmanlar.SEKTOR)||{'Gıda':[0,1,2,3,5,6,7,8,9,10,11,12,13,18,20],'Tekstil':[0,1,2,3,4,5,6,7,10,11,12,18,20],'Otomotiv yan sanayi':[0,1,2,3,4,5,6,7,8,10,11,12,18,19,20],
   'Makine ve metal':[0,2,3,4,5,6,7,10,11,12,18,20],'Mermer ve ihracat':[0,1,2,3,4,5,6,7,10,12,18],'İnşaat ve taahhüt':[0,1,5,6,7,9,10,12,17,18],
   'Lojistik ve depo':[1,2,3,5,6,7,10,18,20],'Perakende ve market':[0,1,2,3,5,6,7,10,14,20],'Genel üretim':[0,2,3,5,6,7,8,10,11,12,18,20]};
  var ara=document.getElementById('ara'), sek=document.getElementById('sek'), say=document.getElementById('bulsay'), yok=document.getElementById('bulyok');
  Object.keys(SEKTOR).forEach(function(s){var o=document.createElement('option');o.value=s;o.textContent=s;sek.appendChild(o);});
  /* Arama: Türkçe katlama (İ ı I i, ş ç ğ ö ü â aynı sayılır), büyük-küçük harf duyarsız. Eş anlamlı tablosu: sahadaki söz → departman (dizin sırası kartlarla aynı). */
  function kat(s){
    return String(s).toLocaleLowerCase(K.en?'en':'tr').replace(/[ıİ]/g,'i').replace(/ş/g,'s').replace(/ç/g,'c').replace(/ğ/g,'g').replace(/ö/g,'o').replace(/ü/g,'u').replace(/[âäà]/g,'a').replace(/î/g,'i').replace(/û/g,'u')
      .replace(/[^a-z0-9]+/g,' ').replace(/^ +| +$/g,'');
  }
  var ES_TR=[
   [['ambar','depo','antrepo'],[2]],
   [['nizamiye','kapi','guvenlik','guvenlik gorevlisi','ziyaretci'],[10]],
   [['plaka','arac giris','arac kaydi'],[10,1]],
   [['personel','calisan','ozluk','ise alim','izin'],[6]],
   [['kantar','tartim'],[1,2]],
   [['palet'],[2,11,1]],
   [['skt','son kullanma','son kullanim','miat'],[8,2]],
   [['irsaliye'],[0,1,2,3]],
   [['e fatura','e arsiv','e belge'],[5]],
   [['e irsaliye'],[0,1,2,3]],
   [['fatura'],[0,3,5]],
   [['muhasebe'],[5]],
   [['bordro','puantaj','maas'],[6]],
   [['ik'],[6]],
   [['isg','kaza','ramak kala'],[7]],
   [['sevkiyat','sevk','nakliye'],[1]],
   [['numune','analiz','laboratuvar'],[8,13]],
   [['teklif'],[3,0]],
   [['tedarikci'],[0]],
   [['bakim','ariza','kalibrasyon'],[18]],
   [['sikayet'],[20]],
   [['ambalaj'],[14,11]],
   [['ruhsat','sigorta','muayene'],[10]],
   [['sozlesme'],[9]],
   [['gumruk','ihracat','ithalat','gtip','mense'],[4]],
   [['hakedis','teminat','santiye'],[17]]
  ];
  var ES_EN=[
   [['warehouse','storeroom','stockroom','depot'],[2]],
   [['gatehouse','gate','security','guardhouse','visitor'],[10]],
   [['plate','licence plate','license plate','vehicle'],[10,1]],
   [['staff','personnel','employee','recruitment','leave'],[6]],
   [['weighbridge','weighing'],[1,2]],
   [['pallet'],[2,11,1]],
   [['expiry','expiration','best before','use by','shelf life'],[8,2]],
   [['delivery note','waybill','dispatch note'],[0,1,2,3]],
   [['e invoice','e archive'],[5]],
   [['e delivery note'],[0,1,2,3]],
   [['invoice'],[0,3,5]],
   [['accounting'],[5]],
   [['payroll','timesheet','attendance','salary'],[6]],
   [['hr'],[6]],
   [['ohs','hse','accident','injury','near miss'],[7]],
   [['shipment','shipping','dispatch','freight'],[1]],
   [['sample','analysis','laboratory','lab'],[8,13]],
   [['quote','quotation','offer'],[3,0]],
   [['supplier','vendor'],[0]],
   [['maintenance','breakdown','repair','calibration'],[18]],
   [['complaint'],[20]],
   [['packaging'],[14,11]],
   [['permit','licence','license','insurance','inspection'],[10]],
   [['contract'],[9]],
   [['customs','export','import','origin'],[4]],
   [['progress payment','guarantee','site diary'],[17]]
  ];
  var ES=(K.en?ES_EN:ES_TR).map(function(e){return {k:e[0].map(kat),d:e[1]};});
  var DURSOZ=K.en?['and','with','date','for','the','a']:['ve','ile','tarihi','tarih','icin','bir'];
  var ONER=K.en?'delivery note, invoice, warehouse':'irsaliye, fatura, ambar';
  var kartlar=[].slice.call(dep.children), metin=DEPARTMANLAR.map(function(d){return kat([d.ad,d.sorun,d.biz,d.ornek,d.siz].join(' '));}), tok=metin.map(function(m){return ' '+m+' ';});
  /* tek sözcük: iki-üç harfli sözcük yalnız tam sözcük/kısaltma olarak eşleşir ("İK" yazınca on sekiz kart değil İnsan Kaynakları); uzun sözcük kısmi eşleşir */
  function sozEs(w,i){
    return w.length<=2?tok[i].indexOf(' '+w+' ')>=0:metin[i].indexOf(w)>=0;
  }
  function esDizin(w){
    var s={};
    ES.forEach(function(e){e.k.forEach(function(k){
      if(k.indexOf(' ')>=0) return;
      var ok=w.length<=3?k===w:(k.indexOf(w)===0||(k.length>=4&&w.indexOf(k)===0&&w.length<=k.length+4));
      if(ok) e.d.forEach(function(i){s[i]=1;});
      if(k===w&&k!=='guvenlik'&&k!=='security') s.tam=1;
    });});
    return s;
  }
  /* sorgu → terimler: önce çok sözcüklü eş anlamlılar ("son kullanma"), kalan sözcükler tek tek; her terim bir kart kümesi verir, hepsi sağlanmalı */
  function terimler(qs){
    var t=[], r=qs;
    ES.forEach(function(e){e.k.forEach(function(k){
      if(k.indexOf(' ')<0) return;
      var yer=(' '+r+' ').indexOf(' '+k+' ');
      if(yer>=0||(r.length>=4&&k.indexOf(r)===0)){
        var s={}; e.d.forEach(function(i){s[i]=1;});
        t.push({kume:s,metin:k}); r=yer>=0?(' '+r+' ').replace(' '+k+' ',' ').replace(/^ +| +$/g,''):'';
      }
    });});
    r.split(' ').filter(function(w){return w&&DURSOZ.indexOf(w)<0;}).forEach(function(w){t.push({w:w,kume:esDizin(w)});});
    /* hiçbir kartta karşılığı olmayan sözcük aramayı boşa düşürmez: önce çekim ekini keser ("sağlık" → "sağlı"), yine yoksa o sözcük atlanır */
    var say=function(x){var n=0;DEPARTMANLAR.forEach(function(d,i){if(x.kume[i]===1||(!x.kume.tam&&sozEs(x.w,i)))n++;});return n;};
    var tut=t.filter(function(x){
      if(x.w===undefined||say(x)>0) return true;
      if(x.w.length>=6){var o=x.w;x.w=o.slice(0,-2);if(say(x)>0) return true;x.w=o;}
      return false;
    });
    return tut.length?tut:t;
  }
  /* sözlükteki tam sözcük yalnız sözlüğün gösterdiği departmanları açar ("izin" İK; metinde geçen her kartı değil) */
  function kartUyar(t,i){return t.kume[i]===1||(t.w!==undefined&&!t.kume.tam&&sozEs(t.w,i));}
  function suz(){
    var qs=kat(ara.value), T=terimler(qs), s=sek.value, liste=s?SEKTOR[s]:null, n=0, disarda=0;
    kartlar.forEach(function(k,i){
      var eslesme=T.every(function(t){return kartUyar(t,i);}), ok=(!liste||liste.indexOf(i)>=0)&&eslesme;
      if(eslesme&&liste&&liste.indexOf(i)<0) disarda++;
      k.hidden=!ok; if(ok)n++;
    });
    var sozluk=T.length>0;
    var ek=(sozluk&&s&&disarda>0)?(K.en?' '+disarda+' more outside the selected sector.':' Seçtiğiniz sektör dışında '+disarda+' eşleşme daha var.'):'';
    say.textContent=(sozluk||s)?(K.en?n+' of '+DEPARTMANLAR.length+' departments shown.':DEPARTMANLAR.length+' departmandan '+n+' tanesi gösteriliyor.')+(n>0?ek:''):'';
    yok.textContent=K.en?('No result; try: '+ONER+'.'+(disarda>0?' '+disarda+' match'+(disarda>1?'es':'')+' outside the selected sector; choose “Show all”.':(s?' You can also clear the sector selection.':''))):('Sonuç yok; şunu deneyin: '+ONER+'.'+(disarda>0?' Seçili sektör dışında '+disarda+' eşleşme var; “Hepsini göster” seçeneğine bakın.':(s?' Sektör seçimini kaldırmayı da deneyebilirsiniz.':'')));
    yok.hidden=n>0; dep.hidden=n===0;
  }
  ara.addEventListener('input',suz); sek.addEventListener('change',suz);
  try{var qs=new URLSearchParams(location.search).get('sektor');if(qs&&SEKTOR[qs]){sek.value=qs;suz();}}catch(e){}
  function hepsiYazi(){
    var tum=dep.querySelectorAll('.d.genis').length===dep.querySelectorAll('.d:not([hidden])').length;
    hepsi.setAttribute('aria-pressed',tum?'true':'false');hepsi.textContent=tum?K.t('Tümünü kapat','Close all'):K.t('Tümünü aç','Open all');
  }
  hepsi.addEventListener('click',function(){
    var d=hepsi.getAttribute('aria-pressed')!=='true';
    [].forEach.call(dep.querySelectorAll('.d:not([hidden])'),function(k){K.ac(k,d);});
    hepsiYazi();
  });

})();
