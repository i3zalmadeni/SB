/* ===== v39 board header row (logo, teacher, full screen) ===== */
function hdr39(){const T=$('#top26');if(!T)return;let h=T.querySelector('.hdr39');
 if(!h){T.insertAdjacentHTML('afterbegin','<div class="hdr39"></div>');h=T.querySelector('.hdr39')}
 const t=TP(),nm=(t.name||'').trim();
 h.innerHTML=`<span class="hb39">${LG34('sm')}<span class="tg39">الصبورة الذكية التفاعلية</span></span>
 <span class="ha39"><button class="me39" data-prof39 aria-label="ملفي"><span class="av39">${avatar30(34)}</span><span class="tx39"><small>أهلًا بك</small><b>${nm?esc(nm):'أضف اسمك'}</b></span></button>
 <button class="ic39" data-fs39 aria-label="ملء الشاشة" title="ملء الشاشة">${ic('expand',19)}</button></span>`}
{const _t=top31;top31=function(){_t();if(!$('#top26 .hdr39'))hdr39()}}
document.addEventListener('click',e=>{const b=e.target.closest('[data-fs39],[data-prof39]');if(!b)return;e.stopPropagation();
 if(b.dataset.fs39!==undefined){const d=document,el=d.documentElement;
  if(d.fullscreenElement||d.webkitFullscreenElement){(d.exitFullscreen||d.webkitExitFullscreen).call(d);return}
  const f=el.requestFullscreen||el.webkitRequestFullscreen;if(f){try{const r=f.call(el);if(r&&r.catch)r.catch(()=>toast('ملء الشاشة غير متاح في هذا العرض'))}catch(_){toast('ملء الشاشة غير متاح في هذا العرض')}}else toast('ملء الشاشة غير متاح في هذا العرض');return}
 const p=document.querySelector('[data-prof30]');if(p)p.click();else{openVeil();setTimeout(()=>{const q=document.querySelector('[data-prof30]');q&&q.click()},60)}},true);
