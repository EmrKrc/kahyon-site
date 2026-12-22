/* Kahyon vitrin · sorular sayfası: sorular numaralı, tek sütunlu listeye dönüşür.
   Her satır yalnız kendisi açılır; "Tümünü aç/kapat" hepsini açar. Betik çalışmazsa sayfa düz açılır liste (details) olarak kalır. */
(function(){
  var K=window.KV||{}, d=document.getElementById('sssTumu'), kartlar=[], say=0;
  var ARTI='<svg class="ik" aria-hidden="true"><use href="#s-arti"/></svg>';
  [].forEach.call(document.querySelectorAll('.sssliste'),function(liste){
    var no=0;
    [].slice.call(liste.querySelectorAll('details.sss')).forEach(function(dt){
      var q=dt.querySelector('summary span'), cvp=[].slice.call(dt.querySelectorAll('p')), id='sk'+(++say), n=('0'+(++no)).slice(-2);
      var k=document.createElement('article'); k.className='sk';
      var b=document.createElement('button'); b.type='button'; b.setAttribute('aria-expanded','false'); b.setAttribute('aria-controls',id);
      b.innerHTML='<span class="no">'+n+'</span><span class="q"></span><span class="arti">'+ARTI+'</span>';
      b.querySelector('.q').textContent=q?q.textContent:'';
      var ic=document.createElement('div'); ic.className='ic'; ic.id=id; var icd=document.createElement('div'); cvp.forEach(function(p){icd.appendChild(p);}); ic.appendChild(icd); /* cevabın bütün paragrafları karta taşınır (22.12) */
      k.appendChild(b); k.appendChild(ic);
      b.addEventListener('click',function(){ K.ac(k,!K.acikMi(k)); durum(); });
      liste.replaceChild(k,dt); kartlar.push(k);
    });
    liste.classList.add('skizgara'); liste.parentNode.classList.add('sskap');
  });
  function durum(){
    var hepsi=kartlar.length&&kartlar.every(function(x){return x.classList.contains('acik');});
    d.textContent=hepsi?(K.t?K.t('Tümünü kapat','Close all'):'Tümünü kapat'):(K.t?K.t('Tümünü aç','Open all'):'Tümünü aç'); d.setAttribute('aria-pressed',hepsi?'true':'false');
  }
  d.addEventListener('click',function(){
    var v=!kartlar.every(function(x){return x.classList.contains('acik');});
    kartlar.forEach(function(x){K.ac(x,v);}); durum();
  });
  durum();
})();
