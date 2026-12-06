/* ===== v89: اللوح: «الدفتر» لوحة جانبية منبثقة (مثل شريط أسماء الطلاب) فيها سجل الطلاب كاملًا دون مغادرة اللوح؛
   الضغط المطوّل على «الطلاب» في الأعلى يعرض تحضير اليوم (بدل الضغط المطوّل على «الحضور» في الشريط الجانبي)؛
   أزرار الشريط «السلوك | الحضور | الدفتر» بأيقونات وفي الوسط ===== */
{const _rr=renderRail;renderRail=function(){_rr();try{const R=$('#rail');if(!R||R.hidden)return;
 R.querySelectorAll('.md31 [data-rm]').forEach(b=>{if(!b.querySelector('svg'))b.insertAdjacentHTML('afterbegin',ic(b.dataset.rm==='att'?'check':'thumbs',15))})}catch(_){}}}
const NB89=document.createElement('div');NB89.id='nb89';NB89.hidden=true;document.body.appendChild(NB89);
let ex89=null;
function log89(c,sid){const TY={pos:['إيجابي','g'],ex:['مشاركة','p'],neg:['سلبي','r']};
 const ev=clog44(c).filter(l=>l.sid===sid).sort((a,b)=>b.t-a.t).slice(0,30).map(l=>{const t=TY[l.type]||[l.type||'—','m'];
  return `<li class="${t[1]}"><span class="d">${hd(new Date(l.t),{weekday:'short',day:'numeric',month:'short'})}</span><b>${t[0]}</b><span class="w">${esc(l.reason||'')}</span>${l.v?`<i>${l.v>0?'+':''}${l.v}</i>`:''}</li>`}).join('');
 const days=(typeof daysIn44==='function'?daysIn44(c):[]).filter(k=>['abs','late','exc'].includes(stOf44(c,k,sid)));
 const ab=days.map(k=>{const s=stOf44(c,k,sid);return `<span class="ab89 ${ST44[s][1]}">${hd(pd31d(k),{weekday:'short',day:'numeric',month:'short'})} · ${ST44[s][0]}</span>`}).join('');
 return `<div class="lg89"><div><h5>${ic('check',15)} الغياب والتأخر والاستئذان</h5>${ab||'<p class="em89">لا يوجد.</p>'}</div><div><h5>${ic('star',15)} السجل</h5>${ev?`<ul>${ev}</ul>`:'<p class="em89">لا تقييمات بعد.</p>'}</div></div>`}
function nb89(){const c=cls();if(!c)return;const k=today(),L=c.students.slice().sort((a,b)=>a.name.localeCompare(b.name,'ar'));
 const T=L.map(s=>({s,t:stat61(c,s.id),st:stOf44(c,k,s.id)}));const pres=T.filter(x=>x.st==='pres'||x.st==='late').length;
 const of=(x,y)=>`<b>${x}</b><small> من ${y}</small>`;
 const rows=T.map(({s,t,st})=>`<tr class="${ex89===s.id?'op':''}"><th scope="row"><button class="nm89" data-nb89s="${s.id}" aria-expanded="${ex89===s.id}"><span class="fc" style="--av:${avc(s.id)}">${faceOf(s.id)}</span><b>${esc(s.name)}</b>${ic('chev',14)}</button></th>
  <td>${st?`<span class="ck44 ${ST44[st][1]}">${ST44[st][0]}</span>`:'<span class="ck44 mut">لم يُسجَّل</span>'}</td><td class="a">${of(t.ap,t.an)}</td><td class="p"><b>${t.part}</b></td><td class="g"><b>${t.pos}</b></td><td class="r"><b>${t.neg}</b></td><td class="h">${of(t.hd,t.hn)}</td></tr>
  ${ex89===s.id?`<tr class="dt89"><td colspan="7">${log89(c,s.id)}</td></tr>`:''}`).join('');
 NB89.innerHTML=`<div class="bg89" data-nb89x></div><aside class="pn89" role="dialog" aria-label="الدفتر"><header><div><small>للمعلم فقط · لا تعرضه على الطلاب</small><h3>${ic('book',20)} الدفتر · ${esc(c.name)}</h3></div><button class="x89" data-nb89x aria-label="إغلاق">${ic('x55',18)}</button></header>
 <div class="sm89"><span><b>${L.length}</b>طالبًا</span><span class="ok"><b>${pres}</b>حاضرون اليوم</span><span class="bad"><b>${T.filter(x=>x.st==='abs').length}</b>غائبون اليوم</span><span class="g"><b>${T.reduce((a,x)=>a+x.t.pos+x.t.part,0)}</b>إيجابية ومشاركة</span><span class="r"><b>${T.reduce((a,x)=>a+x.t.neg,0)}</b>سلبية</span></div>
 <div class="tw89">${L.length?`<table class="tb89"><thead><tr><th>الطالب</th><th>اليوم</th><th class="a">الحضور</th><th class="p">المشاركة</th><th class="g">إيجابية</th><th class="r">سلبية</th><th class="h">الواجبات</th></tr></thead><tbody>${rows}</tbody></table>`:'<p class="em89">لا يوجد طلاب في هذا الفصل.</p>'}</div>
 <p class="hn89">المس اسم الطالب لعرض سجله كاملًا.</p></aside>`;
 if(NB89.hidden){NB89.hidden=false;requestAnimationFrame(()=>NB89.classList.add('on'))}}
function close89(){NB89.classList.remove('on');setTimeout(()=>{NB89.hidden=true;NB89.innerHTML=''},220)}
NB89.addEventListener('click',e=>{if(e.target.closest('[data-nb89x]'))return close89();const b=e.target.closest('[data-nb89s]');if(!b)return;const y=NB89.querySelector('.tw89').scrollTop;ex89=ex89===b.dataset.nb89s?null:b.dataset.nb89s;nb89();NB89.querySelector('.tw89').scrollTop=y});
addEventListener('keydown',e=>{if(e.key==='Escape'&&!NB89.hidden)close89()});
openNB43=function(){if(document.body.classList.contains('present'))return;try{closePop()}catch(_){}ex89=null;nb89()};
/* ===== end v89 ===== */
