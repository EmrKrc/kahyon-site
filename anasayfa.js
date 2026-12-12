/* Kahyon vitrin · ana sayfa: sorun sahnesi ve beş adım akışı */
(function(){
  var K=window.KV, el=K.el, ik=K.ik, kac=K.kac, oklar=K.oklar, azHareket=K.az;

  /* akış: adımlar sırayla belirir; noktanın yolu çizginin boyu kadardır */
  var akis=document.querySelector('.akis');
  [].forEach.call(akis.children,function(d,n){d.style.setProperty('--n',n);});
  function yolBoyu(){
    akis.style.setProperty('--yol',Math.round(akis.clientWidth*.8)+'px');
    /* her dairenin yatay konumu ölçülür: nokta 1,4 sn'de çıkar, 7 sn'de eşit hızla sona varır; daire nokta üstüne gelince yanar */
    var d=[].slice.call(akis.children), ilk=d[0].getBoundingClientRect(), son=d[d.length-1].getBoundingClientRect();
    var x0=ilk.left+ilk.width/2, yol=(son.left+son.width/2)-x0, dikey=Math.abs(yol)<8;
    if(dikey) akis.style.setProperty('--yol',Math.round(son.top-ilk.top)+'px');
    d.forEach(function(k,n){
      var r=k.getBoundingClientRect(), oran=dikey?n/(d.length-1):((r.left+r.width/2)-x0)/yol;
      k.style.setProperty('--varis',(1.4+7*Math.max(0,Math.min(1,oran))).toFixed(2)+'s');
    });
  }
  yolBoyu(); window.addEventListener('resize',yolBoyu);

  /* sorun sahnesi: kart görününce önce dağınık durur, birkaç saniye sonra kendiliğinden tek dosyaya dizilir ve öyle kalır.
     Kart ekrandan tamamen çıkınca başa döner; her gelişte yeniden oynar. Azaltılmış harekette doğrudan düzenli. */
  var masa=document.getElementById('masa'), mad=document.getElementById('masaad'), sayac=null;
  function duzen(d){masa.classList.toggle('duzen',d);mad.textContent=d?K.t('Kahyon ile: tek dosya','With Kahyon: one file'):K.t('Bugün: dağınık','Today: scattered');}
  if(azHareket || !('IntersectionObserver' in window)) duzen(true);
  else new IntersectionObserver(function(es){es.forEach(function(e){
      if(e.intersectionRatio>=.5){
        if(!sayac&&!masa.classList.contains('duzen')){ masa.classList.add('bekle'); sayac=setTimeout(function(){sayac=null;masa.classList.remove('bekle');duzen(true);},2600); }
      } else if(e.intersectionRatio===0){
        clearTimeout(sayac);sayac=null;masa.classList.remove('bekle');
        masa.classList.add('aninda');duzen(false);void masa.offsetWidth;masa.classList.remove('aninda');
      }
    });},{threshold:[0,.5]}).observe(masa);

  /* ekranda olmayan bölümlerin sonsuz animasyonları durur */
  if('IntersectionObserver' in window){
    var dio=new IntersectionObserver(function(es){es.forEach(function(e){e.target.classList.toggle('duraklat',!e.isIntersecting);});},{rootMargin:'80px 0px'});
    [].forEach.call(document.querySelectorAll('.acilis,#akis,#masa'),function(b){dio.observe(b);});
  }

})();
