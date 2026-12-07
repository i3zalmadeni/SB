/* ===== v72: تبويب «الدروس» = تحضير الدروس بالحصص.
   ١) يختار المعلم اليوم من أيام الأسبوع، ٢) تظهر حصصه في ذلك اليوم من كل فصوله (الحصة، الفصل، المادة)،
   ٣) يختار الحصة فتظهر وحدات كتاب ذلك الفصل، ثم دروس الوحدة حسب فهرس الكتاب المرفوع في «إعدادات الفصل».
   الكتاب وفهرسه في «إعدادات الفصل»: رفع PDF أو اختياره، مطابقة أرقام الصفحات، واستخراج الفهرس (من علامات الملف أو من صفحة الفهرس) مع تعديله يدويًا.
   الدرس المختار يُحفظ في خطة الفصل لذلك اليوم (c.plan) كدرس عادي، فيعمل مع السبورة وبطاقة الدرس وصفحات الكتاب. ===== */
const P72={w:0,day:null,slot:null,u:null,edit:null,busy:0,newFor:null,newAt:0};
const bk72=c=>{if(c&&!c.bookId)sib84(c);return(S.books||[]).find(b=>b.id===(c&&c.bookId))||null};
/* v84: one book per class, chosen once. A class with no book takes the book of a class of the same grade and subject
   («الأول المتوسط / أ» and «الأول المتوسط / ب»), and choosing a book for one class gives it to those classes that have none */
const gr84=c=>String(c.name||'').split('/')[0].trim()+'|'+((c.core&&c.core.subject_code)||c.subject||'');
/* v96: one book per grade and subject, separate between grades (v95 undone at the user's request). A section takes its grade's book,
   and choosing a book for any section gives it to every section of the same grade and subject; other grades keep their own books */
function sib84(c){const B=S.books||[];if(!B.length||c.noBook84)return;const o=S.classes.find(x=>x!==c&&x.bookId&&gr84(x)===gr84(c)&&B.some(b=>b.id===x.bookId));
 if(o){c.bookId=o.bookId;clearTimeout(sib84.t);sib84.t=setTimeout(()=>{try{sv44()}catch(_){}},0)}}
function share84(c){if(!c.bookId)return;for(const x of S.classes)if(x!==c&&gr84(x)===gr84(c)){x.bookId=c.bookId;delete x.noBook84}}
const toc72=c=>{const b=bk72(c);return b&&Array.isArray(b.toc)?b.toc.filter(u=>u&&u.ls&&u.ls.length):[]};
const ordP72=p=>'الحصة '+(ORD58[p]||ar(p+1));
const cnt72=(n,one,two,few,many)=>n===1?one:n===2?two:ar(n)+' '+(n>2&&n<11?few:many);
/* each period keeps its own lesson (c.pp72['day#period']); the day's plan (c.plan) follows the first planned period, as the rest of the app reads it */
function slotL72(c,k,p){const pp=c.pp72||{},id=pp[k+'#'+p];if(id)return S.lessons.find(l=>l.id===id)||null;
 if(Object.keys(pp).some(x=>x.startsWith(k+'#')&&pp[x]))return null;return S.lessons.find(l=>l.id===(c.plan||{})[k])||null}
function setSlot72(c,k,p,id){c.pp72=c.pp72||{};c.plan=c.plan||{};const wd=new Date(k.replace(/-/g,'/')).getDay(),ps=((c.sched||{})[wd]||[]);
 if(!Object.keys(c.pp72).some(x=>x.startsWith(k+'#'))&&c.plan[k])for(const q of ps)c.pp72[k+'#'+q]=c.plan[k];
 if(id)c.pp72[k+'#'+p]=id;else delete c.pp72[k+'#'+p];
 const f=ps.map(q=>c.pp72[k+'#'+q]).find(Boolean)||Object.entries(c.pp72).filter(([x,v])=>x.startsWith(k+'#')&&v).map(x=>x[1])[0];if(f)c.plan[k]=f;else delete c.plan[k]}
function days72(){return week(P72.w)}
function slots72(d){const wd=d.getDay(),out=[];for(const c of S.classes){if(c.sample)continue;for(const p of ((c.sched||{})[wd]||[]))out.push({c,p})}return out.sort((a,b)=>a.p-b.p)}
/* page range of a lesson from the book index: from its page to the page before the next lesson */
function rng72(T,ui,li){{const l=T[ui]&&T[ui].ls[li];if(l&&l.p&&l.e)return l.e>l.p?l.p+' – '+l.e:String(l.p)}const flat=[];T.forEach((u,i)=>u.ls.forEach((l,j)=>flat.push({i,j,p:+l.p||0})));const k=flat.findIndex(x=>x.i===ui&&x.j===li),a=flat[k]&&flat[k].p;if(!a)return'';
 const nx=flat.slice(k+1).find(x=>x.p>a);const b=nx?Math.max(a,nx.p-1):a;return b>a?a+' – '+b:String(a)}
/* the lesson object for an index entry (one per book + unit + title, made the first time it is chosen) */
function lessonOf72(c,ui,li){const T=toc72(c),u=T[ui],t=u&&u.ls[li];if(!t)return null;const bk=bk72(c),key=bk.id+'|'+u.u+'|'+t.t;
 let l=S.lessons.find(x=>x.k72===key);if(!l){l={id:'l'+uid(),unit:u.u,title:t.t,pages:rng72(T,ui,li),goals:[],vocab:[],hw:'',book:{id:bk.id},k72:key};S.lessons.push(l)}
 else if(!l.pages){l.pages=rng72(T,ui,li)}return l}
function keyIdx72(c,l){if(!l||!l.k72)return null;const T=toc72(c);for(let i=0;i<T.length;i++)for(let j=0;j<T[i].ls.length;j++)if(c.bookId+'|'+T[i].u+'|'+T[i].ls[j].t===l.k72)return[i,j];return null}
/* the next lesson in the book after the last one planned for this class */
function next72(c){const T=toc72(c);let best=-1,n=0,pos={};T.forEach((u,i)=>u.ls.forEach((l,j)=>{pos[c.bookId+'|'+u.u+'|'+l.t]=n++}));
 for(const id of [...Object.values(c.plan||{}),...Object.values(c.pp72||{})]){const l=S.lessons.find(x=>x.id===id);if(l&&l.k72 in pos)best=Math.max(best,pos[l.k72])}
 n=0;for(let i=0;i<T.length;i++)for(let j=0;j<T[i].ls.length;j++){if(n===best+1)return[i,j];n++}return null}
function done72(c,l){if(!l)return false;const td=pd31d(today());return [...Object.entries(c.plan||{}),...Object.entries(c.pp72||{})].some(([k,v])=>v===l.id&&pd31d(k.split('#')[0])<td)}

function plan72(cur){const W=days72(),td=today();
 if(!P72.day||!W.some(d=>dk(d)===P72.day)){const t=W.find(d=>dk(d)===td)||W.find(d=>slots72(d).length)||W[0];P72.day=dk(t);P72.slot=null}
 const D=W.find(d=>dk(d)===P72.day),SL=slots72(D),B=bells();
 if(P72.slot&&!SL.some(s=>s.c.id+':'+s.p===P72.slot))P72.slot=null;
 const wl=P72.w===0?'هذا الأسبوع':P72.w===1?'الأسبوع القادم':P72.w===-1?'الأسبوع الماضي':hd(W[0],{day:'numeric',month:'long'})+' – '+hd(W[4],{day:'numeric',month:'long'});
 const days=W.map(d=>{const k=dk(d),xs=slots72(d),pl=xs.filter(s=>slotL72(s.c,k,s.p)).length;
  return `<button class="d72${k===P72.day?' on':''}${k===td?' td':''}${xs.length?'':' em'}" data-p72d="${k}"><b>${DAYS[d.getDay()]}</b><small>${hd(d,{day:'numeric',month:'long'})}</small><span>${xs.length?cnt72(xs.length,'حصة واحدة','حصتان','حصص','حصة'):'لا حصص'}${xs.length?` · <i>${ar(pl)}/${ar(xs.length)} محضّرة</i>`:''}</span>${k===td?'<em>اليوم</em>':''}</button>`}).join('');
 const rows=SL.length?SL.map(({c,p})=>{const l=slotL72(c,P72.day,p),id=c.id+':'+p,on=P72.slot===id;
  return `<li><button class="s72${on?' on':''}${c.id===cur.id?' me':''}${l?' ok':''}" data-p72s="${id}" style="--cc:${ccOf(c)}"><span class="o72"><b>${ordP72(p)}</b><small>${B[p]?tfmt(B[p]):''}</small></span>
   <span class="c72"><b>${esc(c.name)}</b><small>${esc(c.subject||'—')}</small></span>
   <span class="l72">${l?`<b>${esc(l.title)}</b><small>${esc(l.unit||'')}${l.pages?' · ص '+esc(l.pages):''}</small>`:'<i>اختر الدرس</i>'}</span>${ic('chev',16)}</button>${l?`<button class="go84" data-p84g="${id}" aria-label="افتح الدرس على السبورة" title="افتح الدرس">${ic('board',18)}<small>افتح</small></button>`:''}</li>`}).join('')
  :`<li class="e72">لا حصص لك يوم ${DAYS[D.getDay()]}. تُضبط الحصص من «إعدادات الفصل» في «المزيد».</li>`;
 return `<section class="pl72" style="--cc:${ccOf(cur)}">
 <header class="h72"><div><h3>${ic('cal',18)} تحضير الدروس</h3><small>اختر اليوم، ثم الحصة، ثم الدرس من فهرس الكتاب</small></div>
  <div class="nv72"><button data-p72w="-1" aria-label="الأسبوع السابق">${ic('chev',16)}</button><b>${wl}</b><button data-p72w="1" class="nx" aria-label="الأسبوع التالي">${ic('chev',16)}</button>${P72.w?'<button data-p72w="0" class="tx">اليوم</button>':''}</div></header>
 <div class="st72"><span class="n">١</span>اليوم</div><div class="dy72">${days}</div>
 <div class="bd72"><div><div class="st72"><span class="n">٢</span>حصص ${DAYS[D.getDay()]} ${hd(D,{day:'numeric',month:'long'})}</div><ol class="ps72">${rows}</ol></div></div>
 ${P72.slot?`<div class="pop84" role="dialog" aria-modal="true"><button class="bg84" data-p72c aria-label="إغلاق"></button>${pick72(D)}</div>`:''}</section>`}
/* v84: the index is read once, when the book is added, and kept with the book for every class and period.
   An index read before v84 with letters swapped by the old reader («اجلرب») is read again once, quietly, on the device that has the file */
const UP84={};
async function up84(bk){if(UP84[bk.id]||bk.tocV||P72.busy)return;UP84[bk.id]=1;const s=tocTxt72(bk.toc||[]);
 if(!/\uFFFD|(^|\s)ا[جخحمت]ل|(^|\s)(اجلرب|املعادالت|اختبار منت)/.test(s))return;
 let R=null;try{R=await readToc72(bk)}catch(e){}if(!R||!R.T||!R.T.length)return;
 bk.toc=R.T;bk.tocAt=Date.now();bk.tocV=84;sv44();toast('حُدّث فهرس «'+bk.name+'» بقراءة أدق');try{if(CP.tab==='ls'&&!$('#cp44').hidden){const y=$('#cp44').scrollTop;rtab44();$('#cp44').scrollTop=y}}catch(_){}}
/* v84: the lesson this class had before this period (an earlier day, or an earlier period the same day) */
function prev84(c,day,p){const t0=pd31d(day).getTime(),xs=[];
 for(const [k,v] of Object.entries(c.pp72||{})){if(!v)continue;const [d,q]=k.split('#'),t=pd31d(d).getTime();if(t<t0||(t===t0&&+q<p))xs.push({t,q:+q,id:v,d})}
 for(const [d,v] of Object.entries(c.plan||{})){if(!v)continue;const t=pd31d(d).getTime();if(t<t0&&!xs.some(x=>x.d===d))xs.push({t,q:-1,id:v,d})}
 xs.sort((a,b)=>a.t-b.t||a.q-b.q);for(let i=xs.length-1;i>=0;i--){const l=S.lessons.find(x=>x.id===xs[i].id);if(l)return{l,d:xs[i].d}}return null}

function pick72(D){const [cid,ps]=P72.slot.split(':'),p=+ps,c=S.classes.find(x=>x.id===cid);if(!c)return'';const T=toc72(c),bk=bk72(c),l=slotL72(c,P72.day,p),td=dk(D)===today();
 const at=keyIdx72(c,l),nx=next72(c);if(P72.u===null||P72.u>=T.length)P72.u=at?at[0]:nx?nx[0]:0;
 const cu=l?`<div class="cu72"><div><small>الدرس المختار</small><b>${esc(l.title)}</b><span>${esc(l.unit||'')}${l.pages?' · ص '+esc(l.pages):''}</span></div>
  <div class="ac72">${td?`<button class="pr" data-p72go>${ic('play',16)} ابدأ الحصة</button>`:''}<button data-p72e>${ic('pencil',16)} تعديل الدرس</button><button class="gh" data-p72x>إزالة</button></div></div>`:'';
 if(bk&&T.length)setTimeout(()=>up84(bk),0);
 const pv=prev84(c,P72.day,p),pvA=pv&&keyIdx72(c,pv.l);if(P72.u===null&&pvA&&!at)P72.u=pvA[0];
 const pc=pv?`<div class="pv84${l&&l.id===pv.l.id?' on':''}"><div><small>الدرس السابق · ${DAYS[pd31d(pv.d).getDay()]} ${hd(pd31d(pv.d),{day:'numeric',month:'long'})}</small><b>${esc(pv.l.title)}</b><span>${esc(pv.l.unit||'')}${pv.l.pages?' · ص '+esc(pv.l.pages):''}</span></div>
  ${l&&l.id===pv.l.id?'<i>✓ استكمال</i>':`<button class="pr" data-p84c="${pv.l.id}">${ic('play',15)} استكمال</button>`}</div>`:'';
 let body;
 const BK=(S.books||[]).filter(b=>b.toc&&b.toc.length);
 if(!T.length&&!bk&&BK.length)body=`<div class="nb72 bk84"><b>اختر كتاب هذا الفصل</b><p>يُعتمد مرة واحدة لهذا الفصل ولفصول الصف نفسه، ثم تختار دروسه من فهرسه في كل حصة.</p>
  ${BK.map(b=>`<button class="pr" data-p84b="${b.id}">${ic('book',16)} ${esc(b.name)}</button>`).join('')}<button data-p72set="${c.id}">كتاب آخر من «إعدادات الفصل»</button></div>`;
 else if(!T.length)body=`<div class="nb72"><b>${bk?'لم يُستخرج فهرس كتاب هذا الفصل بعد':'لم يُرفع كتاب لهذا الفصل'}</b><p>${bk?'افتح «إعدادات الفصل» واستخرج الفهرس من الكتاب، أو اكتبه بنفسك.':'ارفع كتاب الطالب PDF في «إعدادات الفصل»، فتظهر هنا وحداته ودروسه.'}</p><button class="pr" data-p72set="${c.id}">${ic('book',16)} إعدادات الفصل</button></div>`;
 else body=`<div class="st72"><span class="n">٣</span>${pv?'أو اختر درسًا جديدًا: ':''}الوحدة ثم الدرس <small>${esc(bk.name)}</small></div><div class="un72">${T.map((u,i)=>{const op=i===P72.u,nd=u.ls.filter(t=>done72(c,S.lessons.find(x=>x.k72===c.bookId+'|'+u.u+'|'+t.t))).length;
  return `<div class="u72${op?' op':''}"><button class="uh72" data-p72u="${i}" aria-expanded="${op}"><span class="ub">${ar(i+1)}</span><span><b>${esc(u.u)}</b><small>${(k=>cnt72(k,'درس واحد','درسان','دروس','درسًا'))(u.ls.filter(t=>t.n).length||u.ls.length)}${nd?` · قُدّم ${ar(nd)}`:''}</small></span>${ic('chev',16)}</button>
  ${op?`<div class="lz72">${u.ls.map((t,j)=>{const L=S.lessons.find(x=>x.k72===c.bookId+'|'+u.u+'|'+t.t),sel=at&&at[0]===i&&at[1]===j,dn=done72(c,L),isN=!sel&&nx&&nx[0]===i&&nx[1]===j;
   return `<button class="${sel?'on':''}${dn?' dn':''}" data-p72l="${i}:${j}"><span class="k${t.n?' n81':''}">${sel?'✓':t.n?esc(t.n):'•'}</span><span class="t">${esc(t.t)}</span>${isN?'<i class="nx">التالي</i>':!sel&&pvA&&pvA[0]===i&&pvA[1]===j?'<i class="pv84">السابق</i>':dn?'<i>قُدّم</i>':''}<small>${t.p?'ص '+esc(pg81(t).replace('-','–')):''}</small></button>`}).join('')}</div>`:''}</div>`}).join('')}</div>`;
 return `<aside class="pk72"><header><div><small>${ordP72(p)} · ${DAYS[D.getDay()]} ${hd(D,{day:'numeric',month:'long'})}</small><h4>${esc(c.name)}${c.subject?' · '+esc(c.subject):''}</h4></div><button class="x72" data-p72c aria-label="إغلاق">${ic('x55',18)}</button></header>
 ${cu}${pc}${body}<button class="ot72" data-p72n>${ic('plus',15)} درس من خارج الفهرس</button></aside>`}

/* «الدروس» tab: the planner above the lesson journey of this class (the old week strip is replaced by the planner) */
{const _l=ls67;ls67=function(c){const all=S.lessons,bid=c.bookId;
 /* this class's journey: lessons of its own book (in index order) and lessons not from any book */
 const T=toc72(c),ord={};let n=0;T.forEach(u=>u.ls.forEach(t=>{ord[bid+'|'+u.u+'|'+t.t]=n++}));
 const mine=all.filter(l=>!l.k72||(bid&&l.k72.startsWith(bid+'|')));const own=mine.filter(l=>l.k72 in ord).sort((a,b)=>ord[a.k72]-ord[b.k72]);
 S.lessons=[...own,...mine.filter(l=>!(l.k72 in ord))];let h;try{h=_l.apply(this,arguments)}finally{S.lessons=all}
 /* the planner takes the place of the old week strip (same position, so the old view's tap forwarding still matches) */
 return h.replace(/<section class="wk32">[\s\S]*?<\/section>/,()=>plan72(c))}}
/* planner taps are handled here, before the old lessons view's tap forwarding (which listens on document) */
addEventListener('click',e=>{const t=e.target.closest&&e.target.closest('#cp44 .pl72 :is([data-p72d],[data-p72w],[data-p72s],[data-p72u],[data-p72l],[data-p72c],[data-p72e],[data-p72x],[data-p72go],[data-p72n],[data-p72set],[data-p84c],[data-p84b],[data-p84g])');if(!t){if(e.target.closest&&e.target.closest('#cp44 .pl72'))e.stopPropagation();return}
 e.stopPropagation();e.preventDefault();const d=t.dataset,y=$('#cp44').scrollTop,re=()=>{rtab44();$('#cp44').scrollTop=y};
 if(d.p72w!==undefined){P72.w=+d.p72w===0?0:P72.w+(+d.p72w);P72.day=null;P72.slot=null;return re()}
 if(d.p72d){P72.day=d.p72d;P72.slot=null;return re()}
 if(d.p72s){P72.slot=P72.slot===d.p72s?null:d.p72s;P72.u=null;return re()}
 if('p72c' in d){P72.slot=null;return re()}
 /* v84: open a prepared period's lesson straight on the board (no attendance, unlike «ابدأ الحصة») */
 if(d.p84g){const [gc,gp]=d.p84g.split(':'),cc=S.classes.find(x=>x.id===gc),gl=cc&&slotL72(cc,P72.day,+gp);if(!gl)return;
  S.cur.classId=cc.id;S.cur.lessonId=gl.id;saveS();closeCP44();$('#veil').hidden=true;try{closeEdges()}catch(_){}return openBoard()}
 if(d.p72u!==undefined){P72.u=P72.u===+d.p72u?-1:+d.p72u;return re()}
 const [cid,ps]=(P72.slot||'').split(':'),p=+ps,c=S.classes.find(x=>x.id===cid),D=new Date(P72.day.replace(/-/g,'/'));D.setHours(12);if(!c)return;
 if(d.p72l){const [i,j]=d.p72l.split(':').map(Number),l=lessonOf72(c,i,j);if(!l)return;setSlot72(c,P72.day,p,l.id);sv44();P72.slot=null;toast('حُضّر درس «'+l.title+'» لـ'+c.name);return re()}
 if(d.p84b){c.bookId=d.p84b;delete c.noBook84;share84(c);sv44();P72.u=null;toast('اعتُمد الكتاب لـ'+c.name);return re()}
 if(d.p84c){const l=S.lessons.find(x=>x.id===d.p84c);if(!l)return;setSlot72(c,P72.day,p,l.id);sv44();P72.slot=null;toast('استكمال «'+l.title+'» في '+ordP72(p));return re()}
 const l=slotL72(c,P72.day,p);
 if('p72x' in d){setSlot72(c,P72.day,p,null);sv44();return re()}
 if('p72e' in d&&l)return editLesson(l);
 if('p72go' in d&&l)return startPeriod(c.id,l.id);
 if('p72n' in d){P72.newFor={cid:c.id,day:P72.day,p};P72.newAt=Date.now();return editLesson()}
 if(d.p72set){if(CP.cid!==c.id)openCP44(c.id,{tab:'ls'});return sched59()}},true);
/* a new lesson written from the planner goes to the chosen period, and the planner stays open */
{const _ob=openBoard;openBoard=function(){const n=P72.newFor;if(n&&Date.now()-P72.newAt<30*60e3&&!$('#cp44').hidden){P72.newFor=null;const c=S.classes.find(x=>x.id===n.cid),l=S.lessons.find(x=>x.id===S.cur.lessonId);
  if(c&&l){setSlot72(c,n.day,n.p,l.id);sv44();toast('حُفظ الدرس وحُضّر للحصة')}try{rtab44()}catch(_){}return Promise.resolve()}return _ob.apply(this,arguments)}}
/* cancelling the new-lesson form forgets the pending period (saving calls openBoard right after closeModal, before this runs) */
{const _cm=closeModal;closeModal=function(){const r=_cm.apply(this,arguments);if(P72.newFor)setTimeout(()=>{P72.newFor=null},0);
 if(CP.tab==='ls'&&!$('#cp44').hidden)setTimeout(()=>{try{const y=$('#cp44').scrollTop;rtab44();$('#cp44').scrollTop=y}catch(_){}},0);return r}}

/* ===== «إعدادات الفصل»: كتاب الفصل وفهرسه ===== */
const pg81=l=>l.p?(l.e&&l.e>l.p?l.p+'-'+l.e:String(l.p)):'';
const tocTxt72=T=>T.map(u=>'# '+u.u+'\n'+u.ls.map(l=>(l.n?l.n+' | ':'')+l.t+(l.p?' | '+pg81(l):'')).join('\n')).join('\n\n');
/* a line: «١-٢ | القوى والأسس | ١٧-٢٠», or «التهيئة | ١١», or «القوى والأسس ١٧» */
function parseTxt72(s){const T=[];let u=null;for(let ln of String(s||'').split('\n')){ln=nrm72(ln);if(!ln)continue;
 if(ln[0]==='#'){u={u:ln.replace(/^#+\s*/,'').trim()||'وحدة',ls:[]};T.push(u);continue}
 let n='',p=0,e=0,t;const parts=ln.split('|').map(x=>x.trim());
 if(parts.length>1){if(/^\d{1,2}\s?[-–]\s?\d{1,2}$/.test(parts[0])){n=parts.shift().replace(/\s/g,'').replace('–','-')}
  const last=parts[parts.length-1].match(/^(\d{1,3})(?:\s*[-–]\s*(\d{1,3}))?$/);if(last&&parts.length>1){parts.pop();p=+last[1];e=last[2]?+last[2]:0}t=parts.join(' ')}
 else{const x=tok81(ln);n=x.num;p=x.p;e=x.e;t=x.t}
 t=(t||'').replace(/[|\s.…·_]+$/,'').trim();if(!t)continue;if(!u){u={u:'الوحدة الأولى',ls:[]};T.push(u)}const o={t,p,e};if(n)o.n=n;u.ls.push(o)}
 T.forEach(x=>x.ls.forEach((l,i)=>{if(l.p&&!l.e){const nx=x.ls.slice(i+1).find(z=>z.p>l.p)||(T[T.indexOf(x)+1]||{ls:[]}).ls.find(z=>z.p>l.p);l.e=nx?nx.p-1:l.p}}));
 return T.filter(u=>u.ls.length)}
function bookSec72(c){const B=S.books||[],bk=bk72(c),T=toc72(c),ed=P72.edit===c.id;
 return `<section class="sx72"><h4>${ic('book',18)} كتاب الفصل وفهرسه</h4><p>ارفع كتاب الطالب PDF، ثم استخرج فهرسه، فتختار في تبويب «الدروس» درس كل حصة من وحدات الكتاب.</p>
 <div class="bf72"><label>الكتاب<select data-bk72>${B.length?'':'<option value="">لا يوجد كتاب بعد</option>'}${B.length?'<option value="">بلا كتاب</option>':''}${B.map(b=>`<option value="${b.id}" ${c.bookId===b.id?'selected':''}>${esc(b.name)} (${ar(b.n)} صفحة)</option>`).join('')}</select></label>
 <label class="up72">${ic('plus',16)} رفع كتاب PDF<input type="file" data-bku72 accept="application/pdf,.pdf" hidden></label>
 ${bk?`<button type="button" class="dl83${P72.del===bk.id?' sure':''}" data-bkd83="${bk.id}">${P72.del===bk.id?'اضغط مرة أخرى لحذف الكتاب':'حذف هذا الكتاب'}</button>`:''}
 ${bk?`<label>الصفحة ١ في الكتاب المطبوع هي صفحة رقم … في الملف<input data-bko72 inputmode="numeric" value="${ar((bk.off||0)+1)}">${!bk.offSet&&bk.off?'<small class="ok82">عُرفت من أرقام صفحات الكتاب تلقائيًا</small>':''}</label>`:''}</div>
 ${bk?`<div class="tc72"><div class="th72"><b>الفهرس</b><small>${T.length?`${cnt72(T.length,'وحدة واحدة','وحدتان','وحدات','وحدة')} · ${(k=>cnt72(k,'درس واحد','درسان','دروس','درسًا'))(T.reduce((a,u)=>a+(u.ls.filter(l=>l.n).length||u.ls.length),0))}`:'لم يُستخرج بعد'}</small>
  <span>${ed?'':`<button class="pr" data-tx72="auto" ${P72.busy?'disabled':''}>${P72.busy?'جارٍ القراءة…':T.length?'أعد الاستخراج من الكتاب':'استخرج الفهرس من الكتاب'}</button><button data-tx72="ed">${T.length?'تعديل':'اكتبه بنفسك'}</button>`}</span></div>
  ${ed?`<div class="ed72${PDFok72(bk)?' two':''}"><div><textarea data-tt72 rows="12" dir="rtl" placeholder="# الوحدة الأولى: الأعداد النسبية&#10;الأعداد النسبية | 12&#10;جمع الأعداد النسبية وطرحها | 16">${esc(P72.draft!=null?P72.draft:tocTxt72(T))}</textarea>
  <p class="nt72">سطر يبدأ بـ # = وحدة. كل سطر بعده = درس، ثم | ثم رقم صفحته في الكتاب المطبوع.</p><div class="ac72"><button class="pr" data-tx72="sv">حفظ الفهرس</button><button class="gh" data-tx72="cx">إلغاء</button></div></div>${PDFok72(bk)?pvHTML72(bk):''}</div>`
  :T.length?`<ol class="tl72">${T.map(u=>`<li><b>${esc(u.u)}</b><span>${u.ls.map(l=>`<i class="${l.n?'':'x81'}">${l.n?`<em>${esc(l.n)}</em> `:''}${esc(l.t)}${l.p?` <small>ص ${esc(pg81(l).replace('-','–'))}</small>`:''}</i>`).join('')}</span></li>`).join('')}</ol>`:''}</div>`:''}</section>`}
{const _s=sched59;sched59=function(){_s();const c=C44(),box=SCH59.querySelector('.sc59');if(!c||!box)return;const old=box.querySelector('.sx72');if(old)old.remove();
 const last=box.querySelector('.sx64:last-of-type')||box.querySelector('header');last.insertAdjacentHTML('afterend',bookSec72(c))}}
function reSec72(){const c=C44(),s=SCH59.querySelector('.sx72');if(c&&s)s.outerHTML=bookSec72(c);fillPv72()}
/* the page picture is offered when this device has the book file */
const PDFok72=bk=>!!(bk&&(mem['pdf:'+bk.id]||pdfDocs[bk.id]||bk.n));
SCH59.addEventListener('change',async e=>{const t=e.target,c=C44();if(!c)return;
 if(t.matches('[data-bk72]')){c.bookId=t.value||'';if(c.bookId){delete c.noBook84;share84(c)}else c.noBook84=1;P72.edit=null;P72.draft=null;sv44();reSec72();const bk=bk72(c);if(bk&&!toc72(c).length){toast('جارٍ قراءة فهرس الكتاب…');auto72(c,bk)}return}
 if(t.matches('[data-bko72]')){const bk=bk72(c);if(!bk)return;bk.off=Math.max(0,(+digits(t.value)||1)-1);bk.offSet=1;try{Object.keys(LT45).forEach(k=>{if(k.startsWith(bk.id+':'))delete LT45[k]})}catch(_){}sv44();return toast('حُفظت مطابقة الصفحات')}
 if(t.matches('[data-bku72]')&&t.files[0]){const f=t.files[0];toast('جارٍ تجهيز الكتاب…');
  try{const buf=await f.arrayBuffer(),id='k'+uid();put('pdf:'+id,buf);mem['pdf:'+id]=buf;await loadPdf();const doc=await pdfjsLib.getDocument({data:new Uint8Array(buf.slice(0)),isEvalSupported:false}).promise;pdfDocs[id]=doc;
   S.books=S.books||[];const bk={id,name:f.name.replace(/\.pdf$/i,''),n:doc.numPages,off:0};S.books.push(bk);c.bookId=id;delete c.noBook84;share84(c);sv44();reSec72();toast('أُضيف الكتاب: '+ar(doc.numPages)+' صفحة، وجارٍ قراءة فهرسه…');await auto72(c,bk)}
  catch(err){toast('تعذّر فتح الملف. تأكد أنه PDF وأن الإنترنت متاح لأول مرة')}}});
SCH59.addEventListener('input',e=>{if(e.target.matches('[data-tt72]'))P72.draft=e.target.value});
/* v83: delete an uploaded book (second tap confirms): its file on this device, its index, and its link to every class */
SCH59.addEventListener('click',e=>{const b=e.target.closest('[data-bkd83]');if(!b)return;e.stopPropagation();const id=b.dataset.bkd83;
 if(P72.del!==id){P72.del=id;reSec72();setTimeout(()=>{if(P72.del===id){P72.del=null;reSec72()}},5000);return}
 P72.del=null;const bk=(S.books||[]).find(x=>x.id===id);if(!bk)return;S.books=S.books.filter(x=>x.id!==id);
 for(const c of S.classes)if(c.bookId===id)c.bookId='';try{put('pdf:'+id,null);delete mem['pdf:'+id];delete pdfDocs[id]}catch(_){}
 try{Object.keys(LT45).forEach(k=>{if(k.startsWith(id+':'))delete LT45[k]});Object.keys(PV72).forEach(k=>{if(k.startsWith(id+':'))delete PV72[k]})}catch(_){}
 P72.edit=null;P72.draft=null;sv44();reSec72();toast('حُذف الكتاب «'+bk.name+'»')},true);
SCH59.addEventListener('change',e=>{if(!e.target.matches('[data-pvn72]'))return;const bk=bk72(C44());if(!bk)return;const ta=SCH59.querySelector('[data-tt72]');if(ta)P72.draft=ta.value;P72.pv=Math.max(1,Math.min(bk.n||1,+digits(e.target.value)||1));bk.tocP=P72.pv;reSec72()});
SCH59.addEventListener('click',e=>{const b=e.target.closest('[data-pv72]');if(!b)return;e.stopPropagation();const bk=bk72(C44());if(!bk)return;const ta=SCH59.querySelector('[data-tt72]');if(ta)P72.draft=ta.value;P72.pv=Math.max(1,Math.min(bk.n||1,(P72.pv||1)+(+b.dataset.pv72)));bk.tocP=P72.pv;reSec72()},true);
SCH59.addEventListener('click',async e=>{const b=e.target.closest('[data-tx72]');if(!b)return;e.stopPropagation();const c=C44(),bk=bk72(c),k=b.dataset.tx72;if(!bk)return;
 if(k==='ed'){P72.edit=c.id;P72.draft=null;P72.pv=bk.tocP||P72.pv||1;return reSec72()}
 if(k==='cx'){P72.edit=null;P72.draft=null;return reSec72()}
 if(k==='sv'){const T=parseTxt72(SCH59.querySelector('[data-tt72]').value);bk.toc=T;bk.tocAt=Date.now();bk.tocV='m';P72.edit=null;P72.draft=null;sv44();reSec72();return toast(T.length?`حُفظ الفهرس: ${cnt72(T.length,'وحدة واحدة','وحدتان','وحدات','وحدة')}`:'الفهرس فارغ')}
 if(k==='auto')return auto72(c,bk);
 if(k==='ai'){const ta=SCH59.querySelector('[data-tt72]');if(ta)P72.draft=ta.value;return ai72(c,bk)}},true);
/* v80: reading the index. Bookmarks first, then the «فهرس/المحتويات» pages as text. A scanned book (pictures only) has no text
   to read, so the editor opens beside a picture of the index page: on the iPad the text in the picture can be selected (Live Text)
   and pasted, or the assistant reads it where it is available. */
async function auto72(c,bk,quiet){if(P72.busy)return;P72.busy=1;reSec72();let R=null;
 try{R=await readToc72(bk)}catch(e){R={T:[],why:'err'}}P72.busy=0;
 if(R===null){reSec72();return toast('ملف الكتاب غير موجود على هذا الجهاز. ارفعه مرة أخرى، أو اكتب الفهرس بنفسك')}
 const T=R.T||[];bk.tocP=R.page||bk.tocP||0;bk.tocWhy=T.length?'':R.why;
 if(T.length){bk.toc=T;bk.tocAt=Date.now();bk.tocV=84;sv44();P72.edit=null;reSec72();toast(`استُخرج الفهرس: ${cnt72(T.length,'وحدة واحدة','وحدتان','وحدات','وحدة')} و${(k=>cnt72(k,'درس واحد','درسان','دروس','درسًا'))(T.reduce((a,u)=>a+(u.ls.filter(l=>l.n).length||u.ls.length),0))}. راجعه وعدّله إن لزم`);return}
 sv44();P72.edit=c.id;P72.draft=tocTxt72(toc72(c));P72.pv=bk.tocP||Math.min(bk.n||1,4);reSec72();
 toast(R.why==='scan'?'الكتاب صور ممسوحة لا نص فيها، فلا يمكن قراءة فهرسه تلقائيًا. انسخه من صورة صفحة الفهرس بجانب المربع':'لم أجد صفحة الفهرس في نص الكتاب. اختر صفحة الفهرس بجانب المربع وانسخ منها')}

const nrm72=s=>digits(String(s||'').normalize('NFKC')).replace(/[۰-۹]/g,d=>'۰۱۲۳۴۵۶۷۸۹'.indexOf(d)).replace(/ـ/g,'').replace(/[‎‏‪-‮⁦-⁩]/g,'').replace(/\s+/g,' ').trim();
const isU72=t=>/^(ال)?(وحدة|فصل|باب)(\s|$)|^(الوحدة|الفصل|الباب)/.test(t);
/* v82: the printed page number of the book, read from the pages themselves (the lone number at the top or bottom of a page).
   The difference «file page − printed page» that most pages agree on is the book's offset; a value the teacher typed is kept. */
async function off82(d){const n=d.numPages,ps=[];const a=Math.min(n,Math.max(6,Math.round(n*.08))),z=Math.max(a,n-3);for(let k=0;k<14;k++){const i=Math.round(a+(z-a)*k/13);if(!ps.includes(i))ps.push(i)}
 const F={};for(const i of ps){try{const pg=await d.getPage(i),H=pg.view[3]-pg.view[1],tc=await pg.getTextContent(),seen=new Set();
  for(const it of tc.items){const v=nrm72(it.str);if(!/^\d{1,3}$/.test(v))continue;const y=it.transform[5]-pg.view[1];if(y>H*.1&&y<H*.9)continue;const df=i-(+v);if(df<0||df>60||seen.has(df))continue;seen.add(df);F[df]=(F[df]||0)+1}}catch(e){}}
 const best=Object.entries(F).sort((x,y)=>y[1]-x[1])[0];return best&&best[1]>=3&&best[1]>=ps.length*.3?+best[0]:null}
async function readToc72(bk){let d;try{d=await pdfDoc(bk.id)}catch(e){return null}
 if(!bk.offSet){const o=await off82(d).catch(()=>null);if(o!==null&&o!==(bk.off||0)){bk.off=o;try{Object.keys(LT45).forEach(k=>{if(k.startsWith(bk.id+':'))delete LT45[k]})}catch(_){}}}
 let T=await outline72(d,bk).catch(()=>null);if(T&&T.length)return{T,why:'',page:0};
 return await text72(d,bk).catch(()=>({T:[],why:'err'}))}
async function outline72(d,bk){const o=await d.getOutline();if(!o||!o.length)return[];
 const pg=async it=>{try{let x=it.dest;if(typeof x==='string')x=await d.getDestination(x);if(!x||!x[0])return 0;const i=typeof x[0]==='number'?x[0]:await d.getPageIndex(x[0]);return Math.max(1,i+1-(bk.off||0))}catch(e){return 0}};
 const T=[];const walk=async(items,par)=>{for(const it of items){const t=nrm72(it.title);if(!t)continue;const kids=(it.items||[]).filter(k=>nrm72(k.title));
  if(kids.length&&kids.every(k=>!(k.items||[]).length)){const u={u:par&&!isU72(t)?par+' · '+t:t,ls:[]};for(const k of kids)u.ls.push({t:nrm72(k.title),p:await pg(k)});T.push(u)}
  else if(kids.length)await walk(kids,t);
  else{if(isU72(t)||!T.length)T.push({u:t,ls:[]});else T[T.length-1].ls.push({t,p:await pg(it)})}}};
 await walk(o,'');
 /* «١-٢ القوى والأسس» → lesson number apart from its title; pages to the page before the next entry */
 T.forEach(u=>u.ls.forEach(l=>{const m=l.t.match(/^(\d{1,2})\s?[-–]\s?(\d{1,2})\s+(.+)$/);if(m){l.n=m[1]+'-'+m[2];l.t=m[3]}}));
 const fl=T.flatMap(u=>u.ls);fl.forEach((l,i)=>{const nx=fl.slice(i+1).find(z=>z.p>l.p);if(l.p)l.e=nx?Math.max(l.p,nx.p-1):l.p});
 return T.filter(u=>u.ls.length&&!/^(الفهرس|المحتويات|المقدمة|مقدمة)$/.test(u.u))}
/* one page as lines; parts of a line far apart (two columns, or a title and its page number) are kept apart by «¦» */
/* some files keep Arabic in drawing order (letters reversed). Words start with «ال» and end with «ة/ى», never the reverse:
   the page is read the way that scores higher, piece by piece, so the order of the pieces is kept */
const flip82=x=>arN72(x)<2?x:[...digits(x)].reverse().join('').replace(/\d+(?:[\-.\/]\d+)*/g,m=>[...m].reverse().join(''));
const sc82=x=>(x.match(/(^|\s)(ال|وال|بال|لل)/g)||[]).length+(x.match(/[ةى](?=[\s:،)]|$)/g)||[]).length-(x.match(/(^|\s)[ةى]/g)||[]).length-(x.match(/(\S)(لا|لاو|لاب)(?=\s|$)/g)||[]).length;
/* v84: pdf.js 3.11 joins the letters of one glyph (a ligature such as «لج» or «لا») and then reverses the whole Arabic run, so
   those letters come out swapped («الجبر» → «اجلرب»). The worker is loaded patched so a glyph's own letters are reversed first.
   If the patch cannot be applied the worker is loaded as before. */
loadPdf=function(){return pdfReady||(pdfReady=(async()=>{let ok=false;
  try{const r=await fetch(PDFJS+'pdf.worker.min.js');if(r.ok){let w=await r.text();const re=/saveLastChar\((\w+)\)&&(\w+)\.str\.push\(" "\);\2\.str\.push\(\1\)/;
   if(re.test(w)){w='self.rv84=g=>g&&g.length>1&&/[\\u0600-\\u06ff\\ufb50-\\ufdff\\ufe70-\\ufeff]/.test(g)?[...g].reverse().join(""):g;\n'+w.replace(re,(m,d,u)=>`saveLastChar(${d})&&${u}.str.push(" ");${u}.str.push(self.rv84(${d}))`);
    await loadScript(URL.createObjectURL(new Blob([w],{type:'text/javascript'})));ok=!!(window.pdfjsWorker)}}}catch(e){}
  if(!ok)await loadScript(PDFJS+'pdf.worker.min.js');await loadScript(PDFJS+'pdf.min.js');pdfjsLib.GlobalWorkerOptions.workerSrc=PDFJS+'pdf.worker.min.js'})().catch(e=>{pdfReady=null;throw e}))};
/* v84: books of the ministry print numbers in pieces (١٠ + 3 = ١٠3، «١ -» + 3 …): touching number pieces are read left to right
   as they are seen on the page. A piece pdf.js marked right-to-left has its runs of digits kept and the rest reversed */
const vis84=it=>it.dir!=='rtl'?it.str:(it.str.match(/[\d٠-٩]+|[^\d٠-٩]+/g)||[]).reverse().map(t=>/[\d٠-٩]/.test(t)?t:[...t].reverse().join('')).join('');
function num84(row){const isN=it=>/^[\d٠-٩\s\-–]+$/.test(it.str),out=[];
 for(const it of row){const l=out[out.length-1],h=Math.abs(it.transform[3])||10;
  if(isN(it)&&l&&l.n84&&l.x-(it.transform[4]+(it.width||0))<h*.6){l.g.push(it);l.x=it.transform[4];continue}
  out.push(isN(it)?{n84:1,g:[it],x:it.transform[4],r:it.transform[4]+(it.width||0),transform:it.transform}:it)}
 return out.map(o=>{if(!o.n84)return o;if(o.g.length===1&&!/[\d٠-٩]/.test(o.g[0].str))return o.g[0];const g=[...o.g].reverse();let s='',px=null;
  for(const it of g){const h=Math.abs(it.transform[3])||10;if(px!==null&&it.transform[4]-px>h*.35)s+=' ';s+=vis84(it);px=it.transform[4]+(it.width||0)}
  return{str:s,dir:'ltr',transform:[...o.transform.slice(0,4),o.x,o.transform[5]],width:o.r-o.x}})}
/* v84: what the book's fonts leave behind: an unknown mark (U+FFFD) inside س/ش/ص/ض, and lam-alef as «لا» or «لأ» in titles.
   A word that is not known is matched to a known index word that has the same letters when these are taken as one */
const LX84=('استكشاف منتصف الفصل فصل الفصول النسبة النسب والتناسب التناسب التناسبات تناسب الاختبار اختبار الاختبارات اختبارات المعادلات معادلات المعادلة '
 +'القياس الرسم الصحيحة الأعداد الضرب ضرب الطرح طرح القسمة قسمة الجمع جمع الإحصاء الهندسة المساحة الاحتمالات الاحتمال المضاعف الأسس القوى الكسور الوحدات '
 +'الخطية الدوال التراكمي مراجعة التهيئة الأشكال الأشكال المستوى السطح الحجم القواسم العشرية المئوية المسألة استراتيجية حل الجبر الجبرية العبارات المتغيرات '
 +'الخصائص المسائل الإحداثي المطلقة القيمة مقارنة وترتيبها البحث نمط الحساب الذهني المضلعات الزوايا المثلثات الدائرة محيط المحيط مساحة المنشور الأسطوانة '
 +'الهرم المخروط الأشكال الثلاثية الأبعاد تمثيل البيانات البياني الإحصائية التمثيلات المتوسطات المدى التباين العينات التجارب الاحتمالية الأحداث المركبة '
 +'الإنجليزية المترية المعدل مقياس عكسيا الخطوتين باستعمال النماذج الكسرية والعشرية الأولية التحليل العوامل الأكبر المشترك الأصغر تقدير التقريب '
 +'الأنماط المتتابعات الاستقصاء الاستدلال الهندسي التحويلات الهندسية الانعكاس الانسحاب الدوران التكبير التصغير التشابه التطابق فيثاغورس الجذور التربيعية '
 +'الأسية الأعداد النسبية غير الضرب والقسمة الجمع والطرح المتباينات المتباينة الميل التغير الطردي والدوال والأسس والعبارات').split(' ');
const ky84=w=>w.replace(/[ً-ْ]/g,'').replace(/ل[اأإآ]/g,'L').replace(/[سشصض]/g,'S').replace(/[أإآ]/g,'ا');
const LK84={};LX84.forEach(w=>{const k=ky84(w);LK84[k]=LK84[k]&&LK84[k]!==w?'?':w});
const fx84=s=>{s=s.replace(/�/g,'').replace(/لا([أإ])/g,'ل$1');if(!/[؀-ۿ]/.test(s))return s;
 return s.replace(/[؀-ۿً-ْ]+/g,w=>{const b=w.replace(/[ً-ْ]/g,'');if(!/[سشصض]|ل[اأ]/.test(b)||LX84.includes(b))return w;
  for(const pre of ['','و','ب','ف','ل']){if(pre&&!b.startsWith(pre))continue;const r=LK84[ky84(b.slice(pre.length))];if(r&&r!=='?'&&r!==b.slice(pre.length))return pre+r}return w})};
async function lines72(d,i){const pg=await d.getPage(i),tc=await pg.getTextContent(),W2=(pg.view[2]+pg.view[0])/2;let items=tc.items.filter(it=>it.str&&it.str.trim());
 {let a=0,b=0;for(const it of items){const t=it.str.normalize('NFKC');if(arN72(t)<2)continue;a+=sc82(t);b+=sc82(flip82(t))}if(b>a)items=items.map(it=>Object.assign({},it,{str:flip82(it.str.normalize('NFKC'))}))}
 /* rows: items whose baselines are within half a line of each other (a word split into pieces stays on one row);
    in a row, right to left by each piece's right edge; touching pieces are joined without a space */
 const mk=xs=>{const rows=[];for(const it of [...xs].sort((a,b)=>b.transform[5]-a.transform[5])){const h=Math.abs(it.transform[3])||10,r=rows.find(r=>Math.abs(r.y-it.transform[5])<=Math.max(r.h,h)*.5);
   if(r){r.its.push(it);r.h=Math.max(r.h,h)}else rows.push({y:it.transform[5],h,its:[it]})}
  return rows.map(r=>{const row=num84(r.its.sort((a,b)=>(b.transform[4]+(b.width||0))-(a.transform[4]+(a.width||0))));let s='',prev=null;
   for(const it of row){const h=Math.abs(it.transform[3])||10;if(prev!==null){const gap=prev-(it.transform[4]+(it.width||0));s+=gap>h*2.2?' ¦ ':gap>h*.15?' ':''}s+=it.str;prev=it.transform[4]}return fx84(s)})};
 /* two columns: several rows have Arabic text on both halves of the page; read the right column first */
 const cx=it=>it.transform[4]+(it.width||0)/2,R={};for(const it of items){const y=Math.round(it.transform[5]/4);(R[y]=R[y]||{r:0,l:0});if(arN72(it.str.replace(/[٠-٩]/g,''))>=3)R[y][cx(it)>W2?'r':'l']++}
 if(Object.values(R).filter(v=>v.r&&v.l).length>=3)return[...mk(items.filter(it=>cx(it)>W2)),...mk(items.filter(it=>cx(it)<=W2))];
 return mk(items)}
const arN72=s=>(String(s).match(/[\u0600-\u06FF\uFB50-\uFDFF\uFE70-\uFEFF]/g)||[]).length;
const tocLike72=L=>{const nums=L.filter(x=>/\d{1,3}\s*(¦\s*)?$|^\s*\d{1,3}\s*¦/.test(x)).length;return nums>=6&&nums>=L.length*.35};
/* v81: the index as books print it: a chapter (or unit) heading, then its entries. A numbered entry is a lesson (number, title,
   pages); التهيئة، استكشاف and the tests stay as entries without a number. A title that wraps onto the next row is joined.
   Each entry runs from its page to the page before the next entry, or to the end of a printed range such as ٤٦ - ٤٧. */
function tok81(s){let txt=' '+s.replace(/[.…·_]{2,}/g,' ').replace(/\s+/g,' ').trim()+' ',p=0,e=0,num='';const cut=m=>{txt=txt.slice(0,m.index)+' '+txt.slice(m.index+m[0].length)};let m;
 if((m=txt.match(/\s(\d{1,3})\s+[-–]\s+(\d{1,3})(?=\s)/))){const a=+m[1],b=+m[2];cut(m);p=Math.min(a,b);e=Math.max(a,b)}
 if((m=txt.match(/\s(\d{1,2})\s?[-–]\s?(\d{1,2})(?=\s)/))&&!(p===0&&(+m[1]>20||+m[2]>20))){num=m[1]+'-'+m[2];cut(m)}
 if(!p&&(m=txt.match(/\s(\d{1,3})\s?[-–]\s?(\d{1,3})(?=\s)/))){const a=+m[1],b=+m[2];cut(m);p=Math.min(a,b);e=Math.max(a,b)}
 if(!p&&(m=txt.match(/\s(\d{1,3})\s*$/)||txt.match(/^\s*(\d{1,3})\s/))){p=+m[1];cut(m)}
 /* a «range» of two small numbers next to a real page number was the lesson number */
 if(p&&e&&p<=20&&e<=20&&!num&&(m=txt.match(/\s(\d{1,3})\s*$/)||txt.match(/^\s*(\d{1,3})\s/))){num=p+'-'+e;p=+m[1];e=0;cut(m)}
 return{t:txt.replace(/\s+/g,' ').replace(/^[\s\-–:|،]+|[\s\-–:|،]+$/g,'').trim(),p,e,num}}
const UH81=/^(?:ال)?(فصل|وحدة|باب)(?:\s+(\d{1,2}|الأولى|الثانية|الثالثة|الرابعة|الخامسة|السادسة|السابعة|الثامنة|التاسعة|العاشرة|الأول|الثاني|الثالث|الرابع|الخامس|السادس|السابع|الثامن|التاسع|العاشر))?(?:\s*[:\-–]\s*|\s+|$)(.*)$/;
function rows81(rows,bk,n){const T=[];let u=null,pendL=null,lastP=0;
 const unit=(lbl,num,word,title)=>{u={lbl:lbl==='وحدة'?'الوحدة':lbl==='باب'?'الباب':'الفصل',num:num||0,word:word||'',title:title||'',ls:[]};T.push(u)};
 const push=(t,num,p,e)=>{if((!t&&!num)||t.length>110||p>n+40)return;if(p)lastP=Math.max(lastP,e||p);if(!u)unit('فصل',0,'',bk.name);u.ls.push(num?{n:num,t,p,e:e||0}:{t,p,e:e||0})};
 for(const row of rows){const raw=row.replace(/¦/g,' ').replace(/[.…·_]{2,}/g,' ').replace(/\s+/g,' ').trim();if(!raw)continue;
  if(/^(الفهرس|فهرس المحتويات|المحتويات|الموضوع|الموضوعات|الصفحة|رقم الصفحة|الموضوع الصفحة|الصفحة الموضوع)$/.test(raw))continue;
  /* heading: «الفصل»، «الفصل ١ الجبر والدوال»، or the title on the next row (with the chapter number beside it) */
  const hm=raw.match(UH81);
  if(hm&&!/\d{1,2}\s?[-–]\s?\d{1,2}/.test(raw)){if(pendL){push(pendL.t,pendL.n,0,0);pendL=null}
   let num=/^\d+$/.test(hm[2]||'')?+hm[2]:0,word=num?'':(hm[2]||''),title=hm[3].trim();const k=title.match(/^(\d{1,2})\s+(.+)$|^(.+?)\s+(\d{1,2})$/);if(k){num=num||+(k[1]||k[4]);title=k[2]||k[3]}
   unit(hm[1],num,word,title);continue}
  if(u&&!u.title&&!u.ls.length&&!pendL){const k=raw.match(/^(\d{1,2})$|^(\d{1,2})\s+(\D.*)$|^(\D.*?)\s+(\d{1,2})$|^(\D+)$/);
   if(k){if(k[1]){u.num=u.num||+k[1];continue}u.num=u.num||+(k[2]||k[5]||0);u.title=(k[3]||k[4]||k[6]).trim();continue}}
  const x=tok81(row.replace(/¦/g,' '));
  if(x.num&&!x.p){if(pendL)push(pendL.t,pendL.n,0,0);pendL={n:x.num,t:x.t};continue}
  /* v84: a chapter heading printed as its number and title only («٢ الأعداد الصحيحة»): the number is the next chapter's, and smaller than the pages already listed */
  if(x.p&&!x.num&&!x.e&&arN72(x.t)>=3&&!/^(التهيئة|اختبار|الاختبار|استكشاف|مراجعة|المقدمة|مقدمة)/.test(x.t)&&x.p===((u&&u.num)||0)+1&&(!lastP||x.p<lastP)){if(pendL){push(pendL.t,pendL.n,0,0);pendL=null}unit('فصل',x.p,'',x.t);continue}
  if(x.p){if(pendL&&!x.num){push((pendL.t+' '+x.t).trim(),pendL.n,x.p,x.e);pendL=null;continue}if(pendL){push(pendL.t,pendL.n,0,0);pendL=null}push(x.t,x.num,x.p,x.e);continue}
  if(pendL){pendL.t=(pendL.t+' '+x.t).trim();continue}}
 if(pendL)push(pendL.t,pendL.n,0,0);
 /* lesson numbers in chapter order: the number a chapter's lessons share comes first (١-٢ = الفصل ١، الدرس ٢) */
 for(const x of T){const ns=x.ls.filter(l=>l.n).map(l=>l.n.split('-').map(Number));if(!ns.length)continue;
  let ch=x.num;if(!ch){const fa={},fb={};ns.forEach(([a,b])=>{fa[a]=(fa[a]||0)+1;fb[b]=(fb[b]||0)+1});const ta=Math.max(...Object.values(fa)),tb=Math.max(...Object.values(fb));ch=+(ta>=tb?Object.keys(fa).find(k=>fa[k]===ta):Object.keys(fb).find(k=>fb[k]===tb));x.num=ch}
  for(const l of x.ls)if(l.n){const [a,b]=l.n.split('-').map(Number);l.n=a===ch?a+'-'+b:b===ch?b+'-'+a:l.n}}
 /* page ranges */
 const flat=T.flatMap(x=>x.ls);flat.forEach((l,i)=>{if(!l.p||(l.e&&l.e>=l.p))return;const nx=flat.slice(i+1).find(z=>z.p>l.p);l.e=nx?Math.max(l.p,nx.p-1):l.p});
 return T.map(x=>({u:(x.lbl+' '+(x.num?x.num:x.word)).trim()+(x.title?': '+x.title:''),ls:x.ls.filter(l=>l.t||l.n).map(l=>l.t?l:Object.assign(l,{t:'الدرس '+l.n}))})).filter(x=>x.ls.length)}
async function text72(d,bk){const n=d.numPages,idx=[];for(let i=1;i<=Math.min(n,40);i++)idx.push(i);for(let i=Math.max(41,n-14);i<=n;i++)idx.push(i);
 const P={};let start=0,guess=0,letters=0;
 for(const i of idx){const L=(await lines72(d,i)).map(nrm72);P[i]=L;const s=L.join(' ');letters+=arN72(s);
  if(/فهرس|المحتويات|سرهفلا|تايوتحملا/.test(s)&&tocLike72(L)){start=i;break}if(/فهرس|المحتويات|سرهفلا|تايوتحملا/.test(s)&&!guess)guess=i;if(!guess&&tocLike72(L))guess=i}
 if(!start)start=guess;
 if(!start)return{T:[],why:letters<400?'scan':'notoc',page:0};
 const all=[];for(let i=start;i<=Math.min(n,start+6);i++){const L=P[i]||(await lines72(d,i)).map(nrm72);if(i>start&&!tocLike72(L))break;all.push(...L)}
 const out=rows81(all,bk,n);return{T:out,why:out.length?'':'notoc',page:start}}
/* a picture of one page of the book, for the editor */
const PV72={};
async function pv72(bk,i){const k=bk.id+':'+i;if(PV72[k])return PV72[k];const d=await pdfDoc(bk.id),pg=await d.getPage(Math.max(1,Math.min(d.numPages,i))),v0=pg.getViewport({scale:1}),v=pg.getViewport({scale:1100/v0.width}),cv=document.createElement('canvas');
 cv.width=Math.round(v.width);cv.height=Math.round(v.height);const g=cv.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,cv.width,cv.height);await pg.render({canvasContext:g,viewport:v}).promise;return PV72[k]=cv.toDataURL('image/jpeg',.85)}
async function fillPv72(){const box=SCH59.querySelector('.pv72 .im72');if(!box)return;const c=C44(),bk=bk72(c);if(!bk)return;const i=P72.pv||1;
 try{const src=await pv72(bk,i);const b2=SCH59.querySelector('.pv72 .im72');if(b2&&+b2.dataset.p===i)b2.innerHTML=`<img src="${src}" alt="صفحة ${ar(i)} من الكتاب">`}
 catch(e){const b2=SCH59.querySelector('.pv72 .im72');if(b2)b2.innerHTML='<p>ملف الكتاب غير موجود على هذا الجهاز.</p>'}}
const canAI72=()=>!!(window.claude&&window.claude.use);
function pvHTML72(bk){const i=P72.pv||bk.tocP||1;P72.pv=i;
 return `<div class="pv72"><div class="pvh"><button type="button" data-pv72="-1" aria-label="الصفحة السابقة">›</button><span>صفحة الفهرس في الملف <input data-pvn72 inputmode="numeric" value="${ar(i)}"> من ${ar(bk.n||1)}</span><button type="button" data-pv72="1" aria-label="الصفحة التالية">‹</button></div>
 <div class="im72" data-p="${i}"><p>جارٍ عرض الصفحة…</p></div>
 <p class="nt72">${bk.tocWhy==='scan'?'هذا الكتاب صور ممسوحة. ':''}في الآيباد: اضغط مطولًا على نص الصورة لتحديده، ثم «نسخ»، والصقه في المربع، ثم رتّب الأسطر.</p>
 ${canAI72()?`<button type="button" class="pr" data-tx72="ai" ${P72.busy?'disabled':''}>${ic('spark',16)} ${P72.busy==='ai'?'يقرأ المساعد الصفحة…':'اقرأ هذه الصفحة بالمساعد'}</button>`:''}</div>`}
async function ai72(c,bk){const s=await aiGet();if(!s)return toast('المساعد غير متاح هنا');if(!(AIcaps&&AIcaps.images))return toast('قراءة الصور غير متاحة للمساعد هنا');
 P72.busy='ai';reSec72();try{const i=P72.pv||1,imgs=[];for(const p of [i,i+1].filter(p=>p<=(bk.n||i))){const u=await pv72(bk,p);imgs.push(await (await fetch(u)).blob())}
  const r=await s.json(`هذه صور صفحة فهرس كتاب مدرسي سعودي (وقد تكون الصفحة الثانية تكملة له أو غير ذلك). استخرج الوحدات (أو الفصول) ودروس كل وحدة مع رقم صفحة كل درس كما هو مطبوع في الفهرس. تجاهل ما ليس درسًا (المقدمة، المراجعة، الاختبار، المسرد) إلا إن كان مدرجًا ضمن الدروس. اكتب الأرقام بالأرقام الإنجليزية.\nأعد JSON فقط بهذا الشكل:\n{"units":[{"u":"اسم الوحدة","ls":[{"t":"عنوان الدرس","p":12}]}]}`,{images:imgs});
  const T=((r&&r.units)||[]).map(u=>({u:nrm72(u.u||''),ls:(u.ls||[]).map(l=>({t:nrm72(l.t||''),p:+digits(String(l.p||0))||0})).filter(l=>l.t)})).filter(u=>u.u&&u.ls.length);
  if(T.length){P72.draft=tocTxt72(T);toast('قرأ المساعد الفهرس. راجعه ثم اضغط «حفظ الفهرس»')}else toast('لم يجد المساعد فهرسًا في هذه الصفحة')}
 catch(e){toast(aiErr(e))}P72.busy=0;reSec72()}

/* ===== v75: أرشيف الدروس = تقويم الشهر، وفي كل يوم «لسان» لكل حصة مؤرشفة (الفصل، الدرس، التاريخ، عدد الحضور).
   الضغط على اللسان يكبّره فتظهر تفاصيل الحصة كاملة تحت أسبوعها (السبورات، الحضور، المشاركون، الواجب)، والضغط مرة أخرى يطويه. ===== */
let ar75=null;
function attOf75(c,day){const took=((S.attDays||{})[c.id]||[]).includes(day);if(!took)return null;const ab=(S.att[day+':'+c.id]||[]);return{p:c.students.filter(s=>!ab.includes(s.id)).length,n:c.students.length}}
archHTML=function(c){const M=taught31(c),td=today();
 const base=new Date();base.setDate(1);base.setMonth(base.getMonth()+arM31);const y=base.getFullYear(),mo=base.getMonth(),nd=new Date(y,mo+1,0).getDate();
 const inM=Object.keys(M).filter(k=>{const x=pd31d(k);return x.getMonth()===mo&&x.getFullYear()===y});
 const wkEnd=inM.some(k=>pd31d(k).getDay()>4),cols=wkEnd?[0,1,2,3,4,5,6]:[0,1,2,3,4];
 if(ar75&&!inM.includes(ar75.split('|')[0]))ar75=null;
 const cnt=inM.reduce((a,k)=>a+Math.max(1,M[k].size),0),mName=new Intl.DateTimeFormat('ar-SA-u-ca-gregory-nu-latn',{month:'long',year:'numeric'}).format(base);
 const weeks=[];let w=null;for(let d=1;d<=nd;d++){const x=new Date(y,mo,d,12);if(!w||x.getDay()===0){w=Array(7).fill(null);weeks.push(w)}w[x.getDay()]=x}
 const rows=weeks.filter(wk=>cols.some(i=>wk[i])).map(wk=>{let open='';
  const cells=cols.map(i=>{const x=wk[i];if(!x)return '<div class="c75 out"></div>';const k=dk(x),ls=M[k]?[...M[k]]:null,ids=ls&&ls.length?ls:ls?['']:[];
   const tabs=ids.map(lid=>{const l=S.lessons.find(z=>z.id===lid),key=k+'|'+lid,on=ar75===key,a=attOf75(c,k);if(on)open=recHTML31(c,k,[lid||'x']);
    return `<button class="t75${on?' on':''}" data-ar75="${key}" aria-expanded="${on}"><span class="cl">${esc(c.name)}</span><b>${l?esc(l.title):'حصة'}</b><small>${dateLbl(k).w} ${dateLbl(k).h}</small><em>${ic('people',13)} ${a?`${ar(a.p)}/${ar(a.n)}`:'—'}</em></button>`}).join('');
   return `<div class="c75${k===td?' td':''}${ids.length?' has':''}"><i>${ar(x.getDate())}<span> ${DAYS[x.getDay()]}</span></i>${tabs}</div>`}).join('');
  return `<div class="wr75" style="grid-template-columns:repeat(${cols.length},minmax(0,1fr))">${cells}</div>${open?`<div class="dt75"><button class="x75" data-ar75x aria-label="طي التفاصيل">${ic('x55',16)} طيّ</button>${open}</div>`:''}`}).join('');
 return `<div class="ar75" style="--cc:${ccOf(c)}"><header><button data-arm="-1" aria-label="الشهر السابق">${ic('chev',16)}</button><div><b>${mName}</b><small>${cnt?`${cnt72(cnt,'حصة واحدة','حصتان','حصص','حصة')} مؤرشفة`:'لا حصص مؤرشفة في هذا الشهر'}</small></div><button data-arm="1" aria-label="الشهر التالي" ${arM31>=0?'disabled':''} class="nx">${ic('chev',16)}</button></header>
 <div class="wd75" style="grid-template-columns:repeat(${cols.length},minmax(0,1fr))">${cols.map(i=>`<i>${DAYS[i]}</i>`).join('')}</div>${rows}
 ${Object.keys(M).length?'':'<p class="e31">حين تُدرّس حصة يُحفظ هنا كل ما جرى فيها: الدرس والسبورات والحضور والمشاركات والواجب.</p>'}</div>`};
/* lessons are found by id; a day with no lesson keeps the plain «حصة» card */
{const _r=recHTML31;recHTML31=function(c,day,ls){return _r(c,day,ls.map(x=>x==='x'?'':x))}}
$('#classv').addEventListener('click',e=>{const b=e.target.closest('[data-ar75],[data-ar75x]');if(!b)return;e.stopPropagation();
 ar75='ar75x' in b.dataset||ar75===b.dataset.ar75?null:b.dataset.ar75;renderClassv()},true);
/* the archive's board thumbnails, also in the copy shown inside the class page */
function fill75(){const P=$('#cp44');if(!P||P.hidden||CP.tab!=='ls')return;P.querySelectorAll('.ls67 .bd31[data-ark]').forEach(async el=>{const [cid,day,lid]=el.dataset.ark.split(':');const b=await get('a:'+cid+':'+day+':'+lid);
 if(!b){el.innerHTML='<p class="e31">لم تُكتب سبورة في هذه الحصة.</p>';return}el.innerHTML='';b.pages.forEach((pg,i)=>{const bt=document.createElement('button');bt.className='th31';bt.dataset.vw75=i;const tc=thumb(pg);tc.style.background=bgCss31(pg.bgK||b.bg,180/W);bt.append(tc);const s=document.createElement('span');s.textContent=pg.nm||('صفحة '+(i+1));bt.append(s);bt.onclick=()=>viewer31(b,i);el.append(bt)})})}
{const _rt=rtab44;rtab44=function(){const r=_rt.apply(this,arguments);try{fill75()}catch(_){}return r}}
addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('#cp44 .ls67 .bd31 .th31');if(!b)return;e.stopPropagation();e.preventDefault();b.onclick&&b.onclick()},true);
/* v86: tapping a period in «جدولي» on the home page opens the lesson picker in place (styled like the teacher page).
   Choosing a lesson prepares the period; for a period today it then goes straight into the period */
const PK84=document.createElement('div');PK84.id='pk84';PK84.hidden=true;document.body.appendChild(PK84);
function pickHome84(c,k,p){P72.w=0;P72.day=k;P72.slot=c.id+':'+p;P72.u=null;P72.hx=0;ren84()}
/* v86: the popup first shows the period: its lesson with «الدخول للحصة» / «الدخول للوحة», or «اختر الدرس» (and «استكمال» the previous one).
   «اختر الدرس» / «تغيير الدرس» opens the full index below (P72.hx) */
function view86(D){const [cid,ps]=P72.slot.split(':'),p=+ps,c=S.classes.find(x=>x.id===cid);if(!c)return'';const l=slotL72(c,P72.day,p),td=P72.day===today(),pv=prev84(c,P72.day,p);
 const hh=`<header><div><small>${ordP72(p)} · ${DAYS[D.getDay()]} ${hd(D,{day:'numeric',month:'long'})}</small><h4>${esc(c.name)}${c.subject?' · '+esc(c.subject):''}</h4></div><button class="x72" data-p72c aria-label="إغلاق">${ic('x55',18)}</button></header>`;
 if(l)return `<aside class="pk72 v86">${hh}<div class="cu72 l86"><div><small>درس الحصة</small><b>${esc(l.title)}</b><span>${esc(l.unit||'')}${l.pages?' · ص '+esc(l.pages):''}</span></div></div>
  <div class="go86">${td?`<button class="pr" data-p86s>${ic('play',18)} الدخول للحصة</button>`:''}<button class="${td?'':'pr'}" data-p86b>${ic('board',18)} الدخول للوحة</button></div>
  <button class="ch86" data-p86c>${ic('pencil',15)} تغيير الدرس</button></aside>`;
 return `<aside class="pk72 v86">${hh}${pv?`<div class="pv84"><div><small>الدرس السابق · ${DAYS[pd31d(pv.d).getDay()]} ${hd(pd31d(pv.d),{day:'numeric',month:'long'})}</small><b>${esc(pv.l.title)}</b><span>${esc(pv.l.unit||'')}${pv.l.pages?' · ص '+esc(pv.l.pages):''}</span></div><button class="pr" data-p84c="${pv.l.id}">${ic('play',15)} استكمال</button></div>`:''}
  <p class="nl86">لم يُحضَّر درس لهذه الحصة بعد.</p><button class="pr big86" data-p86c>${ic('book',18)} اختر الدرس</button></aside>`}
function ren84(){const D=pd31d(P72.day);D.setHours(12);const td=P72.day===today(),y=PK84.firstElementChild?PK84.firstElementChild.scrollTop:0;
 if(!P72.hx){PK84.innerHTML=view86(D);PK84.hidden=false;return}
 PK84.innerHTML=pick72(D).replace('</header>',`</header><p class="hint84">اختر الدرس من فهرس الكتاب، ثم ادخل الحصة أو اللوح.</p>`);PK84.hidden=false;if(PK84.firstElementChild)PK84.firstElementChild.scrollTop=y}
function close84(){PK84.hidden=true;PK84.innerHTML='';P72.slot=null}
function fin84(c,l){P72.hx=0;toast('حُضّر «'+l.title+'» لـ'+c.name);try{if(typeof re76==='function')re76()}catch(_){}ren84()}
PK84.addEventListener('click',e=>{if(e.target===PK84)return close84();
 const t=e.target.closest('[data-p72c],[data-p72u],[data-p72l],[data-p84c],[data-p84b],[data-p72x],[data-p72e],[data-p72go],[data-p72set],[data-p86s],[data-p86b],[data-p86c]');if(!t)return;e.stopPropagation();const d=t.dataset;
 if('p72c' in d)return close84();
 const [cid,ps]=(P72.slot||'').split(':'),p=+ps,c=S.classes.find(x=>x.id===cid);if(!c)return close84();
 if(d.p72u!==undefined){P72.u=P72.u===+d.p72u?-1:+d.p72u;return ren84()}
 if('p86c' in d){P72.hx=1;P72.u=null;return ren84()}
 if('p86s' in d||'p86b' in d){const l=slotL72(c,P72.day,p);if(!l)return;close84();if('p86s' in d)return startPeriod(c.id,l.id,true);
  S.cur.classId=c.id;S.cur.lessonId=l.id;saveS();$('#veil').hidden=true;try{closeEdges()}catch(_){}return openBoard()}
 if(d.p72l){const [i,j]=d.p72l.split(':').map(Number),l=lessonOf72(c,i,j);if(!l)return;setSlot72(c,P72.day,p,l.id);sv44();return fin84(c,l)}
 if(d.p84c){const l=S.lessons.find(x=>x.id===d.p84c);if(!l)return;setSlot72(c,P72.day,p,l.id);sv44();return fin84(c,l)}
 if(d.p84b){c.bookId=d.p84b;delete c.noBook84;share84(c);sv44();P72.u=null;return ren84()}
 const l=slotL72(c,P72.day,p);
 if('p72x' in d){setSlot72(c,P72.day,p,null);sv44();P72.hx=0;ren84();try{if(typeof re76==='function')re76()}catch(_){}return}
 if('p72go' in d&&l){close84();return startPeriod(c.id,l.id,true)}
 if('p72e' in d&&l){close84();return editLesson(l)}
 if(d.p72set){close84();openCP44(c.id,{tab:'ls'});return sched59()}});
