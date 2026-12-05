/* ===== v53 home: teacher sidebar (photo from the core, welcome, today's schedule, date & time, sign out)
   and a main side with the lesson now / next, then the classes. Builds on the v37 layout (.l37) ===== */
I.out53='<path d="M21 8h-9a4 4 0 0 0-4 4v24a4 4 0 0 0 4 4h9"/><path d="M30 15l9 9-9 9M39 24H19"/>';
I.in53='<path d="M27 8h9a4 4 0 0 1 4 4v24a4 4 0 0 1-4 4h-9"/><path d="M18 15l9 9-9 9M27 24H8"/>';
{const _h=openVeil;openVeil=function(){_h();const H=document.querySelector('.home29.l37');if(!H||H.classList.contains('l53'))return;
 const q=s=>H.querySelector(s),sd=q('.sd37'),tp=q('.tp37'),br=q('.sd37 .hbrand'),wc=q('.wc30'),now=q('.now29');if(!sd)return;
 const t=TP(),d=new Date(),h=d.getHours(),LC=window.LawhCore,signed=!!(LC&&LC.signedIn),me=LC&&LC.me;
 const nm=(t.name||(me&&me.full_name?me.full_name.split(' ').slice(0,2).join(' '):'')).trim();
 if(br&&tp)tp.prepend(br);
 sd.insertAdjacentHTML('afterbegin',`<div class="pf53"><button class="av53" data-prof30 aria-label="ملفي">${avatar30(104)}<i class="d1"></i><i class="d2"></i><i class="d3"></i></button>
  <small>${h<12?'صباح الخير':'مساء الخير'}</small><h2>مرحبًا${nm?'، '+esc(nm):''}</h2>${t.spec?`<span class="sp53">${esc(t.spec)}</span>`:''}</div>`);
 sd.insertAdjacentHTML('beforeend',`<div class="dt53"><div class="ck53"></div><div class="ds53"><b>${hd(d,{weekday:'long'})}</b><span>${hdate(d)}</span><span>${gdate(d)}</span></div></div>
  <button class="out53" ${signed?'data-lc-out':'data-lc-in'}>${ic(signed?'out53':'in53',18)}<span>${signed?'تسجيل الخروج':'تسجيل الدخول'}</span></button>`);
 const clk=q('#clk36');if(clk)q('.ck53').append(clk);else q('.ck53').innerHTML=`<b class="clk clk36" id="clk36">${clockHTML36(d)}</b>`;
 if(wc)wc.remove();
 if(now){const hr=document.createElement('section');hr.className='hero53';now.replaceWith(hr);hr.append(now)}
 H.classList.add('l53');$('#veil').classList.add('v53')}}
/* ===== end v53 ===== */
/* ===== v54: no top bar (its buttons move to the sidebar), time before the schedule, richer class cards, calm waves ===== */
I.gear54='<path d="M8 14h18M34 14h6M8 24h6M22 24h18M8 34h20M36 34h4"/><circle cx="30" cy="14" r="4"/><circle cx="18" cy="24" r="4"/><circle cx="32" cy="34" r="4"/>';
I.board54='<rect x="6" y="9" width="36" height="24" rx="4"/><path d="M17 41l7-8 7 8"/>';
I.arr54='<path d="M30 12L18 24l12 12"/>';
I.cal54='<rect x="7" y="10" width="34" height="30" rx="5"/><path d="M7 19h34M16 6v8M32 6v8"/>';
I.ok54='<path d="M12 25l8 8 16-18"/>';
function card54(c){const td=today(),u=upcoming(c,1)[0],G=dayGrid(),busy=G.rows.filter(r=>r.c===c),live=busy.find(r=>r.st==='now'),meets=busy.some(r=>r.st==='next');
 const taken=((S.attDays||{})[c.id]||[]).includes(td),ab=(S.att[td+':'+c.id]||[]).length,P=(typeof pendingHwAt==='function'?pendingHwAt(c):[]).length,n=c.students.length;
 let pct=0;try{const st=lstat32(c),tot=S.lessons.length;pct=tot?Math.round(Object.keys(st.done).filter(k=>S.lessons.some(l=>l.id===k)).length/tot*100):0}catch(_){}
 const badge=live?'<span class="bg54 lv54"><i></i>الحصة الآن</span>':meets?`<span class="bg54">${ic('cal54',14)}اليوم</span>`:taken?`<span class="bg54 ok54"><b>${ic('ok54',12)}</b>حُضِّر اليوم</span>`:'';
 const when=u?(u.today?'اليوم':DAYS[u.d.getDay()])+' · الحصة '+(u.p+1)+' · '+tfmt(u.t):'لا حصص مجدولة';
 return `<span class="il54"><i class="o1"></i><i class="o2"></i><i class="sp sa">✦</i><i class="sp sb">✦</i><span class="ic54">${sIc(c,46)}</span><i class="sh54"></i>${badge}</span>
 <span class="bd54"><span class="ch54">${ic('cal54',14)}${esc(when)}</span><b class="cn">${esc(c.name)}</b><span class="cs">${esc(c.subject||'مادة غير محددة')}</span>
 <span class="mt54"><span>${ic('people',15)}${n} طالبًا</span><span class="${taken?'':'mu'}">${ic('ok54',15)}${taken?'الحضور '+(n-ab)+'/'+n:'لم يُحضَّر اليوم'}</span></span>
 <span class="pg54"><span><small>التقدم في الدروس</small><b>${pct}%</b></span><i><em style="width:${pct}%"></em></i></span>
 <span class="ft54"><span class="go54">${ic('arr54',16)}افتح الفصل</span><small class="${P?'hw':''}">${P?P+' '+(P>2&&P<11?'واجبات':'واجب')+' للمراجعة':perWeek(c)+' حصص أسبوعيًا'}</small></span></span>`}
{const _h=openVeil;openVeil=function(){_h();const H=document.querySelector('.home29.l53');if(!H||H.classList.contains('l54'))return;
 const q=s=>H.querySelector(s),sd=q('.sd37'),tp=q('.tp37'),hero=q('.hero53'),br=q('.hbrand'),dt=q('.dt53'),day=q('.sd37 .day29'),out=q('.out53'),mn=q('.mn37');
 if(dt&&day)day.before(dt);
 if(out){const r=document.createElement('div');r.className='ac54';r.innerHTML=`<button class="hx54" data-hset aria-label="الإعدادات" title="الإعدادات">${ic('gear54',20)}</button><button class="hx54" data-vclose aria-label="لوح حر" title="لوح حر">${ic('board54',20)}</button>`;out.replaceWith(r);r.prepend(out)}
 if(br&&hero)hero.prepend(br);
 if(tp)tp.remove();
 H.querySelectorAll('.cl29').forEach(b=>{const c=S.classes.find(k=>k.id===b.dataset.vcls);if(!c)return;b.classList.add('c54');b.style.setProperty('--cc',ccOf(c));b.innerHTML=card54(c)});
 const old=q('.wvw36');if(old)old.remove();
 if(mn&&typeof WV36==='string')mn.insertAdjacentHTML('beforeend','<div class="wv54" aria-hidden="true">'+WV36+'</div>');
 if(!S.classes.length&&hero){const n=hero.querySelector('.now29');if(n){const ch=n.querySelector('.chip'),h=n.querySelector('h2'),p=n.querySelector('.nx p');if(ch)ch.textContent='مرحبًا بك في لوح';if(h)h.textContent='لا فصول بعد';if(p)p.textContent=window.LawhCore&&LawhCore.signedIn?'لا يوجد لك إسناد تدريس في النواة بعد. تظهر فصولك هنا حين تُسند إليك.':'ادخل بحساب النواة لتظهر فصولك حسب إسناد التدريس.'}}
 H.classList.add('l54')}}
/* ===== end v54 ===== */

/* ===== v55: remove the demo data: classes, student names, sample lessons and the demo boards saved for them ===== */
const DEMO55C=['c5a','c5b','c6a','c1m'],DEMO55L={l1:'الكسور المتكافئة',l2:'تبسيط الكسور',l3:'مقارنة الكسور وترتيبها',l4:'الأعداد الكسرية',l5:'جمع الكسور المتشابهة'};
function v54clean(){const gone=new Set(S.classes.filter(c=>c.sample||DEMO55C.includes(c.id)&&!c.core).map(c=>c.id));let ch=false;
 if(gone.size){ch=true;S.classes=S.classes.filter(c=>!gone.has(c.id));
  for(const o of [S.att,S.late])if(o)for(const k of Object.keys(o))if(gone.has(k.split(':').pop()))delete o[k];
  if(S.attDays)for(const id of gone)delete S.attDays[id];
  if(S.arch)for(const k of Object.keys(S.arch))if([...gone].some(id=>k.includes(id)))delete S.arch[k];
  LOG=LOG.filter(l=>!gone.has(l.classId));put('log',LOG)}
 const dl=new Set(S.lessons.filter(l=>DEMO55L[l.id]===l.title).map(l=>l.id));
 if(dl.size){ch=true;S.lessons=S.lessons.filter(l=>!dl.has(l.id));
  for(const c of S.classes){if(c.plan)for(const k of Object.keys(c.plan))if(dl.has(c.plan[k]))delete c.plan[k];if(c.hw)c.hw=c.hw.filter(h=>!dl.has(h.lessonId))}
  if(dl.has(S.cur.lessonId))S.cur.lessonId=S.lessons[0]?S.lessons[0].id:null}
 if(!S.classes.some(c=>c.id===S.cur.classId)){S.cur.classId=S.classes[0]?S.classes[0].id:null;ch=true}
 if(ch)saveS();
 // demo boards stored per class and day (a:<class>:<day>:<lesson>, …)
 try{const t=db&&db.transaction('kv').objectStore('kv').getAllKeys();if(t)t.onsuccess=()=>{for(const k of t.result.map(String))if(DEMO55C.some(id=>k.includes(':'+id+':')))delD50(k)}}catch(_){}}
/* ===== v55: teacher page (read only): who the teacher is, their classes, teaching assignments and student counts ===== */
I.x55='<path d="M14 14l20 20M34 14L14 34"/>';
const TP55=document.createElement('div');TP55.id='tp55';TP55.hidden=true;document.body.appendChild(TP55);
function teacher55(){const t=TP(),LC=window.LawhCore,me=(LC&&LC.me)||{},signed=!!(LC&&LC.signedIn),C=S.classes;
 const name=(me.full_name||t.name||'').trim(),subs=[...new Set(C.map(c=>c.subject).filter(Boolean))],ids=new Set();C.forEach(c=>c.students.forEach(s=>ids.add(s.id||s.name)));
 const pw=C.reduce((a,c)=>a+perWeek(c),0),sec=new Set(C.map(c=>c.core?c.core.section_id:c.name)).size;
 const kp=[['الفصول',sec],['الطلاب',ids.size],['حصص أسبوعيًا',pw],['المواد',subs.length]].map(([k,v])=>`<div><b>${v}</b><small>${k}</small></div>`).join('');
 const rows=C.map(c=>{const u=upcoming(c,1)[0];return `<button class="as55" data-tp55c="${c.id}" style="--cc:${ccOf(c)}"><span class="ai55">${sIc(c,22)}</span><span class="an55"><b>${esc(c.name)}</b><small>${esc(c.subject||'مادة غير محددة')}${c.core?' · من الإسناد':''}</small></span><span class="ak55"><b>${c.students.length}</b><small>طالبًا</small></span><span class="ak55"><b>${perWeek(c)}</b><small>حصص أسبوعيًا</small></span><span class="aw55">${u?(u.today?'اليوم':DAYS[u.d.getDay()])+' · الحصة '+(u.p+1):'—'}</span><span class="ag55">${ic('arr54',16)}</span></button>`}).join('');
 TP55.innerHTML=`<div class="tpc55" role="dialog" aria-label="صفحة المعلم"><button class="cx55" data-tp55x aria-label="إغلاق">${ic('x55',20)}</button>
 <header class="hd55"><span class="av53 av55">${avatar30(104)}<i class="d1"></i><i class="d2"></i><i class="d3"></i></span><div><small>${signed?'معلم · النواة الرقمية':'هذا الجهاز'}</small><h2>${name?esc(name):'المعلم'}</h2>${me.job_title?`<p>${esc(me.job_title)}</p>`:''}<span class="sj55">${subs.map(s=>`<i>${esc(s)}</i>`).join('')}</span></div></header>
 <div class="kp55">${kp}</div>
 <h3 class="h55">${ic('cal54',18)} الإسنادات والفصول</h3>
 <div class="al55">${rows||'<p class="em55">لا توجد فصول بعد.</p>'}</div>
 <p class="nt55">${signed?'الفصول والطلاب من النواة الرقمية حسب إسناد التدريس في العام الحالي، وتُعدَّل هناك.':'ادخل بحساب النواة لتظهر بياناتك وفصولك حسب الإسناد.'}</p>
 ${signed?'':`<button class="in55" data-lc-in>${ic('in53',18)} تسجيل الدخول</button>`}</div>`;
 TP55.hidden=false}
profForm=function(){const h=$('#hset');if(h)h.hidden=true;teacher55()};
TP55.addEventListener('click',e=>{if(e.target===TP55||e.target.closest('[data-tp55x]')){TP55.hidden=true;return}
 const b=e.target.closest('[data-tp55c]');if(b){TP55.hidden=true;openClassPage(b.dataset.tp55c)}});
document.addEventListener('click',e=>{if(!TP55.hidden&&e.target.closest('[data-lc-in]'))TP55.hidden=true},true);
/* ===== v55: classes come only from the teaching assignments: no «new class», no class import ===== */
document.addEventListener('click',e=>{const b=e.target.closest('[data-hadd],[data-nav=addc],[data-addc],[data-h=addc],label[for=imp],label[for=impC],#imp,#impC');if(!b)return;e.preventDefault();e.stopPropagation();e.stopImmediatePropagation()},true);
/* ===== v56: class page in the home identity: calm teal waves behind it ===== */
if(typeof WV36==='string'&&!document.getElementById('wv56'))document.body.insertAdjacentHTML('beforeend','<div id="wv56" aria-hidden="true">'+WV36.replace(/w36a/g,'w56a').replace(/w36b/g,'w56b')+'</div>');
