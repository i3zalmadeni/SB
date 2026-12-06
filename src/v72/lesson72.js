/* ===== v72: تبويب «الدروس» = تحضير الدروس بالحصص.
   ١) يختار المعلم اليوم من أيام الأسبوع، ٢) تظهر حصصه في ذلك اليوم من كل فصوله (الحصة، الفصل، المادة)،
   ٣) يختار الحصة فتظهر وحدات كتاب ذلك الفصل، ثم دروس الوحدة حسب فهرس الكتاب المرفوع في «إعدادات الفصل».
   الكتاب وفهرسه في «إعدادات الفصل»: رفع PDF أو اختياره، مطابقة أرقام الصفحات، واستخراج الفهرس (من علامات الملف أو من صفحة الفهرس) مع تعديله يدويًا.
   الدرس المختار يُحفظ في خطة الفصل لذلك اليوم (c.plan) كدرس عادي، فيعمل مع السبورة وبطاقة الدرس وصفحات الكتاب. ===== */
const P72={w:0,day:null,slot:null,u:null,edit:null,busy:0,newFor:null,newAt:0};
const bk72=c=>(S.books||[]).find(b=>b.id===(c&&c.bookId))||null;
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
function rng72(T,ui,li){const flat=[];T.forEach((u,i)=>u.ls.forEach((l,j)=>flat.push({i,j,p:+l.p||0})));const k=flat.findIndex(x=>x.i===ui&&x.j===li),a=flat[k]&&flat[k].p;if(!a)return'';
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
   <span class="l72">${l?`<b>${esc(l.title)}</b><small>${esc(l.unit||'')}${l.pages?' · ص '+esc(l.pages):''}</small>`:'<i>اختر الدرس</i>'}</span>${ic('chev',16)}</button></li>`}).join('')
  :`<li class="e72">لا حصص لك يوم ${DAYS[D.getDay()]}. تُضبط الحصص من «إعدادات الفصل» في «المزيد».</li>`;
 return `<section class="pl72" style="--cc:${ccOf(cur)}">
 <header class="h72"><div><h3>${ic('cal',18)} تحضير الدروس</h3><small>اختر اليوم، ثم الحصة، ثم الدرس من فهرس الكتاب</small></div>
  <div class="nv72"><button data-p72w="-1" aria-label="الأسبوع السابق">${ic('chev',16)}</button><b>${wl}</b><button data-p72w="1" class="nx" aria-label="الأسبوع التالي">${ic('chev',16)}</button>${P72.w?'<button data-p72w="0" class="tx">اليوم</button>':''}</div></header>
 <div class="st72"><span class="n">١</span>اليوم</div><div class="dy72">${days}</div>
 <div class="bd72${P72.slot?' two':''}"><div><div class="st72"><span class="n">٢</span>حصص ${DAYS[D.getDay()]} ${hd(D,{day:'numeric',month:'long'})}</div><ol class="ps72">${rows}</ol></div>${P72.slot?pick72(D):''}</div></section>`}

function pick72(D){const [cid,ps]=P72.slot.split(':'),p=+ps,c=S.classes.find(x=>x.id===cid);if(!c)return'';const T=toc72(c),bk=bk72(c),l=slotL72(c,P72.day,p),td=dk(D)===today();
 const at=keyIdx72(c,l),nx=next72(c);if(P72.u===null||P72.u>=T.length)P72.u=at?at[0]:nx?nx[0]:0;
 const cu=l?`<div class="cu72"><div><small>الدرس المختار</small><b>${esc(l.title)}</b><span>${esc(l.unit||'')}${l.pages?' · ص '+esc(l.pages):''}</span></div>
  <div class="ac72">${td?`<button class="pr" data-p72go>${ic('play',16)} ابدأ الحصة</button>`:''}<button data-p72e>${ic('pencil',16)} تعديل الدرس</button><button class="gh" data-p72x>إزالة</button></div></div>`:'';
 let body;
 if(!T.length)body=`<div class="nb72"><b>${bk?'لم يُستخرج فهرس كتاب هذا الفصل بعد':'لم يُرفع كتاب لهذا الفصل'}</b><p>${bk?'افتح «إعدادات الفصل» واستخرج الفهرس من الكتاب، أو اكتبه بنفسك.':'ارفع كتاب الطالب PDF في «إعدادات الفصل»، فتظهر هنا وحداته ودروسه.'}</p><button class="pr" data-p72set="${c.id}">${ic('book',16)} إعدادات الفصل</button></div>`;
 else body=`<div class="st72"><span class="n">٣</span>اختر الوحدة ثم الدرس <small>${esc(bk.name)}</small></div><div class="un72">${T.map((u,i)=>{const op=i===P72.u,nd=u.ls.filter(t=>done72(c,S.lessons.find(x=>x.k72===c.bookId+'|'+u.u+'|'+t.t))).length;
  return `<div class="u72${op?' op':''}"><button class="uh72" data-p72u="${i}" aria-expanded="${op}"><span class="ub">${ar(i+1)}</span><span><b>${esc(u.u)}</b><small>${cnt72(u.ls.length,'درس واحد','درسان','دروس','درسًا')}${nd?` · قُدّم ${ar(nd)}`:''}</small></span>${ic('chev',16)}</button>
  ${op?`<div class="lz72">${u.ls.map((t,j)=>{const L=S.lessons.find(x=>x.k72===c.bookId+'|'+u.u+'|'+t.t),sel=at&&at[0]===i&&at[1]===j,dn=done72(c,L),isN=!sel&&nx&&nx[0]===i&&nx[1]===j;
   return `<button class="${sel?'on':''}${dn?' dn':''}" data-p72l="${i}:${j}"><span class="k">${sel?'✓':ar(j+1)}</span><span class="t">${esc(t.t)}</span>${isN?'<i class="nx">التالي</i>':dn?'<i>قُدّم</i>':''}<small>${t.p?'ص '+ar(t.p):''}</small></button>`}).join('')}</div>`:''}</div>`}).join('')}</div>`;
 return `<aside class="pk72"><header><div><small>${ordP72(p)} · ${DAYS[D.getDay()]} ${hd(D,{day:'numeric',month:'long'})}</small><h4>${esc(c.name)}${c.subject?' · '+esc(c.subject):''}</h4></div><button class="x72" data-p72c aria-label="إغلاق">${ic('x55',18)}</button></header>
 ${cu}${body}<button class="ot72" data-p72n>${ic('plus',15)} درس من خارج الفهرس</button></aside>`}

/* «الدروس» tab: the planner above the lesson journey of this class (the old week strip is replaced by the planner) */
{const _l=ls67;ls67=function(c){const all=S.lessons,bid=c.bookId;
 /* this class's journey: lessons of its own book (in index order) and lessons not from any book */
 const T=toc72(c),ord={};let n=0;T.forEach(u=>u.ls.forEach(t=>{ord[bid+'|'+u.u+'|'+t.t]=n++}));
 const mine=all.filter(l=>!l.k72||(bid&&l.k72.startsWith(bid+'|')));const own=mine.filter(l=>l.k72 in ord).sort((a,b)=>ord[a.k72]-ord[b.k72]);
 S.lessons=[...own,...mine.filter(l=>!(l.k72 in ord))];let h;try{h=_l.apply(this,arguments)}finally{S.lessons=all}
 /* the planner takes the place of the old week strip (same position, so the old view's tap forwarding still matches) */
 return h.replace(/<section class="wk32">[\s\S]*?<\/section>/,()=>plan72(c))}}
/* planner taps are handled here, before the old lessons view's tap forwarding (which listens on document) */
addEventListener('click',e=>{const t=e.target.closest&&e.target.closest('#cp44 .pl72 :is([data-p72d],[data-p72w],[data-p72s],[data-p72u],[data-p72l],[data-p72c],[data-p72e],[data-p72x],[data-p72go],[data-p72n],[data-p72set])');if(!t){if(e.target.closest&&e.target.closest('#cp44 .pl72'))e.stopPropagation();return}
 e.stopPropagation();e.preventDefault();const d=t.dataset,y=$('#cp44').scrollTop,re=()=>{rtab44();$('#cp44').scrollTop=y};
 if(d.p72w!==undefined){P72.w=+d.p72w===0?0:P72.w+(+d.p72w);P72.day=null;P72.slot=null;return re()}
 if(d.p72d){P72.day=d.p72d;P72.slot=null;return re()}
 if(d.p72s){P72.slot=P72.slot===d.p72s?null:d.p72s;P72.u=null;re();if(P72.slot&&innerWidth<900)setTimeout(()=>{const a=$('#cp44 .pk72');if(a)a.scrollIntoView({behavior:'smooth',block:'start'})},40);return}
 if('p72c' in d){P72.slot=null;return re()}
 if(d.p72u!==undefined){P72.u=P72.u===+d.p72u?-1:+d.p72u;return re()}
 const [cid,ps]=(P72.slot||'').split(':'),p=+ps,c=S.classes.find(x=>x.id===cid),D=new Date(P72.day.replace(/-/g,'/'));D.setHours(12);if(!c)return;
 if(d.p72l){const [i,j]=d.p72l.split(':').map(Number),l=lessonOf72(c,i,j);if(!l)return;setSlot72(c,P72.day,p,l.id);sv44();toast('حُضّر درس «'+l.title+'» لـ'+c.name);return re()}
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
const tocTxt72=T=>T.map(u=>'# '+u.u+'\n'+u.ls.map(l=>l.t+(l.p?' | '+l.p:'')).join('\n')).join('\n\n');
function parseTxt72(s){const T=[];let u=null;for(let ln of String(s||'').split('\n')){ln=ln.trim();if(!ln)continue;
 if(ln[0]==='#'){u={u:ln.replace(/^#+\s*/,'').trim()||'وحدة',ls:[]};T.push(u);continue}
 const m=digits(ln).match(/^(.*?)\s*[|،,:\-–]?\s*(\d{1,4})\s*$/);const t=(m?m[1]:ln).replace(/[|\s.…·_]+$/,'').trim(),p=m?+m[2]:0;if(!t)continue;
 if(!u){u={u:'الوحدة الأولى',ls:[]};T.push(u)}u.ls.push({t,p})}return T.filter(u=>u.ls.length)}
function bookSec72(c){const B=S.books||[],bk=bk72(c),T=toc72(c),ed=P72.edit===c.id;
 return `<section class="sx72"><h4>${ic('book',18)} كتاب الفصل وفهرسه</h4><p>ارفع كتاب الطالب PDF، ثم استخرج فهرسه، فتختار في تبويب «الدروس» درس كل حصة من وحدات الكتاب.</p>
 <div class="bf72"><label>الكتاب<select data-bk72>${B.length?'':'<option value="">لا يوجد كتاب بعد</option>'}${B.length?'<option value="">بلا كتاب</option>':''}${B.map(b=>`<option value="${b.id}" ${c.bookId===b.id?'selected':''}>${esc(b.name)} (${ar(b.n)} صفحة)</option>`).join('')}</select></label>
 <label class="up72">${ic('plus',16)} رفع كتاب PDF<input type="file" data-bku72 accept="application/pdf,.pdf" hidden></label>
 ${bk?`<label>الصفحة ١ في الكتاب المطبوع هي صفحة رقم … في الملف<input data-bko72 inputmode="numeric" value="${ar((bk.off||0)+1)}"></label>`:''}</div>
 ${bk?`<div class="tc72"><div class="th72"><b>الفهرس</b><small>${T.length?`${cnt72(T.length,'وحدة واحدة','وحدتان','وحدات','وحدة')} · ${cnt72(T.reduce((a,u)=>a+u.ls.length,0),'درس واحد','درسان','دروس','درسًا')}`:'لم يُستخرج بعد'}</small>
  <span>${ed?'':`<button class="pr" data-tx72="auto" ${P72.busy?'disabled':''}>${P72.busy?'جارٍ القراءة…':T.length?'أعد الاستخراج من الكتاب':'استخرج الفهرس من الكتاب'}</button><button data-tx72="ed">${T.length?'تعديل':'اكتبه بنفسك'}</button>`}</span></div>
  ${ed?`<textarea data-tt72 rows="12" dir="rtl" placeholder="# الوحدة الأولى: الأعداد النسبية&#10;الأعداد النسبية | 12&#10;جمع الأعداد النسبية وطرحها | 16">${esc(P72.draft!=null?P72.draft:tocTxt72(T))}</textarea>
  <p class="nt72">سطر يبدأ بـ # = وحدة. كل سطر بعده = درس، ثم | ثم رقم صفحته في الكتاب المطبوع.</p><div class="ac72"><button class="pr" data-tx72="sv">حفظ الفهرس</button><button class="gh" data-tx72="cx">إلغاء</button></div>`
  :T.length?`<ol class="tl72">${T.map(u=>`<li><b>${esc(u.u)}</b><span>${u.ls.map(l=>`<i>${esc(l.t)}${l.p?` <small>ص ${ar(l.p)}</small>`:''}</i>`).join('')}</span></li>`).join('')}</ol>`:''}</div>`:''}</section>`}
{const _s=sched59;sched59=function(){_s();const c=C44(),box=SCH59.querySelector('.sc59');if(!c||!box)return;const old=box.querySelector('.sx72');if(old)old.remove();
 const last=box.querySelector('.sx64:last-of-type')||box.querySelector('header');last.insertAdjacentHTML('afterend',bookSec72(c))}}
function reSec72(){const c=C44(),s=SCH59.querySelector('.sx72');if(c&&s)s.outerHTML=bookSec72(c)}
SCH59.addEventListener('change',async e=>{const t=e.target,c=C44();if(!c)return;
 if(t.matches('[data-bk72]')){c.bookId=t.value||'';P72.edit=null;P72.draft=null;sv44();return reSec72()}
 if(t.matches('[data-bko72]')){const bk=bk72(c);if(!bk)return;bk.off=Math.max(0,(+digits(t.value)||1)-1);try{Object.keys(LT45).forEach(k=>{if(k.startsWith(bk.id+':'))delete LT45[k]})}catch(_){}sv44();return toast('حُفظت مطابقة الصفحات')}
 if(t.matches('[data-bku72]')&&t.files[0]){const f=t.files[0];toast('جارٍ تجهيز الكتاب…');
  try{const buf=await f.arrayBuffer(),id='k'+uid();put('pdf:'+id,buf);mem['pdf:'+id]=buf;await loadPdf();const doc=await pdfjsLib.getDocument({data:new Uint8Array(buf.slice(0)),isEvalSupported:false}).promise;pdfDocs[id]=doc;
   S.books=S.books||[];const bk={id,name:f.name.replace(/\.pdf$/i,''),n:doc.numPages,off:0};S.books.push(bk);c.bookId=id;sv44();reSec72();toast('أُضيف الكتاب: '+ar(doc.numPages)+' صفحة، وجارٍ قراءة فهرسه…');await auto72(c,bk)}
  catch(err){toast('تعذّر فتح الملف. تأكد أنه PDF وأن الإنترنت متاح لأول مرة')}}});
SCH59.addEventListener('input',e=>{if(e.target.matches('[data-tt72]'))P72.draft=e.target.value});
SCH59.addEventListener('click',async e=>{const b=e.target.closest('[data-tx72]');if(!b)return;e.stopPropagation();const c=C44(),bk=bk72(c),k=b.dataset.tx72;if(!bk)return;
 if(k==='ed'){P72.edit=c.id;P72.draft=null;return reSec72()}
 if(k==='cx'){P72.edit=null;P72.draft=null;return reSec72()}
 if(k==='sv'){const T=parseTxt72(SCH59.querySelector('[data-tt72]').value);bk.toc=T;bk.tocAt=Date.now();P72.edit=null;P72.draft=null;sv44();reSec72();return toast(T.length?`حُفظ الفهرس: ${cnt72(T.length,'وحدة واحدة','وحدتان','وحدات','وحدة')}`:'الفهرس فارغ')}
 if(k==='auto')return auto72(c,bk)},true);
async function auto72(c,bk){if(P72.busy)return;P72.busy=1;reSec72();let T=[];
 try{T=await readToc72(bk)}catch(e){T=null}P72.busy=0;
 if(T===null){reSec72();return toast('ملف الكتاب غير موجود على هذا الجهاز. ارفعه مرة أخرى، أو اكتب الفهرس بنفسك')}
 if(T.length){bk.toc=T;bk.tocAt=Date.now();sv44();P72.edit=null;reSec72();toast(`استُخرج الفهرس: ${cnt72(T.length,'وحدة واحدة','وحدتان','وحدات','وحدة')} و${cnt72(T.reduce((a,u)=>a+u.ls.length,0),'درس واحد','درسان','دروس','درسًا')}. راجعه وعدّله إن لزم`)}
 else{P72.edit=c.id;P72.draft=tocTxt72(toc72(c));reSec72();toast('لم أجد فهرسًا مقروءًا في الملف. اكتبه هنا: وحدة ثم دروسها وأرقام صفحاتها')}}

/* reading the index: first the PDF bookmarks, then the «فهرس/المحتويات» pages */
const nrm72=s=>digits(String(s||'').normalize('NFKC')).replace(/ـ/g,'').replace(/[‎‏‪-‮⁦-⁩]/g,'').replace(/\s+/g,' ').trim();
const isU72=t=>/^(ال)?(وحدة|فصل|باب)(\s|$)|^(الوحدة|الفصل|الباب)/.test(t);
async function readToc72(bk){let d;try{d=await pdfDoc(bk.id)}catch(e){return null}
 let T=await outline72(d,bk).catch(()=>null);if(!T||!T.length)T=await text72(d,bk).catch(()=>[]);return T||[]}
async function outline72(d,bk){const o=await d.getOutline();if(!o||!o.length)return[];
 const pg=async it=>{try{let x=it.dest;if(typeof x==='string')x=await d.getDestination(x);if(!x||!x[0])return 0;const i=typeof x[0]==='number'?x[0]:await d.getPageIndex(x[0]);return Math.max(1,i+1-(bk.off||0))}catch(e){return 0}};
 const T=[];const walk=async(items,par)=>{for(const it of items){const t=nrm72(it.title);if(!t)continue;const kids=(it.items||[]).filter(k=>nrm72(k.title));
  if(kids.length&&kids.every(k=>!(k.items||[]).length)){const u={u:par&&!isU72(t)?par+' · '+t:t,ls:[]};for(const k of kids)u.ls.push({t:nrm72(k.title),p:await pg(k)});T.push(u)}
  else if(kids.length)await walk(kids,t);
  else{if(isU72(t)||!T.length)T.push({u:t,ls:[]});else T[T.length-1].ls.push({t,p:await pg(it)})}}};
 await walk(o,'');return T.filter(u=>u.ls.length&&!/^(الفهرس|المحتويات|المقدمة|مقدمة)$/.test(u.u))}
async function text72(d,bk){const n=d.numPages,idx=[...Array(Math.min(n,24)).keys()].map(i=>i+1);for(let i=Math.max(25,n-7);i<=n;i++)idx.push(i);
 const lines=async i=>{const pg=await d.getPage(i),tc=await pg.getTextContent(),R={};for(const it of tc.items){if(!it.str||!it.str.trim())continue;const y=Math.round(it.transform[5]/4);(R[y]=R[y]||[]).push(it)}
  return Object.keys(R).map(Number).sort((a,b)=>b-a).map(y=>R[y].sort((a,b)=>b.transform[4]-a.transform[4]).map(x=>x.str).join(' '))};
 let start=0;const P={};for(const i of idx){const L=(await lines(i)).map(nrm72);P[i]=L;const s=L.join(' ');if(/فهرس|المحتويات|سرهفلا|تايوتحملا/.test(s)){start=i;break}}
 if(!start)return[];const all=[];for(let i=start;i<=Math.min(n,start+5);i++){const L=P[i]||(await lines(i)).map(nrm72);const nums=L.filter(x=>/\d{1,3}\s*$|^\s*\d{1,3}/.test(x)).length;if(i>start&&nums<3)break;all.push(...L)}
 const rev=all.join(' ').match(/ةدحولا|سردلا|لصفلا|سرهفلا/g),fwd=all.join(' ').match(/الوحدة|الدرس|الفصل|الفهرس/g);
 const fix=s=>(rev||[]).length>(fwd||[]).length?[...s].reverse().join('').replace(/\d+/g,m=>[...m].reverse().join('')):s;
 const T=[];for(let ln of all){ln=fix(ln).replace(/[.…·_]{2,}/g,' ').replace(/\s+/g,' ').trim();if(!ln||/^(الفهرس|فهرس المحتويات|المحتويات|الموضوع|الصفحة|الموضوع الصفحة|الصفحة الموضوع)$/.test(ln))continue;
  const m=ln.match(/^(.*?\D)\s*(\d{1,3})$/)||ln.match(/^(\d{1,3})\s*(\D.*)$/);let t,p=0;if(m){if(/^\d/.test(m[1])){p=+m[1];t=m[2]}else{t=m[1];p=+m[2]}}else t=ln;t=t.replace(/[\s\-–:|]+$/,'').replace(/^[\s\-–:|]+/,'').trim();
  if(!t||t.length>80||p>n+20)continue;if(isU72(t)){T.push({u:t,ls:[]});continue}if(!p)continue;if(!T.length)T.push({u:bk.name,ls:[]});T[T.length-1].ls.push({t,p})}
 return T.filter(u=>u.ls.length)}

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
