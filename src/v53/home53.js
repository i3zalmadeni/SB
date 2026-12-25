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
  <button class="out53" ${signed?'data-lc-out':'data-lc-in'}>${ic(signed?'out53':'in53',18)}<span>${signed?'تسجيل الخروج':'دخول المنسوبين'}</span></button>`);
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
 ${signed?'':`<button class="in55" data-lc-in>${ic('in53',18)} دخول المنسوبين</button>`}</div>`;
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
const ST58={pres:['✓','حاضر'],abs:['✕','غائب'],late:['◷','متأخر'],exc:['س','مستأذن']},CY58=['pres','abs','exc','late'];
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
 <div class="hd58"><div class="nv58"><button class="bt44 sm gh" data-w58n="-1" aria-label="الأسبوع السابق">›</button><b>${lbl}</b><small>${hd(W[0],{day:'numeric',month:'long'})} – ${hd(W[4],{day:'numeric',month:'long'})}</small><button class="bt44 sm gh" data-w58n="1" aria-label="الأسبوع التالي">‹</button>${wk58?'<button class="bt44 sm" data-w58n="0">هذا الأسبوع</button>':''}<button class="bt44 sm sb59" data-sch59o>${ic('cal',16)}<span>إعدادات الفصل</span></button></div>
 <div class="sm58"><span class="n"><b>${per}</b>حصص الأسبوع</span><span class="n"><b>${taken.length}/${D.length}</b>أيام سُجّلت</span><span class="p"><b>${tot.pres+tot.late}</b>حضور</span><span class="a"><b>${tot.abs+tot.exc}</b>غياب</span><span class="l"><b>${tot.late}</b>تأخر</span><span class="r"><b>${rate===null?'—':rate+'%'}</b>نسبة الحضور</span></div></div>
 ${D.length?`<div class="tw58"><table class="tb58"><thead><tr><th>الطالب</th>${D.map(x=>`<th><button class="dh58${x.k===today()?' td':''}" data-w58d="${x.k}" ${x.fut?'disabled':''} title="الكل حاضر في هذا اليوم"><b>${DAYS[x.d.getDay()]}</b><small>${hd(x.d,{day:'numeric',month:'short'})}</small><i>${x.ps.map(p=>'ح'+(p+1)).join('، ')}</i></button></th>`).join('')}<th class="t58 p">حضور</th><th class="t58 a">غياب</th><th class="t58 r">النسبة</th></tr></thead>
 <tbody>${rows}</tbody><tfoot><tr><th>المجموع اليومي</th>${foot}<td class="t58 p">${tot.pres+tot.late}</td><td class="t58 a">${tot.abs+tot.exc}</td><td class="t58 r">${rate===null?'—':rate+'%'}</td></tr></tfoot></table></div>
 <p class="hn58">المس الخانة لتغيير الحالة: حاضر ← غائب ← مستأذن ← متأخر. المس اسم الطالب لتحويل أسبوعه كله إلى حاضر أو غائب، والمس اليوم ليكون الكل حاضرًا.</p>`:`<p class="hn58">لا حصص لهذا الفصل في جدولك هذا الأسبوع.</p><button class="bt44 pri" data-sch59o>${ic('cal',16)} حدّد جدول الفصل</button>`}</div>`}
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
const EXT59={};
function pbc59(c,sid){const L=clog44(c).filter(l=>l.sid===sid);let p=0,n=0,pp=0,ng=0;for(const l of L){if(isPart44(l)){p++;pp+=+lv(l)||0}else if(isBeh44(l)){n++;if(l.type==='neg')ng++}}return{p,n,pp,ng}}
const SEC59=[['att','الحضور','check','#1f9d63'],['part','المشاركات','star','#5b6fd6'],['beh','السلوك والملاحظات','chat','#d9534f'],['hw','الواجبات','pencil','#c58a12'],['as','التقويمات','chart','#0c6f82'],['fol','المتابعة','alert','#8a5cc2'],['info','البيانات','people','#17414f']];
{const _f=fileHTML44;fileHTML44=function(c,sid){const keep=CP.ssec,part=k=>{CP.ssec=k;const h=_f(c,sid),i=h.lastIndexOf('<div class="cd44 fb">');return i<0?'':h.slice(i+21,-6)};
 const s=c.students.find(x=>x.id===sid),idx=c.students.indexOf(s),all=daysIn44(c),a=attStats44(c,all,sid),pb=pbc59(c,sid),H=(c.hw||[]).filter(h=>hwTargets44(c,h).includes(s)),hd=H.filter(h=>(h.st||{})[sid]==='done').length,av=stuAvg44(c,sid),f=flags44(c,sid);
 const secs=SEC59.map(([k,n,icn,col])=>`<section class="fx59 s-${k}" style="--fc:${col}"><h3>${ic(icn,18)} ${n}</h3><div class="fb59">${EXT59[k]?EXT59[k](c,sid):part(k)}</div></section>`).join('');CP.ssec=keep;
 const ix=c.students.length,prev=c.students[(idx-1+ix)%ix],next=c.students[(idx+1)%ix];
 return `<div class="fh44 fh59"><button class="bt44 gh" data-a="fileback">${ic('chev',16)}<span>كل الطلاب</span></button><span class="sp"></span><button class="bt44 gh sm" data-a="file" data-v="${prev.id}" aria-label="الطالب السابق">› ${esc(prev.name.split(' ')[0])}</button><button class="bt44 gh sm" data-a="file" data-v="${next.id}" aria-label="الطالب التالي">${esc(next.name.split(' ')[0])} ‹</button></div>
 <header class="hr59"><span class="fc" style="--av:${avc(sid)}">${faceOf(sid)}</span><div class="ht59"><small>${esc(c.name)}${c.subject?' · '+esc(c.subject):''} · رقم ${s.num||idx+1}</small><h2>${esc(s.name)}</h2>${f.length?`<span class="fg59">${f.map(x=>esc(x[1])).join('، ')}</span>`:''}</div>
  <div class="ac59"><button class="ev60b" data-ev60o="${sid}">${ic('thumbs',18)}<span>إضافة تقييم</span></button><button data-a="q1" data-v="note" data-s="${sid}">${ic('chat',18)}<span>ملاحظة</span></button></div></header>
 <div class="kp59"><span class="g"><b>${a.rate===null?'—':pct44(a.rate)}</b>الحضور</span><span class="r"><b>${a.a}</b>غياب</span><span class="o"><b>${a.l}</b>تأخر</span>${(T=>`<span class="b"><b>${T.part}</b>مشاركة</span><span class="g"><b>${T.pos}</b>ملاحظة إيجابية</span><span class="r"><b>${T.neg}</b>ملاحظة سلبية</span>`)(stat61(c,sid))}<span class="y"><b>${H.length?hd+'/'+H.length:'—'}</b>واجبات مكتملة</span><span class="t"><b>${av===null?'—':pct44(av)}</b>متوسط التقويمات</span></div>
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
/* ===== v60: student evaluations (positive / negative) with date, reason and optional lesson ===== */
{const i=SEC59.findIndex(x=>x[0]==='part');SEC59.splice(i,2,['ev','التقييمات','thumbs','#0f8a94'],['nt','الملاحظات','chat','#d9534f'])}
const isPos60=l=>l.type==='pos'||l.type==='ex';
let evf60='all';
EXT59.ev=function(c,sid){const L=clog44(c).filter(l=>l.sid===sid&&(isPos60(l)||l.type==='neg')).sort((a,b)=>(b.t||0)-(a.t||0));
 const P=L.filter(isPos60),N=L.filter(l=>l.type==='neg'),net=L.reduce((a,l)=>a+(+lv(l)||0),0),V=evf60==='pos'?P:evf60==='neg'?N:L;
 const tab=(k,n,x)=>`<button class="${evf60===k?'on':''} ${k}" data-ev60f="${k}">${n}<b>${x}</b></button>`;
 return `<div class="eh60"><nav class="ef60">${tab('all','الكل',L.length)}${tab('pos','إيجابي',P.length)}${tab('neg','سلبي',N.length)}</nav><span class="nt60 ${net<0?'neg':'pos'}">الصافي <b dir="ltr">${pts(net)}</b></span><button class="bt44 pri sm" data-ev60o="${sid}">${ic('plus',16)} إضافة تقييم</button></div>`+
 (V.length?`<ul class="el60">${V.map(l=>{const pos=isPos60(l),ls=lt44(l.lessonId);return `<li class="${pos?'pos':'neg'}"><span class="k60">${pos?'إيجابي':'سلبي'}</span><div class="r60"><b>${esc(l.reason||'')}</b>${l.note?`<small>${esc(l.note)}</small>`:''}<span class="m60">${ic('cal',13)} ${fdt44(l.day)}${ls?` · ${ic('book',13)} ${esc(ls)}`:''}</span></div><i class="v60" dir="ltr">${pts(lv(l))}</i><button class="d60" data-ev60d="${l.id}" aria-label="حذف التقييم">${ic('x55',14)}</button></li>`}).join('')}</ul>`
 :`<p class="em60">${evf60==='all'?'لا تقييمات بعد. أضف أول تقييم لهذا الطالب.':evf60==='pos'?'لا تقييمات إيجابية.':'لا تقييمات سلبية.'}</p>`)};
EXT59.nt=function(c,sid){const L=clog44(c).filter(l=>l.sid===sid&&l.type==='note').sort((a,b)=>(b.t||0)-(a.t||0));
 return (L.length?`<ul class="el60">${L.map(l=>`<li class="note"><span class="k60">ملاحظة</span><div class="r60"><b>${esc(l.reason||'')}</b>${l.act?`<small>الإجراء: ${esc(l.act)}</small>`:''}<span class="m60">${ic('cal',13)} ${fdt44(l.day)}</span></div><button class="d60" data-ev60d="${l.id}" aria-label="حذف الملاحظة">${ic('x55',14)}</button></li>`).join('')}</ul>`:`<p class="em60">لا ملاحظات.</p>`)+`<button class="bt44 sm" data-a="q1" data-v="note" data-s="${sid}">${ic('chat',16)} إضافة ملاحظة</button>`};
/* add-evaluation sheet */
const EV60=document.createElement('div');EV60.id='ev60';EV60.className='ov59';EV60.hidden=true;document.body.appendChild(EV60);
let ev60=null;
function evDraw60(){const c=C44(),d=ev60;if(!c||!d)return;const s=c.students.find(x=>x.id===d.sid);const B=(S.behaviors&&S.behaviors[d.k])||[];
 const LS=S.lessons.filter(l=>l&&l.id&&l.title);
 EV60.innerHTML=`<form class="sc59 ev60" role="dialog" aria-label="إضافة تقييم"><header><div><small>${esc(c.name)}</small><h3>إضافة تقييم · ${esc(s?s.name:'')}</h3></div><button type="button" class="x59" data-ev60x aria-label="إغلاق">${ic('x55',20)}</button></header>
 <div class="fm60">
 <div class="ty60"><button type="button" class="pos${d.k==='pos'?' on':''}" data-ev60k="pos">${ic('thumbs',18)} إيجابي</button><button type="button" class="neg${d.k==='neg'?' on':''}" data-ev60k="neg">${ic('thumbs',18)} سلبي</button></div>
 <label class="lb60">سبب التقييم</label>
 <div class="ch60">${B.map(b=>`<button type="button" class="${d.r===b.n?'on':''}" data-ev60r="${esc(b.n)}" data-v="${b.v}">${esc(b.n)} <i dir="ltr">${pts(b.v)}</i></button>`).join('')}</div>
 <input class="in60" name="reason" placeholder="أو اكتب سببًا آخر" value="${esc(d.r||'')}">
 <div class="rw60"><label><span>النقاط</span><input class="in60" name="v" type="number" step="0.5" inputmode="decimal" value="${d.v}"></label>
 <label><span>التاريخ</span><input class="in60" name="day" type="date" value="${isoOf44(d.day)}" max="${isoOf44(today())}"></label></div>
 <label><span>الدرس <small>(اختياري)</small></span><select class="in60" name="lesson"><option value="">بدون درس · التاريخ فقط</option>${LS.map(l=>`<option value="${l.id}" ${d.l===l.id?'selected':''}>${esc(l.title)}</option>`).join('')}</select></label>
 <label><span>ملاحظة <small>(اختياري)</small></span><input class="in60" name="note" value="${esc(d.n||'')}"></label>
 </div><div class="ft59"><button class="bt44 pri">حفظ التقييم</button><button type="button" class="bt44 gh" data-ev60x>إلغاء</button></div></form>`;EV60.hidden=false}
function evRead60(){const f=EV60.querySelector('form');if(!f||!ev60)return;const fd=new FormData(f);ev60.r=(fd.get('reason')||'').trim();ev60.v=fd.get('v');ev60.day=keyOfIso44(fd.get('day'))||today();ev60.l=fd.get('lesson')||'';ev60.n=(fd.get('note')||'').trim()}
function evOpen60(sid){const c=C44();let l='';try{const x=lessonOn(c,new Date());if(x&&S.lessons.includes(x))l=x.id}catch(_){}ev60={sid,k:'pos',r:'',v:1,day:today(),l,n:''};evDraw60()}
EV60.addEventListener('click',e=>{if(e.target===EV60||e.target.closest('[data-ev60x]')){EV60.hidden=true;ev60=null;return}
 const k=e.target.closest('[data-ev60k]');if(k){evRead60();if(ev60.k!==k.dataset.ev60k){ev60.k=k.dataset.ev60k;ev60.r='';ev60.v=ev60.k==='pos'?1:-1}return evDraw60()}
 const r=e.target.closest('[data-ev60r]');if(r){evRead60();ev60.r=r.dataset.ev60r;ev60.v=+r.dataset.v;return evDraw60()}});
EV60.addEventListener('submit',e=>{e.preventDefault();evRead60();const c=C44(),d=ev60;if(!c||!d)return;if(!d.r)return toast('اختر سبب التقييم أو اكتبه');
 let v=+String(d.v).replace(/[٠-٩]/g,x=>'٠١٢٣٤٥٦٧٨٩'.indexOf(x));if(isNaN(v))v=d.k==='pos'?1:-1;v=d.k==='pos'?Math.abs(v):-Math.abs(v);
 const t=d.day===today()?Date.now():pk44(d.day).getTime();
 LOG.push({id:uid(),t,day:d.day,classId:c.id,lessonId:d.l||'',sid:d.sid,type:d.k,ev:1,reason:d.r,v,note:d.n});put('log',LOG);
 try{act44(c,d.k==='pos'?'part':'beh',`تقييم ${d.k==='pos'?'إيجابي':'سلبي'}: ${esc(d.r)} · ${esc(nm44(c,d.sid))}`)}catch(_){}
 sv44();EV60.hidden=true;ev60=null;toast('حُفظ التقييم');const y=$('#cp44').scrollTop;rtab44();$('#cp44').scrollTop=y});
document.addEventListener('click',e=>{const b=e.target.closest('[data-ev60o],[data-ev60f],[data-ev60d]');if(!b||!b.closest('#cp44'))return;e.stopPropagation();e.preventDefault();const d=b.dataset;
 if(d.ev60o)return evOpen60(d.ev60o);
 const y=$('#cp44').scrollTop;
 if(d.ev60f)evf60=d.ev60f;
 else if(d.ev60d){if(!b.classList.contains('sure')){b.classList.add('sure');b.innerHTML='حذف؟';setTimeout(()=>{if(b.isConnected){b.classList.remove('sure');b.innerHTML=ic('x55',14)}},2500);return}LOG=LOG.filter(x=>x.id!==d.ev60d);put('log',LOG);sv44()}
 rtab44();$('#cp44').scrollTop=y},true);
/* ===== v61: students tab shows each student's numbers, as tall cards or as a name list with a short profile ===== */
function stat61(c,sid){const all=daysIn44(c),a=attStats44(c,all,sid),L=clog44(c).filter(l=>l.sid===sid),s=c.students.find(x=>x.id===sid);
 const part=L.filter(l=>isPos60(l)&&!l.ev).length,pos=L.filter(l=>isPos60(l)&&l.ev).length,neg=L.filter(l=>l.type==='neg').length;
 const H=(c.hw||[]).filter(h=>hwTargets44(c,h).includes(s)),hd=H.filter(h=>(h.st||{})[sid]==='done').length;
 return{ap:a.p,an:a.n,part,pos,neg,hd,hn:H.length,f:flags44(c,sid),st:stOf44(c,today(),sid)}}
let sv61=localStorage.getItem('lawh.sv62')||'list';
const bar61=(x,n)=>`<i class="br61"><i style="width:${n?Math.round(x/n*100):0}%"></i></i>`;
function rows61(t){return `<span class="a"><em>${ic('check',15)} الحضور</em><b>${t.ap}<small> من ${t.an}</small></b>${bar61(t.ap,t.an)}</span>
 <span class="p"><em>${ic('star',15)} المشاركة</em><b>${t.part}<small> مرة</small></b></span>
 <span class="g"><em>${ic('thumbs',15)} إيجابية</em><b>${t.pos}</b></span>
 <span class="r"><em>${ic('thumbs',15)} سلبية</em><b>${t.neg}</b></span>
 <span class="h"><em>${ic('pencil',15)} الواجبات المسلّمة</em><b>${t.hd}<small> من ${t.hn}</small></b>${bar61(t.hd,t.hn)}</span>`}
{const _s=stuHTML44;stuHTML44=function(c){const h=_s(c);if(CP.bulk||(CP.stu&&c.students.find(s=>s.id===CP.stu)))return h;
 const i=h.indexOf('<div class="sl44" role="list">');if(i<0)return h;
 const q=CP.q.stu||{s:'',o:'name',f:'all'},k=today(),qs=N43?N43(q.s):q.s;q.f='all';
 let L=c.students.map((s,i)=>({s,i,st:stOf44(c,k,s.id),f:flags44(c,s.id)}));
 if(qs)L=L.filter(x=>(N43?N43(x.s.name):x.s.name).includes(qs));
 if(q.f==='flag')L=L.filter(x=>x.f.length);else if(q.f!=='all')L=L.filter(x=>(x.st||'none')===q.f);
 if(q.o==='name')L.sort((a,b)=>a.s.name.localeCompare(b.s.name,'ar'));else if(q.o==='seat'){const ix={};Object.entries(seatsOf(c).map).forEach(([i,id])=>ix[id]=+i);L.sort((a,b)=>(ix[a.s.id]??999)-(ix[b.s.id]??999))}
 const head=h.slice(0,i).replace(/<div class="fc44">[\s\S]*?<\/div>/,'').replace('<button class="bt44 ','<div class="vw61" role="group" aria-label="طريقة العرض"><button class="'+(sv61==='card'?'on':'')+'" data-sv61="card">'+ic('groups',16)+' بطاقات</button><button class="'+(sv61==='list'?'on':'')+'" data-sv61="list">'+ic('lessons',16)+' جدول</button><button class="'+(sv61==='seat'?'on':'')+'" data-sv61="seat">'+ic('seats',16)+' المقاعد</button></div><button class="bt44 ');
 const face=x=>`<span class="fc" style="--av:${avc(x.s.id)}">${faceOf(x.s.id)}</span>`,chip=x=>x.st?chip44(ST44[x.st]):'<span class="ck44 mut">لم يُسجَّل</span>';
 if(sv61==='seat')return head+`<div class="seatv seat65">${seatsTabHTML(c)}</div>`;
 if(sv61==='card')return head+`<div class="cg61" role="list">${L.map(x=>{const t=stat61(c,x.s.id);return `<article role="listitem" class="cd61"><button class="ct61" data-a="file" data-v="${x.s.id}" aria-label="ملف ${esc(x.s.name)}">${face(x)}<b>${esc(x.s.name)}</b><small>رقم ${x.s.num||x.i+1}</small>${chip(x)}${x.f.length?`<span class="fg44" title="${esc(x.f.map(f=>f[1]).join('، '))}">${ic('alert',13)} ${x.f.length}</span>`:''}</button>
  <div class="st61">${rows61(t)}</div>
  <footer><button class="bt44 sm gh" data-ev60o="${x.s.id}">${ic('plus',15)} تقييم</button><button class="bt44 sm gh" data-a="q1" data-v="part" data-s="${x.s.id}">${ic('star',15)} مشاركة</button><button class="bt44 sm pri" data-a="file" data-v="${x.s.id}">تفاصيل</button></footer></article>`}).join('')}</div>`;
 const n=x=>`<td class="n"><b>${x}</b></td>`,of=(x,y,k)=>`<td class="o ${k}"><b>${x}</b><small> من ${y}</small>${bar61(x,y)}</td>`;
 return head+`<div class="tw61"><table class="tb61"><thead><tr><th>الطالب</th><th>اليوم</th><th class="a">الحضور</th><th class="p">المشاركة</th><th class="g">إيجابية</th><th class="r">سلبية</th><th class="h">الواجبات المسلّمة</th><th></th></tr></thead><tbody>${L.map(x=>{const t=stat61(c,x.s.id);return `<tr><th scope="row"><button class="nm61" data-a="file" data-v="${x.s.id}">${face(x)}<span><b>${esc(x.s.name)}</b><small>رقم ${x.s.num||x.i+1}${t.f.length?` · <i class="fw61">${ic('alert',12)} ${t.f.length}</i>`:''}</small></span></button></th><td>${chip(x)}</td>${of(t.ap,t.an,'a')}<td class="n p${t.part?'':' z'}"><b>${t.part}</b></td><td class="n g${t.pos?'':' z'}"><b>${t.pos}</b></td><td class="n r${t.neg?'':' z'}"><b>${t.neg}</b></td>${of(t.hd,t.hn,'h')}<td class="ac61"><button class="bt44 sm gh" data-ev60o="${x.s.id}" aria-label="إضافة تقييم لـ ${esc(x.s.name)}">${ic('plus',15)}</button><button class="bt44 sm gh" data-a="q1" data-v="part" data-s="${x.s.id}" aria-label="مشاركة لـ ${esc(x.s.name)}">${ic('star',15)}</button><button class="bt44 sm pri dt61" data-a="file" data-v="${x.s.id}">تفاصيل ${ic('chev',14)}</button></td></tr>`}).join('')}</tbody></table></div>`}}
document.addEventListener('click',e=>{const b=e.target.closest('[data-sv61],[data-sx61]');if(!b||!b.closest('#cp44'))return;e.stopPropagation();const y=$('#cp44').scrollTop;
 if(b.dataset.sv61){sv61=b.dataset.sv61;localStorage.setItem('lawh.sv62',sv61)}else CP.x61=CP.x61===b.dataset.sx61?null:b.dataset.sx61;
 rtab44();$('#cp44').scrollTop=y},true);
/* ===== v62: students default to the table; attendance = «تسجيل اليوم» (one-column table, all present by default) + weekly register ===== */
ST44.exc[0]='مستأذن';
attHTML44=function(c){let v=CP.sub.att;if(v!=='wk')v='reg';const SB=[['reg','تسجيل اليوم'],['wk','التحضير الأسبوعي']];
 return `<nav class="sb44">${SB.map(([k,n])=>`<button class="${v===k?'on':''}" data-a="sub" data-v="${k}">${n}</button>`).join('')}</nav>`+(v==='wk'?attWeek58(c):attReg44(c))};
const CY62=['pres','abs','exc','late'];
attReg44=function(c){const k=CP.day||today(),K=k+':'+c.id,tk=taken44(c,k);
 if(!CP.draft||CP.draft.k!==K){CP.draft={k:K,m:{},n:{}};c.students.forEach(s=>CP.draft.m[s.id]=stOf44(c,k,s.id)||'pres');CP.draft.n={...(((S.attN44||{})[K])||{})};CP.draft.dirty=!tk}
 const D=CP.draft,cnt={pres:0,abs:0,late:0,exc:0};c.students.forEach(s=>cnt[D.m[s.id]]++);
 const L=c.students.map((s,i)=>({s,i})).sort((a,b)=>a.s.name.localeCompare(b.s.name,'ar'));
 return `<div class="tb44 rg62"><label class="dt44">${ic('cal',18)}<input type="date" data-i="attday" value="${isoOf44(k)}" max="${isoOf44(today())}" aria-label="تاريخ السجل"></label>
 <div class="cn62"><span class="ok"><b>${cnt.pres}</b>حاضر</span><span class="bad"><b>${cnt.abs}</b>غائب</span><span class="info"><b>${cnt.exc}</b>مستأذن</span><span class="warn"><b>${cnt.late}</b>متأخر</span></div>
 <button class="bt44" data-a="allp">${ic('check',17)}<span>الكل حاضر</span></button></div>
 <div class="tw61"><table class="tb61 tr62"><thead><tr><th>الطالب</th><th>الحالة</th><th>ملاحظة</th></tr></thead><tbody>${L.map(({s,i})=>{const v=D.m[s.id];return `<tr class="${v}"><th scope="row"><button class="nm61 cy62" data-cy62="${s.id}" aria-label="${esc(s.name)}: ${ST44[v][0]}، المس للتغيير"><span class="fc" style="--av:${avc(s.id)}">${faceOf(s.id)}</span><span><b>${esc(s.name)}</b><small>رقم ${s.num||i+1}</small></span></button></th>
  <td><button class="st62 ${v}" data-cy62="${s.id}">${ST44[v][0]}</button></td><td class="nt62">${v!=='pres'?`<input class="an44" data-i="attn" data-s="${s.id}" value="${esc(D.n[s.id]||'')}" placeholder="سبب الغياب أو الاستئذان">`:''}</td></tr>`}).join('')}</tbody></table></div>
 <p class="hn58">الكل حاضر افتراضيًا. المس اسم الطالب: غائب ← مستأذن ← متأخر ← حاضر.</p>
 <div class="sv44b${D.dirty?' dirty':''}"><span>${D.dirty?(tk?'لديك تعديلات لم تُعتمد':'السجل لم يُعتمد بعد: الافتراضي حاضر حتى تعتمد'):`اعتُمد سجل ${fdt44(k)}${(S.attT44||{})[K]?' الساعة '+ftm44(S.attT44[K]):''}`}</span><button class="bt44 pri" data-a="attsave" ${D.dirty?'':'disabled'}>${ic('check',17)}<span>اعتماد السجل</span></button></div>`};
document.addEventListener('click',e=>{const b=e.target.closest('[data-cy62]');if(!b||!b.closest('#cp44')||!CP.draft)return;e.stopPropagation();const id=b.dataset.cy62,v=CP.draft.m[id]||'pres';
 CP.draft.m[id]=CY62[(CY62.indexOf(v)+1)%4];CP.draft.dirty=true;const y=$('#cp44').scrollTop;rtab44();$('#cp44').scrollTop=y},true);
/* ===== v63: «المزيد» items no longer crash without lessons; class schedule editable inside the weekly register, with no clashes between the teacher's classes ===== */
{const _u=upcoming;upcoming=function(){return _u.apply(this,arguments).map(x=>x&&!x.l?{...x,l:FREEL}:x)}}
function busy63(c,d,p){return S.classes.find(o=>o.id!==c.id&&((o.sched||{})[d]||[]).includes(p))}
function grid63(c,attr){c.sched=c.sched||{};const B=bells(),days=[0,1,2,3,4];
 return `<table class="g59 g63"><thead><tr><th></th>${days.map(d=>`<th>${DAYS[d]}</th>`).join('')}</tr></thead><tbody>${B.map((t,p)=>`<tr><th><b>${ORD58[p]||p+1}</b><small>${tfmt(t)}</small></th>${days.map(d=>{const on=(c.sched[d]||[]).includes(p),o=on?null:busy63(c,d,p);
  return `<td>${o?`<button class="bz63" disabled title="محجوزة لـ ${esc(o.name)}"><small>${esc(o.name)}</small></button>`:`<button class="${on?'on':''}" ${attr}="${d}:${p}" aria-pressed="${on}" aria-label="${DAYS[d]} الحصة ${p+1}">${on?ic('check',18):''}</button>`}</td>`}).join('')}</tr>`).join('')}</tbody></table>`}
function tog63(c,d,p){c.sched=c.sched||{};const a=(c.sched[d]||[]).slice(),i=a.indexOf(p);if(i>=0)a.splice(i,1);else{const o=busy63(c,d,p);if(o)return toast(`هذه الحصة محجوزة لفصل ${o.name}`);a.push(p);a.sort((x,y)=>x-y)}c.sched[d]=a;saveS()}
sched59=function(){const c=C44();if(!c)return;c.sched=c.sched||{};const n=[0,1,2,3,4].reduce((a,d)=>a+((c.sched[d]||[]).length),0);
 SCH59.innerHTML=`<div class="sc59" role="dialog" aria-label="جدول حصص الفصل"><header><div><small>${esc(c.name)}${c.subject?' · '+esc(c.subject):''}</small><h3>جدول حصص الفصل</h3></div><b class="n59">${n} حصص أسبوعيًا</b><button class="x59" data-sch59x aria-label="إغلاق">${ic('x55',20)}</button></header>
 <p>المس الخانة لإضافة الحصة أو إزالتها. الخانات الرمادية محجوزة لفصل آخر من فصولك.</p><div class="gw59">${grid63(c,'data-sch59')}</div><div class="ft59"><button class="bt44 pri" data-sch59x>تم</button></div></div>`;SCH59.hidden=false};
SCH59.addEventListener('click',e=>{const b=e.target.closest('[data-sch59]');if(!b)return;e.stopImmediatePropagation();const c=C44(),[d,p]=b.dataset.sch59.split(':').map(Number);tog63(c,d,p);sched59()},true);
document.addEventListener('click',e=>{const b=e.target.closest('[data-sch63]');if(!b||!b.closest('#cp44'))return;e.stopPropagation();const c=C44(),[d,p]=b.dataset.sch63.split(':').map(Number);tog63(c,d,p);const y=$('#cp44').scrollTop;rtab44();$('#cp44').scrollTop=y},true);
/* board and old class pages follow the core identity: one teal colour instead of a colour per subject */
{const _c=ccOf;ccOf=function(c){return '#0F8A94'}}
/* ===== v64: «إعدادات الفصل» holds the class data and the period table; full-screen board with floating tools; long-press «تحضير» lists today's attendance ===== */
sched59=function(){const c=C44();if(!c)return;c.sched=c.sched||{};const n=[0,1,2,3,4].reduce((a,d)=>a+((c.sched[d]||[]).length),0),f=SCH59.querySelector('form.mf64'),keep=f?Object.fromEntries(new FormData(f)):null;
 const v=k=>esc(keep?keep[k]||'':k==='subject'?c.subject||'':k==='stage'?c.stage||stageOf44(c):c.term||S.settings.term44||'');
 SCH59.innerHTML=`<div class="sc59 st64" role="dialog" aria-label="إعدادات الفصل"><header><div><small>${esc(c.name)}${c.subject?' · '+esc(c.subject):''}</small><h3>إعدادات الفصل</h3></div><button class="x59" data-sch59x aria-label="إغلاق">${ic('x55',20)}</button></header>
 <section class="sx64"><h4>${ic('cal',18)} جدول الحصص <b class="n59">${n} حصص أسبوعيًا</b></h4><p>ضع علامة ✓ على حصص هذا الفصل في كل يوم. الخانات الرمادية محجوزة لفصل آخر من فصولك.</p><div class="gw59">${grid63(c,'data-sch59')}</div></section>
 <section class="sx64"><h4>${ic('pencil',18)} بيانات الفصل</h4><form class="mf64"><label>المادة الدراسية<input name="subject" value="${v('subject')}" placeholder="مثال: الرياضيات"></label><label>المرحلة والصف<input name="stage" value="${v('stage')}" placeholder="مثال: الصف الأول المتوسط"></label><label>الفصل الدراسي<input name="term" value="${v('term')}" placeholder="مثال: الفصل الدراسي الثاني 1447هـ"></label></form></section>
 <div class="ft59"><button class="bt44 pri" data-sch59x data-save64>حفظ</button></div></div>`;SCH59.hidden=false};
SCH59.addEventListener('click',e=>{if(!e.target.closest('[data-save64]'))return;const c=C44(),f=SCH59.querySelector('form.mf64');if(!c||!f)return;const fd=new FormData(f);
 c.subject=(fd.get('subject')||'').trim();c.stage=(fd.get('stage')||'').trim();const t=(fd.get('term')||'').trim();if(t!==(S.settings.term44||''))c.term=t;sv44();toast('حُفظت إعدادات الفصل');setTimeout(()=>{try{renderCP44()}catch(_){}},0)},true);
/* menu: one «إعدادات الفصل» entry instead of the separate table and data entries */
{const _r=renderCP44;renderCP44=function(){const r=_r.apply(this,arguments);const m=document.querySelector('#mr44');if(m&&!m.querySelector('[data-set64]')){m.querySelectorAll('[data-sch59o],[data-a="meta"]').forEach(x=>x.remove());m.insertAdjacentHTML('beforeend',`<button data-sch59o data-set64>${ic('gear54',18)}<b>إعدادات الفصل</b></button>`)}
 document.querySelectorAll('#cp44 .sb59 span').forEach(x=>x.textContent='إعدادات الفصل');return r}}
/* board: full screen, tools float over it */
{const _l=lay26;lay26=function(){_l.apply(this,arguments);const R=document.documentElement.style;R.setProperty('--wb','0px');R.setProperty('--tbh0',getComputedStyle(document.documentElement).getPropertyValue('--tbh'));try{size()}catch(_){}}}
/* long-press «الطلاب» (top bar) shows today's attendance at a glance (v89: moved from «الحضور» in the students strip) */
const AT64=document.createElement('div');AT64.id='at64';AT64.hidden=true;document.body.appendChild(AT64);
function mk64(c,k){S.mk64=S.mk64||{};return S.mk64[k+':'+c.id]=S.mk64[k+':'+c.id]||[]}
function att64(){const c=cls(),k=today();if(!c||!c.students||!c.students.length)return toast('لا يوجد طلاب في هذا الفصل');const tk=taken44(c,k),M=mk64(c,k);
 const L=c.students.slice().sort((a,b)=>a.name.localeCompare(b.name,'ar')),done=L.filter(s=>tk||M.includes(s.id)),wait=L.filter(s=>!(tk||M.includes(s.id)));
 const cnt={pres:0,abs:0,exc:0,late:0};done.forEach(s=>cnt[stOf44(c,k,s.id)||'pres']++);
 const row=s=>{const v=(tk||M.includes(s.id))?(stOf44(c,k,s.id)||'pres'):null;return `<button class="r64 ${v||'no'}" data-at64="${s.id}"><span class="fc" style="--av:${avc(s.id)}">${faceOf(s.id)}</span><b>${esc(s.name)}</b><i>${v?ST44[v][0]:'لم يُحضَّر'}</i></button>`};
 AT64.innerHTML=`<div class="sc59 at64" role="dialog" aria-label="تحضير اليوم"><header><div><small>${esc(c.name)} · ${hd(new Date(),{weekday:'long',day:'numeric',month:'long'})}</small><h3>تحضير اليوم</h3></div><button class="x59" data-at64x aria-label="إغلاق">${ic('x55',20)}</button></header>
 <div class="cn62 c64"><span class="ok"><b>${cnt.pres}</b>حاضر</span><span class="bad"><b>${cnt.abs}</b>غائب</span><span class="info"><b>${cnt.exc}</b>مستأذن</span><span class="warn"><b>${cnt.late}</b>متأخر</span><span class="mut"><b>${wait.length}</b>لم يُحضَّر</span></div>
 ${wait.length?`<h4 class="h64 w">لم يُحضَّروا بعد <b>${wait.length}</b></h4><div class="l64">${wait.map(row).join('')}</div>`:''}
 <h4 class="h64">تم تحضيرهم <b>${done.length}</b></h4>${done.length?`<div class="l64">${done.map(row).join('')}</div>`:'<p class="em60">لم يُحضَّر أحد بعد.</p>'}
 <p class="hn58">المس الطالب لتغيير حالته: حاضر ← غائب ← مستأذن ← متأخر.</p>
 <div class="ft59">${wait.length?`<button class="bt44 pri" data-at64all>${ic('check',17)} البقية حاضرون واعتماد التحضير</button>`:''}<button class="bt44 gh" data-at64x>إغلاق</button></div></div>`;AT64.hidden=false}
AT64.addEventListener('click',e=>{if(e.target===AT64||e.target.closest('[data-at64x]')){AT64.hidden=true;return}const c=cls(),k=today();
 if(e.target.closest('[data-at64all]')){markAttDay44(c,k);saveS();try{renderRail()}catch(_){}toast('اعتُمد تحضير اليوم');return att64()}
 const b=e.target.closest('[data-at64]');if(!b)return;const id=b.dataset.at64,M=mk64(c,k),was=taken44(c,k)||M.includes(id),cur=was?(stOf44(c,k,id)||'pres'):null;
 if(!M.includes(id))M.push(id);setSt44(c,k,id,cur?CY62[(CY62.indexOf(cur)+1)%4]:'pres');saveS();try{renderRail()}catch(_){}att64()});
{let t64=0,fired64=false;
 document.addEventListener('pointerdown',e=>{const b=e.target.closest('#stu31');if(!b)return;fired64=false;clearTimeout(t64);t64=setTimeout(()=>{fired64=true;att64()},550)},true);
 ['pointerup','pointercancel','pointerleave'].forEach(n=>document.addEventListener(n,()=>clearTimeout(t64),true));
 document.addEventListener('click',e=>{if(fired64&&e.target.closest('#stu31')){fired64=false;e.stopPropagation();e.preventDefault()}},true);
 document.addEventListener('contextmenu',e=>{if(e.target.closest('#stu31'))e.preventDefault()},true)}
/* ===== v65: seats view in the students tab (classroom with desks); every period starts with «من الحاضر اليوم؟» ===== */
document.addEventListener('click',e=>{const b=e.target.closest('#cp44 .seat65 [data-sid2]');if(!b||cSeatEdit)return;e.stopPropagation();e.preventDefault();CP.tab='stu';CP.stu=b.dataset.sid2;CP.ssec='info';CP.bulk=false;renderCP44();$('#cp44').scrollTop=0},true);
document.addEventListener('click',e=>{if(!cSeatEdit&&e.target.closest('#cp44 .seat65 .desk.empty')){e.stopPropagation();e.preventDefault()}},true);
{const _s=startPeriod;startPeriod=function(cid){const r=_s.apply(this,arguments),c=S.classes.find(x=>x.id===cid);
 Promise.resolve(r).then(()=>{try{if(c&&c.students.length&&$('#attF').hidden)attFull()}catch(_){}});return r}}
/* ===== v66: pages opened from «المزيد» show only their content (no second set of class tabs) ===== */
{const _r=renderCP44;renderCP44=function(){const r=_r.apply(this,arguments);const m=document.querySelector('#mr44');if(m&&!m.dataset.m66){m.dataset.m66=1;
 m.querySelectorAll('[data-a="old"][data-v="arch"]').forEach(x=>x.remove());
 const L=m.querySelector('[data-a="old"][data-v="lessons"] b');if(L)L.textContent='الدروس وخطة الوحدة والأرشيف';
 const T=m.querySelector('[data-a="old"][data-v="seats"] b');if(T)T.textContent='ترتيب المقاعد'}return r}}
{const _rc=renderClassv;renderClassv=function(){_rc.apply(this,arguments);const sw=$('#classv .sw');if(!sw)return;sw.classList.toggle('old66',!!CP.old);if(!CP.old)return;
 const ttl={lessons:'الدروس وخطة الوحدة',arch:'أرشيف الدروس',seats:'ترتيب المقاعد',stu:'ترتيب المقاعد'}[ctab]||'';sw.dataset.t66=ctab;
 const bk=sw.querySelector('.bk44c');if(bk&&!bk.querySelector('h2')&&ttl)bk.insertAdjacentHTML('beforeend',`<h2 class="t66">${ttl}</h2>`)}}
document.addEventListener('click',e=>{if(e.target.closest('[data-a="old"][data-v="seats"]')){cSeatEdit=true;cSeatPick=null}},true);
document.addEventListener('click',e=>{const b=e.target.closest('#classv .sw.old66 [data-sid2]');if(!b||cSeatEdit)return;e.stopPropagation();e.preventDefault();const id=b.dataset.sid2;CP.old=false;openCP44(cvId,{keep:1});CP.tab='stu';CP.stu=id;CP.ssec='info';renderCP44()},true);
/* ===== v67: seats arranged inside the students tab; «الدروس» is a class tab; «المزيد» holds only «إعدادات الفصل» (the period table) ===== */
document.addEventListener('click',e=>{const b=e.target.closest('#cp44 .seat65 .desk,#cp44 .seat65 [data-cs],#cp44 .seat65 [data-cun]');if(!b)return;const d=b.dataset;
 if(!d.cs&&!d.cun&&!cSeatEdit)return;e.stopPropagation();e.preventDefault();const c=C44(),st=seatsOf(c),y=$('#cp44').scrollTop,re=()=>{rtab44();$('#cp44').scrollTop=y};
 if(d.cs){const k=d.cs;if(k==='edit'){cSeatEdit=!cSeatEdit;cSeatPick=null}
  else if(k==='abc'||k==='rnd'){const L=k==='abc'?[...c.students].sort((a,b)=>a.name.localeCompare(b.name,'ar')):[...c.students].sort(()=>Math.random()-.5);st.map={};while(st.cols*st.rows<L.length)st.rows++;L.forEach((s,i)=>st.map[i]=s.id);saveS()}
  else{const kk=k[0],o=k[1]==='+'?1:-1,old={...st.map},oc=st.cols;if(kk==='c')st.cols=Math.max(2,Math.min(10,st.cols+o));else st.rows=Math.max(1,Math.min(10,st.rows+o));st.map={};for(const [i,sid] of Object.entries(old)){const r=Math.floor(i/oc),cc=i%oc;if(cc<st.cols&&r<st.rows)st.map[r*st.cols+cc]=sid}saveS()}
  return re()}
 if(d.cun){cSeatPick=cSeatPick==='u:'+d.cun?null:'u:'+d.cun;return re()}
 if(d.seat!==undefined){const i=+d.seat;if(cSeatPick===null){cSeatPick=i;return re()}
  if(typeof cSeatPick==='string'){const sid=cSeatPick.slice(2);for(const k in st.map)if(st.map[k]===sid)delete st.map[k];st.map[i]=sid}
  else{const a=st.map[cSeatPick],z=st.map[i];if(a)st.map[i]=a;else delete st.map[i];if(z)st.map[cSeatPick]=z;else delete st.map[cSeatPick]}
  cSeatPick=null;saveS();re()}},true);
/* «الدروس» tab: the lessons page drawn inside the class page; taps are passed to the same lessons logic */
if(!TABS44.find(t=>t[0]==='ls'))TABS44.splice(1,0,['ls','الدروس','book']);
function ls67(c){cvId=c.id;cvMode='full';if(!['lessons','arch'].includes(ctab))ctab='lessons';CP.old=true;try{renderClassv()}catch(e){console.error(e)}const sw=$('#classv .sw');CP.old=false;return `<div class="ls67">${sw?sw.innerHTML:''}</div>`}
{const _t=tab44;tab44=function(c){if(CP.tab==='ls')return ls67(c);return _t(c)}}
document.addEventListener('click',e=>{const box=e.target.closest('#cp44 .ls67');if(!box)return;const t=e.target;if(t===box)return;
 const path=[];for(let n=t;n&&n!==box;n=n.parentElement)path.unshift([...n.parentElement.children].indexOf(n));
 e.stopPropagation();e.preventDefault();const c=C44();ls67(c);let el=$('#classv .sw');for(const i of path){el=el&&el.children[i]}if(!el)return;CP.old=true;
 const bt=el.closest&&el.closest('button');if(bt&&/درس جديد|تعديل الدرس|تعديل/.test(bt.innerText||''))lsN67=Date.now();el.click();CP.old=false;setTimeout(()=>{if(CP.tab==='ls'&&!$('#cp44').hidden){const y=$('#cp44').scrollTop;rtab44();$('#cp44').scrollTop=y}},30)},true);
/* «المزيد»: only «إعدادات الفصل» */
{const _r=renderCP44;renderCP44=function(){const r=_r.apply(this,arguments);const m=document.querySelector('#mr44');if(m)m.querySelectorAll('button:not([data-set64])').forEach(x=>x.remove());return r}}
/* settings: the period table only */
{const _s=sched59;sched59=function(){_s();SCH59.querySelectorAll('.sx64').forEach((x,i)=>{if(i>0)x.remove()})}}
let lsN67=0;
{const _ob=openBoard;openBoard=function(){if(lsN67&&Date.now()-lsN67<10*60e3&&CP.tab==='ls'&&!$('#cp44').hidden){lsN67=0;const y=$('#cp44').scrollTop;rtab44();$('#cp44').scrollTop=y;toast('حُفظ الدرس');return Promise.resolve()}return _ob.apply(this,arguments)}}
