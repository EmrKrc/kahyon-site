/* Kahyon vitrin · Tıklanabilir örnek dosya. Kurgusal bir irsaliye dosyası, altı adım; ziyaretçi kendi ilerletir.
   Ağ isteği yok, veri saklanmaz. Dil: <html lang> 'en' ise İngilizce. */
(function(){
  'use strict';
  var kok=document.getElementById('od-kok'); if(!kok) return;
  var EN=document.documentElement.lang==='en';
  function t(tr,en){return EN?en:tr;}
  function kac(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;');}
  var azHareket=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;

  var IKON={g:'el',y:'bilgi',r:'uyari'};      /* tamam: onay işareti · bekliyor: bilgi dairesi · sorun: üçgen (renk körü için şekil de farklı) */
  var DURUM={g:t('Tamam','Done'),y:t('Bekliyor','Waiting'),r:t('Sorun','Problem')};

  var TED=t('Örnek Gıda Ltd.','Sample Foods Ltd.');
  var KOLI=function(n){return n+t(' koli',n===1?' carton':' cartons');};
  var SORU=t('2 koli eksik görünüyor. Tedarikçiden iade/ek sevk mi istenecek, yoksa kayıt mı düzeltilecek?',
             'There seem to be 2 cartons missing. Should a return or an additional shipment be requested from the supplier, or should the record be corrected?');
  var SECENEK=[
    {id:'ek',   ad:t('Tedarikçiden ek sevk ya da iade istensin','Ask the supplier for an additional shipment or a return')},
    {id:'duzelt',ad:t('Kayıt düzeltilsin','Correct the record')}
  ];

  function kayit(ad,deger){return '<div class="od-alan"><dt>'+ad+'</dt><dd>'+deger+'</dd></div>';}
  function uc(ad,sayi,dur,not){return '<div class="od-kutu" data-d="'+dur+'"><small>'+ad+'</small><b>'+sayi+'</b><em>'+not+'</em></div>';}

  var ADIM=[
    {ad:t('Belge geldi','Document arrived'), kim:t('FİRMA','COMPANY'), d:'g', dm:DURUM.g,
     govde:function(){return '<p>'+t('Firma, depodan irsaliyenin fotoğrafını çekip yükledi. Belge bir dosyaya bağlandı; dosyanın sahibi ve sıradaki adım belli.','The company photographed the delivery note at the warehouse and uploaded it. It is attached to a file; the owner and the next step are clear.')+'</p>'+
       '<div class="od-belge"><small>'+t('İRSALİYE','DELIVERY NOTE')+'</small><b>'+TED+'</b><span>'+t('İrsaliye: ','Delivery note: ')+KOLI(24)+'</span><i>'+t('Depodan telefonla yüklendi','Uploaded from the warehouse by phone')+'</i></div>';}},
    {ad:t('Okundu ve kayda hazırlandı','Read and prepared for the record'), kim:t('DİJİTAL EKİP','DIGITAL TEAM'), d:'g', dm:DURUM.g,
     govde:function(){return '<p>'+t('Dijital ekibin ilgili masası belgeyi okudu ve alanları kayda hazırladı. Okunan her alan, belgedeki yeriyle birlikte tutulur.','The relevant desk of the digital team read the document and prepared its fields for the record. Every field it read is kept together with its place in the document.')+'</p>'+
       '<dl class="od-alanlar">'+kayit(t('Tarih','Date'),'03.11.2026')+kayit(t('Tedarikçi','Supplier'),TED)+kayit(t('Ürün','Product'),t('Zeytinyağı, 1 L','Olive oil, 1 L'))+kayit(t('Miktar','Quantity'),KOLI(24))+'</dl>';}},
    {ad:t('Karşılaştırıldı','Compared'), kim:t('DİJİTAL EKİP','DIGITAL TEAM'), d:'r', dm:t('Sorun: fark var','Problem: a difference'),
     govde:function(){return '<p>'+t('İrsaliye siparişle aynı. Depo teslim kaydı ise 2 koli eksik. Ekip farkı işaretledi; hangi kayıtla hangisinin karşılaştırıldığı dosyada görünür.','The delivery note matches the order. The warehouse receipt record is 2 cartons short. The team flagged the difference; which record was compared with which is visible in the file.')+'</p>'+
       '<div class="od-uc">'+uc(t('SİPARİŞ','ORDER'),24,'g',t('koli istendi','cartons ordered'))+uc(t('İRSALİYE','DELIVERY NOTE'),24,'g',t('koli yazıyor','cartons stated'))+uc(t('DEPO TESLİM KAYDI','WAREHOUSE RECEIPT'),22,'r',t('koli sayıldı','cartons counted'))+'</div>'+
       '<p class="od-fark"><svg class="ik" aria-hidden="true"><use href="#s-uyari"/></svg><span><b>'+t('Fark: 2 koli.','Difference: 2 cartons.')+'</b> '+t('Kırmızı: sorun var.','Red: there is a problem.')+'</span></p>';}},
    {ad:t('Bağımsız kontrol','Independent check'), kim:t('KONTROL','REVIEW'), d:'r', dm:t('Sorun doğrulandı','Problem confirmed'),
     govde:function(){return '<p>'+t('Karşılaştırmayı hazırlayan masadan farklı bir masa, aynı üç kaydı yeniden okudu. Aynı sonuca vardı. Hazırlayan ile kontrol eden hiçbir zaman aynı olmaz.','A different desk from the one that prepared the comparison read the same three records again and reached the same result. The person who prepares and the person who checks are never the same.')+'</p>'+
       '<ul class="od-liste"><li><svg class="ik" aria-hidden="true"><use href="#s-el"/></svg>'+t('Sipariş: ','Order: ')+KOLI(24)+'</li><li><svg class="ik" aria-hidden="true"><use href="#s-el"/></svg>'+t('İrsaliye: ','Delivery note: ')+KOLI(24)+'</li><li><svg class="ik" aria-hidden="true"><use href="#s-el"/></svg>'+t('Depo teslim kaydı: ','Warehouse receipt record: ')+KOLI(22)+'</li></ul>'+
       '<p class="od-fark"><svg class="ik" aria-hidden="true"><use href="#s-uyari"/></svg><span><b>'+t('İkinci göz de aynı farkı gördü: 2 koli.','The second pair of eyes saw the same difference: 2 cartons.')+'</b></span></p>';}},
    {ad:t('Firmaya soruldu','Company asked'), kim:'KAHYON', d:'y', dm:DURUM.y,
     govde:function(){return '<p>'+t('Dijital ekip firmaya tek ve net bir soru hazırladı. Kanıtlar sorunun yanındadır: sipariş, irsaliye ve depo teslim kaydı.','The digital team prepared a single, clear question for the company. The evidence sits next to it: the order, the delivery note and the warehouse receipt record.')+'</p>'+
       '<blockquote class="od-soru"><small>'+t('SİZE TEK SORU','ONE QUESTION FOR YOU')+'</small>'+kac(SORU)+'</blockquote>'+
       '<p class="od-ipucu">'+t('Dosya cevabınızı bekliyor. Ekip sizin yerinize seçim yapmaz.','The file is waiting for your answer. The team does not choose for you.')+'</p>';}},
    {ad:t('Karar sizde','You decide'), kim:t('SİZ','YOU'), d:'y', dm:t('Sizi bekliyor','Waiting for you'),
     govde:function(){return '<blockquote class="od-soru"><small>'+t('SİZE TEK SORU','ONE QUESTION FOR YOU')+'</small>'+kac(SORU)+'</blockquote>'+
       '<div class="od-secenek" role="group" aria-label="'+t('İki seçenekten birini seçin','Choose one of the two options')+'">'+
       SECENEK.map(function(s){return '<button type="button" class="dugme ikinci od-sec" data-sec="'+s.id+'">'+kac(s.ad)+'</button>';}).join('')+'</div>';}}
  ];

  var cur=0, ulas=0, secim=null;

  function sonuc(){
    var ses=SECENEK.filter(function(s){return s.id===secim;})[0];
    var log=[
      [t('Belge geldi','Document arrived'),t('Firma','Company')],
      [t('Okundu ve kayda hazırlandı','Read and prepared for the record'),t('Dijital ekip','Digital team')],
      [t('Karşılaştırıldı: 2 koli fark işaretlendi','Compared: 2-carton difference flagged'),t('Dijital ekip','Digital team')],
      [t('Bağımsız kontrol: fark doğrulandı','Independent check: difference confirmed'),t('Kontrol','Review')],
      [t('Firmaya tek soru soruldu','One question put to the company'),'Kahyon'],
      [t('Karar: ','Decision: ')+ses.ad,t('Siz','You')]
    ];
    return '<div class="od-bitti"><h3 class="od-bitti-bas">'+t('Kararınız kaydedildi, dosya kapandı.','Your decision is recorded and the file is closed.')+'</h3>'+
      '<p>'+t('Her adım denetim kaydında.','Every step is in the audit record.')+'</p>'+
      '<ol class="od-log" aria-label="'+t('Denetim kaydı','Audit record')+'">'+log.map(function(l,i){return '<li><span class="od-logno">'+(i+1)+'</span><span>'+kac(l[0])+'</span><em>'+kac(l[1])+'</em></li>';}).join('')+'</ol></div>';
  }

  function ciz(odak,kaydir){
    var a=ADIM[cur], bitti=!!secim, son=(cur===ADIM.length-1);
    var gosterBitti=bitti&&son;
    var dur=gosterBitti?'g':a.d, durMetin=gosterBitti?DURUM.g:a.dm;
    var h='<ol class="od-adimlar" aria-label="'+t('Dosya adımları','File steps')+'">';
    ADIM.forEach(function(s,i){
      var d=bitti?'g':s.d, dm=bitti?DURUM.g:s.dm, kapali=i>ulas;
      h+='<li><button type="button" data-i="'+i+'" data-d="'+d+'"'+(i===cur?' aria-current="step"':'')+(kapali?' disabled':'')+'>'+
         '<span class="od-no" aria-hidden="true">'+(i<ulas||bitti?'<svg class="ik"><use href="#s-el"/></svg>':(i+1))+'</span>'+
         '<span class="od-ad">'+(i+1)+'. '+kac(s.ad)+'<small>'+kac(dm)+'</small></span></button></li>';
    });
    h+='</ol>';
    h+='<div class="od-panel" id="od-panel"><div class="od-ust"><span class="od-kim">'+kac(gosterBitti?'KAHYON':a.kim)+'</span>'+
       '<span class="od-durum" data-d="'+dur+'"><svg class="ik" aria-hidden="true"><use href="#s-'+IKON[dur]+'"/></svg>'+kac(durMetin)+'</span></div>'+
       '<p class="od-sayac">'+t('Adım ','Step ')+(cur+1)+' / '+ADIM.length+'</p>'+
       '<h2 id="od-bas" tabindex="-1">'+kac(gosterBitti?t('Dosya kapandı','File closed'):a.ad)+'</h2>'+
       (gosterBitti?sonuc():a.govde());
    h+='<div class="od-eylem">';
    if(cur>0&&!gosterBitti) h+='<button type="button" class="dugme ikinci" data-git="-1">'+t('Önceki adım','Previous step')+'</button>';
    if(!son) h+='<button type="button" class="dugme ana" data-git="1">'+t('Sonraki adım','Next step')+' <svg class="ik ok" aria-hidden="true"><use href="#s-ok"/></svg></button>';
    if(gosterBitti||ulas>0) h+='<button type="button" class="dugme ikinci" data-basa="1">'+t('Baştan başla','Start over')+'</button>';
    if(gosterBitti) h+='<a class="dugme ikinci" href="'+(EN?'index.html':'index.html')+'#iletisim">'+t('Kendi dosyanız için bize yazın','Write to us about your own files')+'</a>';
    h+='</div></div>';
    kok.innerHTML=h;
    if(odak){var b=document.getElementById('od-bas')||document.querySelector('.od-bitti-bas'); if(b) b.focus({preventScroll:true});}
    if(kaydir){var p=document.getElementById('od-panel'); if(p){var r=p.getBoundingClientRect(); if(r.top<60||r.top>window.innerHeight*0.6) p.scrollIntoView({block:'start',behavior:azHareket?'auto':'smooth'});}}
  }

  kok.addEventListener('click',function(e){
    var b=e.target.closest('button'); if(!b||!kok.contains(b)) return;
    if(b.hasAttribute('data-i')){cur=+b.getAttribute('data-i'); ciz(true,true); return;}
    if(b.hasAttribute('data-git')){cur=Math.max(0,Math.min(ADIM.length-1,cur+(+b.getAttribute('data-git')))); if(cur>ulas) ulas=cur; ciz(true,true); return;}
    if(b.hasAttribute('data-sec')){secim=b.getAttribute('data-sec'); ciz(true,false); return;}
    if(b.hasAttribute('data-basa')){cur=0; ulas=0; secim=null; ciz(true,true); return;}
  });
  ciz(false,false);
})();
