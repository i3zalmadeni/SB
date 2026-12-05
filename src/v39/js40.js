
/* ===== v40: brand + teacher in the single top row; class tools behind «+» ===== */
let X40=false;
{const _t=top31;top31=function(){_t();const T=$('#top26');if(!T)return;
 if(!T.querySelector('.br40'))T.insertAdjacentHTML('afterbegin',`<span class="br40">${LG34('sm')}</span>`);
 const t=TP(),nm=(t.name||'').trim(),L=T.querySelector('.t26l');
 let m=T.querySelector('.me40');if(!m&&L){L.insertAdjacentHTML('beforeend','<button class="me40" data-prof39 aria-label="ملفي"></button>');m=T.querySelector('.me40')}
 if(m)m.innerHTML=`<span class="tx39"><small>أهلًا بك</small><b>${nm?esc(nm):'أضف اسمك'}</b></span><span class="av39">${avatar30(32)}</span>`}}
document.addEventListener('click',e=>{const b=e.target.closest('[data-x40]');if(!b)return;e.stopPropagation();X40=!X40;tray()},true);
