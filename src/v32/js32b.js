/* ---------- lessons page: the week ribbon + a journey of units with lesson stations ---------- */
let lsel32=null;
function lstat32(c){const M=taught31(c),td=today(),tdD=pd31d(td),done={},plan=c.plan||{};
 for(const [d,ls] of Object.entries(M))for(const l of ls)if(pd31d(d)<=tdD)(done[l]=done[l]||[]).push(d);
 for(const [d,l] of Object.entries(plan))if(pd31d(d)<tdD&&!(done[l]||[]).includes(d))(done[l]=done[l]||[]).push(d);
 for(const k in done)done[k].sort((a,b)=>pd31d(a)-pd31d(b));
 const tl=plan[td]||null,nx=nextLesson(c);return{done,today:tl,next:nx?nx.l.id:null,nxWhen:nx?nx.when:''}}
function wave32(n,step,h){const pts=[];for(let i=0;i<n;i++)pts.push([0,Math.round(h/2+Math.sin(i*1.15+.4)*h*.26)]);return pts}
function lessonsHTML32(c){const st=lstat32(c),td=today(),units=[];let u=null;
 for(const l of S.lessons){if(!u||u.n!==l.unit){u={n:l.unit||'دروس',ls:[]};units.push(u)}u.ls.push(l)}
 if(!lsel32||!S.lessons.some(l=>l.id===lsel32))lsel32=st.today||st.next||(S.lessons.find(l=>!st.done[l.id])||S.lessons[0]||{}).id;
 const wk=week(wOff),wl=wOff===0?'هذا الأسبوع':wOff===1?'الأسبوع القادم':wOff===-1?'الأسبوع الماضي':'أسبوع '+hd(wk[0],{day:'numeric',month:'long'});
 const days=wk.map(d=>{const k=dk(d),l=lessonOn(c,d),past=pd31d(k)<pd31d(td),hw=(c.hw||[]).some(h=>h.due===k),tag=k===td?'اليوم':l?(past?'قُدّم':'قادم'):'';
  return `<button class="d32${k===td?' td':''}${l?'':' em'}${past?' ps':''}${k===cvDay?' sel':''}" data-day="${k}" ${l?`data-lid="${l.id}"`:''}><span class="dh"><b>${DAYS[d.getDay()]}</b><small>${hd(d,{day:'numeric',month:'long'})}</small></span><span class="dl">${l?esc(l.title):cvEdit?'اختر درسًا':'لا درس'}</span>${tag?`<i class="tg">${tag}</i>`:''}${hw?'<i class="hw">تسليم واجب</i>':''}</button>`}).join('');
 const pick=cvDay?`<div class="lpick lp32"><p>اختر درس يوم ${dateLbl(cvDay).w}</p>${S.lessons.map(l=>`<button class="btn sm${(c.plan||{})[cvDay]===l.id?' pri':''}" data-pl="${l.id}">${esc(l.title)}</button>`).join('')}<button class="btn sm" data-pl="">بلا درس</button></div>`:'';
 const step=136,H=168;
 const jr=units.map((un,ui)=>{const n=un.ls.length,dn=un.ls.filter(l=>st.done[l.id]).length,w=Math.max(n*step,step*2),P=wave32(n,step,H).map(([_,y],i)=>[w-(i*step+step/2),y]);
  let path='';P.forEach(([x,y],i)=>{if(!i)path=`M${x} ${y}`;else{const [px,py]=P[i-1],mx=(px+x)/2;path+=` C${mx} ${py} ${mx} ${y} ${x} ${y}`}});
  let dpath='';{let last=-1;un.ls.forEach((l,i)=>{if(st.done[l.id])last=i});if(last>0){dpath=`M${P[0][0]} ${P[0][1]}`;for(let i=1;i<=last;i++){const [px,py]=P[i-1],[x,y]=P[i],mx=(px+x)/2;dpath+=` C${mx} ${py} ${mx} ${y} ${x} ${y}`}}}
  const nodes=un.ls.map((l,i)=>{const [x,y]=P[i],d=st.done[l.id],s=l.id===st.today?'now':d?'done':l.id===st.next?'next':'up',last=d?d[d.length-1]:null;
   return `<button class="nd32 ${s}${l.id===lsel32?' sel':''}" data-l32="${l.id}" style="left:${x}px;top:${y}px" aria-label="${esc(l.title)}"><span class="o">${s==='done'?ic('check',22):`<b>${i+1}</b>`}</span><span class="t">${esc(l.title)}</span><small>${s==='now'?'اليوم':s==='next'?'التالي':last?dateLbl(last).w+' '+dateLbl(last).h:'ص '+esc(l.pages||'')}</small></button>`}).join('');
  return `<section class="un32"><header><span class="ub">${ui+1}</span><div><b>${esc(un.n)}</b><small>${dn} من ${n} دروس قُدّمت</small></div><span class="pb"><i style="width:${n?dn/n*100:0}%"></i></span></header>
   <div class="tr32"><div class="pt" style="width:${w}px;height:${H+64}px"><svg width="${w}" height="${H}" viewBox="0 0 ${w} ${H}" aria-hidden="true"><path d="${path}" class="r"/>${dpath?`<path d="${dpath}" class="g"/>`:''}</svg>${nodes}</div></div></section>`}).join('');
 const l=S.lessons.find(x=>x.id===lsel32);let sp='';
 if(l){const d=st.done[l.id]||[],s=l.id===st.today?'now':d.length?'done':l.id===st.next?'next':'up',U=units.find(x=>x.ls.includes(l)),idx=U?U.ls.indexOf(l)+1:1,hws=(c.hw||[]).filter(h=>h.lessonId===l.id);
  sp=`<aside class="sp32 ${s}"><div class="sh"><span class="st">${{now:'درس اليوم',done:'قُدّم',next:'الدرس القادم',up:'لم يُقدَّم بعد'}[s]}</span><small>${esc(l.unit||'')} · الدرس ${idx} من ${U?U.ls.length:1}</small></div>
  <h2>${esc(l.title)}</h2>${s==='next'&&st.nxWhen?`<p class="wh">${esc(st.nxWhen.replace(/^[^·]*·\s*/,''))}</p>`:''}
  <div class="ch32">${l.pages?`<span>${ic('book',15)} ص ${esc(l.pages)}</span>`:''}${(l.goals||[]).length?`<span>${ic('target',15)} ${l.goals.length} أهداف</span>`:''}${d.length?`<span>${ic('cal',15)} قُدّم ${d.length} ${d.length>1?'مرات':'مرة'}</span>`:''}</div>
  ${(l.goals||[]).length?`<h4>أهداف الدرس</h4><ul class="g32">${l.goals.map(g=>`<li>${esc(g)}</li>`).join('')}</ul>`:''}
  ${(l.vocab||[]).length?`<h4>المفردات</h4><div class="v32">${l.vocab.map(v=>`<span>${esc(v)}</span>`).join('')}</div>`:''}
  ${l.hw?`<h4>واجب الدرس</h4><p class="hw32">${esc(l.hw)}</p>`:''}
  ${d.length?`<h4>أيام تقديمه</h4><div class="dd32">${d.slice(-4).reverse().map(k=>`<button data-ard32="${k}">${dateLbl(k).w} ${dateLbl(k).h}</button>`).join('')}</div>`:''}
  ${hws.length?`<p class="n32">${hws.length} ${hws.length>1?'واجبات مسجّلة':'واجب مسجّل'} لهذا الدرس</p>`:''}
  <div class="ac32"><button class="go" data-go="${l.id}">${ic('play',18)} ${s==='now'?'ادخل الحصة':'ابدأ الحصة'}</button><button data-l32p="${l.id}">${ic('board',18)} حضّر على اللوح</button><button data-l32e="${l.id}" aria-label="تعديل الدرس">${ic('pencil',18)}</button></div></aside>`}
 return `<div class="ls32" style="--cc:${ccOf(c)}">
 <section class="wk32"><header><h3>${ic('cal',18)} ${wl}</h3><div class="nv"><button data-w="-1" aria-label="الأسبوع السابق">${ic('chev',16)}</button>${wOff?'<button data-w="0" class="tx">هذا الأسبوع</button>':''}<button data-w="1" aria-label="الأسبوع التالي" class="nx">${ic('chev',16)}</button><button data-v="edit" class="tx${cvEdit?' on':''}">${cvEdit?'تم':'تعديل الخطة'}</button></div></header><div class="dy32">${days}</div>${pick}</section>
 <div class="gr32">${sp}<section class="jr32"><header class="jh"><h3>${ic('target',18)} رحلة الدروس</h3><button data-l32n>${ic('plus',16)} درس جديد</button></header>${jr}</section></div></div>`}
{const _rc=renderClassv;renderClassv=function(){_rc();if(ctab!=='lessons'||cvMode!=='full')return;const R=$('#classv'),c=S.classes.find(k=>k.id===cvId);if(!R||!c)return;const sub=R.querySelector('.csub')||R.querySelector('.ctabs');if(!sub)return;
 const keep=[];R.querySelectorAll('.sec').forEach(s=>{if(/تسجيلات/.test(s.textContent)){keep.push(s);const n=s.nextElementSibling;if(n&&n.classList.contains('lessons'))keep.push(n)}});
 let n=sub.nextElementSibling;while(n&&!n.classList.contains('foot')){const z=n.nextElementSibling;if(!keep.includes(n))n.remove();n=z}
 sub.insertAdjacentHTML('afterend',lessonsHTML32(c));const ls=R.querySelector('.ls32');keep.forEach(k=>ls.append(k));
 const sel=R.querySelector('.nd32.sel');if(sel){const tr=sel.closest('.tr32');if(tr&&tr.scrollWidth>tr.clientWidth)tr.scrollLeft=sel.offsetLeft-tr.clientWidth/2}}}
$('#classv').addEventListener('click',e=>{const b=e.target.closest('[data-l32],[data-l32p],[data-l32e],[data-l32n],[data-ard32],.d32[data-lid]');if(!b)return;const d=b.dataset,c=S.classes.find(k=>k.id===cvId);if(!c)return;
 if(b.classList.contains('d32')){if(cvEdit)return;e.stopPropagation();lsel32=d.lid;return renderClassv()}
 e.stopPropagation();
 if(d.l32){lsel32=d.l32;const y=$('#classv').scrollTop;renderClassv();$('#classv').scrollTop=y;return}
 if(d.l32p){S.cur.classId=c.id;S.cur.lessonId=d.l32p;saveS();show(null);return openBoard()}
 if(d.l32e){const l=S.lessons.find(x=>x.id===d.l32e);return editLesson(l)}
 if('l32n' in d)return editLesson();
 if(d.ard32){ctab='arch';arD31=d.ard32;const x=pd31d(d.ard32),n=new Date();arM31=(x.getFullYear()-n.getFullYear())*12+x.getMonth()-n.getMonth();renderClassv();$('#classv').scrollTop=0}},true);
