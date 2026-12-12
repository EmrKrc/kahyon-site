/* Kahyon vitrin · "Ekibinizde kim, ne görür?" rol seçici. İçerik sayfada düz metin olarak durur (her dilin kendi HTML'inde).
   Bu betik yalnız sekme davranışını yönetir (tıklama, ok tuşları, Home/End). Dosyanın yolculuğu yukarıdaki binada gösterilir. */
(function(){
  'use strict';
  var liste=document.getElementById('rs-sekmeler'); if(!liste) return;
  var sekmeler=[].slice.call(liste.querySelectorAll('[role=tab]'));
  var azHareket=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  function sec(i,odak){
    sekmeler.forEach(function(s,k){
      var acik=k===i, p=document.getElementById(s.getAttribute('aria-controls'));
      s.setAttribute('aria-selected',acik?'true':'false'); s.tabIndex=acik?0:-1;
      if(p){ p.hidden=!acik; if(acik&&!azHareket){ var e=p.querySelector('.rs-yan'); if(e){e.classList.remove('rs-gir'); void e.offsetWidth; e.classList.add('rs-gir');} } }
    });
    if(odak) sekmeler[i].focus();
  }
  sekmeler.forEach(function(s,i){ s.addEventListener('click',function(){sec(i,false);}); });
  liste.addEventListener('keydown',function(e){
    var i=sekmeler.indexOf(document.activeElement); if(i<0) return;
    var n=sekmeler.length, y=null;
    if(e.key==='ArrowRight'||e.key==='ArrowDown') y=(i+1)%n;
    else if(e.key==='ArrowLeft'||e.key==='ArrowUp') y=(i+n-1)%n;
    else if(e.key==='Home') y=0; else if(e.key==='End') y=n-1;
    if(y===null) return; e.preventDefault(); sec(y,true);
  });
})();
