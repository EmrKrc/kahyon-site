/* Kahyon vitrin · sorular sayfası: "Tümünü aç/kapat" ve adreste #soru varsa o soruyu açma */
(function(){
  var liste=[].slice.call(document.querySelectorAll('details.sss')), d=document.getElementById('sssTumu');
  function durum(){
    var hepsi=liste.every(function(x){return x.open;});
    d.textContent=hepsi?'Tümünü kapat':'Tümünü aç'; d.setAttribute('aria-pressed',hepsi?'true':'false');
  }
  d.addEventListener('click',function(){
    var ac=!liste.every(function(x){return x.open;});
    liste.forEach(function(x){x.open=ac;}); durum();
  });
  liste.forEach(function(x){x.addEventListener('toggle',durum);});
  durum();
})();
