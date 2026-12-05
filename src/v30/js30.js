/* ===== v30: teacher profile, welcome card, live class tiles ===== */
const TP=()=>(S.settings.teacher=S.settings.teacher||{name:'',spec:'',photo:''});
const gdate=d=>{try{return new Intl.DateTimeFormat('ar-SA-u-ca-gregory-nu-latn',{day:'numeric',month:'long',year:'numeric'}).format(d)}catch(e){return ''}};
const hdate=d=>{try{return new Intl.DateTimeFormat('ar-SA-u-ca-islamic-umalqura-nu-latn',{day:'numeric',month:'long',year:'numeric'}).format(d)}catch(e){return ''}};
const clk30=d=>{let h=d.getHours()%12||12;return h+':'+String(d.getMinutes()).padStart(2,'0')};
function avatar30(sz){const t=TP();if(t.photo)return `<img src="${t.photo}" alt="" width="${sz}" height="${sz}">`;const n=(t.name||'').trim();return `<span class="ini30">${n?esc(n.replace(/^(أ\.|الأستاذ|المعلم)\s*/,'')[0]):ic('people',sz*.45)}</span>`}
/* settings: «ملفي» on top */
$('#veil').addEventListener('click',e=>{if(!e.target.closest('[data-hset]'))return;const m=$('#hset .hsc');if(!m||m.querySelector('[data-hs=prof]'))return;const t=TP();
 m.querySelector('h3').insertAdjacentHTML('afterend',`<button data-hs="prof" class="prof30">${avatar30(40)}<span><b>${esc(t.name||'ملفي')}</b><small>${t.name?esc(t.spec||'أضف تخصصك'):'الاسم والصورة والتخصص'}</small></span></button>`)},true);
function profForm(){const t=TP(),m=$('#hset');m.hidden=false;m.innerHTML=`<div class="hsc pf30"><h3>ملفي</h3>
 <div class="pfp"><span class="ph">${avatar30(96)}</span><div><button class="btn" data-pf="pick">${ic('cam',18)} ${t.photo?'تغيير الصورة':'إضافة صورة'}</button>${t.photo?'<button class="btn ghost" data-pf="rm">إزالة الصورة</button>':''}</div></div>
 <div class="fld"><label for="pfN">الاسم كما يظهر في الترحيب</label><input id="pfN" value="${esc(t.name||'')}" placeholder="مثل: أ. عبدالعزيز"></div>
 <div class="fld"><label for="pfS">التخصص</label><input id="pfS" value="${esc(t.spec||'')}" placeholder="مثل: معلم رياضيات" list="pfL"><datalist id="pfL">${['معلم رياضيات','معلم علوم','معلم لغتي','معلم لغة إنجليزية','معلم دراسات إسلامية','معلم دراسات اجتماعية','معلم مهارات رقمية','معلم صفوف أولية'].map(x=>`<option value="${x}">`).join('')}</datalist></div>
 <div class="row" style="gap:8px;margin-top:6px"><button class="btn pri" data-pf="save">حفظ</button><button class="btn" data-hsx>إلغاء</button></div>
 <input type="file" id="pfI" accept="image/*" hidden></div>`;
 $('#pfI').onchange=e=>{const f=e.target.files[0];if(!f)return;const r=new FileReader();r.onload=()=>{const im=new Image();im.onload=()=>{const s=256,c=document.createElement('canvas');c.width=c.height=s;const k=Math.max(s/im.width,s/im.height),w=im.width*k,h=im.height*k;c.getContext('2d').drawImage(im,(s-w)/2,(s-h)/2,w,h);const tt=TP();tt._p=c.toDataURL('image/jpeg',.85);$('#hset .ph').innerHTML=`<img src="${tt._p}" alt="" width="96" height="96">`};im.src=r.result};r.readAsDataURL(f)}}
$('#hset').addEventListener('click',e=>{const b=e.target.closest('[data-hs=prof],[data-pf]');if(!b)return;e.stopPropagation();const t=TP();
 if(b.dataset.hs==='prof')return profForm();const k=b.dataset.pf;
 if(k==='pick')return $('#pfI').click();
 if(k==='rm'){t.photo='';delete t._p;saveS();return profForm()}
 if(k==='save'){t.name=$('#pfN').value.trim();t.spec=$('#pfS').value.trim();if(t._p){t.photo=t._p;delete t._p}saveS();$('#hset').hidden=true;toast('حُفظ ملفك');openVeil()}},true);
/* home: welcome card on top, live class tiles below */
{const _ov=openVeil;openVeil=function(){_ov();const v=$('#veil'),H=v.querySelector('.home29');if(!H)return;const t=TP(),d=new Date(),h=d.getHours(),G=dayGrid(),busy=G.rows.filter(r=>r.c),done=busy.filter(r=>r.st==='done').length;
 const hi=H.querySelector('.hi29');const seg=hi?hi.querySelector('.sg29').outerHTML:'';if(hi)hi.remove();
 const w=`<section class="t29 wc30"><button class="me30" data-hset aria-label="ملفي">${avatar30(84)}</button>
  <div class="wt"><small>${h<12?'صباح الخير':'مساء الخير'}</small><h1>مرحبًا${t.name?'، '+esc(t.name):''}</h1>${t.spec?`<span class="sp">${esc(t.spec)}</span>`:`<button class="sp add" data-hset>أضف اسمك وصورتك وتخصصك</button>`}
  <p>${G.off?'لا دوام اليوم':`${busy.length} حصص اليوم${done?'، أنهيت '+done:''}`}</p></div>
  <div class="wd"><b class="clk" id="clk30">${clk30(d)}</b><span class="dh">${hdate(d)}</span><span class="dg">${gdate(d)}</span>${seg}</div></section>`;
 H.querySelector('.bento29').insertAdjacentHTML('beforebegin',w);
 const cg=H.querySelector('.cg29');if(cg){const td=today();cg.querySelectorAll('.cl29').forEach(b=>{const c=S.classes.find(k=>k.id===b.dataset.vcls);if(!c)return;
  const k=td+':'+c.id,taken=((S.attDays||{})[c.id]||[]).includes(td),ab=(S.att[k]||[]).length,P=(typeof pendingHwAt==='function'?pendingHwAt(c):[]).length,live=busy.find(r=>r.c===c&&r.st==='now'),meets=busy.some(r=>r.c===c),wd=new Date().getDay();
  b.querySelector('.cm').outerHTML=`<span class="st30"><span><b>${c.students.length}</b><small>طالبًا</small></span><span><b>${taken?(c.students.length-ab)+'/'+c.students.length:'—'}</b><small>${taken?'حضور اليوم':'لم يُحضَّر'}</small></span><span class="${P?'hw':''}"><b>${P}</b><small>واجب للمراجعة</small></span></span>
   <span class="wk30">${WD.map(x=>`<i class="${((c.sched||{})[x]||[]).length?'on':''}${x===wd?' td':''}" title="${DAYS[x]}">${DAYS[x][0]}</i>`).join('')}</span>`;
  if(live)b.insertAdjacentHTML('afterbegin','<span class="lb30"><i></i>الآن</span>');else if(meets)b.insertAdjacentHTML('afterbegin','<span class="lb30 td">اليوم</span>');
  b.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse')return;const r=b.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;b.style.setProperty('--rx',(-y*6)+'deg');b.style.setProperty('--ry',(x*8)+'deg');b.style.setProperty('--mx',(x+.5)*100+'%');b.style.setProperty('--my',(y+.5)*100+'%')});
  b.addEventListener('pointerleave',()=>{b.style.setProperty('--rx','0deg');b.style.setProperty('--ry','0deg')});
  b.addEventListener('pointerdown',e=>{const r=b.getBoundingClientRect();b.style.setProperty('--mx',(e.clientX-r.left)/r.width*100+'%');b.style.setProperty('--my',(e.clientY-r.top)/r.height*100+'%');b.classList.remove('rp30');void b.offsetWidth;b.classList.add('rp30')})})}}}
setInterval(()=>{const k=$('#clk30');if(k&&!$('#veil').hidden)k.textContent=clk30(new Date())},15000);
