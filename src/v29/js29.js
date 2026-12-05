/* ===== v29: working timer, compact docks, board backgrounds, contemporary home ===== */
/* the timer ticks (S is a script-level binding, not a window property) */
setInterval(()=>{try{if(S&&S.settings)tick26(false)}catch(_){}},250);
/* ---- board backgrounds ---- */
const BG29=[['plain','أبيض','#fff'],['cream','ورقي','#FBF7EE'],['gray','رمادي','#F1F3F5'],['lines','أسطر','repeating-linear-gradient(#fff 0 9px,#d9dfe8 9px 10px)'],['grid','مربعات','linear-gradient(90deg,#dde2ea 1px,transparent 1px) 0 0/10px 10px,linear-gradient(#dde2ea 1px,#fff 1px) 0 0/10px 10px'],['graph','بياني','linear-gradient(90deg,#c7d3e6 1px,transparent 1px) 0 0/20px 20px,linear-gradient(#c7d3e6 1px,transparent 1px) 0 0/20px 20px,linear-gradient(90deg,#e8edf5 1px,transparent 1px) 0 0/5px 5px,linear-gradient(#e8edf5 1px,#fff 1px) 0 0/5px 5px'],['dots','نقاط','radial-gradient(#c3c9d2 1px,#fff 1.4px) 0 0/9px 9px'],['green','سبورة خضراء','#1F4D3A'],['navy','داكن','#1B2130'],['img','صورة','conic-gradient(from 45deg,#E9EEF3,#DDE6EE)']];
{const _sb=setBg;setBg=function(){_sb();const b=$('#board');if(!board)return;b.style.backgroundImage='';b.style.backgroundSize='';
 if(board.bg==='img'&&board.bgImg){b.className='img';b.style.backgroundImage=`url(${board.bgImg})`;b.style.backgroundSize='cover';b.style.backgroundPosition='center'}
 document.body.dataset.bgd=['green','navy'].includes(board.bg)?'1':'0'}}
document.body.insertAdjacentHTML('beforeend','<input type="file" id="bg29I" accept="image/*" hidden>');
$('#bg29I').addEventListener('change',e=>{const f=e.target.files[0];if(!f)return;const r=new FileReader();r.onload=()=>{const im=new Image();im.onload=()=>{const k=Math.min(1,1600/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=Math.round(im.width*k);c.height=Math.round(im.height*k);c.getContext('2d').drawImage(im,0,0,c.width,c.height);board.bgImg=c.toDataURL('image/jpeg',.82);board.bg='img';setBg();save();renderM29()};im.src=r.result};r.readAsDataURL(f);e.target.value=''});
/* ---- compact capsule: essentials + one "+" for everything else ---- */
const H29=['shape','text','fill','select','laser','hand'];
{const _t=tray;tray=function(){_t();const T=$('#tray');T.querySelectorAll('.tb').forEach(b=>{if(H29.includes(b.dataset.t))b.classList.add('h28')});
 const m=T.querySelector('[data-t=tools]');if(m){m.innerHTML=ic('plus');m.setAttribute('aria-label','المزيد من الأدوات');m.title='المزيد من الأدوات'}}}
document.body.insertAdjacentHTML('beforeend','<div class="ui m29" id="m29" hidden role="dialog" aria-label="الأدوات"></div>');
function renderM29(){const m=$('#m29'),d=S.settings.dock||'bottom',T=[['shape','الأشكال','shape'],['text','نص','text'],['fill','تعبئة','fill'],['select','تحديد ونقل','select'],['laser','الليزر','laser'],['hand','تحريك','hand']];
 m.innerHTML=`<section><h6>أدوات الكتابة</h6><div class="g29">${T.map(([k,n,i])=>`<button data-mt="${k}" class="${tool===k?'on':''}">${ic(i,22)}<span>${n}</span></button>`).join('')}</div></section>
 <section><h6>أدوات الحصة</h6><div class="g29">${[['timer','المؤقت','timer'],['pick','القرعة','pick'],['groups','المجموعات','groups'],['sig','الإشارات','noise'],['ins','إدراج وأدوات أخرى','plus']].map(([k,n,i])=>`<button data-mq="${k}"${k==='ins'?' class="wide"':''}>${ic(i,22)}<span>${n}</span></button>`).join('')}</div></section>
 <section><h6>خلفية السبورة</h6><div class="b29">${BG29.map(([k,n,bg])=>`<button data-mb="${k}" class="${board&&board.bg===k?'on':''}" title="${n}" aria-label="${n}"><i style="background:${bg}"></i><span>${n}</span></button>`).join('')}</div></section>
 <section><h6>موضع الأدوات</h6><div class="seg26 d29">${[['right','يمين'],['bottom','أسفل'],['left','يسار']].map(([k,n])=>`<button data-md="${k}" class="${d===k?'on':''}">${n}</button>`).join('')}</div></section>`}
function placeM29(){const m=$('#m29'),a=$('#tray [data-t=tools]');if(!a)return;const r=a.getBoundingClientRect(),d=S.settings.dock||'bottom',w=m.offsetWidth,h=m.offsetHeight;
 if(d==='bottom'){m.style.left=Math.max(12,Math.min(innerWidth-w-12,r.left+r.width/2-w/2))+'px';m.style.top=Math.max(70,r.top-h-12)+'px'}
 else{m.style.top=Math.max(70,Math.min(innerHeight-h-12,r.top+r.height/2-h/2))+'px';m.style.left=(d==='left'?r.right+12:r.left-w-12)+'px'}}
function openM29(){const m=$('#m29');if(!m.hidden){m.hidden=true;return}closePop();$('#sheet').hidden=true;renderM29();m.hidden=false;placeM29()}
$('#tray').addEventListener('click',e=>{const b=e.target.closest('[data-t=tools]');if(!b)return;e.stopPropagation();openM29()},true);
$('#m29').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset,m=$('#m29');
 if(d.mt){m.hidden=true;const tb=$(`#tray [data-t=${d.mt}]`);if(tb){if(tool===d.mt&&['shape','text','fill'].includes(d.mt)){tb.click()}else tb.click()}return}
 if(d.mq){m.hidden=true;if(d.mq==='timer')return openTP26(true);if(d.mq==='pick')return pickNext();if(d.mq==='groups')return toolsSheet('groups');if(d.mq==='sig')return sigSheet();if(d.mq==='ins')return toolsSheet()}
 if(d.mb){if(d.mb==='img'&&(!board.bgImg||board.bg==='img'))return $('#bg29I').click();board.bg=d.mb;setBg();save();return renderM29()}
 if(d.md){S.settings.dock=d.md;saveS();tray();lay26();renderM29();placeM29()}});
document.addEventListener('pointerdown',e=>{const m=$('#m29');if(!m.hidden&&!e.target.closest('#m29,#tray [data-t=tools]'))m.hidden=true},true);
{const _tp=togglePop;togglePop=function(k,a){_tp(k,a);const p=$('#pop');if(p.hidden||!a)return;const r=a.getBoundingClientRect();if(r.width)return;const t=$('#tray').getBoundingClientRect(),w=p.offsetWidth,h=p.offsetHeight;
 p.style.left=Math.max(12,Math.min(innerWidth-w-12,t.left+t.width/2-w/2))+'px';p.style.top=Math.max(70,t.top-h-12)+'px';p.style.bottom='auto'}}
/* ---- students: slim, semi-fixed; can fold to faces only ---- */
{const _rr=renderRail;renderRail=function(){_rr();const R=$('#rail');if(!R.querySelector('.mini29'))R.insertAdjacentHTML('afterbegin',`<button class="mini29" data-mini29 aria-label="${S.settings.railMini?'توسيع القائمة':'تصغير القائمة'}">${ic(S.settings.railMini?'chev':'chev',16)}<span>${S.settings.railMini?'':'تصغير'}</span></button>`);R.classList.toggle('mini',!!S.settings.railMini)}}
$('#rail').addEventListener('click',e=>{if(!e.target.closest('[data-mini29]'))return;e.stopPropagation();S.settings.railMini=!S.settings.railMini;saveS();renderRail();lay26()},true);
/* ---- page list opens inside the board, never over the students ---- */
{const _rp=renderPgPop;renderPgPop=function(){_rp();const p=$('#pgpop'),a=$('#pages').getBoundingClientRect();p.style.top=(a.bottom+10)+'px';p.style.bottom='auto';p.style.right='auto';p.style.left=Math.max(12,Math.min(innerWidth-p.offsetWidth-12,a.left+a.width/2-p.offsetWidth/2))+'px'}}
/* ---- home: contemporary bento ---- */
function home29(){const v=$('#veil'),G=dayGrid(),busy=G.rows.filter(r=>r.c),live=busy.find(r=>r.st==='now'),nx=busy.find(r=>r.st==='next'),m=live||nx,dd=new Date(),h=dd.getHours(),per=S.settings.period,ST={done:'انتهت',now:'الآن',next:'قادمة'};
 const done=busy.filter(r=>r.st==='done').length,cc=m?ccOf(m.c):'#4B5BFF';
 let now;if(m){const c=m.c,l=m.l,pct=live?Math.min(100,Math.max(0,(G.cur-m.m)/per*100)):0,left=live?Math.max(0,Math.round(m.m+per-G.cur)):Math.max(0,Math.round(m.m-G.cur)),C=2*Math.PI*52;
  now=`<article class="t29 now29" style="--cc:${ccOf(c)}"><div class="nt"><span class="chip"><i class="${live?'lv':''}"></i>${live?'الحصة الآن':(G.off?'أول حصة يوم '+hd(G.d,{weekday:'long'}):'الحصة التالية')}</span><span class="tm">${tfmt(m.t)} – ${t2(m.m+per)}</span></div>
  <div class="nb"><div class="nx"><span class="sj">${sIc(c,18)} ${esc(c.subject||'')} · ${esc(c.name)}</span><h2>${esc(l.title)}</h2><p>${esc(l.unit||'')}${l.pages?' · ص '+esc(l.pages):''}</p></div>
  <div class="rg"><svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="52" class="k"/><circle cx="60" cy="60" r="52" class="v" style="stroke-dasharray:${C};stroke-dashoffset:${C*(1-(live?pct:0)/100)}"/></svg><span><b>${G.off?'—':left}</b><small>${live?'دقيقة متبقية':G.off?'':'دقيقة للبدء'}</small></span></div></div>
  <button class="go" data-vgo="${c.id}" data-vl="${l.id}">${ic('play',20)} ${live?'ادخل الحصة':'ابدأ الحصة'}</button></article>`}
 else now=`<article class="t29 now29" style="--cc:#4B5BFF"><div class="nt"><span class="chip">${busy.length?'انتهت حصصك اليوم':'لا حصص لك اليوم'}</span></div><div class="nb"><div class="nx"><h2>يومك اكتمل</h2><p>آخر لوح: ${esc(cls().name)} · ${esc(lsn().title)}</p></div></div><button class="go" data-vclose>${ic('board',20)} افتح اللوح</button></article>`;
 const seg=G.rows.map(r=>`<i class="${r.c?'b':''} s-${r.st}" style="--cc:${r.c?ccOf(r.c):'#D5D9E0'}"></i>`).join('');
 const rows=G.rows.map((r,i)=>{const brk=i>0&&r.m-G.rows[i-1].m>per+10?'<div class="bk29"><span>الفسحة</span></div>':'';
  if(!r.c)return brk+`<div class="pr29 free s-${r.st}"><b>${r.i+1}</b><span class="tt">${tfmt(r.t)}</span><span class="nm">—</span></div>`;
  return brk+`<button class="pr29 s-${r.st}" style="--cc:${ccOf(r.c)}" data-per="${r.c.id}" data-perl="${r.l.id}"><b>${r.i+1}</b><span class="tt">${tfmt(r.t)}</span><span class="nm"><em>${esc(r.c.name)}</em>${esc(r.l.title)}</span><span class="st">${r.st==='now'?'<i class="lv"></i>':''}${ST[r.st]}</span></button>`}).join('');
 const cards=S.classes.map(c=>{const u=upcoming(c,1)[0],s=subjOf(c);return `<button class="t29 cl29" data-vcls="${c.id}" style="--cc:${ccOf(c)}"><span class="ci">${sIc(c,24)}</span><span class="cn">${esc(c.name)}</span><span class="cs">${esc(c.subject||'مادة غير محددة')}</span><span class="cm"><span>${ic('people',14)} ${c.students.length} طالبًا</span><span>${ic('cal',14)} ${perWeek(c)} أسبوعيًا</span></span><span class="cx">${u?(u.today?'اليوم':DAYS[u.d.getDay()])+' · الحصة '+(u.p+1)+' · '+tfmt(u.t):'لا حصص مجدولة'}</span></button>`}).join('');
 v.innerHTML=`<div class="home29" role="dialog" aria-label="الرئيسية" style="--cc0:${cc}"><i class="blob a"></i><i class="blob b"></i>
 <header class="hd29"><span class="hbrand">${LOGO}<span><b>لَوح</b><small>${hd(dd,{weekday:'long',day:'numeric',month:'long'})}</small></span></span><span class="ha28"><button class="hx" data-hset>${ic('gear',18)}<span>الإعدادات</span></button><button class="hx" data-vclose>${ic('board',18)}<span>اللوح</span></button></span></header>
 <div class="bento29">
  <div class="t29 hi29"><small>${h<12?'صباح الخير':'مساء الخير'}</small><b class="clk" id="clk29">${tfmt(String(dd.getHours()).padStart(2,'0')+':'+String(dd.getMinutes()).padStart(2,'0'))}</b><p>${G.off?'لا دوام اليوم':`${busy.length} حصص اليوم${done?'، أنهيت '+done:''}`}</p><div class="sg29">${seg}</div></div>
  ${now}
  <section class="t29 day29"><h3>${ic('cal',18)} ${G.off?'حصص يوم '+hd(G.d,{weekday:'long'}):'جدول اليوم'}</h3><div class="pl29">${rows}</div></section>
 </div>
 <h3 class="sh29">${ic('grid',18)} فصولي</h3><div class="cg29">${cards}<button class="t29 add29" data-hadd>${ic('plus',26)}<span>فصل جديد</span></button></div></div>`;
 v.classList.add('v29');v.hidden=false;v.scrollTop=0}
{const _ov=openVeil;openVeil=function(){_ov();home29()}}
setInterval(()=>{const k=$('#clk29');if(k&&!$('#veil').hidden){const d=new Date();k.textContent=tfmt(String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0'))}},20000);
