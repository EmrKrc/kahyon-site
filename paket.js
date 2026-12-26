/* Kahyon vitrin · ücretlendirme: "Bana hangi paket uyar?" Günlük dosya sayısı yazılınca uyan paket işaretlenir.
   Betik çalışmazsa dört satırlık liste olduğu gibi okunur. Yazılan sayı hiçbir yere gönderilmez.
   Ondalık yukarı yuvarlanır; 0 ve altı için kısa bir not çıkar; listenin üstündeki her sayı son paketi gösterir; kutu boşken hiçbir şey yazmaz. */
(function(){
  var k=document.getElementById('hangi-paket'); if(!k) return;
  var g=k.querySelector('.paketgir'), i=k.querySelector('input'), L=[].slice.call(k.querySelectorAll('.paketyol li')), s=k.querySelector('.paketsonuc');
  var EN=document.documentElement.lang==='en';
  g.hidden=false;
  function isaret(li){ L.forEach(function(x){x.classList.toggle('secili',x===li);}); }
  function sec(){
    var bos=i.value===''&&!(i.validity&&i.validity.badInput), n=Math.ceil(i.valueAsNumber);
    if(bos){ isaret(null); s.textContent=''; return; }
    if(!(n>=1)){ isaret(null); s.textContent=EN?'Enter a number of 1 or more.':'1 ya da daha büyük bir sayı yazın.'; return; }
    var son=L[L.length-1], li=null;
    L.forEach(function(x){ if(n>=+x.getAttribute('data-min')&&n<=+x.getAttribute('data-max')) li=x; });
    var cok=!li||!isFinite(n); if(cok) li=son;
    isaret(li);
    var ad=li.querySelector('b').textContent, esik=+son.getAttribute('data-min')-1;
    if(EN) s.textContent=(cok?'More than '+esik+' files a day':'About '+n.toLocaleString('en-US')+(n===1?' file':' files')+' a day')+': '+ad+' looks like the right fit.';
    else s.textContent=(cok?'Günde '+esik+'’den fazla dosya':'Günde yaklaşık '+n.toLocaleString('tr-TR')+' dosya')+' için uygun paket: '+ad+'.';
  }
  i.addEventListener('input',sec);
})();
