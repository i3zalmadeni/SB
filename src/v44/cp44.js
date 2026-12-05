/* =====================================================================
   v44 — صفحة الفصل الدراسي: مساحة عمل المعلم اليومية (#cp44)
   six tabs, real data only (S.classes, S.att/late, LOG, c.hw, c.assess/grades)
   ===================================================================== */
const pk44=k=>{const [y,m,d]=String(k).split('-').map(Number);return new Date(y,m-1,d,12)};
const fdt44=k=>{try{return new Intl.DateTimeFormat('ar-SA-u-nu-latn',{weekday:'short',day:'numeric',month:'short'}).format(typeof k==='string'?pk44(k):k)}catch(_){return k}};
const ftm44=t=>{try{return new Intl.DateTimeFormat('ar-SA-u-nu-latn',{hour:'numeric',minute:'2-digit'}).format(new Date(t))}catch(_){return ''}};
const pct44=x=>Math.round(x*100)+'%';
const isoOf44=k=>{const d=pk44(k);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const keyOfIso44=v=>{if(!v)return '';const [y,m,d]=v.split('-').map(Number);return y+'-'+m+'-'+d};
let CP={cid:null,tab:'ov',from:null,sum:null,sub:{},q:{},sel:new Set(),stu:null,ssec:'info',day:null,month:null,draft:null,hw:null,as:null,sh:null,bulk:false};
const C44=()=>S.classes.find(c=>c.id===CP.cid)||S.classes[0];
const nm44=(c,id)=>{const s=c.students.find(x=>x.id===id);return s?s.name:'طالب'};
function sv44(){saveS();const e=$('#sv44');if(e){e.textContent='حُفظ '+ftm44(Date.now());e.classList.remove('pl');void e.offsetWidth;e.classList.add('pl')}}
function act44(c,k,txt){S.act44=S.act44||[];S.act44.push({t:Date.now(),c:c.id,k,txt});if(S.act44.length>400)S.act44=S.act44.slice(-400)}
/* ---------- attendance helpers (absent list keeps excused too, so the rest of the app still counts them out) ---------- */
const taken44=(c,k)=>((S.attDays||{})[c.id]||[]).includes(k);
function stOf44(c,k,sid){const K=k+':'+c.id;if(((S.exc44||{})[K]||[]).includes(sid))return 'exc';if((S.att[K]||[]).includes(sid))return 'abs';if(((S.late||{})[K]||[]).includes(sid))return 'late';return taken44(c,k)?'pres':null}
function setSt44(c,k,sid,v){const K=k+':'+c.id;S.exc44=S.exc44||{};S.late=S.late||{};
 S.att[K]=(S.att[K]||[]).filter(x=>x!==sid);S.late[K]=(S.late[K]||[]).filter(x=>x!==sid);S.exc44[K]=(S.exc44[K]||[]).filter(x=>x!==sid);
 if(v==='abs'||v==='exc')S.att[K].push(sid);if(v==='exc')S.exc44[K].push(sid);if(v==='late')S.late[K].push(sid)}
const ST44={pres:['حاضر','ok'],abs:['غائب','bad'],late:['متأخر','warn'],exc:['معتذر','info']};
function attStats44(c,days,sid){let p=0,a=0,l=0,e=0;for(const k of days){for(const s of sid?[{id:sid}]:c.students){const v=stOf44(c,k,s.id);if(v==='pres')p++;else if(v==='abs')a++;else if(v==='late'){l++;p++}else if(v==='exc')e++}}const n=p+a+e;return{p,a,l,e,n,rate:n?p/n:null}}
const daysIn44=(c,from)=>((S.attDays||{})[c.id]||[]).filter(k=>!from||pk44(k)>=from).sort((x,y)=>pk44(x)-pk44(y));
/* ---------- behaviour / participation ---------- */
const clog44=c=>LOG.filter(l=>l.classId===c.id);
const isPart44=l=>l.type==='pos'||l.type==='ex';
const isBeh44=l=>l.type==='neg'||l.type==='note';
const lt44=id=>{const l=S.lessons.find(x=>x.id===id);return l?l.title:''};
/* ---------- homework ---------- */
const HWS44={'':['لم يُرصد','mut'],sub:['تم التسليم','info'],part:['يحتاج مراجعة','warn'],done:['مكتمل','ok'],miss:['لم ينجز','bad'],abs:['غائب','mut']};
const hwTitle44=h=>h.title||lt44(h.lessonId)||'واجب';
const hwTargets44=(c,h)=>h.to&&h.to.length?c.students.filter(s=>h.to.includes(s.id)):c.students;
function hwGroup44(h){const t=pk44(today()),g=pk44(h.given||today()),d=h.due?pk44(h.due):null;
 if(g>t)return 'next';if(h.rev)return 'end';if(d&&d<t)return 'fix';if(!d&&g<t)return 'fix';return 'now'}
function hwCount44(c,h){const T=hwTargets44(c,h),st=h.st||{};let done=0,miss=0,part=0,sub=0;T.forEach(s=>{const v=st[s.id];if(v==='done')done++;else if(v==='miss')miss++;else if(v==='part')part++;else if(v==='sub')sub++});return{n:T.length,done,miss,part,sub,open:T.length-done}}
/* ---------- assessments ---------- */
const AST44=['اختبار قصير','تقويم تكويني','اختبار شهري','مشروع','أداء عملي','شفهي','ملف إنجاز'];
const asTargets44=(c,a)=>a.to&&a.to.length?c.students.filter(s=>a.to.includes(s.id)):c.students;
const gOf44=(c,a,sid)=>{const g=((c.grades||{})[a.id]||{})[sid];return g===undefined||g===null||g===''?null:+g};
function asInfo44(c,a){const T=asTargets44(c,a),gs=T.map(s=>gOf44(c,a,s.id)).filter(v=>v!==null);return{n:T.length,g:gs.length,avg:gs.length?gs.reduce((x,y)=>x+y,0)/gs.length/(a.max||1):null}}
function asGroup44(c,a){if(a.draft)return 'draft';const i=asInfo44(c,a),t=pk44(today()),d=a.date?pk44(a.date):null;
 if(d&&d>t)return 'next';if(i.g>=i.n&&i.n)return 'end';if(d&&+d===+t)return 'now';if(i.g>0||!d)return i.g?'fix':'now';return 'fix'}
const lvl44=r=>r===null?null:r>=.9?['متقدم','ok']:r>=.75?['متمكن','info']:r>=.6?['قريب من التمكن','warn']:['يحتاج دعمًا','bad'];
function stuAvg44(c,sid){let s=0,m=0;(c.assess||[]).forEach(a=>{if(a.draft)return;const g=gOf44(c,a,sid);if(g!==null){s+=g;m+=+a.max||0}});return m?s/m:null}
/* ---------- follow-up flags (teacher only) ---------- */
function flags44(c,sid){const f=[],d30=new Date();d30.setDate(d30.getDate()-30);const a=attStats44(c,daysIn44(c,d30),sid);
 if(a.a>=3)f.push(['att',`غاب ${a.a} مرات خلال 30 يومًا`]);
 const ob=clog44(c).filter(l=>l.sid===sid&&isBeh44(l)&&l.fs==='open');if(ob.length)f.push(['beh',`${ob.length} ملاحظة سلوكية بانتظار المتابعة`]);
 const mh=(c.hw||[]).filter(h=>h.rev&&(h.st||{})[sid]==='miss');if(mh.length)f.push(['hw',`لم ينجز ${mh.length} من الواجبات`]);
 const av=stuAvg44(c,sid);if(av!==null&&av<.6)f.push(['as',`متوسط التقويمات ${pct44(av)}`]);return f}
/* ---------- lesson of the class today (or the next one) ---------- */
function lessonFor44(c){const d=new Date();return lessonOn(c,d)||(nextUp(c,d)||{}).l||S.lessons[0]}
function stageOf44(c){if(c.stage)return c.stage;const n=c.name||'',O=['الأول','الثاني','الثالث','الرابع','الخامس','السادس'];const o=O.find(x=>n.includes(x));if(!o)return '';return 'الصف '+o+(n.includes('متوسط')?' المتوسط':n.includes('ثانوي')?' الثانوي':' الابتدائي')}
/* =====================================================================
   shell
   ===================================================================== */
document.body.insertAdjacentHTML('beforeend','<div id="cp44" hidden role="main" aria-label="صفحة الفصل"></div><div id="sh44" hidden role="dialog" aria-modal="true"></div><div id="dm44" hidden></div>');
const TABS44=[['ov','نظرة عامة','grid'],['stu','الطلاب','people'],['att','الحضور','check'],['pb','المشاركة والسلوك','star'],['hw','الواجبات','pencil'],['as','التقويم','chart']];
function openCP44(cid,o){o=o||{};const c=S.classes.find(x=>x.id===cid);if(!c)return;if(CP.cid!==cid){CP.sel=new Set();CP.stu=null;CP.hw=null;CP.as=null;CP.draft=null;CP.day=null;CP.q={}}
 CP.cid=cid;CP.from=o.board?'board':'home';if(o.tab)CP.tab=o.tab;else if(!o.keep)CP.tab='ov';if(o.sum)CP.sum=o.sum;
 S.cur.classId=c.id;saveS();$('#veil').hidden=true;try{closeEdges()}catch(_){}try{closePop()}catch(_){}
 for(const k of ['home','classv','attv'])if($('#'+k))$('#'+k).hidden=true;
 const P=$('#cp44');P.hidden=false;document.body.classList.add('cp44on');renderCP44();P.scrollTop=0}
function closeCP44(){$('#cp44').hidden=true;$('#sh44').hidden=true;$('#dm44').hidden=true;document.body.classList.remove('cp44on')}
function zoom44(){const k=(typeof K32==='function')?K32():1,P=$('#cp44'),Z=k>=.999?'':String(Math.max(.78,Math.min(1,k*1.12)));P.style.zoom=Z;$('#sh44').style.zoom=Z}
function renderCP44(){const c=C44(),P=$('#cp44');if(!c)return;const sj=subjOf(c),l=lessonFor44(c),fb=CP.from==='board';
 const G=dayGrid(),live=G.rows.find(r=>r.c&&r.c.id===c.id&&r.st==='now'),mine=G.rows.filter(r=>r.c&&r.c.id===c.id);
 const term=c.term||S.settings.term44||'';const stg=stageOf44(c);
 const cnt={stu:c.students.filter(s=>flags44(c,s.id).length).length,att:(mine.length&&!taken44(c,today()))?1:0,hw:(c.hw||[]).filter(h=>hwGroup44(h)==='fix').length,as:(c.assess||[]).filter(a=>!a.auto&&asGroup44(c,a)==='fix').length,pb:clog44(c).filter(l=>isBeh44(l)&&l.fs==='open').length};
 P.style.setProperty('--sj',ccOf(c));
 P.innerHTML=`<div class="cpw">
 <div class="cpt"><button class="bt44 gh" data-a="${fb?'toboard':'home'}">${ic(fb?'board':'home',18)}<span>${fb?'العودة إلى الصبورة':'الرئيسية'}</span></button>
  <div class="sw44"><button class="bt44 gh" data-a="clsw" aria-haspopup="listbox" aria-expanded="false">${ic('list',18)}<span>فصولي</span>${ic('chev',14)}</button><div class="swl44" id="swl44" hidden role="listbox">${S.classes.map(k=>`<button role="option" data-a="cls" data-v="${k.id}" class="${k.id===c.id?'on':''}" aria-selected="${k.id===c.id}"><i style="background:${ccOf(k)}"></i><b>${esc(k.name)}</b><small>${esc(k.subject||'')}${k.subject?' · ':''}${k.students.length} طالبًا</small></button>`).join('')}</div></div>
  <span class="sp"></span><span class="sv44" id="sv44" role="status">${ic('check',15)} محفوظ على الجهاز</span>
  <div class="sw44"><button class="bt44 gh" data-a="more" aria-haspopup="menu" aria-label="المزيد">${ic('dots',18)}<span>المزيد</span></button><div class="swl44 mr" id="mr44" hidden role="menu"><button data-a="old" data-v="lessons">${ic('cal',18)}<b>الدروس وخطة الوحدة</b></button><button data-a="old" data-v="arch">${ic('archive',18)}<b>أرشيف الدروس</b></button><button data-a="old" data-v="seats">${ic('seat',18)}<b>المقاعد</b></button><button data-a="old" data-v="setup">${ic('gear',18)}<b>إعداد الفصل والجدول والاستيراد من نور</b></button><button data-a="meta">${ic('pencil',18)}<b>بيانات الفصل: المادة والصف والفصل الدراسي</b></button></div></div></div>
 <header class="cph"><span class="sq" style="background:${ccOf(c)}"><svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${sj.i||''}</svg></span>
  <div class="tt"><h1>${esc(c.name.replace('/',' / '))}</h1><p>${c.subject?`<b>${esc(c.subject)}</b>`:`<button class="ln" data-a="meta">أضف المادة</button>`}<span>${c.students.length} طالبًا</span>${stg?`<span>${esc(stg)}</span>`:''}${term?`<span>${esc(term)}</span>`:`<button class="ln" data-a="meta">حدّد الفصل الدراسي</button>`}${live?'<span class="lv">الحصة جارية الآن</span>':''}</p></div>
  <button class="go44" data-a="${fb?'toboard':'board'}"><span class="i">${ic('board',24)}</span><span><b>${fb?'العودة إلى الصبورة':'الدخول إلى الصبورة'}</b><small>${fb?'الحصة مستمرة':'الدرس: '+esc(l?l.title:'')}</small></span></button></header>
 <nav class="cptb" role="tablist">${TABS44.map(([k,n,i])=>`<button role="tab" aria-selected="${CP.tab===k}" class="${CP.tab===k?'on':''}" data-a="tab" data-v="${k}">${ic(i,19)}<span>${n}</span>${cnt[k]?`<em title="يحتاج إجراء">${cnt[k]}</em>`:''}</button>`).join('')}</nav>
 <section class="cpb" id="cpb44">${tab44(c)}</section></div>`;
 zoom44()}
function tab44(c){try{return ({ov:ovHTML44,stu:stuHTML44,att:attHTML44,pb:pbHTML44,hw:hwHTML44,as:asHTML44})[CP.tab](c)}catch(e){console.error(e);return `<div class="emp44"><b>تعذّر عرض هذا القسم</b>${esc(String(e.message||e))}</div>`}}
function rtab44(){const b=$('#cpb44');if(!b)return renderCP44();const c=C44();const y=$('#cp44').scrollTop;b.innerHTML=tab44(c);
 $$('#cp44 .cptb button').forEach(x=>{});$('#cp44').scrollTop=y}
const card44=(t,body,act,cls)=>`<div class="cd44 ${cls||''}"><div class="ch">${t}${act?`<span class="ac">${act}</span>`:''}</div>${body}</div>`;
const chip44=([t,k])=>`<span class="ck44 ${k}">${t}</span>`;
const empty44=(t,s,btn)=>`<div class="emp44"><b>${t}</b>${s||''}${btn||''}</div>`;
/* =====================================================================
   1. نظرة عامة
   ===================================================================== */
function ovHTML44(c){const k=today(),tk=taken44(c,k),ab=S.att[k+':'+c.id]||[],ex=(S.exc44||{})[k+':'+c.id]||[],lt=(S.late||{})[k+':'+c.id]||[];
 const hwF=(c.hw||[]).filter(h=>['fix','now'].includes(hwGroup44(h))).length,asN=(c.assess||[]).filter(a=>!a.draft&&!a.auto&&['next','now'].includes(asGroup44(c,a))).length,pt=clog44(c).filter(l=>l.day===k&&isPart44(l)).length;
 const tiles=[[ 'people','إجمالي الطلاب',c.students.length,'','stu'],['check','الحضور اليوم',tk?(c.students.length-ab.length):'—',tk?`من ${c.students.length}`:'لم يُسجَّل بعد','att'],['alert','الغياب والتأخر',tk?`${ab.length} · ${lt.length}`:'—',tk?`غائب${ex.length?` (${ex.length} معتذر)`:''} · متأخر`:'','att'],['pencil','واجبات للمتابعة',hwF,'حالية أو تحتاج مراجعة','hw'],['chart','تقويمات قادمة',asN,'اليوم وما بعده','as'],['star','مشاركات اليوم',pt,'مسجلة اليوم','pb']];
 const sum=CP.sum&&CP.sum.cid===c.id?`<div class="sm44" role="status"><div><b>${ic('check',18)} انتهت الحصة وحُفظت: ${esc(CP.sum.lesson)}</b><span>حضر ${CP.sum.present} من ${CP.sum.total}</span><span>${CP.sum.part} مشاركة</span><span>${CP.sum.beh} ملاحظة سلوكية</span><span>${CP.sum.hw?'الواجب: '+esc(CP.sum.hw):'لم يُسند واجب'}</span><span>${CP.sum.pages} صفحات على الصبورة</span></div><button class="bt44 gh sm" data-a="sumx" aria-label="إخفاء الملخص">${ic('x',16)}</button></div>`:'';
 const G=dayGrid(),rows=G.rows.filter(r=>r.c),SS={done:['مكتملة','mut'],now:['جارية','ok'],next:['قادمة','info']};
 const per=rows.length?`<ol class="pr44">${rows.map(r=>`<li class="${r.st}${r.c.id===c.id?' me':''}"><span class="n">${ORD36&&ORD36[r.i]?ORD36[r.i]:'الحصة '+(r.i+1)}<small>${tfmt(r.t)}</small></span><span class="d"><b>${esc(r.c.subject||r.c.name)} · ${esc(r.c.name)}</b><small>${esc(r.l?r.l.title:'')}</small></span>${chip44(SS[r.st])}<span class="b"><button class="bt44 sm gh" data-a="plan" data-v="${r.l?r.l.id:''}" aria-label="خطة الدرس">${ic('book',16)}<span>الخطة</span></button>${r.st!=='done'?`<button class="bt44 sm ${r.st==='now'?'pri':''}" data-a="per" data-v="${r.c.id}" data-l="${r.l?r.l.id:''}">${ic('board',16)}<span>الصبورة</span></button>`:''}</span></li>`).join('')}</ol>`:empty44(G.off?'لا حصص اليوم':'لا حصص لك اليوم','',G.off?'':'');
 const todo=todo44(c);
 const acts=[['att','تسجيل الحضور','check'],['hwnew','إضافة واجب','pencil'],['asnew','إنشاء تقويم','chart'],['stu','عرض الطلاب','people'],['part','إضافة مشاركة','star'],['note','إضافة ملاحظة','chat']];
 const A=activity44(c).slice(0,7);
 return `${sum}<div class="tl44">${tiles.map(([i,t,v,s,go])=>`<button class="ti44" data-a="tab" data-v="${go}"><span class="i">${ic(i,18)}</span><span class="t">${t}</span><b>${v}</b><small>${s}</small></button>`).join('')}</div>
 <div class="ov44"><div class="col">${card44('حصص اليوم',per)}${card44('إجراءات سريعة',`<div class="qa44">${acts.map(([k,n,i])=>`<button data-a="q" data-v="${k}">${ic(i,22)}<span>${n}</span></button>`).join('')}</div>`)}</div>
 <div class="col w">${card44(`ما يحتاج إلى متابعة${todo.length?` <em class="ct">${todo.length}</em>`:''}`,todo.length?`<ul class="td44">${todo.map(t=>`<li><button data-a="${t.a}" data-v="${t.v||''}" data-w="${t.w||''}"><span class="dt ${t.k}"></span><span class="x"><b>${t.t}</b><small>${t.s||''}</small></span>${ic('chev',16)}</button></li>`).join('')}</ul>`:empty44('لا شيء ينتظرك في هذا الفصل','كل السجلات محدّثة.'))}
 ${card44('آخر نشاط في الفصل',A.length?`<ul class="ac44">${A.map(x=>`<li><span class="i ${x.k}">${ic(x.i,15)}</span><span>${x.txt}</span><time>${x.when}</time></li>`).join('')}</ul>`:empty44('لا نشاط مسجل بعد','سيظهر هنا ما تسجله من حضور ومشاركات وواجبات وتقويمات.'))}</div></div>`}
function todo44(c){const out=[],k=today(),G=dayGrid(),mine=G.rows.filter(r=>r.c&&r.c.id===c.id);
 if(mine.length&&!taken44(c,k))out.push({k:'warn',t:'لم يُسجَّل حضور اليوم',s:`${c.students.length} طالبًا بانتظار التسجيل`,a:'tab',v:'att'});
 (c.hw||[]).forEach(h=>{const g=hwGroup44(h),n=hwCount44(c,h);if(g==='fix')out.push({k:'warn',t:`مراجعة تسليم «${esc(hwTitle44(h))}»`,s:`انتهى موعده ${h.due?fdt44(h.due):''} · ${n.done} من ${n.n} مكتمل`,a:'hwo',v:h.id});
  else if(g==='end'&&n.miss&&pk44(h.rev)>=new Date(Date.now()-14*864e5))out.push({k:'bad',t:`${n.miss} لم ينجزوا «${esc(hwTitle44(h))}»`,s:'تابعهم أو سجّل ملاحظة',a:'hwo',v:h.id})});
 (c.assess||[]).forEach(a=>{if(a.auto)return;const g=asGroup44(c,a),i=asInfo44(c,a);if(g==='fix')out.push({k:'warn',t:`تصحيح «${esc(a.name)}»`,s:`رُصد ${i.g} من ${i.n}`,a:'aso',v:a.id});if(g==='draft')out.push({k:'info',t:`مسودة تقويم «${esc(a.name)}» لم تكتمل`,s:'أكمل البيانات واعتمده',a:'asedit',v:a.id})});
 const ob=clog44(c).filter(l=>isBeh44(l)&&l.fs==='open');if(ob.length)out.push({k:'bad',t:`${ob.length} ملاحظة سلوكية بانتظار المتابعة`,s:[...new Set(ob.map(l=>first(nm44(c,l.sid))))].slice(0,4).join('، '),a:'pbo',v:'beh'});
 const d30=new Date();d30.setDate(d30.getDate()-30);const D=daysIn44(c,d30);c.students.forEach(s=>{const a=attStats44(c,D,s.id);if(a.a>=3)out.push({k:'bad',t:`${esc(s.name)} غاب ${a.a} مرات`,s:'خلال آخر 30 يومًا',a:'file',v:s.id,w:'att'})});
 return out}
function activity44(c){const L=[];const TY={att:'check',hw:'pencil',as:'chart',gr:'chart',note:'chat',part:'star',beh:'alert',fol:'user'};
 (S.act44||[]).filter(x=>x.c===c.id).forEach(x=>L.push({t:x.t,k:x.k,i:TY[x.k]||'dot',txt:x.txt}));
 clog44(c).slice(-60).forEach(l=>L.push({t:l.t,k:isPart44(l)?'part':'beh',i:isPart44(l)?'star':'chat',txt:`${isPart44(l)?'مشاركة':'ملاحظة سلوكية'}: ${esc(l.reason)} · ${esc(nm44(c,l.sid))}`}));
 L.sort((a,b)=>b.t-a.t);const td=today();return L.map(x=>{const d=new Date(x.t),k=dk(d);return{...x,when:(k===td?'اليوم ':fdt44(d)+' ')+ftm44(x.t)}})}
/* =====================================================================
   2. الطلاب
   ===================================================================== */
function stuHTML44(c){if(CP.stu&&c.students.find(s=>s.id===CP.stu))return fileHTML44(c,CP.stu);
 const q=CP.q.stu||{s:'',o:'num',f:'all'},k=today(),qs=N43?N43(q.s):q.s;
 let L=c.students.map((s,i)=>({s,i,st:stOf44(c,k,s.id),f:flags44(c,s.id),av:stuAvg44(c,s.id)}));
 if(qs)L=L.filter(x=>(N43?N43(x.s.name):x.s.name).includes(qs));
 if(q.f==='flag')L=L.filter(x=>x.f.length);else if(q.f!=='all')L=L.filter(x=>(x.st||'none')===q.f);
 if(q.o==='name')L.sort((a,b)=>a.s.name.localeCompare(b.s.name,'ar'));
 const last=a=>{const A=(c.assess||[]).filter(x=>!x.draft&&gOf44(c,x,a.s.id)!==null);const x=A[A.length-1];return x?`${gOf44(c,x,a.s.id)}/${x.max} <small>${esc(x.name)}</small>`:'—'};
 const sel=CP.sel,ns=[...sel].filter(id=>c.students.find(s=>s.id===id)).length;
 const F=[['all','الكل'],['pres','حاضر'],['abs','غائب'],['late','متأخر'],['exc','معتذر'],['flag','يحتاجون متابعة']];
 return `<div class="tb44"><label class="sr44">${ic('search',18)}<input type="search" data-i="stus" value="${esc(q.s)}" placeholder="ابحث باسم الطالب" aria-label="ابحث باسم الطالب"></label>
 <div class="sg44" role="group" aria-label="الترتيب"><button class="${q.o==='num'?'on':''}" data-a="so" data-v="num">بالرقم</button><button class="${q.o==='name'?'on':''}" data-a="so" data-v="name">بالاسم</button></div>
 <div class="fc44">${F.map(([v,n])=>`<button class="${q.f===v?'on':''}" data-a="sf" data-v="${v}">${n}</button>`).join('')}</div>
 <button class="bt44 ${CP.bulk?'pri':''}" data-a="bulk">${ic('check',17)}<span>${CP.bulk?'إنهاء التحديد':'تحديد طلاب'}</span></button></div>
 ${CP.bulk?`<div class="bk44"><b>${ns?`حُدد ${ns}`:'المس الطلاب لتحديدهم'}</b><button class="bt44 sm gh" data-a="selall">تحديد الكل الظاهر</button>${ns?`<span class="sp"></span><button class="bt44 sm" data-a="q" data-v="part">${ic('star',16)}<span>تسجيل مشاركة</span></button><button class="bt44 sm" data-a="q" data-v="note">${ic('chat',16)}<span>إضافة ملاحظة</span></button><button class="bt44 sm" data-a="bulkatt" data-v="pres">حاضر</button><button class="bt44 sm" data-a="bulkatt" data-v="abs">غائب</button><button class="bt44 sm" data-a="bulkatt" data-v="late">متأخر</button><button class="bt44 sm" data-a="bulkatt" data-v="exc">معتذر</button>`:''}</div>`:''}
 ${L.length?`<div class="sl44" role="list">${L.map(x=>`<div role="listitem" class="sr44r${sel.has(x.s.id)?' sel':''}"><button class="m" data-a="${CP.bulk?'pick':'file'}" data-v="${x.s.id}" aria-pressed="${CP.bulk?sel.has(x.s.id):''}">${CP.bulk?`<span class="cb">${sel.has(x.s.id)?ic('check',14):''}</span>`:''}<span class="fc" style="--av:${avc(x.s.id)}">${faceOf(x.s.id)}</span><span class="nm"><b>${esc(x.s.name)}</b><small>رقم ${x.s.num||x.i+1}</small></span>
 <span class="at">${x.st?chip44(ST44[x.st]):'<span class="ck44 mut">لم يُسجَّل</span>'}</span><span class="rs">${last(x)}</span><span class="fl">${x.f.length?`<span class="fg44" title="${esc(x.f.map(f=>f[1]).join('، '))}">${ic('alert',14)} ${x.f.length}</span>`:''}</span></button>
 ${CP.bulk?'':`<span class="qk"><button class="bt44 sm gh" data-a="q1" data-v="part" data-s="${x.s.id}" aria-label="مشاركة لـ ${esc(x.s.name)}">${ic('star',16)}</button><button class="bt44 sm gh" data-a="q1" data-v="note" data-s="${x.s.id}" aria-label="ملاحظة لـ ${esc(x.s.name)}">${ic('chat',16)}</button></span>`}</div>`).join('')}</div>`:empty44('لا يوجد طلاب بهذه الشروط','غيّر البحث أو التصفية.',`<button class="bt44" data-a="sf" data-v="all">عرض الكل</button>`)}`}
function fileHTML44(c,sid){const s=c.students.find(x=>x.id===sid),i=c.students.indexOf(s),all=daysIn44(c),a=attStats44(c,all,sid),pl=clog44(c).filter(l=>l.sid===sid),P=pl.filter(isPart44),B=pl.filter(isBeh44);
 const H=(c.hw||[]).filter(h=>hwTargets44(c,h).includes(s)),hd=H.filter(h=>(h.st||{})[sid]==='done').length,av=stuAvg44(c,sid),f=flags44(c,sid),F=((S.fol44||{})[c.id]||{})[sid]||[];
 const SEC=[['info','البيانات'],['att','الحضور'],['part','المشاركات'],['beh','السلوك'],['hw','الواجبات'],['as','التقويمات'],['fol','المتابعة والملاحظات']];const sec=CP.ssec||'info';
 let body='';
 if(sec==='info')body=`<dl class="dl44"><div><dt>الاسم</dt><dd>${esc(s.name)}</dd></div><div><dt>الرقم في الفصل</dt><dd>${s.num||i+1}</dd></div><div><dt>الفصل</dt><dd>${esc(c.name)}${c.subject?' · '+esc(c.subject):''}</dd></div><div><dt>حالة اليوم</dt><dd>${stOf44(c,today(),sid)?chip44(ST44[stOf44(c,today(),sid)]):'لم يُسجَّل'}</dd></div>${f.length?`<div class="w"><dt>يحتاج متابعة</dt><dd>${f.map(x=>`<span class="ck44 bad">${esc(x[1])}</span>`).join(' ')}</dd></div>`:''}</dl><p class="nt44">بيانات ولي الأمر ورقم الهوية تحتاج ربطًا بنظام نور أو قاعدة بيانات المدرسة.</p>`;
 if(sec==='att'){const D=all.slice().reverse().filter(k=>stOf44(c,k,sid)!=='pres');body=`<div class="ms44"><span><b>${a.rate===null?'—':pct44(a.rate)}</b>نسبة الحضور</span><span><b>${a.a}</b>غياب</span><span><b>${a.l}</b>تأخر</span><span><b>${a.e}</b>اعتذار</span><span><b>${all.length}</b>يومًا مسجلًا</span></div>${D.length?`<table class="t44"><thead><tr><th>التاريخ</th><th>الحالة</th><th>ملاحظة</th></tr></thead><tbody>${D.map(k=>`<tr><td>${fdt44(k)}</td><td>${chip44(ST44[stOf44(c,k,sid)])}</td><td>${esc((((S.attN44||{})[k+':'+c.id])||{})[sid]||'')}</td></tr>`).join('')}</tbody></table>`:empty44('حضر كل الأيام المسجلة','')}`}
 if(sec==='part')body=P.length?`<table class="t44"><thead><tr><th>التاريخ</th><th>النوع</th><th>الدرس</th><th>النقاط</th><th>ملاحظة</th></tr></thead><tbody>${P.slice().reverse().map(l=>`<tr><td>${fdt44(l.day)}</td><td>${esc(l.reason)}</td><td>${esc(lt44(l.lessonId))}</td><td dir="ltr">${pts(lv(l))}</td><td>${esc(l.note||'')}</td></tr>`).join('')}</tbody></table>`:empty44('لا مشاركات مسجلة','',`<button class="bt44" data-a="q1" data-v="part" data-s="${sid}">${ic('star',16)} تسجيل مشاركة</button>`);
 if(sec==='beh')body=B.length?`<table class="t44"><thead><tr><th>التاريخ</th><th>النوع</th><th>الوصف</th><th>الإجراء</th><th>المتابعة</th></tr></thead><tbody>${B.slice().reverse().map(l=>`<tr><td>${fdt44(l.day)}</td><td>${l.type==='note'?'ملاحظة':esc(l.reason)}</td><td>${esc(l.type==='note'?l.reason:(l.note||''))}</td><td>${esc(l.act||'—')}</td><td>${l.fs==='open'?chip44(['مفتوحة','warn']):l.fs==='done'?chip44(['تمت','ok']):'—'}</td></tr>`).join('')}</tbody></table>`:empty44('لا ملاحظات سلوكية','',`<button class="bt44" data-a="q1" data-v="note" data-s="${sid}">${ic('chat',16)} إضافة ملاحظة</button>`);
 if(sec==='hw')body=H.length?`<table class="t44"><thead><tr><th>الواجب</th><th>الإسناد</th><th>التسليم</th><th>الحالة</th><th>ملاحظة</th></tr></thead><tbody>${H.slice().reverse().map(h=>`<tr><td><button class="ln" data-a="hwo" data-v="${h.id}">${esc(hwTitle44(h))}</button></td><td>${fdt44(h.given)}</td><td>${h.due?fdt44(h.due):'—'}</td><td>${chip44(HWS44[(h.st||{})[sid]||''])}</td><td>${esc((h.nt||{})[sid]||'')}</td></tr>`).join('')}</tbody></table>`:empty44('لا واجبات مسندة','');
 if(sec==='as'){const A=(c.assess||[]).filter(x=>!x.draft&&asTargets44(c,x).includes(s));body=A.length?`<table class="t44"><thead><tr><th>التقويم</th><th>المهارة</th><th>الدرجة</th><th>المستوى</th><th>ملاحظة</th></tr></thead><tbody>${A.map(x=>{const g=gOf44(c,x,sid),L=g===null?null:lvl44(g/(x.max||1));return `<tr><td><button class="ln" data-a="aso" data-v="${x.id}">${esc(x.name)}</button></td><td>${esc(x.skill||'—')}</td><td>${g===null?'لم يُصحح':g+'/'+x.max}</td><td>${L?chip44(L):'—'}</td><td>${esc(((c.gnote44||{})[x.id]||{})[sid]||'')}</td></tr>`}).join('')}</tbody></table>`:empty44('لا تقويمات بعد','')}
 if(sec==='fol')body=`<form class="fa44" data-f="fol"><textarea name="t" rows="2" placeholder="اكتب ملاحظة متابعة: تواصل مع ولي الأمر، خطة دعم، تحسّن ملحوظ…" required></textarea><button class="bt44 pri">${ic('plus',16)} إضافة</button></form>${F.length?`<ul class="fl44">${F.slice().reverse().map((x,j)=>`<li><time>${fdt44(new Date(x.t))} ${ftm44(x.t)}</time><p>${esc(x.txt)}</p><button class="bt44 sm gh" data-a="foldel" data-v="${F.length-1-j}" aria-label="حذف الملاحظة">${ic('trash',15)}</button></li>`).join('')}</ul>`:empty44('لا ملاحظات متابعة بعد','')}`;
 return `<div class="fh44"><button class="bt44 gh" data-a="fileback">${ic('chev',16)}<span>كل الطلاب</span></button><span class="sp"></span><button class="bt44" data-a="q1" data-v="part" data-s="${sid}">${ic('star',16)}<span>تسجيل مشاركة</span></button><button class="bt44" data-a="q1" data-v="note" data-s="${sid}">${ic('chat',16)}<span>إضافة ملاحظة</span></button></div>
 <div class="fs44"><span class="fc" style="--av:${avc(sid)}">${faceOf(sid)}</span><div><h2>${esc(s.name)}</h2><p>رقم ${s.num||i+1} · ${esc(c.name)} <span class="ck44 info">للمعلم فقط</span></p></div>
 <div class="ms44"><span><b>${a.rate===null?'—':pct44(a.rate)}</b>الحضور</span><span><b>${P.length}</b>مشاركة</span><span><b>${H.length?hd+'/'+H.length:'—'}</b>واجبات مكتملة</span><span><b>${av===null?'—':pct44(av)}</b>متوسط التقويمات</span></div></div>
 <nav class="sb44">${SEC.map(([k,n])=>`<button class="${sec===k?'on':''}" data-a="ssec" data-v="${k}">${n}${k==='fol'&&F.length?` <em>${F.length}</em>`:''}</button>`).join('')}</nav><div class="cd44 fb">${body}</div>`}
/* =====================================================================
   3. الحضور
   ===================================================================== */
function attHTML44(c){const v=CP.sub.att||'reg';const SB=[['reg','تسجيل الحضور'],['log','السجل'],['sum','الملخص']];
 return `<nav class="sb44">${SB.map(([k,n])=>`<button class="${v===k?'on':''}" data-a="sub" data-v="${k}">${n}</button>`).join('')}</nav>`+(v==='reg'?attReg44(c):v==='log'?attLog44(c):attSum44(c))}
function attReg44(c){const k=CP.day||today(),K=k+':'+c.id,tk=taken44(c,k);
 if(!CP.draft||CP.draft.k!==K){CP.draft={k:K,m:{},n:{}};c.students.forEach(s=>CP.draft.m[s.id]=stOf44(c,k,s.id)||'pres');CP.draft.n={...(((S.attN44||{})[K])||{})};CP.draft.dirty=!tk}
 const D=CP.draft,q=(CP.q.att||''),qs=N43(q),cnt={pres:0,abs:0,late:0,exc:0};c.students.forEach(s=>cnt[D.m[s.id]]++);
 const L=c.students.filter(s=>!qs||N43(s.name).includes(qs));const ns=[...CP.sel].length;
 return `<div class="tb44"><label class="dt44">${ic('cal',18)}<input type="date" data-i="attday" value="${isoOf44(k)}" max="${isoOf44(today())}" aria-label="تاريخ السجل"></label>
 <label class="sr44">${ic('search',18)}<input type="search" data-i="atts" value="${esc(q)}" placeholder="ابحث عن طالب" aria-label="ابحث عن طالب"></label>
 <div class="cn44"><span class="ok">${cnt.pres} حاضر</span><span class="bad">${cnt.abs} غائب</span><span class="warn">${cnt.late} متأخر</span><span class="info">${cnt.exc} معتذر</span></div>
 <button class="bt44" data-a="allp">${ic('check',17)}<span>الكل حاضر</span></button><button class="bt44 ${CP.bulk?'pri':''}" data-a="bulk">${CP.bulk?'إنهاء التحديد':'تحديد مجموعة'}</button></div>
 ${CP.bulk?`<div class="bk44"><b>${ns?`حُدد ${ns}`:'المس الطلاب لتحديدهم'}</b>${ns?`<span class="sp"></span>${Object.entries(ST44).map(([v,[n]])=>`<button class="bt44 sm" data-a="dset" data-v="${v}">${n}</button>`).join('')}`:''}</div>`:''}
 <div class="ag44">${L.map(s=>{const v=D.m[s.id];return `<div class="ar44 ${v}${CP.sel.has(s.id)?' sel':''}">${CP.bulk?`<button class="cb" data-a="pick" data-v="${s.id}" aria-pressed="${CP.sel.has(s.id)}">${CP.sel.has(s.id)?ic('check',14):''}</button>`:''}<span class="fc" style="--av:${avc(s.id)}">${faceOf(s.id)}</span><b>${esc(s.name)}</b>
  <div class="seg44" role="radiogroup" aria-label="حالة ${esc(s.name)}">${Object.entries(ST44).map(([x,[n,t]])=>`<button role="radio" aria-checked="${v===x}" class="${t}${v===x?' on':''}" data-a="dst" data-v="${x}" data-s="${s.id}">${n}</button>`).join('')}</div>
  ${v!=='pres'?`<input class="an44" data-i="attn" data-s="${s.id}" value="${esc(D.n[s.id]||'')}" placeholder="ملاحظة (سبب الغياب أو التأخر)">`:''}</div>`}).join('')}</div>
 <div class="sv44b${D.dirty?' dirty':''}"><span>${D.dirty?(tk?'لديك تعديلات لم تُعتمد':'السجل لم يُعتمد بعد: الافتراضي حاضر حتى تعتمد'):`اعتُمد سجل ${fdt44(k)}${(S.attT44||{})[K]?' الساعة '+ftm44(S.attT44[K]):''}`}</span><button class="bt44 pri" data-a="attsave" ${D.dirty?'':'disabled'}>${ic('check',17)}<span>اعتماد السجل</span></button></div>`}
function attLog44(c){const m=CP.month||(()=>{const d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)})(),[y,mo]=m.split('-').map(Number);
 const D=daysIn44(c).filter(k=>{const d=pk44(k);return d.getFullYear()===y&&d.getMonth()+1===mo});const mn=new Intl.DateTimeFormat('ar-SA-u-nu-latn',{month:'long',year:'numeric',calendar:'gregory'}).format(new Date(y,mo-1,1));
 const day=CP.logday&&D.includes(CP.logday)?CP.logday:null;
 return `<div class="tb44"><div class="sg44"><button data-a="mon" data-v="-1" aria-label="الشهر السابق">${ic('chev',16)}</button><b>${mn}</b><button data-a="mon" data-v="1" aria-label="الشهر التالي" class="fl">${ic('chev',16)}</button></div><span class="sp"></span><small class="mut">المس يومًا لعرض سجله المفصل أو تعديله</small></div>
 ${D.length?`<div class="mt44"><table class="t44 mx"><thead><tr><th>الطالب</th>${D.map(k=>`<th><button class="ln${k===day?' on':''}" data-a="logday" data-v="${k}">${pk44(k).getDate()}<small>${DAYS[pk44(k).getDay()].slice(0,3)}</small></button></th>`).join('')}<th>غ</th><th>ت</th></tr></thead><tbody>${c.students.map(s=>{const a=attStats44(c,D,s.id);return `<tr><td><button class="ln" data-a="file" data-v="${s.id}" data-w="att">${esc(s.name)}</button></td>${D.map(k=>{const v=stOf44(c,k,s.id);return `<td><i class="dt44c ${v}" title="${v?ST44[v][0]:''}"></i></td>`}).join('')}<td>${a.a||''}</td><td>${a.l||''}</td></tr>`}).join('')}</tbody></table></div>
 ${day?`<div class="cd44"><div class="ch">سجل ${fdt44(day)}${(S.attT44||{})[day+':'+c.id]?` <small class="mut">اعتُمد ${ftm44(S.attT44[day+':'+c.id])}</small>`:''}<span class="ac"><button class="bt44 sm" data-a="editday" data-v="${day}">${ic('pencil',15)} تعديل هذا اليوم</button></span></div><table class="t44"><thead><tr><th>الطالب</th><th>الحالة</th><th>ملاحظة</th></tr></thead><tbody>${c.students.map(s=>`<tr><td>${esc(s.name)}</td><td>${chip44(ST44[stOf44(c,day,s.id)||'pres'])}</td><td>${esc((((S.attN44||{})[day+':'+c.id])||{})[s.id]||'')}</td></tr>`).join('')}</tbody></table></div>`:''}`:empty44('لا سجلات حضور في هذا الشهر','')}`}
function attSum44(c){const all=daysIn44(c);if(!all.length)return empty44('لا سجلات حضور بعد','ستظهر الإحصاءات بعد أول تسجيل.');
 const now=new Date(),m0=new Date(now.getFullYear(),now.getMonth(),1),m1=new Date(now.getFullYear(),now.getMonth()-1,1);
 const A=attStats44(c,all),cur=attStats44(c,all.filter(k=>pk44(k)>=m0)),prev=attStats44(c,all.filter(k=>pk44(k)>=m1&&pk44(k)<m0));
 const per=c.students.map(s=>({s,...attStats44(c,all,s.id)})).filter(x=>x.a>0).sort((a,b)=>b.a-a.a).slice(0,6);
 return `<div class="tl44">${[['نسبة الحضور',A.rate===null?'—':pct44(A.rate),`${all.length} يومًا مسجلًا`],['مرات الغياب',A.a,A.e?`و${A.e} اعتذار`:''],['مرات التأخر',A.l,''],['هذا الشهر',cur.rate===null?'—':pct44(cur.rate),prev.rate===null?'لا بيانات للشهر السابق':`الشهر السابق ${pct44(prev.rate)}`]].map(([t,v,s])=>`<div class="ti44 st"><span class="t">${t}</span><b>${v}</b><small>${s}</small></div>`).join('')}</div>
 ${card44('الطلاب الأكثر غيابًا',per.length?`<ul class="td44">${per.map(x=>`<li><button data-a="file" data-v="${x.s.id}" data-w="att"><span class="dt bad"></span><span class="x"><b>${esc(x.s.name)}</b><small>${x.a} غياب${x.l?` · ${x.l} تأخر`:''}${x.e?` · ${x.e} اعتذار`:''}</small></span>${ic('chev',16)}</button></li>`).join('')}</ul>`:empty44('لا غياب مسجل',''))}`}
/* =====================================================================
   4. المشاركة والسلوك
   ===================================================================== */
function pbHTML44(c){const v=CP.sub.pb||'part';const SB=[['part','المشاركة الصفية'],['beh','السجل السلوكي'],['sum','ملخص التفاعل']];
 return `<nav class="sb44">${SB.map(([k,n])=>`<button class="${v===k?'on':''}" data-a="sub" data-v="${k}">${n}</button>`).join('')}</nav>`+(v==='sum'?pbSum44(c):pbList44(c,v))}
function pbList44(c,v){const q=CP.q.pb||{s:'',r:'all',l:'',o:''},qs=N43(q.s),now=new Date();now.setHours(0,0,0,0);
 let L=clog44(c).filter(v==='part'?isPart44:isBeh44);
 if(qs)L=L.filter(l=>N43(nm44(c,l.sid)).includes(qs));
 if(q.r!=='all'){const d=new Date(now);d.setDate(d.getDate()-(q.r==='day'?0:q.r==='week'?6:29));L=L.filter(l=>pk44(l.day)>=d)}
 if(q.l)L=L.filter(l=>l.lessonId===q.l);if(v==='beh'&&q.o)L=L.filter(l=>(l.fs||'')===q.o);
 L=L.slice().sort((a,b)=>b.t-a.t);const LS=[...new Set(clog44(c).map(l=>l.lessonId).filter(Boolean))];
 const R=[['day','اليوم'],['week','هذا الأسبوع'],['month','30 يومًا'],['all','الكل']];
 return `<div class="tb44"><label class="sr44">${ic('search',18)}<input type="search" data-i="pbs" value="${esc(q.s)}" placeholder="ابحث عن طالب" aria-label="ابحث عن طالب"></label>
 <div class="fc44">${R.map(([x,n])=>`<button class="${q.r===x?'on':''}" data-a="pbr" data-v="${x}">${n}</button>`).join('')}</div>
 <select data-i="pbl" aria-label="الدرس"><option value="">كل الدروس</option>${LS.map(id=>`<option value="${id}" ${q.l===id?'selected':''}>${esc(lt44(id))}</option>`).join('')}</select>
 ${v==='beh'?`<select data-i="pbo" aria-label="حالة المتابعة"><option value="">كل الحالات</option><option value="open" ${q.o==='open'?'selected':''}>بانتظار المتابعة</option><option value="done" ${q.o==='done'?'selected':''}>تمت المتابعة</option></select>`:''}
 <span class="sp"></span><button class="bt44 pri" data-a="q" data-v="${v==='part'?'part':'note'}">${ic('plus',17)}<span>${v==='part'?'تسجيل مشاركة':'ملاحظة سلوكية'}</span></button></div>
 ${v==='beh'?'<p class="nt44">السجل السلوكي للمعلم فقط ولا يظهر على الصبورة أو في وضع العرض.</p>':''}
 ${L.length?`<div class="mt44"><table class="t44"><thead><tr><th>الطالب</th><th>${v==='part'?'نوع المشاركة':'النوع'}</th><th>${v==='part'?'الدرس':'الوصف'}</th><th>التاريخ</th>${v==='part'?'<th>النقاط</th><th>ملاحظة</th>':'<th>الإجراء المتخذ</th><th>المتابعة</th>'}<th></th></tr></thead><tbody>${L.slice(0,200).map(l=>`<tr><td><button class="ln" data-a="file" data-v="${l.sid}" data-w="${v==='part'?'part':'beh'}">${esc(nm44(c,l.sid))}</button></td>
 <td>${l.type==='note'?'ملاحظة':esc(l.reason)}</td><td>${v==='part'?esc(lt44(l.lessonId)||'—'):esc(l.type==='note'?l.reason:(l.note||'—'))}</td><td>${fdt44(l.day)}${l.t?` <small class="mut">${ftm44(l.t)}</small>`:''}</td>
 ${v==='part'?`<td dir="ltr">${pts(lv(l))}</td><td>${esc(l.note||'')}</td>`:`<td>${esc(l.act||'—')}</td><td>${l.fs?`<button class="ln" data-a="fs" data-v="${l.id}">${l.fs==='open'?chip44(['بانتظار المتابعة','warn']):chip44(['تمت','ok'])}</button>`:'—'}</td>`}
 <td class="rw"><button class="bt44 sm gh" data-a="ledit" data-v="${l.id}" aria-label="تعديل">${ic('pencil',15)}</button></td></tr>`).join('')}</tbody></table></div>${L.length>200?'<p class="nt44">يظهر أحدث 200 سجل. ضيّق التصفية لعرض الأقدم.</p>':''}`:empty44(v==='part'?'لا مشاركات بهذه الشروط':'لا ملاحظات سلوكية بهذه الشروط','غيّر الفترة أو التصفية.')}`}
function pbSum44(c){const d=new Date();d.setHours(0,0,0,0);d.setDate(d.getDate()-6);const D=daysIn44(c,d);
 const P=clog44(c).filter(l=>isPart44(l)&&pk44(l.day)>=d),by={};P.forEach(l=>by[l.sid]=(by[l.sid]||0)+1);
 const pres=c.students.filter(s=>D.some(k=>['pres','late'].includes(stOf44(c,k,s.id)))||!D.length);
 const yes=c.students.filter(s=>by[s.id]).sort((a,b)=>a.name.localeCompare(b.name,'ar')),no=pres.filter(s=>!by[s.id]).sort((a,b)=>a.name.localeCompare(b.name,'ar'));
 return `<p class="nt44">ملخص آخر 7 أيام من المشاركات المسجلة فقط. الأسماء مرتبة أبجديًا وليس ترتيبًا تنافسيًا.</p>
 <div class="ov44 eq"><div class="col">${card44(`شاركوا هذا الأسبوع <em class="ct">${yes.length}</em>`,yes.length?`<div class="nl44">${yes.map(s=>`<button data-a="file" data-v="${s.id}" data-w="part"><span class="fc" style="--av:${avc(s.id)}">${faceOf(s.id)}</span>${esc(s.name)}<small>${by[s.id]} ${by[s.id]>2?'مشاركات':'مشاركة'}</small></button>`).join('')}</div>`:empty44('لم تُسجَّل مشاركات هذا الأسبوع',''))}</div>
 <div class="col">${card44(`يحتاجون فرصًا إضافية <em class="ct">${no.length}</em>`,no.length?`<div class="nl44">${no.map(s=>`<button data-a="q1" data-v="part" data-s="${s.id}"><span class="fc" style="--av:${avc(s.id)}">${faceOf(s.id)}</span>${esc(s.name)}<small>سجّل مشاركة</small></button>`).join('')}</div>`:empty44('كل الحاضرين شاركوا هذا الأسبوع',''))}</div></div>`}
/* =====================================================================
   5. الواجبات
   ===================================================================== */
function hwHTML44(c){if(CP.hw){const h=(c.hw||[]).find(x=>x.id===CP.hw);if(h)return hwOne44(c,h)}
 const H=(c.hw||[]),G=[['fix','تحتاج مراجعة التسليم'],['now','الحالية'],['next','القادمة'],['end','المنتهية']];
 const tot=H.filter(h=>h.rev).reduce((a,h)=>{const n=hwCount44(c,h);a.d+=n.done;a.n+=n.n;return a},{d:0,n:0});
 const need=c.students.filter(s=>H.some(h=>h.rev&&['miss','part'].includes((h.st||{})[s.id])));
 return `<div class="tb44"><div class="ms44 in"><span><b>${tot.n?pct44(tot.d/tot.n):'—'}</b>نسبة الإنجاز في الواجبات المراجعة</span><span><b>${H.length}</b>واجبًا</span><span><b>${need.length}</b>طالبًا يحتاج متابعة</span></div><span class="sp"></span><button class="bt44 pri" data-a="q" data-v="hwnew">${ic('plus',17)}<span>واجب جديد</span></button></div>
 ${need.length?`<div class="nd44"><b>يحتاجون متابعة في الواجبات:</b>${need.slice(0,12).map(s=>`<button class="ln" data-a="file" data-v="${s.id}" data-w="hw">${esc(s.name)}</button>`).join('')}</div>`:''}
 ${H.length?G.map(([g,n])=>{const L=H.filter(h=>hwGroup44(h)===g).slice().reverse();return L.length?`<h3 class="gh44">${n} <em>${L.length}</em></h3><div class="hg44">${L.map(h=>{const x=hwCount44(c,h);return `<button class="hc44 ${g}" data-a="hwo" data-v="${h.id}"><b>${esc(hwTitle44(h))}</b><p>${esc(h.text||'')}</p><span class="mt">${h.lessonId?`<span>${ic('book',14)} ${esc(lt44(h.lessonId))}</span>`:''}<span>${ic('cal',14)} ${fdt44(h.given)}${h.due?' ← '+fdt44(h.due):''}</span></span><span class="pg"><i style="width:${x.n?x.done/x.n*100:0}%"></i></span><span class="ft"><span>${x.done} أنجزوا</span><span>${x.n-x.done} لم ينجزوا بعد</span>${chip44(g==='fix'?['تحتاج مراجعة','warn']:g==='now'?['جارٍ','info']:g==='next'?['قادم','mut']:['منتهٍ','ok'])}</span></button>`}).join('')}</div>`:''}).join(''):empty44('لا واجبات بعد','أنشئ أول واجب لهذا الفصل.',`<button class="bt44 pri" data-a="q" data-v="hwnew">${ic('plus',16)} واجب جديد</button>`)}`}
function hwOne44(c,h){const T=hwTargets44(c,h),x=hwCount44(c,h),st=h.st||{};
 return `<div class="fh44"><button class="bt44 gh" data-a="hwback">${ic('chev',16)}<span>كل الواجبات</span></button><span class="sp"></span><button class="bt44" data-a="hwedit" data-v="${h.id}">${ic('pencil',16)}<span>تعديل</span></button><button class="bt44" data-a="hwall">${ic('check',16)}<span>الكل مكتمل</span></button>${h.rev?'':`<button class="bt44 pri" data-a="hwrev">${ic('check',16)}<span>اعتماد المراجعة ورصد الدرجة</span></button>`}</div>
 <div class="cd44"><div class="ch">${esc(hwTitle44(h))}<span class="ac">${chip44(h.rev?['رُوجع '+fdt44(h.rev),'ok']:['لم يُراجع','warn'])}</span></div><p class="ds44">${esc(h.text||'')}</p>
 <div class="mtr44"><span>${ic('book',15)} ${esc(lt44(h.lessonId)||'—')}</span><span>${ic('cal',15)} أُسند ${fdt44(h.given)}</span><span>${ic('clock',15)} التسليم ${h.due?fdt44(h.due):'—'}</span><span>${ic('people',15)} ${T.length} طالبًا</span>${h.link?`<a href="${esc(h.link)}" target="_blank" rel="noopener">${ic('clip',15)} الرابط المرفق</a>`:''}</div>
 <div class="ms44 in"><span><b>${x.done}</b>مكتمل</span><span><b>${x.sub}</b>تم التسليم</span><span><b>${x.part}</b>يحتاج مراجعة</span><span><b>${x.miss}</b>لم ينجز</span><span><b>${x.n-x.done-x.sub-x.part-x.miss}</b>لم يُرصد</span></div></div>
 <p class="nt44">التسليم الإلكتروني من الطلاب وإعادة الواجب إليهم يحتاجان ربط حسابات الطلاب بخادم. الآن يرصد المعلم الحالة بنفسه بلمسة.</p>
 <div class="hl44">${T.map(s=>{const v=st[s.id]||'';return `<div class="hr44"><span class="fc" style="--av:${avc(s.id)}">${faceOf(s.id)}</span><b>${esc(s.name)}</b><div class="seg44">${['sub','part','done','miss'].map(k=>`<button class="${HWS44[k][1]}${v===k?' on':''}" data-a="hws" data-v="${k}" data-s="${s.id}" aria-pressed="${v===k}">${HWS44[k][0]}</button>`).join('')}</div><input class="an44" data-i="hwn" data-s="${s.id}" value="${esc((h.nt||{})[s.id]||'')}" placeholder="ملاحظة"></div>`}).join('')}</div>`}
/* =====================================================================
   6. التقويم
   ===================================================================== */
function asHTML44(c){if(CP.as){const a=(c.assess||[]).find(x=>x.id===CP.as);if(a)return asOne44(c,a)}
 const v=CP.sub.as||'list',SB=[['list','التقويمات'],['book','سجل الدرجات'],['an','تحليل النتائج']];
 const head=`<nav class="sb44">${SB.map(([k,n])=>`<button class="${v===k?'on':''}" data-a="sub" data-v="${k}">${n}</button>`).join('')}</nav>`;
 if(v==='book')return head+gbook44(c);if(v==='an')return head+asAn44(c);
 const A=(c.assess||[]).filter(a=>!a.auto),G=[['fix','تحتاج إلى تصحيح'],['now','الجارية'],['next','القادمة'],['draft','المسودات'],['end','المنتهية']];
 return head+`<div class="tb44"><span class="sp"></span><button class="bt44 pri" data-a="q" data-v="asnew">${ic('plus',17)}<span>تقويم جديد</span></button></div>`+
 (A.length?G.map(([g,n])=>{const L=A.filter(a=>asGroup44(c,a)===g);return L.length?`<h3 class="gh44">${n} <em>${L.length}</em></h3><div class="hg44">${L.map(a=>{const i=asInfo44(c,a);return `<button class="hc44 ${g}" data-a="${g==='draft'?'asedit':'aso'}" data-v="${a.id}"><b>${esc(a.name)}</b><span class="mt"><span>${esc(a.type||'تقويم')}</span>${a.skill?`<span>${ic('target',14)} ${esc(a.skill)}</span>`:''}${a.date?`<span>${ic('cal',14)} ${fdt44(a.date)}</span>`:''}<span>${ic('people',14)} ${i.n}</span><span>من ${a.max}</span></span><span class="pg"><i style="width:${i.n?i.g/i.n*100:0}%"></i></span><span class="ft"><span>صُحح ${i.g} من ${i.n}</span>${i.avg!==null?`<span>المتوسط ${pct44(i.avg)}</span>`:''}${chip44(g==='draft'?['مسودة','mut']:g==='fix'?['يحتاج تصحيح','warn']:g==='end'?['منتهٍ','ok']:g==='next'?['قادم','info']:['جارٍ','info'])}</span></button>`}).join('')}</div>`:''}).join(''):empty44('لا تقويمات بعد','أنشئ تقويمًا ورصد نتائجه هنا.',`<button class="bt44 pri" data-a="q" data-v="asnew">${ic('plus',16)} تقويم جديد</button>`))}
function asOne44(c,a){const T=asTargets44(c,a),i=asInfo44(c,a),N=(c.gnote44||{})[a.id]||{};
 return `<div class="fh44"><button class="bt44 gh" data-a="asback">${ic('chev',16)}<span>كل التقويمات</span></button><span class="sp"></span><button class="bt44" data-a="asedit" data-v="${a.id}">${ic('pencil',16)}<span>تعديل</span></button></div>
 <div class="cd44"><div class="ch">${esc(a.name)}<span class="ac">${chip44([a.type||'تقويم','info'])}</span></div><div class="mtr44">${a.skill?`<span>${ic('target',15)} ${esc(a.skill)}</span>`:''}${a.lessonId?`<span>${ic('book',15)} ${esc(lt44(a.lessonId))}</span>`:''}${a.date?`<span>${ic('cal',15)} ${fdt44(a.date)}</span>`:''}<span>${ic('people',15)} ${T.length} طالبًا</span><span>الدرجة من ${a.max}</span>${a.crit?`<span>المعيار: ${esc(a.crit)}</span>`:''}</div>${a.items?`<p class="ds44">${esc(a.items)}</p>`:''}
 <div class="ms44 in"><span><b>${i.g}/${i.n}</b>مصحح</span><span><b>${i.avg===null?'—':pct44(i.avg)}</b>متوسط الفصل</span></div></div>
 <div class="mt44"><table class="t44 gr"><thead><tr><th>الطالب</th><th>الدرجة</th><th>المستوى</th><th>المهارة</th><th>الحالة</th><th>ملاحظات المعلم</th></tr></thead><tbody>${T.map(s=>{const g=gOf44(c,a,s.id),L=g===null?null:lvl44(g/(a.max||1));return `<tr><td><button class="ln" data-a="file" data-v="${s.id}" data-w="as">${esc(s.name)}</button></td><td><input class="gi44" type="number" inputmode="decimal" min="0" max="${a.max}" step="0.5" data-i="gr" data-s="${s.id}" value="${g===null?'':g}" aria-label="درجة ${esc(s.name)}"><small>/${a.max}</small></td><td>${L?chip44(L):'—'}</td><td>${esc(a.skill||'—')}</td><td>${g===null?chip44(['لم يُصحح','warn']):chip44(['مصحح','ok'])}</td><td><input class="an44" data-i="gn" data-s="${s.id}" value="${esc(N[s.id]||'')}" placeholder="ملاحظة"></td></tr>`}).join('')}</tbody></table></div>`}
function gbook44(c){const A=(c.assess||[]).filter(a=>!a.draft);if(!A.length)return empty44('لا تقويمات معتمدة بعد','');
 return `<p class="nt44">اكتب الدرجة في الخانة، وتُحفظ فورًا. هذا السجل للمعلم فقط.</p><div class="mt44"><table class="t44 gr mx"><thead><tr><th>الطالب</th>${A.map(a=>`<th><button class="ln" data-a="aso" data-v="${a.id}">${esc(a.name)}</button><small>من ${a.max}</small></th>`).join('')}<th>المتوسط</th></tr></thead><tbody>${c.students.map(s=>{const av=stuAvg44(c,s.id);return `<tr><td><button class="ln" data-a="file" data-v="${s.id}" data-w="as">${esc(s.name)}</button></td>${A.map(a=>{const g=gOf44(c,a,s.id),inT=asTargets44(c,a).includes(s);return `<td>${inT?`<input class="gi44" type="number" inputmode="decimal" min="0" max="${a.max}" step="0.5" data-i="gb" data-a2="${a.id}" data-s="${s.id}" value="${g===null?'':g}" aria-label="${esc(s.name)}: ${esc(a.name)}">`:'—'}</td>`}).join('')}<td>${av===null?'—':pct44(av)}</td></tr>`}).join('')}</tbody></table></div>`}
function asAn44(c){const A=(c.assess||[]).filter(a=>!a.draft&&asInfo44(c,a).g);if(!A.length)return empty44('لا نتائج مرصودة بعد','يظهر التحليل بعد رصد درجات تقويم واحد على الأقل.');
 const avs=c.students.map(s=>({s,v:stuAvg44(c,s.id)})).filter(x=>x.v!==null),cls=avs.reduce((a,x)=>a+x.v,0)/(avs.length||1);
 const B=[['متقدم','ok',x=>x>=.9],['متمكن','info',x=>x>=.75&&x<.9],['قريب من التمكن','warn',x=>x>=.6&&x<.75],['يحتاج دعمًا','bad',x=>x<.6]].map(([n,k,f])=>({n,k,c:avs.filter(x=>f(x.v)).length}));
 const SK={};A.forEach(a=>{if(!a.skill)return;const i=asInfo44(c,a);if(i.avg===null)return;(SK[a.skill]=SK[a.skill]||[]).push(i.avg)});const sk=Object.entries(SK).map(([k,v])=>[k,v.reduce((x,y)=>x+y,0)/v.length]);
 const sup=avs.filter(x=>x.v<.6).sort((a,b)=>a.s.name.localeCompare(b.s.name,'ar'));
 return `<p class="nt44">مؤشرات محسوبة من الدرجات المرصودة في ${A.length} ${A.length>2?'تقويمات':'تقويم'} فقط، وليست حكمًا نهائيًا.</p>
 <div class="tl44"><div class="ti44 st"><span class="t">متوسط أداء الفصل</span><b>${pct44(cls)}</b><small>${avs.length} طالبًا لهم درجات</small></div>${B.map(b=>`<div class="ti44 st"><span class="t">${b.n}</span><b>${b.c}</b><small><span class="bar44 ${b.k}"><i style="width:${avs.length?b.c/avs.length*100:0}%"></i></span></small></div>`).join('')}</div>
 <div class="ov44 eq"><div class="col">${card44('المهارات',sk.length?`<ul class="sk44">${sk.sort((a,b)=>b[1]-a[1]).map(([k,v])=>`<li><span>${esc(k)}</span><span class="bar44 ${v>=.8?'ok':v>=.65?'info':'bad'}"><i style="width:${v*100}%"></i></span><b>${pct44(v)}</b>${chip44(v>=.8?['أتقنها أغلب الطلاب','ok']:v>=.65?['متوسطة','info']:['تحتاج تعزيزًا','bad'])}</li>`).join('')}</ul>`:empty44('لم تُحدَّد مهارات للتقويمات','أضف «المهارة المستهدفة» عند إنشاء التقويم ليظهر تحليلها هنا.'))}</div>
 <div class="col">${card44(`طلاب يحتاجون دعمًا تعليميًا <em class="ct">${sup.length}</em>`,sup.length?`<div class="nl44">${sup.map(x=>`<button data-a="file" data-v="${x.s.id}" data-w="as"><span class="fc" style="--av:${avc(x.s.id)}">${faceOf(x.s.id)}</span>${esc(x.s.name)}<small>المتوسط ${pct44(x.v)}</small></button>`).join('')}</div>`:empty44('لا طلاب تحت 60%',''))}</div></div>`}
/* =====================================================================
   side sheet forms
   ===================================================================== */
function sheet44(title,body,foot){const S_=$('#sh44');S_.innerHTML=`<div class="sh"><header><h3>${title}</h3><button class="bt44 gh" data-a="shx" aria-label="إغلاق">${ic('x',18)}</button></header><form id="sf44" novalidate>${body}<footer>${foot}</footer></form></div>`;S_.hidden=false;$('#dm44').hidden=false;zoom44();setTimeout(()=>{const f=S_.querySelector('input:not([type=hidden]),textarea,select');if(f&&!('ontouchstart' in window))f.focus()},60)}
function shx44(){$('#sh44').hidden=true;$('#dm44').hidden=true;CP.sh=null}
const stPick44=(c,sel,name)=>`<div class="pk44" data-n="${name||'to'}"><div class="pt"><button type="button" class="ln" data-a="pkall">الكل</button><button type="button" class="ln" data-a="pknone">لا أحد</button></div><div class="pg">${c.students.map(s=>`<label><input type="checkbox" name="${name||'to'}" value="${s.id}" ${!sel||sel.includes(s.id)?'checked':''}><span>${esc(s.name)}</span></label>`).join('')}</div></div>`;
const lsnSel44=(v)=>`<select name="lessonId"><option value="">بلا درس</option>${S.lessons.map(l=>`<option value="${l.id}" ${v===l.id?'selected':''}>${esc((l.unit?l.unit+' · ':'')+l.title)}</option>`).join('')}</select>`;
function formPB44(c,kind,sids,l){CP.sh={k:kind,id:l&&l.id};const part=kind==='part',B=part?S.behaviors.pos:S.behaviors.neg;
 sheet44(l?(part?'تعديل مشاركة':'تعديل ملاحظة سلوكية'):(part?'تسجيل مشاركة':'ملاحظة سلوكية جديدة'),
 `${l?`<p class="fx44">${esc(nm44(c,l.sid))} · ${fdt44(l.day)}</p>`:`<label class="fl44">الطلاب${stPick44(c,sids||[],'sid')}</label>`}
 <label class="fl44">${part?'نوع المشاركة':'نوع الملاحظة'}<select name="reason">${part?'':`<option value="__note" ${l&&l.type==='note'?'selected':''}>ملاحظة عامة (بلا نقاط)</option>`}${B.map(b=>`<option value="${esc(b.n)}" data-v="${b.v}" ${l&&l.reason===b.n?'selected':''}>${esc(b.n)} (${b.v>0?'+':''}${b.v})</option>`).join('')}</select></label>
 ${part?`<label class="fl44">الدرس${lsnSel44(l?l.lessonId:lessonFor44(c).id)}</label>`:''}
 <label class="fl44">${part?'ملاحظة مختصرة (اختياري)':'وصف مختصر'}<textarea name="note" rows="2">${esc(l?(l.type==='note'?l.reason:l.note||''):'')}</textarea></label>
 ${part?'':`<label class="fl44">الإجراء المتخذ (اختياري)<input name="act" value="${esc(l&&l.act||'')}" placeholder="مثال: حوار فردي، تواصل مع ولي الأمر"></label><label class="fl44 ck"><input type="checkbox" name="fs" ${!l||l.fs==='open'?'checked':''}> تحتاج متابعة لاحقة</label>`}`,
 `${l?`<button type="button" class="bt44 dan" data-a="ldel">${ic('trash',16)} حذف</button>`:''}<span class="sp"></span><button type="button" class="bt44 gh" data-a="shx">إلغاء</button><button class="bt44 pri">${l?'حفظ التعديل':'حفظ'}</button>`)}
function formHW44(c,h){CP.sh={k:'hw',id:h&&h.id};const l=lessonFor44(c);
 sheet44(h?'تعديل الواجب':'واجب جديد',`<label class="fl44">عنوان الواجب<input name="title" required value="${esc(h?hwTitle44(h):'واجب: '+(l?l.title:''))}"></label>
 <label class="fl44">وصف الواجب<textarea name="text" rows="3">${esc(h?h.text||'':(l&&l.hw)||'')}</textarea></label>
 <label class="fl44">الدرس المرتبط${lsnSel44(h?h.lessonId:l&&l.id)}</label>
 <div class="r2"><label class="fl44">تاريخ الإسناد<input type="date" name="given" value="${isoOf44(h?h.given:today())}"></label><label class="fl44">موعد التسليم<input type="date" name="due" value="${h&&h.due?isoOf44(h.due):''}"></label></div>
 <label class="fl44">الطلاب المستهدفون${stPick44(c,h&&h.to&&h.to.length?h.to:null)}</label>
 <label class="fl44">رابط مرفق (اختياري)<input name="link" type="url" inputmode="url" value="${esc(h&&h.link||'')}" placeholder="https://"></label><p class="nt44">إرفاق الملفات للطلاب يحتاج خادمًا لمشاركتها؛ الرابط يُحفظ مع الواجب.</p>`,
 `${h?`<button type="button" class="bt44 dan" data-a="hwdel">${ic('trash',16)} حذف</button>`:''}<span class="sp"></span><button type="button" class="bt44 gh" data-a="shx">إلغاء</button><button class="bt44 pri">${h?'حفظ':'إضافة الواجب'}</button>`)}
function formAS44(c,a){CP.sh={k:'as',id:a&&a.id};
 sheet44(a?(a.draft?'إكمال مسودة التقويم':'تعديل التقويم'):'تقويم جديد',`<label class="fl44">اسم التقويم<input name="name" required value="${esc(a?a.name:'')}" placeholder="مثال: اختبار قصير في الكسور المتكافئة"></label>
 <div class="r2"><label class="fl44">النوع<select name="type">${AST44.map(t=>`<option ${a&&a.type===t?'selected':''}>${t}</option>`).join('')}</select></label><label class="fl44">تاريخ التنفيذ<input type="date" name="date" value="${a&&a.date?isoOf44(a.date):isoOf44(today())}"></label></div>
 <div class="r2"><label class="fl44">الدرس${lsnSel44(a?a.lessonId:lessonFor44(c).id)}</label><label class="fl44">المهارة المستهدفة<input name="skill" value="${esc(a&&a.skill||'')}" placeholder="مثال: إيجاد كسور متكافئة"></label></div>
 <div class="r2"><label class="fl44">الدرجة العظمى<input type="number" name="max" min="1" step="0.5" value="${a?a.max:10}"></label><label class="fl44">معيار التقييم (اختياري)<input name="crit" value="${esc(a&&a.crit||'')}" placeholder="مثال: سلم تقدير من 4 مستويات"></label></div>
 <label class="fl44">الأسئلة أو عناصر التقييم (اختياري)<textarea name="items" rows="3">${esc(a&&a.items||'')}</textarea></label>
 <label class="fl44">الطلاب المستهدفون${stPick44(c,a&&a.to&&a.to.length?a.to:null)}</label>`,
 `${a?`<button type="button" class="bt44 dan" data-a="asdel">${ic('trash',16)} حذف</button>`:''}<span class="sp"></span><button type="button" class="bt44 gh" data-a="asdraft">حفظ كمسودة</button><button class="bt44 pri">${a&&!a.draft?'حفظ':'اعتماد التقويم'}</button>`)}
function formMeta44(c){CP.sh={k:'meta'};sheet44('بيانات الفصل',`<label class="fl44">المادة الدراسية<input name="subject" value="${esc(c.subject||'')}" placeholder="مثال: الرياضيات"></label><label class="fl44">المرحلة والصف<input name="stage" value="${esc(c.stage||stageOf44(c))}" placeholder="مثال: الصف الخامس الابتدائي"></label><label class="fl44">الفصل الدراسي<input name="term" value="${esc(c.term||S.settings.term44||'')}" placeholder="مثال: الفصل الدراسي الثاني 1447هـ"></label><label class="fl44 ck"><input type="checkbox" name="all" checked> استخدم الفصل الدراسي نفسه لكل فصولي</label>`,`<span class="sp"></span><button type="button" class="bt44 gh" data-a="shx">إلغاء</button><button class="bt44 pri">حفظ</button>`)}
function planSheet44(id){const l=S.lessons.find(x=>x.id===id);if(!l)return toast('لا توجد خطة لهذا الدرس بعد');CP.sh={k:'plan'};
 sheet44('خطة الدرس',`<div class="pl44"><small>${esc(l.unit||'')}</small><h4>${esc(l.title)}</h4>${l.pages?`<p>${ic('book',15)} الصفحات ${esc(l.pages)}</p>`:''}${(l.goals||[]).length?`<h5>الأهداف</h5><ul>${l.goals.map(g=>`<li>${esc(g)}</li>`).join('')}</ul>`:''}${(l.vocab||[]).length?`<h5>المفردات</h5><p>${l.vocab.map(esc).join('، ')}</p>`:''}${l.hw?`<h5>الواجب المقترح</h5><p>${esc(l.hw)}</p>`:''}</div>`,`<span class="sp"></span><button type="button" class="bt44 gh" data-a="shx">إغلاق</button>`)}
/* =====================================================================
   events
   ===================================================================== */
$('#dm44').addEventListener('click',shx44);
document.addEventListener('keydown',e=>{if(e.key!=='Escape'||$('#cp44').hidden)return;if(!$('#sh44').hidden)return shx44();$$('#cp44 .swl44').forEach(x=>x.hidden=true)});
function onA44(e){const b=e.target.closest('[data-a]');if(!b)return;const a=b.dataset.a,v=b.dataset.v,c=C44();
 if(a!=='clsw'&&a!=='more')$$('#cp44 .swl44').forEach(x=>x.hidden=true);
 if(a==='pkall'||a==='pknone'){e.preventDefault();b.closest('.pk44').querySelectorAll('input').forEach(i=>i.checked=a==='pkall');return}
 if(a==='shx'){e.preventDefault();return shx44()}
 switch(a){
 case 'home':closeCP44();openVeil();return;
 case 'toboard':closeCP44();try{renderRail();top31()}catch(_){}return;
 case 'board':{const l=lessonFor44(c);closeCP44();return startPeriod(c.id,l&&l.id,true)}
 case 'per':closeCP44();return startPeriod(v,b.dataset.l||null,true);
 case 'plan':return planSheet44(v);
 case 'clsw':case 'more':{const L=$(a==='clsw'?'#swl44':'#mr44'),o=L.hidden;$$('#cp44 .swl44').forEach(x=>x.hidden=true);L.hidden=!o;b.setAttribute('aria-expanded',o);return}
 case 'cls':CP.stu=null;CP.hw=null;CP.as=null;return openCP44(v,{keep:1,board:CP.from==='board'});
 case 'old':{closeCP44();ctab=v;OCP44(c.id);ctab=v;renderClassv();return}
 case 'meta':return formMeta44(c);
 case 'tab':CP.tab=v;CP.bulk=false;CP.sel=new Set();return renderCP44();
 case 'sub':CP.sub[CP.tab]=v;CP.bulk=false;return rtab44();
 case 'sumx':CP.sum=null;return rtab44();
 case 'q':case 'q1':{const s=b.dataset.s?[b.dataset.s]:[...CP.sel];
  if(v==='att'){CP.tab='att';CP.sub.att='reg';return renderCP44()}if(v==='stu'){CP.tab='stu';CP.stu=null;return renderCP44()}
  if(v==='hwnew')return formHW44(c);if(v==='asnew')return formAS44(c);if(v==='part')return formPB44(c,'part',s);if(v==='note')return formPB44(c,'beh',s);return}
 case 'file':CP.tab='stu';CP.stu=v;CP.ssec=b.dataset.w||'info';CP.bulk=false;renderCP44();$('#cp44').scrollTop=0;return;
 case 'fileback':CP.stu=null;return rtab44();
 case 'ssec':CP.ssec=v;return rtab44();
 case 'so':(CP.q.stu=CP.q.stu||{s:'',o:'num',f:'all'}).o=v;return rtab44();
 case 'sf':(CP.q.stu=CP.q.stu||{s:'',o:'num',f:'all'}).f=v;return rtab44();
 case 'bulk':CP.bulk=!CP.bulk;CP.sel=new Set();return rtab44();
 case 'pick':CP.sel.has(v)?CP.sel.delete(v):CP.sel.add(v);return rtab44();
 case 'selall':$$('#cp44 .sl44 [data-a="pick"]').forEach(x=>CP.sel.add(x.dataset.v));return rtab44();
 case 'bulkatt':{const k=today();[...CP.sel].forEach(id=>setSt44(c,k,id,v));markAttDay44(c,k);act44(c,'att',`تعديل حضور ${CP.sel.size} طلاب: ${ST44[v][0]}`);CP.draft=null;sv44();return rtab44()}
 case 'foldel':{const F=((S.fol44||{})[c.id]||{})[CP.stu];if(!F)return;if(!b.dataset.sure){b.dataset.sure=1;b.classList.add('dan');b.innerHTML=ic('trash',15)+' تأكيد';return}F.splice(+v,1);sv44();return rtab44()}
 /* attendance */
 case 'dst':CP.draft.m[b.dataset.s]=v;CP.draft.dirty=true;return rtab44();
 case 'dset':[...CP.sel].forEach(id=>CP.draft.m[id]=v);CP.draft.dirty=true;CP.sel=new Set();return rtab44();
 case 'allp':Object.keys(CP.draft.m).forEach(id=>CP.draft.m[id]='pres');CP.draft.dirty=true;return rtab44();
 case 'attsave':{const k=CP.draft.k.split(':')[0];c.students.forEach(s=>setSt44(c,k,s.id,CP.draft.m[s.id]));S.attN44=S.attN44||{};S.attN44[CP.draft.k]=CP.draft.n;S.attT44=S.attT44||{};S.attT44[CP.draft.k]=Date.now();markAttDay44(c,k);
  const n={pres:0,abs:0,late:0,exc:0};c.students.forEach(s=>n[CP.draft.m[s.id]]++);act44(c,'att',`اعتماد حضور ${fdt44(k)}: ${n.pres+n.late} حاضر، ${n.abs} غائب، ${n.late} متأخر${n.exc?`، ${n.exc} معتذر`:''}`);CP.draft.dirty=false;sv44();toast('اعتُمد سجل الحضور');return renderCP44()}
 case 'mon':{const m=CP.month||(()=>{const d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)})(),[y,mo]=m.split('-').map(Number),d=new Date(y,mo-1+(+v),1);CP.month=d.getFullYear()+'-'+(d.getMonth()+1);CP.logday=null;return rtab44()}
 case 'logday':CP.logday=CP.logday===v?null:v;return rtab44();
 case 'editday':CP.day=v;CP.draft=null;CP.sub.att='reg';return rtab44();
 /* participation & behaviour */
 case 'pbr':(CP.q.pb=CP.q.pb||{s:'',r:'all',l:'',o:''}).r=v;return rtab44();
 case 'ledit':{const l=LOG.find(x=>x.id===v);if(l)formPB44(c,isPart44(l)?'part':'beh',null,l);return}
 case 'fs':{const l=LOG.find(x=>x.id===v);if(!l)return;l.fs=l.fs==='open'?'done':'open';put('log',LOG);act44(c,'beh',`متابعة ملاحظة ${esc(nm44(c,l.sid))}: ${l.fs==='done'?'تمت':'أعيد فتحها'}`);sv44();return rtab44()}
 case 'ldel':{e.preventDefault();if(!b.dataset.sure){b.dataset.sure=1;b.innerHTML='اضغط مرة أخرى للحذف';return}LOG=LOG.filter(x=>x.id!==CP.sh.id);put('log',LOG);sv44();shx44();return rtab44()}
 /* homework */
 case 'hwo':CP.tab='hw';CP.hw=v;renderCP44();$('#cp44').scrollTop=0;return;
 case 'hwback':CP.hw=null;return rtab44();
 case 'hwedit':{const h=(c.hw||[]).find(x=>x.id===v);return formHW44(c,h)}
 case 'hws':{const h=(c.hw||[]).find(x=>x.id===CP.hw);if(!h)return;h.st=h.st||{};h.st[b.dataset.s]===v?delete h.st[b.dataset.s]:h.st[b.dataset.s]=v;if(h.rev)try{hwGrade(c)}catch(_){}sv44();return rtab44()}
 case 'hwall':{const h=(c.hw||[]).find(x=>x.id===CP.hw);if(!h)return;h.st=h.st||{};hwTargets44(c,h).forEach(s=>h.st[s.id]='done');if(h.rev)try{hwGrade(c)}catch(_){}sv44();return rtab44()}
 case 'hwrev':{const h=(c.hw||[]).find(x=>x.id===CP.hw);if(!h)return;h.rev=today();try{hwGrade(c)}catch(_){}const n=hwCount44(c,h);act44(c,'hw',`مراجعة «${esc(hwTitle44(h))}»: ${n.done} من ${n.n} مكتمل`);sv44();toast('اعتُمدت المراجعة ورُصدت درجة الواجبات');return rtab44()}
 case 'hwdel':{e.preventDefault();if(!b.dataset.sure){b.dataset.sure=1;b.innerHTML='اضغط مرة أخرى للحذف';return}c.hw=(c.hw||[]).filter(x=>x.id!==CP.sh.id);CP.hw=null;sv44();shx44();return rtab44()}
 /* assessments */
 case 'aso':CP.tab='as';CP.as=v;renderCP44();$('#cp44').scrollTop=0;return;
 case 'asback':CP.as=null;return rtab44();
 case 'asedit':{const x=(c.assess||[]).find(y=>y.id===v);return formAS44(c,x)}
 case 'asdraft':e.preventDefault();return saveAS44(c,true);
 case 'asdel':{e.preventDefault();if(!b.dataset.sure){b.dataset.sure=1;b.innerHTML='اضغط مرة أخرى للحذف';return}c.assess=(c.assess||[]).filter(x=>x.id!==CP.sh.id);if(c.grades)delete c.grades[CP.sh.id];CP.as=null;sv44();shx44();return rtab44()}
 }}
$('#cp44').addEventListener('click',onA44);$('#sh44').addEventListener('click',onA44);
document.addEventListener('pointerdown',e=>{if($('#cp44').hidden)return;if(!e.target.closest('.sw44'))$$('#cp44 .swl44').forEach(x=>x.hidden=true)},true);
function markAttDay44(c,k){S.attDays=S.attDays||{};const ds=S.attDays[c.id]=S.attDays[c.id]||[];if(!ds.includes(k))ds.push(k)}
/* inputs: search boxes re-render the list only, keeping focus */
let it44=0;
$('#cp44').addEventListener('input',e=>{const t=e.target,i=t.dataset.i;if(!i)return;const c=C44();
 const keep=()=>{const sel=`[data-i="${i}"]`,pos=t.selectionStart;rtab44();const n=$('#cp44 '+sel);if(n){n.focus();try{n.setSelectionRange(pos,pos)}catch(_){}}};
 if(i==='stus'){(CP.q.stu=CP.q.stu||{s:'',o:'num',f:'all'}).s=t.value;clearTimeout(it44);it44=setTimeout(keep,180);return}
 if(i==='atts'){CP.q.att=t.value;clearTimeout(it44);it44=setTimeout(keep,180);return}
 if(i==='pbs'){(CP.q.pb=CP.q.pb||{s:'',r:'all',l:'',o:''}).s=t.value;clearTimeout(it44);it44=setTimeout(keep,180);return}
 if(i==='attn'){CP.draft.n[t.dataset.s]=t.value;if(!CP.draft.dirty){CP.draft.dirty=true;const bar=$('#cp44 .sv44b');if(bar){bar.classList.add('dirty');bar.querySelector('span').textContent='لديك تعديلات لم تُعتمد';bar.querySelector('button').disabled=false}}return}
 if(i==='hwn'){const h=(c.hw||[]).find(x=>x.id===CP.hw);if(!h)return;h.nt=h.nt||{};h.nt[t.dataset.s]=t.value;clearTimeout(it44);it44=setTimeout(sv44,500);return}
 if(i==='gn'){S;c.gnote44=c.gnote44||{};(c.gnote44[CP.as]=c.gnote44[CP.as]||{})[t.dataset.s]=t.value;clearTimeout(it44);it44=setTimeout(sv44,500);return}});
$('#cp44').addEventListener('change',e=>{const t=e.target,i=t.dataset.i;if(!i)return;const c=C44();
 if(i==='attday'){const k=keyOfIso44(t.value);if(!k)return;CP.day=k===today()?null:k;CP.draft=null;return rtab44()}
 if(i==='pbl'){(CP.q.pb=CP.q.pb||{s:'',r:'all',l:'',o:''}).l=t.value;return rtab44()}
 if(i==='pbo'){(CP.q.pb=CP.q.pb||{s:'',r:'all',l:'',o:''}).o=t.value;return rtab44()}
 if(i==='gr'||i==='gb'){const aid=i==='gr'?CP.as:t.dataset.a2,a=(c.assess||[]).find(x=>x.id===aid);if(!a)return;c.grades=c.grades||{};const G=c.grades[aid]=c.grades[aid]||{};const raw=t.value.replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d));
  if(raw===''){delete G[t.dataset.s]}else{let v=+raw;if(isNaN(v))return;v=Math.max(0,Math.min(+a.max,v));G[t.dataset.s]=v;t.value=v}
  const i2=asInfo44(c,a);if(i2.g===i2.n&&i2.n&&!a.doneT){a.doneT=Date.now();act44(c,'gr',`اكتمل تصحيح «${esc(a.name)}»: المتوسط ${pct44(i2.avg)}`)}sv44();
  if(i==='gr'){const y=$('#cp44').scrollTop;const nx=t.closest('tr')&&t.closest('tr').nextElementSibling;rtab44();$('#cp44').scrollTop=y;if(nx&&e.isTrusted){const n=$(`#cp44 [data-i="gr"][data-s="${nx.querySelector('[data-i="gr"]')?.dataset.s}"]`);if(n)n.focus()}}return}});
/* sheet submit */
$('#sh44').addEventListener('submit',e=>{e.preventDefault();const c=C44(),f=e.target,k=CP.sh&&CP.sh.k;if(!k)return;const fd=new FormData(f);
 if(k==='part'||k==='beh'){const r=fd.get('reason'),opt=f.querySelector(`select[name=reason] option:checked`),v=opt&&opt.dataset.v!==undefined?+opt.dataset.v:0;
  if(CP.sh.id){const l=LOG.find(x=>x.id===CP.sh.id);if(!l)return shx44();if(r==='__note'){l.type='note';l.reason=(fd.get('note')||'').trim()||'ملاحظة';delete l.v;delete l.note}else{l.type=k==='part'?'pos':'neg';l.reason=r;l.v=v;l.note=(fd.get('note')||'').trim()}if(k==='part')l.lessonId=fd.get('lessonId')||l.lessonId;else{l.act=(fd.get('act')||'').trim();l.fs=fd.get('fs')?'open':'done'}put('log',LOG);sv44();shx44();return rtab44()}
  const ids=fd.getAll('sid');if(!ids.length)return toast('اختر طالبًا واحدًا على الأقل');const t=Date.now(),lid=k==='part'?(fd.get('lessonId')||''):(lessonFor44(c)||{}).id,note=(fd.get('note')||'').trim();
  if(k==='beh'&&r==='__note'&&!note)return toast('اكتب وصف الملاحظة');
  ids.forEach(sid=>{const en={id:uid(),t,day:today(),classId:c.id,lessonId:lid,sid};if(k==='part')Object.assign(en,{type:'pos',reason:r,v,note});else if(r==='__note')Object.assign(en,{type:'note',reason:note,act:(fd.get('act')||'').trim(),fs:fd.get('fs')?'open':'done'});else Object.assign(en,{type:'neg',reason:r,v,note,act:(fd.get('act')||'').trim(),fs:fd.get('fs')?'open':'done'});LOG.push(en)});put('log',LOG);
  act44(c,k==='part'?'part':'beh',`${k==='part'?'رصد مشاركة':'ملاحظة سلوكية'}: ${esc(r==='__note'?note:r)} · ${ids.length>1?ids.length+' طلاب':esc(nm44(c,ids[0]))}`);
  CP.sel=new Set();CP.bulk=false;sv44();shx44();toast(k==='part'?'سُجلت المشاركة':'سُجلت الملاحظة');return renderCP44()}
 if(k==='hw'){const ti=(fd.get('title')||'').trim();if(!ti)return toast('اكتب عنوان الواجب');const to=fd.getAll('to'),o={title:ti,text:(fd.get('text')||'').trim(),lessonId:fd.get('lessonId')||'',given:keyOfIso44(fd.get('given'))||today(),due:keyOfIso44(fd.get('due'))||'',to:to.length===c.students.length?[]:to,link:(fd.get('link')||'').trim()};
  if(o.due&&pk44(o.due)<pk44(o.given))return toast('موعد التسليم قبل تاريخ الإسناد');if(!to.length)return toast('اختر الطلاب المستهدفين');
  c.hw=c.hw||[];if(CP.sh.id){Object.assign((c.hw.find(x=>x.id===CP.sh.id)||{}),o)}else{const h={id:uid(),st:{},...o};c.hw.push(h);act44(c,'hw',`إضافة واجب «${esc(ti)}»${o.due?' · التسليم '+fdt44(o.due):''}`)}
  sv44();shx44();toast(CP.sh&&CP.sh.id?'حُفظ الواجب':'أُضيف الواجب');CP.tab='hw';return renderCP44()}
 if(k==='as')return saveAS44(c,false);
 if(k==='meta'){c.subject=(fd.get('subject')||'').trim();c.stage=(fd.get('stage')||'').trim();const t=(fd.get('term')||'').trim();if(fd.get('all')){S.settings.term44=t;S.classes.forEach(x=>delete x.term)}else c.term=t;sv44();shx44();return renderCP44()}});
function saveAS44(c,draft){const f=$('#sf44'),fd=new FormData(f),nm=(fd.get('name')||'').trim();if(!nm)return toast('اكتب اسم التقويم');const to=fd.getAll('to');if(!to.length&&!draft)return toast('اختر الطلاب المستهدفين');
 const o={name:nm,type:fd.get('type'),date:keyOfIso44(fd.get('date'))||'',lessonId:fd.get('lessonId')||'',skill:(fd.get('skill')||'').trim(),max:Math.max(1,+fd.get('max')||10),crit:(fd.get('crit')||'').trim(),items:(fd.get('items')||'').trim(),to:to.length===c.students.length?[]:to,draft:!!draft};
 c.assess=c.assess||[];let a=CP.sh.id&&c.assess.find(x=>x.id===CP.sh.id);if(a)Object.assign(a,o);else{a={id:uid(),...o};c.assess.push(a)}if(!o.draft&&!a.ann){a.ann=1;act44(c,'as',`إنشاء تقويم «${esc(nm)}»${o.date?' · '+fdt44(o.date):''}`)}
 sv44();shx44();toast(draft?'حُفظت المسودة':'اعتُمد التقويم');CP.tab='as';CP.as=draft?null:a.id;return renderCP44()}
/* =====================================================================
   wiring: every route into a class opens this page; the old page stays reachable from «المزيد»
   ===================================================================== */
const OCP44=openClassPage;
openClassPage=function(cid){return openCP44(cid)};
openClass=function(id){return openCP44(id,{sum:CP.pend,tab:CP.pend?'ov':undefined})};
/* end of class: remember what was done, then land on the class page */
$('#modal').addEventListener('click',e=>{const m=$('#modal');if(m.dataset.k!=='sum'||!e.target.closest('[data-sdone]'))return;const c=cls(),l=lsn(),ab=absent(),lg=todayLog().filter(x=>x.lessonId===l.id||!x.lessonId),hw=(c.hw||[]).find(h=>h.lessonId===l.id&&h.given===today());
 CP.pend={cid:c.id,lesson:l.title,present:c.students.length-ab.length,total:c.students.length,part:lg.filter(isPart44).length,beh:lg.filter(isBeh44).length,hw:hw?hwTitle44(hw):'',pages:board&&board.pages?board.pages.length:0};act44(c,'att',`انتهت حصة «${esc(l.title)}»: حضر ${CP.pend.present} من ${CP.pend.total}`);setTimeout(()=>{CP.pend=null},1500)},true);
/* «الدفتر» on the board now opens this page over the board */
openNB43=function(t){if(document.body.classList.contains('present'))return;closePop();$('#p31').hidden=true;openCP44(cls().id,{board:true,tab:'stu'})};
/* closing the page when the board opens from elsewhere */
{const _ob=openBoard;openBoard=function(){if(!$('#cp44').hidden&&CP.from!=='board')closeCP44();return _ob.apply(this,arguments)}}
addEventListener('resize',()=>{if(!$('#cp44').hidden)zoom44()});
