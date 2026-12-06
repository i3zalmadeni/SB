/* ===== v75: «الجدول الأسبوعي» في الرئيسية. زر تحت جدول اليوم يفتح الصفحة نفسها بهويتها،
   ويحلّ الجدول الأسبوعي محل «فصولي»: الأيام أعمدة والحصص صفوف، والمس أي حصة لتختار فصلها أو تجعلها فراغًا.
   يكتب في c.sched[يوم] لكل فصل، فلا تُسند الحصة الواحدة لفصلين. ===== */
let wk75=false;
I.wk75='<rect x="6" y="9" width="36" height="31" rx="5"/><path d="M6 18h36M18 18v22M30 18v22M6 29h36M15 5v8M33 5v8"/>';
const at75=(d,p)=>S.classes.find(c=>((c.sched||{})[d]||[]).includes(p));
const pw75=()=>S.classes.reduce((a,c)=>a+[0,1,2,3,4].reduce((x,d)=>x+(((c.sched||{})[d]||[]).length),0),0);
function grid75(){const B=bells(),days=[0,1,2,3,4],per=S.settings.period,G=dayGrid(),td=G.off?-1:G.d.getDay(),toM=t=>{const[h,m]=String(t).split(':').map(Number);return h*60+m};
 const cnt=d=>S.classes.reduce((a,c)=>a+(((c.sched||{})[d]||[]).length),0);
 const head=`<tr><th class="c75"></th>${days.map(d=>`<th class="${d===td?'td':''}"><b>${DAYS[d]}</b><small>${cnt(d)} حصص</small></th>`).join('')}</tr>`;
 const body=B.map((t,p)=>{const brk=p>0&&toM(t)-toM(B[p-1])>per+10?`<tr class="bk75"><td colspan="${days.length+1}"><span>الفسحة</span></td></tr>`:'';
  return brk+`<tr><th class="c75"><b>${ORD58[p]||p+1}</b><small>${tfmt(t)}</small></th>${days.map(d=>{const c=at75(d,p),now=d===td&&G.rows[p]&&G.rows[p].st==='now';
   return `<td class="${d===td?'td':''}"><button class="${c?'on':'fr'}${now?' nw':''}" data-wk75="${d}:${p}" style="--cc:${c?ccOf(c):'#0f8a94'}" aria-label="${DAYS[d]}، الحصة ${ORD58[p]||p+1}: ${c?esc(c.name):'فراغ'}">${c?`<b>${esc(c.name)}</b><small>${esc(c.subject||'')}</small>`:`<i>${ic('plus',16)}</i>`}</button></td>`}).join('')}</tr>`}).join('');
 return `<p class="hn75">المس أي حصة لتختار الفصل الذي يدرس فيها، أو اجعلها فراغًا. <b>${pw75()} حصة في الأسبوع</b></p><div class="tw75"><table class="g75"><thead>${head}</thead><tbody>${body}</tbody></table></div>`}
function apply75(H){const sd=H.querySelector('.sd37'),day=sd&&sd.querySelector('.day29');
 if(day&&!sd.querySelector('.wb75'))day.insertAdjacentHTML('afterend',`<button class="wb75${wk75?' on':''}" data-wk75o aria-pressed="${wk75}"><span class="i75">${ic('wk75',20)}</span><span class="t75"><b>الجدول الأسبوعي</b><small>${pw75()} حصة في الأسبوع</small></span>${ic('arr54',16)}</button>`);
 const sh=H.querySelector('.sh29'),cg=H.querySelector('.cg29');H.classList.toggle('wk75',wk75);if(!sh)return;
 let w=H.querySelector('section.wk75');
 if(!wk75){if(w)w.remove();if(cg)cg.hidden=false;if(sh.dataset.v75){sh.innerHTML=sh.dataset.v75;delete sh.dataset.v75}return}
 if(!sh.dataset.v75)sh.dataset.v75=sh.innerHTML;
 sh.innerHTML=`${ic('wk75',18)} الجدول الأسبوعي<button class="bk75b" data-wk75b>${ic('grid',16)}<span>فصولي</span></button>`;
 if(cg)cg.hidden=true;if(!w){w=document.createElement('section');w.className='wk75';sh.after(w)}w.innerHTML=grid75()}
{const _h=openVeil;openVeil=function(){_h();const H=document.querySelector('.home29.l54');if(H)apply75(H)}}
function re75(){const H=document.querySelector('.home29'),w=H&&H.querySelector('section.wk75 .tw75'),y=w?w.scrollTop:0,v=$('#veil'),vy=v.scrollTop;openVeil();const n=document.querySelector('.home29 section.wk75 .tw75');if(n)n.scrollTop=y;v.scrollTop=vy}
document.addEventListener('click',e=>{if(!e.target.closest('#veil'))return;
 if(e.target.closest('[data-wk75o]')){e.stopPropagation();wk75=!wk75;re75();if(wk75){const s=document.querySelector('.home29 .sh29');if(s&&document.documentElement.classList.contains('ph68')){const v=$('#veil');v.scrollTop+=s.getBoundingClientRect().top-v.getBoundingClientRect().top-12}}return}
 if(e.target.closest('[data-wk75b]')){e.stopPropagation();wk75=false;re75();return}
 const b=e.target.closest('[data-wk75]');if(b){e.stopPropagation();const[d,p]=b.dataset.wk75.split(':').map(Number);pick75(d,p);return}
 if(e.target.closest('[data-vcls],[data-vgo],[data-per],[data-vclose]'))wk75=false},true);
const PK75=document.createElement('div');PK75.className='pk75';PK75.hidden=true;document.body.append(PK75);
function pick75(d,p){const cur=at75(d,p),t=bells()[p];
 PK75.innerHTML=`<div class="sh75" role="dialog" aria-label="اختيار فصل الحصة"><header><div><small>${DAYS[d]} · ${tfmt(t)}</small><h3>الحصة ${ORD58[p]||p+1}</h3></div><button class="x75" data-pk75x aria-label="إغلاق">${ic('x55',20)}</button></header>
 <div class="ls75">${S.classes.map(c=>{const n=[0,1,2,3,4].reduce((a,x)=>a+(((c.sched||{})[x]||[]).length),0);return `<button class="${cur===c?'on':''}" data-pk75="${c.id}" style="--cc:${ccOf(c)}"><span class="ci75">${sIc(c,22)}</span><span class="n75"><b>${esc(c.name)}</b><small>${esc(c.subject||'مادة غير محددة')} · ${n} حصص أسبوعيًا</small></span>${cur===c?`<i class="ok75">${ic('check',18)}</i>`:''}</button>`}).join('')||'<p class="em75">لا فصول لك بعد. تظهر فصولك حسب إسناد التدريس في النواة.</p>'}
 <button class="fr75${cur?'':' on'}" data-pk75=""><span class="ci75">${ic('x55',18)}</span><span class="n75"><b>فراغ</b><small>لا يدرّس فيها أي فصل</small></span>${cur?'':`<i class="ok75">${ic('check',18)}</i>`}</button></div></div>`;
 PK75.dataset.dp=d+':'+p;PK75.hidden=false}
PK75.addEventListener('click',e=>{if(e.target===PK75||e.target.closest('[data-pk75x]')){PK75.hidden=true;return}
 const b=e.target.closest('[data-pk75]');if(!b)return;const[d,p]=PK75.dataset.dp.split(':').map(Number),id=b.dataset.pk75;
 for(const c of S.classes){c.sched=c.sched||{};const a=(c.sched[d]||[]).filter(x=>x!==p);if(c.id===id){a.push(p);a.sort((x,y)=>x-y)}c.sched[d]=a}
 saveS();PK75.hidden=true;const c=S.classes.find(x=>x.id===id);toast(c?`${DAYS[d]}، الحصة ${ORD58[p]||p+1}: ${c.name}`:`${DAYS[d]}، الحصة ${ORD58[p]||p+1}: فراغ`);re75()});
addEventListener('keydown',e=>{if(e.key==='Escape'&&!PK75.hidden)PK75.hidden=true});
/* ===== end v75 ===== */
