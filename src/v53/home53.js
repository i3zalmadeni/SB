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
/* ===== v58: weekly attendance: one row per student, one column per day the teacher meets the class (from the class schedule) ===== */
let wk58=0;
const ST58={pres:['✓','حاضر'],abs:['✕','غائب'],late:['◷','متأخر'],exc:['ع','معتذر']},CY58=['pres','abs','late','exc'];
const ORD58=['الأولى','الثانية','الثالثة','الرابعة','الخامسة','السادسة','السابعة','الثامنة','التاسعة'];
function days58(c){const tdD=pd31d(today());return week(wk58).map(d=>{const ps=((c.sched||{})[d.getDay()]||[]);return{d,k:dk(d),ps,fut:pd31d(dk(d))>tdD}}).filter(x=>x.ps.length||!Object.keys(c.sched||{}).some(k=>(c.sched[k]||[]).length))}
function markDay58(c,k){S.attDays=S.attDays||{};const ds=S.attDays[c.id]=S.attDays[c.id]||[];if(!ds.includes(k))ds.push(k)}
function attWeek58(c){const D=days58(c),W=week(wk58),lbl=wk58===0?'هذا الأسبوع':wk58===-1?'الأسبوع الماضي':wk58===1?'الأسبوع القادم':'أسبوع '+hd(W[0],{day:'numeric',month:'long'});
 const tot={pres:0,abs:0,late:0,exc:0},per=D.reduce((a,x)=>a+x.ps.length,0),taken=D.filter(x=>taken44(c,x.k));
 const rows=c.students.map(s=>{const t={pres:0,abs:0,late:0,exc:0};
  const cells=D.map(x=>{const v=stOf44(c,x.k,s.id);if(v){t[v]+=x.ps.length;tot[v]+=x.ps.length}
   return `<td><button class="c58 ${v||(x.fut?'fu':'na')}" data-w58="${x.k}" data-s="${s.id}" ${x.fut?'disabled':''} aria-label="${esc(s.name)} · ${DAYS[x.d.getDay()]}: ${v?ST58[v][1]:'لم يُسجَّل'}">${v?ST58[v][0]:x.fut?'':'·'}${x.ps.length>1?`<small>×${x.ps.length}</small>`:''}</button></td>`}).join('');
  const all=t.pres+t.abs+t.late+t.exc,rate=all?Math.round((t.pres+t.late)/all*100):null;
  return `<tr><th scope="row"><button class="s58" data-w58s="${s.id}" title="ضغطة واحدة: حاضر الأسبوع كله أو غائب الأسبوع كله"><span class="fc" style="--av:${avc(s.id)}">${faceOf(s.id)}</span><b>${esc(s.name)}</b></button></th>${cells}<td class="t58 p">${t.pres+t.late}</td><td class="t58 a">${t.abs+t.exc}</td><td class="t58 r">${rate===null?'—':rate+'%'}</td></tr>`}).join('');
 const foot=D.map(x=>{if(!taken44(c,x.k))return `<td class="f58">${x.fut?'':'—'}</td>`;let p=0,a=0;c.students.forEach(s=>{const v=stOf44(c,x.k,s.id);if(v==='pres'||v==='late')p++;else a++});return `<td class="f58"><span class="p">${p}</span><span class="a">${a}</span></td>`}).join('');
 const rate=tot.pres+tot.late+tot.abs+tot.exc?Math.round((tot.pres+tot.late)/(tot.pres+tot.late+tot.abs+tot.exc)*100):null;
 return `<div class="wk58">
 <div class="hd58"><div class="nv58"><button class="bt44 sm gh" data-w58n="-1" aria-label="الأسبوع السابق">›</button><b>${lbl}</b><small>${hd(W[0],{day:'numeric',month:'long'})} – ${hd(W[4],{day:'numeric',month:'long'})}</small><button class="bt44 sm gh" data-w58n="1" aria-label="الأسبوع التالي">‹</button>${wk58?'<button class="bt44 sm" data-w58n="0">هذا الأسبوع</button>':''}<button class="bt44 sm sb59" data-sch59o>${ic('cal',16)}<span>جدول الفصل</span></button></div>
 <div class="sm58"><span class="n"><b>${per}</b>حصص الأسبوع</span><span class="n"><b>${taken.length}/${D.length}</b>أيام سُجّلت</span><span class="p"><b>${tot.pres+tot.late}</b>حضور</span><span class="a"><b>${tot.abs+tot.exc}</b>غياب</span><span class="l"><b>${tot.late}</b>تأخر</span><span class="r"><b>${rate===null?'—':rate+'%'}</b>نسبة الحضور</span></div></div>
 ${D.length?`<div class="tw58"><table class="tb58"><thead><tr><th>الطالب</th>${D.map(x=>`<th><button class="dh58${x.k===today()?' td':''}" data-w58d="${x.k}" ${x.fut?'disabled':''} title="الكل حاضر في هذا اليوم"><b>${DAYS[x.d.getDay()]}</b><small>${hd(x.d,{day:'numeric',month:'short'})}</small><i>${x.ps.map(p=>'ح'+(p+1)).join('، ')}</i></button></th>`).join('')}<th class="t58 p">حضور</th><th class="t58 a">غياب</th><th class="t58 r">النسبة</th></tr></thead>
 <tbody>${rows}</tbody><tfoot><tr><th>المجموع اليومي</th>${foot}<td class="t58 p">${tot.pres+tot.late}</td><td class="t58 a">${tot.abs+tot.exc}</td><td class="t58 r">${rate===null?'—':rate+'%'}</td></tr></tfoot></table></div>
 <p class="hn58">المس الخانة لتغيير الحالة: حاضر ← غائب ← متأخر ← معتذر. المس اسم الطالب لتحويل أسبوعه كله إلى حاضر أو غائب، والمس اليوم ليكون الكل حاضرًا.</p>`:`<p class="hn58">لا حصص لهذا الفصل في جدولك هذا الأسبوع.</p><button class="bt44 pri" data-sch59o>${ic('cal',16)} حدّد جدول الفصل</button>`}</div>`}
attHTML44=function(c){const v=CP.sub.att||'wk';const SB=[['wk','التحضير الأسبوعي'],['reg','تسجيل يوم'],['log','السجل'],['sum','الملخص']];
 return `<nav class="sb44">${SB.map(([k,n])=>`<button class="${v===k?'on':''}" data-a="sub" data-v="${k}">${n}</button>`).join('')}</nav>`+(v==='wk'?attWeek58(c):v==='reg'?attReg44(c):v==='log'?attLog44(c):attSum44(c))};
document.addEventListener('click',e=>{const b=e.target.closest('[data-w58],[data-w58s],[data-w58d],[data-w58n]');if(!b||!b.closest('#cp44'))return;e.stopPropagation();
 const c=C44();if(!c)return;const d=b.dataset;
 if(d.w58n!==undefined){wk58=d.w58n==='0'?0:wk58+ +d.w58n;return rtab44()}
 if(d.w58){const k=d.w58,was=taken44(c,k),cur=was?stOf44(c,k,d.s):null;markDay58(c,k);setSt44(c,k,d.s,cur?CY58[(CY58.indexOf(cur)+1)%4]:'abs')}
 else if(d.w58d){markDay58(c,d.w58d);c.students.forEach(s=>setSt44(c,d.w58d,s.id,'pres'))}
 else if(d.w58s){const D=days58(c).filter(x=>!x.fut),allP=D.every(x=>!taken44(c,x.k)||['pres','late'].includes(stOf44(c,x.k,d.w58s)));D.forEach(x=>{markDay58(c,x.k);setSt44(c,x.k,d.w58s,allP?'abs':'pres')})}
 CP.draft=null;saveS();const y=$('#cp44').scrollTop,tw=$('#cp44 .tw58'),sx=tw?tw.scrollLeft:0;rtab44();$('#cp44').scrollTop=y;const t2=$('#cp44 .tw58');if(t2)t2.scrollLeft=sx},true);
/* ===== v59: students hold participation & behaviour (no separate tab), one-page student file, class schedule editor ===== */
{const i=TABS44.findIndex(t=>t[0]==='pb');if(i>=0)TABS44.splice(i,1)}
function pbc59(c,sid){const L=clog44(c).filter(l=>l.sid===sid);let p=0,n=0,pp=0;for(const l of L){if(isPart44(l)){p++;pp+=+lv(l)||0}else if(isBeh44(l))n++}return{p,n,pp}}
const SEC59=[['att','الحضور','check','#1f9d63'],['part','المشاركات','star','#5b6fd6'],['beh','السلوك والملاحظات','chat','#d9534f'],['hw','الواجبات','pencil','#c58a12'],['as','التقويمات','chart','#0c6f82'],['fol','المتابعة','alert','#8a5cc2'],['info','البيانات','people','#17414f']];
{const _f=fileHTML44;fileHTML44=function(c,sid){const keep=CP.ssec,part=k=>{CP.ssec=k;const h=_f(c,sid),i=h.lastIndexOf('<div class="cd44 fb">');return i<0?'':h.slice(i+21,-6)};
 const s=c.students.find(x=>x.id===sid),idx=c.students.indexOf(s),all=daysIn44(c),a=attStats44(c,all,sid),pb=pbc59(c,sid),H=(c.hw||[]).filter(h=>hwTargets44(c,h).includes(s)),hd=H.filter(h=>(h.st||{})[sid]==='done').length,av=stuAvg44(c,sid),f=flags44(c,sid);
 const secs=SEC59.map(([k,n,icn,col])=>`<section class="fx59" style="--fc:${col}"><h3>${ic(icn,18)} ${n}</h3><div class="fb59">${part(k)}</div></section>`).join('');CP.ssec=keep;
 const ix=c.students.length,prev=c.students[(idx-1+ix)%ix],next=c.students[(idx+1)%ix];
 return `<div class="fh44 fh59"><button class="bt44 gh" data-a="fileback">${ic('chev',16)}<span>كل الطلاب</span></button><span class="sp"></span><button class="bt44 gh sm" data-a="file" data-v="${prev.id}" aria-label="الطالب السابق">› ${esc(prev.name.split(' ')[0])}</button><button class="bt44 gh sm" data-a="file" data-v="${next.id}" aria-label="الطالب التالي">${esc(next.name.split(' ')[0])} ‹</button></div>
 <header class="hr59"><span class="fc" style="--av:${avc(sid)}">${faceOf(sid)}</span><div class="ht59"><small>${esc(c.name)}${c.subject?' · '+esc(c.subject):''} · رقم ${s.num||idx+1}</small><h2>${esc(s.name)}</h2>${f.length?`<span class="fg59">${f.map(x=>esc(x[1])).join('، ')}</span>`:''}</div>
  <div class="ac59"><button data-a="q1" data-v="part" data-s="${sid}">${ic('star',18)}<span>مشاركة</span></button><button data-a="q1" data-v="note" data-s="${sid}">${ic('chat',18)}<span>ملاحظة</span></button></div></header>
 <div class="kp59"><span class="g"><b>${a.rate===null?'—':pct44(a.rate)}</b>الحضور</span><span class="r"><b>${a.a}</b>غياب</span><span class="o"><b>${a.l}</b>تأخر</span><span class="b"><b>${pb.p}</b>مشاركة${pb.pp?` · ${pts(pb.pp)}`:''}</span><span class="r"><b>${pb.n}</b>ملاحظة سلوكية</span><span class="y"><b>${H.length?hd+'/'+H.length:'—'}</b>واجبات مكتملة</span><span class="t"><b>${av===null?'—':pct44(av)}</b>متوسط التقويمات</span></div>
 <div class="fg59w">${secs}</div>`}}
{const _s=stuHTML44;stuHTML44=function(c){const h=_s(c);if(CP.stu&&c.students.find(s=>s.id===CP.stu))return h;
 return h.replace(/<span class="rs">/g,'<span class="pb59"></span><span class="rs">')}}
/* fill the participation / behaviour counters after render, by student id */
function paint59(){const c=C44&&C44();if(!c)return;document.querySelectorAll('#cp44 .sr44r').forEach(r=>{const b=r.querySelector('.m[data-v]'),x=r.querySelector('.pb59');if(!b||!x)return;const k=pbc59(c,b.dataset.v);x.innerHTML=`<i class="p" title="مشاركات">${ic('star',13)}${k.p}</i><i class="n" title="ملاحظات سلوكية">${ic('chat',13)}${k.n}</i>`})}
{const _r=rtab44;rtab44=function(){_r();paint59()}}
{const _r=renderCP44;renderCP44=function(){const r=_r.apply(this,arguments);paint59();return r}}
/* class schedule editor: days × periods */
const SCH59=document.createElement('div');SCH59.id='sch59';SCH59.hidden=true;document.body.appendChild(SCH59);
function sched59(){const c=C44();if(!c)return;c.sched=c.sched||{};const B=bells(),days=[0,1,2,3,4];
 const n=days.reduce((a,d)=>a+((c.sched[d]||[]).length),0);
 SCH59.innerHTML=`<div class="sc59" role="dialog" aria-label="جدول حصص الفصل"><header><div><small>${esc(c.name)}${c.subject?' · '+esc(c.subject):''}</small><h3>جدول حصص الفصل</h3></div><b class="n59">${n} حصص أسبوعيًا</b><button class="x59" data-sch59x aria-label="إغلاق">${ic('x55',20)}</button></header>
 <p>المس الخانة لإضافة الحصة أو إزالتها. يعتمد عليه التحضير الأسبوعي والرئيسية.</p>
 <div class="gw59"><table class="g59"><thead><tr><th></th>${days.map(d=>`<th>${DAYS[d]}</th>`).join('')}</tr></thead><tbody>${B.map((t,p)=>`<tr><th><b>${ORD58[p]||p+1}</b><small>${tfmt(t)}</small></th>${days.map(d=>{const on=(c.sched[d]||[]).includes(p);return `<td><button class="${on?'on':''}" data-sch59="${d}:${p}" aria-pressed="${on}" aria-label="${DAYS[d]} الحصة ${p+1}">${on?ic('check',18):''}</button></td>`}).join('')}</tr>`).join('')}</tbody></table></div>
 <div class="ft59"><button class="bt44 pri" data-sch59x>تم</button></div></div>`;SCH59.hidden=false}
SCH59.addEventListener('click',e=>{if(e.target===SCH59||e.target.closest('[data-sch59x]')){SCH59.hidden=true;try{rtab44()}catch(_){}return}
 const b=e.target.closest('[data-sch59]');if(!b)return;const c=C44(),[d,p]=b.dataset.sch59.split(':').map(Number);const a=c.sched[d]=(c.sched[d]||[]).slice();const i=a.indexOf(p);if(i>=0)a.splice(i,1);else{a.push(p);a.sort((x,y)=>x-y)}saveS();sched59()});
document.addEventListener('click',e=>{const b=e.target.closest('[data-sch59o]');if(!b)return;e.stopPropagation();const m=document.querySelector('#mr44');if(m)m.hidden=true;sched59()},true);
