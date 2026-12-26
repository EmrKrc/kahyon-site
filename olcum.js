/* Kahyon vitrin · Kendi işini ölçme aracı. Rakamlar yalnız bu tarayıcıda hesaplanır: ağ isteği yok, localStorage/çerez yok.
   Dil: <html lang> 'en' ise İngilizce. */
(function(){
  'use strict';
  var kok=document.getElementById('ol-kok'); if(!kok) return;
  var EN=document.documentElement.lang==='en';
  function t(tr,en){return EN?en:tr;}
  function kac(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;');}

  /* ===== VARSAYIM: belge başına dakika (tek yer) =====
     Bunlar ölçüm değil, ılımlı varsayımdır; ziyaretçi her satırda kendi süresini yazar. Gerekçe (bir belge için ofiste
     tipik adımlar: bul/aç, oku, kayda gir, eşleştir, dosyala):
       irsaliye 5 dk · fatura 6 dk (kontrol + kayıt + eşleştirme) · teslim belgesi 4 dk (imzalı kâğıdı bul, kayda bağla, dosyala)
       İK evrakı 8 dk (eksik kontrolü, dosyalama, tarih takibi) · diğer 5 dk. */
  var TUR=[
    {id:'irsaliye', dk:5, ad:t('İrsaliye','Delivery notes')},
    {id:'fatura',   dk:6, ad:t('Fatura (alış ve satış)','Invoices (purchase and sales)')},
    {id:'teslim',   dk:4, ad:t('Sevkiyat ve teslim belgesi','Shipping and delivery documents')},
    {id:'ik',       dk:8, ad:t('İK evrakı (izin, özlük)','HR paperwork (leave, personnel files)')},
    {id:'diger',    dk:5, ad:t('Diğer belgeler','Other documents')}
  ];
  var SINIR={adet:1000000, dk:240, kisi:100000};

  var MSG={
    eksi:t('Eksi değer olmaz.','A negative value is not possible.'),
    harf:t('Yalnız rakam yazın.','Please type digits only.'),
    ondalik:t('Tam sayı yazın.','Please type a whole number.'),
    buyuk:function(n){return EN?'This value is too large; the maximum is '+fmt(n,0)+'.':'Bu değer çok büyük; en çok '+fmt(n,0)+' yazın.';},
    dkbos:t('Dakika yazın; bu satır hesaba katılmadı.','Please type the minutes; this row was not counted.'),
    kisi0:t('En az 1 kişi yazın.','Please type at least 1 person.')
  };
  var nf={};
  function fmt(n,k){var key=k; nf[key]=nf[key]||new Intl.NumberFormat(EN?'en-US':'tr-TR',{maximumFractionDigits:k}); return nf[key].format(n);}

  /* Giriş ayrıştırma: boş / hata / sayı. tam=true tamsayı (binlik ayraçlı 1.200 ya da 1,200 kabul). */
  function oku(ham,tam){
    var s=String(ham==null?'':ham).replace(/[\s ]/g,'');
    if(s==='') return {bos:true};
    if(/^[-−–]/.test(s)) return {hata:'eksi'};
    if(tam){
      if(/^\d{1,3}([.,]\d{3})+$/.test(s)) s=s.replace(/[.,]/g,'');
      if(!/^\d+$/.test(s)) return {hata:/^\d+[.,]\d+$/.test(s)?'ondalik':'harf'};
    } else {
      s=s.replace(',','.');
      if(!/^\d+(\.\d+)?$/.test(s)) return {hata:'harf'};
    }
    var v=Number(s); if(!isFinite(v)) return {hata:'buyuk'};
    return {v:v};
  }

  /* ----- sayfa iskeleti ----- */
  var h='<form class="ol-form" novalidate aria-label="'+t('Aylık belge sayıları','Monthly document counts')+'">';
  TUR.forEach(function(r){
    h+='<div class="ol-satir" data-tur="'+r.id+'"><h3 aria-level="2">'+kac(r.ad)+'</h3>'+
      '<div class="ol-alan"><label for="ol-a-'+r.id+'">'+t('Ayda kaç adet?','How many per month?')+'</label>'+
      '<input id="ol-a-'+r.id+'" data-a="'+r.id+'" type="text" inputmode="numeric" autocomplete="off" placeholder="0" aria-describedby="ol-ah-'+r.id+'"><p class="ol-hata" id="ol-ah-'+r.id+'"></p></div>'+
      '<div class="ol-alan"><label for="ol-d-'+r.id+'">'+t('Belge başına dakika','Minutes per document')+'</label>'+
      '<input id="ol-d-'+r.id+'" data-d="'+r.id+'" type="text" inputmode="decimal" autocomplete="off" value="'+r.dk+'" aria-describedby="ol-dv-'+r.id+' ol-dh-'+r.id+'"><p class="ol-hata" id="ol-dh-'+r.id+'"></p>'+
      '<p class="ol-var" id="ol-dv-'+r.id+'">'+t('varsayım, siz değiştirin','assumption, change it')+'</p></div></div>';
  });
  h+='<div class="ol-satir ol-kisi"><h3>'+t('Bu işle kaç kişi uğraşıyor?','How many people work on this?')+'</h3>'+
     '<div class="ol-alan"><label for="ol-kisi">'+t('Kişi sayısı','Number of people')+'</label>'+
     '<input id="ol-kisi" type="text" inputmode="numeric" autocomplete="off" placeholder="0" aria-describedby="ol-kh"><p class="ol-hata" id="ol-kh"></p></div></div>'+
     '<p class="ol-eylem"><button type="button" class="dugme ikinci" id="ol-sifirla">'+t('Baştan başla','Start over')+'</button></p></form>';
  h+='<div class="ol-sonuc" id="ol-sonuc"><div class="ol-ust">'+t('SONUÇ','RESULT')+'</div>'+
     '<div id="ol-cumle" aria-live="polite" aria-atomic="true"></div>'+
     '<div id="ol-cubuk"></div>'+
     '<p class="ol-yok">'+t('Kahyon’un bu işin ne kadarını hazırlayabileceğini tahmin etmiyoruz; denemede sizin belgelerinizle birlikte ölçeriz.','We do not estimate how much of this work Kahyon could prepare; in the trial we measure it together, with your own documents.')+'</p>'+
     '<p class="ol-bag"><a class="dugme ana" href="./#iletisim">'+t('Bize yazın','Write to us')+' <svg class="ik ok" aria-hidden="true"><use href="#s-ok"/></svg></a></p></div>';
  kok.innerHTML=h;

  var cumle=document.getElementById('ol-cumle'), cubuk=document.getElementById('ol-cubuk');
  function alan(id){return document.getElementById(id);}
  function hata(inp,msg){
    var p=alan(inp.getAttribute('aria-describedby').split(' ').filter(function(x){return /-(ah|dh|kh)/.test(x)||x==='ol-kh';})[0]);
    if(!p) return;
    p.textContent=msg||''; if(msg) inp.setAttribute('aria-invalid','true'); else inp.removeAttribute('aria-invalid');
  }
  function saat(h){ /* yuvarlanmış tek sayı: <1 saatten az · <10 bir ondalık · ≥10 tam sayı */
    if(h<1) return t('1 saatten az','less than 1 hour');
    var v=h>=10?Math.round(h):Math.round(h*10)/10;
    return fmt(v,h>=10?0:1)+(EN?(v===1?' hour':' hours'):' saat');
  }

  function saatK(h){ /* kalemler bir ondalıkla: toplam elle de tutar */ return h<1?saat(h):fmt(Math.round(h*10)/10,1)+(EN?(h===1?' hour':' hours'):' saat'); }
  function yk(h){return h<1?saat(h):t('yaklaşık ','about ')+saat(h);}
  var zaman=null;
  /* telefonda sonuç formun altında kalır: sonuç görünmüyorken altta küçük bir şerit gösterilir */
  var mini=document.createElement('a'); mini.className='ol-mini'; mini.href='#ol-sonuc'; mini.hidden=true;
  document.body.appendChild(mini);
  var sonucGorunur=true, miniMetin='';
  function miniGuncel(){ mini.hidden=!miniMetin||sonucGorunur||!window.matchMedia('(max-width:1000px)').matches; }
  function sonucBak(){ var r=alan('ol-sonuc').getBoundingClientRect(); sonucGorunur=r.top<window.innerHeight*0.8&&r.bottom>90; miniGuncel(); }
  window.addEventListener('scroll',sonucBak,{passive:true});
  mini.addEventListener('click',function(e){ e.preventDefault(); var s=alan('ol-sonuc'); s.scrollIntoView({behavior:window.matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth',block:'start'}); s.setAttribute('tabindex','-1'); s.focus({preventScroll:true}); });
  window.addEventListener('resize',sonucBak);
  function hesapla(){
    var toplam=0, satirlar=[], bozuk=0, girdi=false;
    TUR.forEach(function(r){
      var ia=alan('ol-a-'+r.id), id=alan('ol-d-'+r.id);
      var a=oku(ia.value,true), d=oku(id.value,false), ma='', md='';
      if(a.hata) ma=a.hata==='buyuk'?MSG.buyuk(SINIR.adet):MSG[a.hata];
      else if(a.v>SINIR.adet){ma=MSG.buyuk(SINIR.adet); a={hata:'buyuk'};}
      if(d.hata) md=d.hata==='buyuk'?MSG.buyuk(SINIR.dk):MSG[d.hata];
      else if(d.v>SINIR.dk){md=MSG.buyuk(SINIR.dk); d={hata:'buyuk'};}
      if(!ma&&!a.bos&&a.v>0&&d.bos) md=MSG.dkbos;
      hata(ia,ma); hata(id,md);
      if(ma||md){ if(ma||(!a.bos&&a.v>0)) bozuk++; return; }
      if(a.bos||a.v===0) return;
      girdi=true;
      var dk=a.v*d.v; toplam+=dk; satirlar.push({ad:r.ad,dk:dk});
    });
    var ik=alan('ol-kisi'), k=oku(ik.value,true), mk='';
    if(k.hata) mk=k.hata==='buyuk'?MSG.buyuk(SINIR.kisi):MSG[k.hata];
    else if(!k.bos&&k.v>SINIR.kisi){mk=MSG.buyuk(SINIR.kisi);k={hata:'buyuk'};}
    else if(!k.bos&&k.v<1){mk=MSG.kisi0;k={hata:'sifir'};}
    hata(ik,mk); if(mk) bozuk++;
    var kisi=(!k.bos&&!k.hata)?k.v:0;

    var uyar=bozuk?'<p class="ol-uyari"><svg class="ik" aria-hidden="true"><use href="#s-uyari"/></svg><span>'+t(bozuk+' kutudaki değer okunamadı; düzeltilene kadar hesaba katılmadı.',bozuk+(bozuk===1?' field':' fields')+' could not be read; they are left out until corrected.')+'</span></p>':'';
    if(!girdi||toplam<=0){
      cumle.innerHTML='<p class="ol-bos">'+t('Rakamları yazdıkça sonuç burada belirir. Kesin sayıyı bilmiyorsanız tahmini bir sayı yazmanız yeter; sonra düzeltebilirsiniz.','The result appears here as you type. If you do not know the exact number, an estimate is enough; you can correct it later.')+'</p>'+uyar;
      cubuk.innerHTML=''; miniMetin=''; sonucBak(); return;
    }
    var hs=toplam/60;
    var c='<p class="ol-buyuk">'+(hs<1?t('Ayda ',''):t('Ayda yaklaşık ','About '))+'<b>'+kac(saat(hs))+'</b>'+(EN?' a month':'')+'</p>';
    if(kisi>0) c+='<p class="ol-cumle">'+t('Bu işler ayda '+yk(hs)+', kişi başına '+yk(hs/kisi)+' tutuyor.','This work takes '+yk(hs)+' a month, or '+yk(hs/kisi)+' per person.')+'</p>';
    else c+='<p class="ol-cumle">'+t('Bu işler ayda '+yk(hs)+' tutuyor. Kaç kişinin uğraştığını yazarsanız kişi başına süreyi de gösteririz.','This work takes '+yk(hs)+' a month. If you tell us how many people work on it, we will also show the time per person.')+'</p>';
    cumle.innerHTML=c+uyar;
    miniMetin=(hs<1?t('Ayda ',''):t('Ayda yaklaşık ','About '))+saat(hs)+(EN?' a month':'');
    mini.innerHTML='<span>'+kac(miniMetin)+'</span><b>'+t('Sonuca git','See result')+'</b>'; sonucBak();

    satirlar.sort(function(x,y){return y.dk-x.dk;});
    var mx=satirlar[0].dk;
    var b='<h3 class="ol-bas">'+t('Hangi belge türü en çok zaman alıyor?','Which type of document takes the most time?')+'</h3><ul class="ol-cubuklar">';
    satirlar.forEach(function(s,i){
      b+='<li'+(i===0?' class="ol-ilk"':'')+'><div class="ol-cad"><span>'+kac(s.ad)+(i===0?' <strong>'+t('· en çok zaman alan','· takes the most time')+'</strong>':'')+'</span><span>'+kac(saatK(s.dk/60))+'</span></div>'+
         '<div class="ol-cr" aria-hidden="true"><i style="width:'+Math.max(3,Math.round(s.dk/mx*100))+'%"></i></div></li>';
    });
    cubuk.innerHTML=b+'</ul>';
  }
  function planla(){clearTimeout(zaman); zaman=setTimeout(hesapla,180);}

  kok.addEventListener('input',function(e){ if(e.target.tagName==='INPUT') planla(); });
  alan('ol-sifirla').addEventListener('click',function(){
    TUR.forEach(function(r){alan('ol-a-'+r.id).value=''; alan('ol-d-'+r.id).value=String(r.dk);});
    alan('ol-kisi').value=''; hesapla(); alan('ol-a-'+TUR[0].id).focus();
  });
  hesapla();
})();
