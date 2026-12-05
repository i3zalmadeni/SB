/* ===== v26b: student file (one student, read) vs «الرصد» (the class, one event at a time) ===== */
GROUPS[2][1]='الرصد';GROUPS[2][2]='pencil';
let attSel=null;
const dSort=a=>a.sort((x,y)=>new Date(y.replace(/-/g,'/'))-new Date(x.replace(/-/g,'/')));
function attDays26(c){const set=new Set((S.attDays||{})[c.id]||[]),t=today();if(daysOf(c).includes(new Date().getDay()))set.add(t);return dSort([...set]).slice(0,20)}
attWeekHTML=function(c){const D=attDays26(c);if(!D.length)return '<div class="panel"><p class="empty">لم يُسجَّل حضور بعد. يُسجَّل تلقائيًا عند بدء الحصة.</p></div>';
 if(!attSel||!D.includes(attSel))attSel=D[0];
 const k=attSel,key=k+':'+c.id,rec=(S.attDays||{})[c.id]||[],recd=rec.includes(k),A=S.att[key]||[],L=(S.late||{})[key]||[],dl=dateLbl(k),n=c.students.length;
 const st=[...c.students].sort((a,b)=>seatRank(c,a.id)-seatRank(c,b.id));
 const chips=D.map(d=>{const x=dateLbl(d),r=rec.includes(d),ab=(S.att[d+':'+c.id]||[]).length;return `<button data-ad="${d}" class="${d===k?'on':''}${r?'':' un'}"><b>${x.w}</b><small>${x.h}</small><em>${!r?'لم يُسجَّل':ab?ab+' غائب':'الكل حاضر'}</em></button>`}).join('');
 const rows=st.map(s=>{const v=A.includes(s.id)?'a':L.includes(s.id)?'l':'p';return `<div class="adr s-${v}" data-sid="${s.id}"><button class="nm" data-pgo="${s.id}" data-pg="att" aria-label="ملف ${esc(s.name)}"><span class="fc" style="--av:${avc(s.id)}">${faceOf(s.id)}</span><b>${esc(s.name)}</b></button><span class="seg">${[['p','حاضر'],['a','غائب'],['l','متأخر']].map(([q,t])=>`<button data-as="${q}" class="${v===q?'on':''}" aria-pressed="${v===q}">${t}</button>`).join('')}</span></div>`}).join('');
 return `<div class="ad26"><div class="adch" role="tablist" aria-label="أيام الحصص">${chips}</div>
 <div class="panel adp"><div class="adh"><h3>${dl.w} ${dl.h}</h3>${recd?`<span class="adc"><span class="g"><b>${n-A.length-L.length}</b>حاضر</span><span class="r"><b>${A.length}</b>غائب</span><span class="am"><b>${L.length}</b>متأخر</span></span>`:`<span class="hint" style="margin:0">لم يُسجَّل حضور هذا اليوم. أي تعديل يسجّله، أو</span><button class="btn pri sm" data-aall>سجّل: الجميع حاضر</button>`}</div>
 <div class="adg">${rows}</div></div></div>`};
function setAtt26(c,sid,v){const key=attSel+':'+c.id;S.att[key]=(S.att[key]||[]).filter(x=>x!==sid);S.late=S.late||{};S.late[key]=(S.late[key]||[]).filter(x=>x!==sid);if(v==='a')S.att[key].push(sid);if(v==='l')S.late[key].push(sid);markDay26(c)}
function markDay26(c){S.attDays=S.attDays||{};const ad=S.attDays[c.id]=S.attDays[c.id]||[];if(!ad.includes(attSel))ad.push(attSel);S.att[attSel+':'+c.id]=S.att[attSel+':'+c.id]||[]}
function rer26(){const R=$('#classv'),y=R.scrollTop;renderClassv();R.scrollTop=y}
$('#classv').addEventListener('click',e=>{const b=e.target.closest('[data-ad],[data-as],[data-aall],[data-pgo],[data-rgo]');if(!b)return;e.stopPropagation();const d=b.dataset,c=S.classes.find(k=>k.id===cvId);if(!c)return;
 if(d.ad){attSel=d.ad;return rer26()}
 if(d.as){const r=b.closest('[data-sid]');setAtt26(c,r.dataset.sid,d.as);saveS();if(c.id===cls().id&&attSel===today()){try{renderRail()}catch(_){}}return rer26()}
 if('aall' in d){markDay26(c);saveS();toast('سُجّل الحضور: الجميع حاضر');return rer26()}
 if(d.pgo){pSel=d.pgo;pSec=d.pg||'beh';ctab='people';renderClassv();$('#classv').scrollTop=0;return}
 if(d.rgo){ctab=d.rgo;renderClassv();$('#classv').scrollTop=0}},true);
/* the file only reads; each section points to where it is recorded */
{const _f=fileHTML;fileHTML=function(c,s){const h=_f(c,s),M={att:['att','عدّل الحضور في «الرصد»'],hw:['hw','راجع الواجبات في «الرصد»'],gr:['grades','أدخل الدرجات في «الرصد»']}[pSec];
 return M?h.slice(0,h.lastIndexOf('</div>'))+`<button class="frgo" data-rgo="${M[0]}">${ic('pencil',15)} ${M[1]}</button></div>`:h}}
/* «الرصد» shows the event, not per-student summaries */
{const _rc=renderClassv;renderClassv=function(){_rc();const R=$('#classv');if(!R||R.hidden)return;
 if(ctab==='grades'){const t=R.querySelector('.gtab');if(t){t.querySelectorAll('tr').forEach(tr=>{const x=tr.lastElementChild;if(x&&tr.children.length>2)x.remove()});t.querySelectorAll('td.tot').forEach(td=>{td.textContent=td.textContent.replace(/\s*·\s*\d+%$/,'')})}
  const hn=R.querySelector('.bar2 .hint');if(hn)hn.textContent='دفتر الدرجات للفصل كله. اكتب الدرجة في الخانة. ملخص كل طالب في ملفه.'}
 if(ctab==='hw'){const hn=R.querySelector('.bar2 .hint');if(hn)hn.textContent='افتح الواجب لتراجعه للفصل كله: من سلّم ومن لم يسلّم.'}
 if(['att','grades','hw'].includes(ctab))R.querySelectorAll('td.plink').forEach(td=>{td.dataset.pgo=td.dataset.psel;td.dataset.pg=ctab==='grades'?'gr':ctab;delete td.dataset.psel})}}
