/* clip library: hundreds of original clips by subject, expression, rewards… */
ST31.forEach(s=>LIB43.push(['rew',s[0],'ملصق تحفيز',s[1]]));
const N43=s=>(s||'').toLowerCase().replace(/[ً-ٰٟ]/g,'').replace(/[أإآٱ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي').replace(/ـ/g,'').trim();
const LSRC43=i=>'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" width="240" height="240">${LIB43[i][3]}</svg>`);
const LIX43=LIB43.map((c,i)=>N43(c[1]+' '+c[2]+' '+((LIBC43.find(x=>x[0]===c[0])||[])[1]||'')));
document.body.insertAdjacentHTML('beforeend','<div id="lib43" hidden role="dialog" aria-modal="true" aria-label="مكتبة القصاصات"></div>');
let L43={q:''};
function openLib43(){closePop();$('#p31').hidden=true;const L=$('#lib43');L43.q='';
 const R=(S.recent43||[]).filter(i=>LIB43[i]);
 L.innerHTML=`<div class="lb"><header><h3>مكتبة القصاصات</h3><span class="cnt">${LIB43.length} قصاصة في ${LIBC43.length} تصنيفًا</span><label class="sr">${ic('search',20)}<input id="lq43" type="search" placeholder="ابحث: نجمة، كسور، قلب، سعيد، خريطة…" autocomplete="off"></label><span class="kp${S.settings.lib43keep?' on':''}" data-kp43 role="switch" aria-checked="${!!S.settings.lib43keep}"><i></i>تبقى مفتوحة</span><button class="x" data-x43 aria-label="إغلاق">${ic('x',20)}</button></header>
 <nav>${R.length?`<button data-c43="rc"><span class="ni">${ic('clock',20)}</span><span>الأخيرة</span><em>${R.length}</em></button>`:''}<h6>التصنيفات</h6>${LIBC43.map(([k,n])=>{const f=LIB43.findIndex(c=>c[0]===k);return`<button data-c43="${k}"><img src="${LSRC43(f)}" alt=""><span>${n}</span><em>${LIB43.filter(c=>c[0]===k).length}</em></button>`}).join('')}</nav><main id="lm43"></main></div>`;
 L.hidden=false;draw43();
 const q=$('#lq43');q.addEventListener('input',()=>{L43.q=q.value;draw43()});
 $('#lm43').addEventListener('scroll',spy43,{passive:true})}
function grid43(ids){return`<div class="gr">${ids.map(i=>`<button data-l43="${i}" title="${esc(LIB43[i][1])}"><img src="${LSRC43(i)}" alt="" loading="lazy"><span>${esc(LIB43[i][1])}</span></button>`).join('')}</div>`}
function draw43(){const M=$('#lm43');if(!M)return;const q=N43(L43.q);
 if(q){const w=q.split(/\s+/),ids=LIB43.map((_,i)=>i).filter(i=>w.every(t=>LIX43[i].includes(t)));
  M.innerHTML=ids.length?`<section><h4>نتائج «${esc(L43.q)}» <em>${ids.length}</em></h4>${grid43(ids)}</section>`:`<div class="emp"><b>لا توجد قصاصة باسم «${esc(L43.q)}»</b>جرّب كلمة أقصر أو تصنيفًا من القائمة.</div>`;
  document.querySelectorAll('#lib43 nav button').forEach(b=>b.classList.remove('on'));return}
 const R=(S.recent43||[]).filter(i=>LIB43[i]);
 M.innerHTML=(R.length?`<section data-s43="rc"><h4>${ic('clock',18)} استخدمتها مؤخرًا <em>${R.length}</em></h4>${grid43(R)}</section>`:'')+LIBC43.map(([k,n])=>{const ids=LIB43.map((c,i)=>c[0]===k?i:-1).filter(i=>i>=0);return`<section data-s43="${k}"><h4>${n} <em>${ids.length}</em></h4>${grid43(ids)}</section>`}).join('');
 spy43()}
function spy43(){const M=$('#lm43');if(!M||L43.q)return;const top=M.getBoundingClientRect().top+40;let cur=null;M.querySelectorAll('section').forEach(s=>{if(s.getBoundingClientRect().top<=top)cur=s.dataset.s43});if(!cur){const f=M.querySelector('section');cur=f&&f.dataset.s43}
 document.querySelectorAll('#lib43 nav button').forEach(b=>{const on=b.dataset.c43===cur;if(on!==b.classList.contains('on')){b.classList.toggle('on',on);if(on)b.scrollIntoView({block:'nearest',inline:'nearest'})}})}
function close43(){$('#lib43').hidden=true}
$('#lib43').addEventListener('click',async e=>{const L=$('#lib43');if(e.target===L)return close43();const b=e.target.closest('[data-x43],[data-kp43],[data-c43],[data-l43]');if(!b)return;const d=b.dataset;
 if('x43' in d)return close43();
 if('kp43' in d){S.settings.lib43keep=!S.settings.lib43keep;saveS();b.classList.toggle('on',S.settings.lib43keep);b.setAttribute('aria-checked',S.settings.lib43keep);return}
 if(d.c43){const q=$('#lq43');if(L43.q){L43.q='';q.value='';draw43()}const s=document.querySelector(`#lm43 [data-s43="${d.c43}"]`);if(s)$('#lm43').scrollTo({top:s.offsetTop-4,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});return}
 if(d.l43){const i=+d.l43,big=LIB43[i][0]==='frm'?240:150;S.recent43=[i,...(S.recent43||[]).filter(x=>x!==i)].slice(0,16);saveS();
  if(!S.settings.lib43keep)close43();else{b.classList.add('ok');setTimeout(()=>b.classList.remove('ok'),600)}
  await placeImg31(LSRC43(i),big,big)}});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('#lib43').hidden)close43()});
