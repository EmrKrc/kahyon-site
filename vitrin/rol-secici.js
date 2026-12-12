/* Kahyon vitrin · "Ekibinizde kim, ne görür?" rol seçici. İçerik sayfada düz metin olarak durur (her dilin kendi HTML'inde).
   Bu betik: sekme davranışı (tıklama, ok tuşları, Home/End) ve telefonun içindeki düğmeler.
   Telefondaki her düğme gerçekten çalışır: kartın durumu değişir (yeşil tamam · sarı bekliyor · kırmızı sorun),
   ne olduğu kartta yazar, başlıktaki sayı azalır; hepsi bitince "Baştan başla" çıkar. Sayfa kaydırılmaz, ağ ya da kayıt yok. */
(function(){
  'use strict';
  var liste=document.getElementById('rs-sekmeler'); if(!liste) return;
  var sekmeler=[].slice.call(liste.querySelectorAll('[role=tab]'));
  var azHareket=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  var ilk={};
  [].forEach.call(document.querySelectorAll('.rs-panel .rs-ekran'),function(e,i){ e.setAttribute('data-i',i); ilk[i]=e.innerHTML; });
  function sec(i,odak){
    sekmeler.forEach(function(s,k){
      var acik=k===i, p=document.getElementById(s.getAttribute('aria-controls'));
      s.setAttribute('aria-selected',acik?'true':'false'); s.tabIndex=acik?0:-1;
      if(p){ p.hidden=!acik; if(acik&&!azHareket){ var e=p.querySelector('.rs-ekran'); if(e){e.classList.remove('rs-gir'); void e.offsetWidth; e.classList.add('rs-gir');} } }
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
  var IK={g:'#s-tamam',y:'#s-bilgi',r:'#s-uyari'};
  function say(ekran){
    var kalan=ekran.querySelectorAll('.rs-kart:not([data-bitti])').length;
    var bas=ekran.querySelector('.rs-bas');
    if(bas){ bas.textContent= kalan ? bas.getAttribute('data-sablon').replace('{n}',kalan) : bas.getAttribute('data-bitti'); }
    var b=ekran.querySelector('.rs-bastan'); if(b) b.hidden=kalan>0;
    return kalan;
  }
  function bildir(ekran,metin){ var c=ekran.querySelector('.rs-canli'); if(c){ c.textContent=''; setTimeout(function(){c.textContent=metin;},30); } }
  document.addEventListener('click',function(ev){
    var b=ev.target.closest&&ev.target.closest('.rs-ekran button'); if(!b) return;
    var ekran=b.closest('.rs-ekran');
    if(b.classList.contains('rs-bastan')){
      ekran.innerHTML=ilk[ekran.getAttribute('data-i')];
      var ilkDg=ekran.querySelector('.rs-dg'); if(ilkDg) ilkDg.focus({preventScroll:true});
      bildir(ekran,ekran.querySelector('.rs-bas').textContent); return;
    }
    var kart=b.closest('.rs-kart'); if(!kart||kart.hasAttribute('data-bitti')) return;
    if(b.getAttribute('data-ara')){                       /* ara adım (ör. fotoğraf): kart açık kalır */
      if(b.getAttribute('aria-pressed')==='true') return;
      b.setAttribute('aria-pressed','true'); b.textContent='✓ '+b.getAttribute('data-sonuc');
      bildir(ekran,b.getAttribute('data-sonuc')); return;
    }
    var d=b.getAttribute('data-d')||'g', chip=kart.querySelector('.rs-chip');
    if(chip){ chip.setAttribute('data-d',d); chip.innerHTML='<svg class="ik" aria-hidden="true"><use href="'+(IK[d]||IK.g)+'"/></svg>'; chip.appendChild(document.createTextNode(b.getAttribute('data-chip'))); }
    var dgs=kart.querySelector('.rs-dgs'), foto=dgs&&dgs.querySelector('[aria-pressed=true]');
    var son=document.createElement('p'); son.className='rs-sonuc'; son.setAttribute('data-d',d); son.tabIndex=-1;
    son.textContent=b.getAttribute('data-sonuc')+(foto?' '+foto.getAttribute('data-sonuc')+'.':'');
    if(dgs) dgs.replaceWith(son);
    kart.setAttribute('data-bitti',d);
    var kalan=say(ekran);
    if(!azHareket){ kart.classList.remove('rs-oldu'); void kart.offsetWidth; kart.classList.add('rs-oldu'); }
    var sonraki=ekran.querySelector('.rs-kart:not([data-bitti]) .rs-dg');
    if(sonraki) sonraki.focus({preventScroll:true}); else { var bb=ekran.querySelector('.rs-bastan'); if(bb) bb.focus({preventScroll:true}); }
    bildir(ekran,(chip?chip.textContent+'. ':'')+son.textContent+(kalan?'':' '+ekran.querySelector('.rs-bas').textContent));
  });
})();
