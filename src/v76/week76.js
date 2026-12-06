/* ===== v76: «الجدول الأسبوعي» في الرئيسية. تبديل «فصولي | جدولي» بجانب عنوان الفصول،
   و«جدولي» يعرض الجدول الأسبوعي مكان بطاقات الفصول: الأيام أعمدة والحصص صفوف، والمس أي حصة لتختار فصلها أو تجعلها فراغًا.
   يكتب في c.sched[يوم] لكل فصل، فلا تُسند الحصة الواحدة لفصلين. ===== */
let wk76=false;
I.wk76='<rect x="6" y="9" width="36" height="31" rx="5"/><path d="M6 18h36M18 18v22M30 18v22M6 29h36M15 5v8M33 5v8"/>';
const at76=(d,p)=>S.classes.find(c=>((c.sched||{})[d]||[]).includes(p));
const pw76=()=>S.classes.reduce((a,c)=>a+[0,1,2,3,4].reduce((x,d)=>x+(((c.sched||{})[d]||[]).length),0),0);
function grid76(){const B=bells(),days=[0,1,2,3,4],per=S.settings.period,G=dayGrid(),td=G.off?-1:G.d.getDay(),toM=t=>{const[h,m]=String(t).split(':').map(Number);return h*60+m};
 const cnt=d=>S.classes.reduce((a,c)=>a+(((c.sched||{})[d]||[]).length),0);
 const head=`<tr><th class="c76"></th>${days.map(d=>`<th class="${d===td?'td':''}"><b>${DAYS[d]}</b><small>${cnt(d)} حصص</small></th>`).join('')}</tr>`;
 const body=B.map((t,p)=>{const brk=p>0&&toM(t)-toM(B[p-1])>per+10?`<tr class="bk76"><td colspan="${days.length+1}"><span>الفسحة</span></td></tr>`:'';
  return brk+`<tr><th class="c76"><b>${ORD58[p]||p+1}</b><small>${tfmt(t)}</small></th>${days.map(d=>{const c=at76(d,p),now=d===td&&G.rows[p]&&G.rows[p].st==='now';
   return `<td class="${d===td?'td':''}"><button class="${c?'on':'fr'}${now?' nw':''}" data-wk76="${d}:${p}" style="--cc:${c?ccOf(c):'#0f8a94'}" aria-label="${DAYS[d]}، الحصة ${ORD58[p]||p+1}: ${c?esc(c.name):'فراغ'}">${c?`<b>${esc(c.name)}</b><small>${esc(c.subject||'')}</small>`:`<i>${ic('plus',16)}</i>`}</button></td>`}).join('')}</tr>`}).join('');
 return `<p class="hn76">المس أي حصة لتختار الفصل الذي يدرس فيها، أو اجعلها فراغًا.</p><div class="tw76"><table class="g76"><thead>${head}</thead><tbody>${body}</tbody></table></div>`}
function apply76(H){const sh=H.querySelector('.sh29'),cg=H.querySelector('.cg29');H.classList.toggle('wk76',wk76);if(!sh)return;
 sh.classList.add('tg76');sh.innerHTML=`<span class="sg76" role="tablist"><button role="tab" class="${wk76?'':'on'}" data-wk76t="0" aria-selected="${!wk76}">${ic('grid',18)}<span>فصولي</span></button><button role="tab" class="${wk76?'on':''}" data-wk76t="1" aria-selected="${wk76}">${ic('wk76',18)}<span>جدولي</span></button></span>${wk76?`<small class="pw76">${pw76()} حصة في الأسبوع</small>`:''}`;
 let w=H.querySelector('section.wk76');
 if(!wk76){if(w)w.remove();if(cg)cg.hidden=false;return}
 if(cg)cg.hidden=true;if(!w){w=document.createElement('section');w.className='wk76';sh.after(w)}w.innerHTML=grid76()}
{const _h=openVeil;openVeil=function(){_h();const H=document.querySelector('.home29.l54');if(H)apply76(H)}}
function re76(){const H=document.querySelector('.home29'),w=H&&H.querySelector('section.wk76 .tw76'),y=w?w.scrollTop:0,v=$('#veil'),vy=v.scrollTop;openVeil();const n=document.querySelector('.home29 section.wk76 .tw76');if(n)n.scrollTop=y;v.scrollTop=vy}
document.addEventListener('click',e=>{if(!e.target.closest('#veil'))return;
 const t=e.target.closest('[data-wk76t]');if(t){e.stopPropagation();const v=t.dataset.wk76t==='1';if(v!==wk76){wk76=v;re76()}return}
 const b=e.target.closest('[data-wk76]');if(b){e.stopPropagation();const[d,p]=b.dataset.wk76.split(':').map(Number);pick76(d,p);return}
 if(e.target.closest('[data-vcls],[data-vgo],[data-per],[data-vclose]'))wk76=false},true);
const PK76=document.createElement('div');PK76.className='pk76';PK76.hidden=true;document.body.append(PK76);
function pick76(d,p){const cur=at76(d,p),t=bells()[p];
 PK76.innerHTML=`<div class="sh76" role="dialog" aria-label="اختيار فصل الحصة"><header><div><small>${DAYS[d]} · ${tfmt(t)}</small><h3>الحصة ${ORD58[p]||p+1}</h3></div><button class="x76" data-pk76x aria-label="إغلاق">${ic('x55',20)}</button></header>
 <div class="ls76">${S.classes.map(c=>{const n=[0,1,2,3,4].reduce((a,x)=>a+(((c.sched||{})[x]||[]).length),0);return `<button class="${cur===c?'on':''}" data-pk76="${c.id}" style="--cc:${ccOf(c)}"><span class="ci76">${sIc(c,22)}</span><span class="n76"><b>${esc(c.name)}</b><small>${esc(c.subject||'مادة غير محددة')} · ${n} حصص أسبوعيًا</small></span>${cur===c?`<i class="ok76">${ic('check',18)}</i>`:''}</button>`}).join('')||'<p class="em76">لا فصول لك بعد. تظهر فصولك حسب إسناد التدريس في النواة.</p>'}
 <button class="fr76${cur?'':' on'}" data-pk76=""><span class="ci76">${ic('x55',18)}</span><span class="n76"><b>فراغ</b><small>لا يدرّس فيها أي فصل</small></span>${cur?'':`<i class="ok76">${ic('check',18)}</i>`}</button></div></div>`;
 PK76.dataset.dp=d+':'+p;PK76.hidden=false}
PK76.addEventListener('click',e=>{if(e.target===PK76||e.target.closest('[data-pk76x]')){PK76.hidden=true;return}
 const b=e.target.closest('[data-pk76]');if(!b)return;const[d,p]=PK76.dataset.dp.split(':').map(Number),id=b.dataset.pk76;
 for(const c of S.classes){c.sched=c.sched||{};const a=(c.sched[d]||[]).filter(x=>x!==p);if(c.id===id){a.push(p);a.sort((x,y)=>x-y)}c.sched[d]=a}
 saveS();PK76.hidden=true;const c=S.classes.find(x=>x.id===id);toast(c?`${DAYS[d]}، الحصة ${ORD58[p]||p+1}: ${c.name}`:`${DAYS[d]}، الحصة ${ORD58[p]||p+1}: فراغ`);re76()});
addEventListener('keydown',e=>{if(e.key==='Escape'&&!PK76.hidden)PK76.hidden=true});
/* ===== end v76 ===== */
