/* Kahyon vitrin · sorular sayfası: sorular, Departmanlar sayfasındaki gibi numaralı kartlara dönüşür.
   Her kart yalnız kendisi açılır; "Tümünü aç/kapat" hepsini açar. Betik çalışmazsa sayfa düz açılır liste (details) olarak kalır. */
(function(){
  var K=window.KV||{}, d=document.getElementById('sssTumu'), kartlar=[], say=0;
  var ARTI='<svg class="ik" aria-hidden="true"><use href="#s-arti"/></svg>';
  [].forEach.call(document.querySelectorAll('.sssliste'),function(liste){
    var no=0;
    [].slice.call(liste.querySelectorAll('details.sss')).forEach(function(dt){
      var q=dt.querySelector('summary span'), cvp=dt.querySelector('p'), id='sk'+(++say), n=('0'+(++no)).slice(-2);
      var k=document.createElement('article'); k.className='sk';
      var b=document.createElement('button'); b.type='button'; b.setAttribute('aria-expanded','false'); b.setAttribute('aria-controls',id);
      b.innerHTML='<span class="no">'+n+'</span><span class="q"></span><span class="arti">'+ARTI+'</span>';
      b.querySelector('.q').textContent=q?q.textContent:'';
      var ic=document.createElement('div'); ic.className='ic'; ic.id=id; var icd=document.createElement('div'); if(cvp) icd.appendChild(cvp); ic.appendChild(icd);
      k.appendChild(b); k.appendChild(ic);
      b.addEventListener('click',function(){ ac(k,!k.classList.contains('acik')); durum(); });
      liste.replaceChild(k,dt); kartlar.push(k);
    });
    liste.classList.add('skizgara');
    if(K.orgu) K.orgu(liste,16);
  });
  function ac(k,v){ k.classList.toggle('acik',v); k.firstChild.setAttribute('aria-expanded',v?'true':'false'); }
  function durum(){
    var hepsi=kartlar.length&&kartlar.every(function(x){return x.classList.contains('acik');});
    d.textContent=hepsi?(K.t?K.t('Tümünü kapat','Close all'):'Tümünü kapat'):(K.t?K.t('Tümünü aç','Open all'):'Tümünü aç'); d.setAttribute('aria-pressed',hepsi?'true':'false');
  }
  d.addEventListener('click',function(){
    var v=!kartlar.every(function(x){return x.classList.contains('acik');});
    kartlar.forEach(function(x){ac(x,v);}); durum();
  });
  durum();
})();
