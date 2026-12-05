/* ===== v31: class-tools side strip, compact students (tap/double/long), pen-only capsule, board settings,
   free board, per-page backgrounds, templates, dated lesson archive ===== */
Object.assign(I,{
 side:'<rect x="7" y="9" width="34" height="30" rx="5"/><path d="M19 9v30"/><path d="M11 16h4M11 22h4M11 28h4"/>',
 layers:'<path d="M24 7L6 16l18 9 18-9z"/><path d="M6 24l18 9 18-9"/><path d="M6 32l18 9 18-9"/>',
 palette:'<path d="M24 6C14 6 6 13.5 6 23c0 9 7 17 16 17 3 0 4-2 4-4 0-3-2-3-2-6 0-2 1.5-3 4-3h5c5 0 9-3 9-9C42 11 34 6 24 6z"/><circle cx="15" cy="21" r="2.2"/><circle cx="21" cy="14" r="2.2"/><circle cx="30" cy="14" r="2.2"/><circle cx="35" cy="21" r="2.2"/>',
 expand:'<path d="M28 8h12v12M20 40H8V28M40 8L27 21M8 40l13-13"/>',
 shrink:'<path d="M27 9v12h12M21 39V27H9M27 21L40 8M21 27L8 40"/>',
 imgs:'<rect x="6" y="10" width="36" height="28" rx="4"/><circle cx="17" cy="20" r="3.5"/><path d="M6 33l10-9 8 7 6-5 12 10"/>',
 up31:'<path d="M24 38V10M12 22l12-12 12 12"/>',dn31:'<path d="M24 10v28M12 26l12 12 12-12"/>',
 trash:'<path d="M9 13h30M19 13V8h10v5M13 13l2 27h18l2-27"/>',
 archive:'<rect x="6" y="8" width="36" height="9" rx="2"/><path d="M9 17v21h30V17M19 25h10"/>'
});
/* ---------- free board (not tied to a class) ---------- */
let wantFree31=false;
{const _ob=openBoard;openBoard=async function(){FREE31=wantFree31;wantFree31=false;document.body.classList.toggle('free31',FREE31);if(FREE31){$('#rail').hidden=true}
 const r=await _ob.apply(this,arguments);if(board){board._k=bkey();
  if(FREE31&&board.pages.length===1&&board.pages[0].items.length===1&&board.pages[0].items[0].k==='title'&&!board._free){board.pages[0].items=[];board._free=1;redraw()}}
 try{top31()}catch(_){}return r}}
function openFree31(){$('#veil').hidden=true;try{show(null)}catch(_){}wantFree31=true;openBoard().then(()=>{try{keepAwake()}catch(_){}toast('لوح حر: لا يرتبط بفصل، ويُحفظ وحده')})}
$('#veil').addEventListener('click',e=>{const b=e.target.closest('[data-vclose]');if(!b||!b.closest('.home29'))return;e.stopPropagation();openFree31()},true);
{const _al=addLog;addLog=function(...a){if(FREE31)return[];return _al(...a)}}
{const _oc=openClassPage;openClassPage=function(...a){if(FREE31){FREE31=false;document.body.classList.remove('free31')}return _oc(...a)}}
/* ---------- autosave keeps every page field; each class day is archived ---------- */
const PF31=['z','pdf','bgK','bgI','bgR','nm'];
save=function(){clearTimeout(st);st=setTimeout(()=>{if(!board)return;const k=board._k||bkey(),data={pages:board.pages.map(p=>{const o={items:p.items.map(clean),ox:p.ox||0,oy:p.oy||0};for(const f of PF31)if(p[f]!=null)o[f]=p[f];return o}),cur:board.cur,bg:board.bg,bgImg:board.bgImg||null};
 put(k,data);const d=new Date();$('#saved').textContent='حُفظ '+d.toLocaleTimeString('ar-SA-u-nu-latn',{hour:'numeric',minute:'2-digit'});arch31(k,data)},350)};
function arch31(k,data){const m=/^b:([^:]+):([^:]+)$/.exec(k);if(!m||m[1]==='free')return;const [,cid,lid]=m;
 if(!data.pages.some(p=>p.items.some(i=>i.k!=='title')||p.bgI||p.pdf))return;const day=today();put('a:'+cid+':'+day+':'+lid,data);
 S.arch=S.arch||{};const A=S.arch[cid]=S.arch[cid]||{},L=A[day]=A[day]||[];if(!L.includes(lid)){L.push(lid);saveS()}}
/* ---------- per-page backgrounds: a pattern key or a design image drawn under the ink ---------- */
const IMG31=new Map();
function img31(src){let i=IMG31.get(src);if(!i){i=new Image();i.onload=()=>{try{redraw()}catch(_){}};i.src=src;IMG31.set(src,i)}return i}
function fitR31(i){const w0=W,h0=H,k=Math.min(w0/i.naturalWidth,h0/i.naturalHeight),w=i.naturalWidth*k,h=i.naturalHeight*k;return{x:(w0-w)/2,y:(h0-h)/2,w,h}}
function drawPBg31(g,pg){if(!pg||!pg.bgI)return;const i=img31(pg.bgI);if(!i.complete||!i.naturalWidth)return;if(!pg.bgR)pg.bgR=fitR31(i);const r=pg.bgR;g.save();g.shadowColor='rgba(15,30,50,.12)';g.shadowBlur=18;g.shadowOffsetY=4;g.drawImage(i,r.x,r.y,r.w,r.h);g.restore()}
{const _d=drawPdfOn;drawPdfOn=function(g,pg){drawPBg31(g,pg);return _d(g,pg)}}
{const _t=thumb;thumb=function(pg){const c=_t(pg);if(pg.bgI){const i=img31(pg.bgI);if(i.complete&&i.naturalWidth){const g=c.getContext('2d'),s=c.width/W,r=pg.bgR||fitR31(i);g.save();g.globalCompositeOperation='destination-over';g.setTransform(s,0,0,s,-(pg.ox||0)*s,-(pg.oy||0)*s);g.drawImage(i,r.x,r.y,r.w,r.h);g.restore()}}return c}}
{const _sb=setBg;setBg=function(){_sb();if(!board)return;const p=page(),k=p&&p.bgK;if(!k)return;const b=$('#board');b.style.backgroundImage='';b.style.backgroundSize='';b.className=k==='plain'?'':k;document.body.dataset.bgd=['green','navy'].includes(k)?'1':'0'}}
/* ---------- layout: board between the tools strip (left) and the students (right) ---------- */
let SIDE31=[];
lay26=function(){const b=document.body,pres=b.classList.contains('present'),foc=b.classList.contains('focus');S.settings.dock='bottom';
 const railOpen=!$('#rail').hidden&&!pres&&!FREE31,full=S.settings.rail31==='full',dk=foc?0:80,rw=railOpen&&!foc?(full?(innerWidth<900?224:256):104):0,sw=SIDE31.length&&!foc?(innerWidth<900?236:268):0;
 b.dataset.dock='bottom';b.dataset.rside='right';b.dataset.r26=railOpen?'1':'0';b.dataset.s31=sw?'1':'0';
 const R=document.documentElement.style;R.setProperty('--dk',dk+'px');R.setProperty('--rw',rw+'px');R.setProperty('--sw',sw+'px');
 R.setProperty('--wl',sw+'px');R.setProperty('--wr',rw+'px');R.setProperty('--wb',dk+'px');size()};
/* ---------- the class-tools strip ---------- */
document.body.insertAdjacentHTML('beforeend','<aside class="ui side31" id="side31" aria-label="أدوات الحصة المفتوحة" hidden></aside>');
const W31={timer:['المؤقت','timer'],pick:['القرعة','pick'],groups:['المجموعات','groups'],sig:['الإشارات','noise']};
function openW31(k){if(!SIDE31.includes(k))SIDE31.push(k);renderSide31();lay26();const el=$(`#side31 [data-w="${k}"]`);if(el){el.scrollIntoView({block:'nearest'});el.classList.remove('in31');void el.offsetWidth;el.classList.add('in31')}}
function closeW31(k){SIDE31=SIDE31.filter(x=>x!==k);if(k==='sig')$('#sig').hidden=true;renderSide31();lay26()}
function togW31(k){SIDE31.includes(k)?closeW31(k):openW31(k)}
function renderSide31(){const s=$('#side31');s.hidden=!SIDE31.length;s.innerHTML=SIDE31.map(k=>`<section class="w31" data-w="${k}"><header><span>${ic(W31[k][1],17)} ${W31[k][0]}</span><button data-wx="${k}" aria-label="إغلاق ${W31[k][0]}">${ic('x',16)}</button></header><div class="wb31">${wBody31(k)}</div></section>`).join('');
 $$tb31()}
function wBody31(k){
 if(k==='timer'){const s=tpState(),dn=t26.mode==='down',C=2*Math.PI*44,f=t26.mode==='down'&&tm?s.f:(s.st==='idle'?1:1);
  return `<div class="seg31"><button data-tm26="down" class="${dn?'on':''}">تنازلي</button><button data-tm26="up" class="${dn?'':'on'}">تصاعدي</button></div>
  <div class="ring31 ${s.st}" data-lv="${dn&&tm?(s.f<.2?'low':s.f<.5?'mid':'ok'):'ok'}"><svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="44" class="k"/><circle cx="50" cy="50" r="44" class="v" id="w31r" style="stroke-dasharray:${C};stroke-dashoffset:${C*(1-f)}"/></svg><span>${dn&&s.st==='idle'?`<button data-tp="m-" aria-label="دقيقة أقل">−</button>`:''}<b id="w31n">${f26(s.ms)}</b>${dn&&s.st==='idle'?`<button data-tp="m+" aria-label="دقيقة أكثر">+</button>`:''}</span><small>${s.st==='done'?'انتهى الوقت':s.st==='run'?(dn?'متبقٍ':'منقضٍ'):s.st==='pause'?'متوقف':''}</small></div>
  ${dn&&s.st==='idle'?`<div class="pre31">${[1,2,3,5,10,15].map(m=>`<button data-tpm="${m}">${m}<small>د</small></button>`).join('')}</div>`:''}
  <div class="act31"><button class="go" data-tp="go">${s.st==='run'?ic('pause',17)+' إيقاف':s.st==='pause'?ic('play',17)+' متابعة':s.st==='done'?ic('play',17)+' من جديد':ic('play',17)+' ابدأ'}</button>${dn&&s.st!=='idle'?'<button data-tp="plus">+1 د</button>':''}${s.st!=='idle'?`<button data-tp="reset">${dn?'إلغاء':'تصفير'}</button>`:''}<button data-tp="full" aria-label="ملء الشاشة" title="ملء الشاشة">${ic('focus',17)}</button></div>`}
 if(k==='pick'){const c=cls(),ab=absent(),pres=c.students.filter(s=>!ab.includes(s.id)),w=c.students.find(s=>s.id===pk31),left=((bag[c.id]||[]).filter(id=>pres.some(s=>s.id===id))).length;
  if(!pres.length)return '<p class="e31">لا طلاب حاضرون في هذا الفصل.</p>';
  return `<div class="pk31${w?'':' none'}" id="pk31"><span class="fc">${w?faceOf(w.id):ic('pick',34)}</span><b>${w?esc(first(w.name)):'من سيجيب؟'}</b><small>${w?esc(fam31(w.name)):'اختيار عادل لا يتكرر'}</small></div>
  <div class="act31"><button class="go" data-pk31="go">${ic('pick',17)} ${w?'التالي':'اختر طالبًا'}</button>${w?`<button data-pk31="big" title="عرض كبير" aria-label="عرض كبير">${ic('focus',17)}</button>`:''}</div><p class="n31">${w?`بقي ${left} لم يأتِ دورهم`:pres.length+' طالبًا حاضرًا'}</p>`}
 if(k==='groups'){const n=S.settings.gs31||4;return `<div class="gsz31"><span>في كل مجموعة</span><div class="seg31">${[2,3,4,5,6].map(x=>`<button data-gs31="${x}" class="${x===n?'on':''}">${x}</button>`).join('')}</div></div>
  <div class="act31"><button class="go" data-g31="make">${ic('groups',17)} ${G31?'وزّع من جديد':'وزّع الحاضرين'}</button>${G31?`<button data-g31="show" title="عرض للطلاب" aria-label="عرض للطلاب">${ic('focus',17)}</button>`:''}</div>
  ${G31?`<div class="gl31">${G31.map((m,i)=>`<div style="--gc:${GC31[i%GC31.length]}"><b>${i+1}</b><p>${m.map(s=>esc(first(s.name))).join('، ')}</p></div>`).join('')}</div>`:''}`}
 if(k==='sig')return `<div class="sg31">${SIGS.map(([k2,n,i,bg,fg])=>`<button data-sg31="${k2}" class="${sig31===k2&&!$('#sig').hidden?'on':''}" style="--sc:${bg};--sk:${fg}">${ic(i,22)}<span>${n}</span></button>`).join('')}</div><p class="n31">تظهر كبيرة أعلى اللوح. المسها مرة أخرى لإخفائها.</p>`;
 return ''}
function $$tb31(){}
const fam31=n=>{const p=String(n).trim().split(/\s+/);return p.length>1?p[p.length-1]:''};
let pk31=null,G31=null,sig31=null;const GC31=['#4B5BFF','#F26A1B','#0E9F8A','#E5397A','#2F7FE0','#B7791F','#7C3AED','#0B5D47'];
function pick31(){const c=cls(),ab=absent(),pres=c.students.filter(s=>!ab.includes(s.id));if(!pres.length)return toast('لا يوجد طلاب حاضرون');
 let pool=(bag[c.id]||[]).filter(id=>pres.some(s=>s.id===id));if(!pool.length)pool=pres.map(s=>s.id).sort(()=>Math.random()-.5);const win=pool.shift();bag[c.id]=pool;
 const box=$('#pk31');if(!box||matchMedia('(prefers-reduced-motion: reduce)').matches){pk31=win;return renderSide31()}
 box.classList.remove('none');box.classList.add('spin');let n=0;const iv=setInterval(()=>{const r=pres[Math.floor(Math.random()*pres.length)];box.querySelector('.fc').innerHTML=faceOf(r.id);box.querySelector('b').textContent=first(r.name);box.querySelector('small').textContent=fam31(r.name);if(++n>=12){clearInterval(iv);pk31=win;renderSide31();const b2=$('#pk31');if(b2)b2.classList.add('won')}},70)}
function groups31(){const n=S.settings.gs31||4,ab=absent(),st=cls().students.filter(s=>!ab.includes(s.id)).sort(()=>Math.random()-.5);if(!st.length){toast('لا يوجد طلاب حاضرون');return}const k=Math.max(1,Math.round(st.length/n));G31=Array.from({length:k},()=>[]);st.forEach((s,i)=>G31[i%k].push(s));renderSide31()}
function showGroups31(){if(!G31)return;const g=$('#groups');g.hidden=false;g.innerHTML=`<h5 style="margin:0;font-size:18px;display:flex;justify-content:space-between;gap:10px;align-items:center"><span>${G31.length} مجموعات · ${esc(cls().name)}</span><span style="display:flex;gap:8px"><button class="btn sm" data-g="x">إغلاق</button></span></h5><div class="ggrid">${G31.map((m,i)=>`<div><b>المجموعة ${i+1}</b>${m.map(s=>`<p>${esc(s.name)}</p>`).join('')}</div>`).join('')}</div>`}
$('#side31').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
 if(d.wx)return closeW31(d.wx);
 if(d.tm26||d.tp||d.tpm){const f=document.createElement('button');if(d.tm26)f.dataset.tm26=d.tm26;if(d.tp)f.dataset.tp=d.tp;if(d.tpm)f.dataset.tpm=d.tpm;$('#tp26').append(f);f.click();f.remove();$('#tp26').hidden=true;tick26(true);return renderSide31()}
 if(d.pk31==='go')return pick31();
 if(d.pk31==='big'&&pk31){drawW=pk31;return openDraw()}
 if(d.gs31){S.settings.gs31=+d.gs31;saveS();return renderSide31()}
 if(d.g31==='make')return groups31();
 if(d.g31==='show')return showGroups31();
 if(d.sg31){if(sig31===d.sg31&&!$('#sig').hidden){$('#sig').hidden=true}else{sig31=d.sg31;showSig(d.sg31)}return renderSide31()}});
$('#sig').addEventListener('click',()=>setTimeout(()=>{if(SIDE31.includes('sig'))renderSide31()},0));
/* timer keeps the widget live */
let wk31='';
{const _tk=tick26;tick26=function(full){_tk(full);if(!SIDE31.includes('timer'))return;const s=tpState(),key=t26.mode+s.st+(!!tm);if(full||key!==wk31||!$('#w31n')){wk31=key;const w=$('#side31 [data-w=timer] .wb31');if(w)w.innerHTML=wBody31('timer');return}
 $('#w31n').textContent=f26(s.ms);const r=$('#w31r'),C=2*Math.PI*44;if(r&&t26.mode==='down'&&tm)r.style.strokeDashoffset=C*(1-s.f);const rg=$('#side31 .ring31');if(rg&&t26.mode==='down'&&tm)rg.dataset.lv=s.f<.2?'low':s.f<.5?'mid':'ok'}}
$('#tm26').onclick=()=>togW31('timer');
/* old routes now open widgets */
pickNext=function(){openW31('pick');pick31()};
{const _ts=toolsSheet;toolsSheet=function(v){if(v==='timer'){$('#sheet').hidden=true;return openW31('timer')}if(v==='groups'){$('#sheet').hidden=true;return openW31('groups')}return _ts(v)}}
sigSheet=function(){$('#sheet').hidden=true;openW31('sig')};
/* ---------- top bar: students, board settings, class tools, pages on the left ---------- */
function top31(){const T=$('#top26');if(!T)return;
 if(!$('#stu31')){T.querySelector('.t26r').insertAdjacentHTML('beforeend',`<button class="tb31" id="stu31" aria-label="الطلاب">${ic('people',19)}<span>الطلاب</span></button>`)}
 if(!$('#bs31')){T.querySelector('.t26m').insertAdjacentHTML('beforeend',`<button class="tb31" id="bs31" aria-haspopup="dialog" aria-label="إعدادات اللوح">${ic('palette',19)}<span>اللوح</span></button>`)}
 {const L=T.querySelector('.t26l');if(L.lastElementChild!==$('#pages'))L.append($('#pages'))}
 const on=!$('#rail').hidden;$('#stu31').classList.toggle('on',on);$('#stu31').setAttribute('aria-pressed',on);
 const fl=$('#free31p');if(FREE31&&!fl)T.querySelector('.t26r').insertAdjacentHTML('beforeend',`<span class="fr31" id="free31p">${ic('board',17)} لوح حر</span>`);else if(!FREE31&&fl)fl.remove()}
document.addEventListener('click',e=>{const b=e.target.closest('#stu31,#bs31');if(!b)return;e.stopPropagation();
 if(b.id==='stu31'){const r=$('#rail');r.hidden=!r.hidden;if(r.hidden){$('#bmenu').hidden=true;selSid=null}renderRail();top31();return}
 if(b.id==='bs31')return pop31('bs',b)},true);
document.body.insertAdjacentHTML('beforeend','<div class="ui m29 p31" id="p31" hidden role="dialog"></div><input type="file" id="pbg31" accept="image/*" hidden>');
let p31k=null;
let p31a=null;
function pop31(k,a){const p=$('#p31');if(!p.hidden&&p31k===k){p.hidden=true;return}closePop();$('#m29').hidden=true;p31k=k;p31a=a||null;p.dataset.k=k;renderP31();p.hidden=false;placeP31()}
function placeP31(){const p=$('#p31'),a=p31a&&p31a.isConnected?p31a:$(p31k==='bs'?'#bs31':'#tray');if(!a)return;const r=a.getBoundingClientRect(),w=p.offsetWidth,up=r.top>innerHeight/2;
 p.style.left=Math.max(12,Math.min(innerWidth-w-12,r.left+r.width/2-w/2))+'px';
 if(up){p.style.maxHeight=`calc(${r.top}px - var(--tbh) - 20px)`;p.style.top='auto';p.style.bottom=(innerHeight-r.top+12)+'px'}else{p.style.bottom='auto';p.style.top=(r.bottom+10)+'px';p.style.maxHeight=`calc(100vh - ${r.bottom+24}px)`}}
function renderP31(){const p=$('#p31');p.setAttribute('aria-label',p31k==='bs'?'إعدادات اللوح':'أدوات الحصة');
 if(p31k==='ct'){const more=TOOLSET.filter(t=>['poll','ticket','cards','noise'].includes(t[0])).concat(TOOLSET.filter(t=>t[0]==='ai'));
  p.innerHTML=`<section><h6>أدوات إدارة الفصل</h6><div class="g29">${more.map(([k,n,i])=>`<button data-tl31="${k}">${ic(i,22)}<span>${n}</span></button>`).join('')}<button data-x31b="rail">${ic('people',22)}<span>الطلاب والسلوك</span></button><button data-x31b="seat">${ic('grid',22)}<span>خريطة المقاعد</span></button></div></section>`;return}
 if(p31k==='ins')return insHTML31(p);
 const pg=board&&page(),cur=pg&&(pg.bgK||(pg.bgI?'img':null))||board&&board.bg;
 p.innerHTML=`<section><h6>القوالب</h6><div class="tl31" id="tl31"><p class="n31">جارٍ التحميل…</p></div><div class="row31"><button data-tp31="new">${ic('imgs',18)} قالب من تصاميمي</button><button data-tp31="save">${ic('layers',18)} احفظ هذا اللوح قالبًا</button></div></section>
 <section><h6>خلفية الصفحة</h6><div class="b29">${BG29.map(([k,n,bg])=>`<button data-bg31="${k}" class="${cur===k?'on':''}" title="${n}" aria-label="${n}"><i style="background:${bg}"></i><span>${n}</span></button>`).join('')}</div><button class="all31" data-bga31>تطبيق الخلفية على كل الصفحات</button></section>`;
 tplList31()}
$('#p31').addEventListener('click',async e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset,p=$('#p31');
 if(d.w31){togW31(d.w31);return renderP31()}
 if(d.tl31){p.hidden=true;toolsSheet();const t=$(`#sheet [data-tool="${d.tl31}"]`);if(t)t.click();return}
 if(d.bg31){const pg=page();if(d.bg31==='img')return $('#pbg31').click();pg.bgK=d.bg31;delete pg.bgI;delete pg.bgR;setBg();redraw();save();return renderP31()}
 if('bga31' in d){const pg=page();board.pages.forEach(x=>{if(x===pg)return;x.bgK=pg.bgK||board.bg;if(pg.bgI){x.bgI=pg.bgI;x.bgR=pg.bgR}else{delete x.bgI;delete x.bgR}});save();return toast('طُبّقت الخلفية على كل الصفحات')}
 if(d.tp31==='new'){p.hidden=true;return builder31()}
 if(d.tp31==='save'){p.hidden=true;return saveAsTpl31()}
 if(d.tu31){const t=(await tpls31()).find(x=>x.id===d.tu31);if(t){p.hidden=true;applyTpl31(t)}return}
 if(d.te31){const t=(await tpls31()).find(x=>x.id===d.te31);if(t){p.hidden=true;builder31(t)}return}});
$('#pbg31').addEventListener('change',e=>{const f=e.target.files[0];e.target.value='';if(!f)return;shrink31(f,1800).then(u=>{const pg=page();pg.bgI=u;delete pg.bgR;pg.bgK='plain';setBg();redraw();save();if(!$('#p31').hidden)renderP31()})});
document.addEventListener('pointerdown',e=>{const p=$('#p31');if(!p.hidden&&!e.target.closest('#p31,#bs31,[data-x31]'))p.hidden=true},true);
/* ---------- students: compact (face + name) or expanded (full info) ---------- */
{const _rr=renderRail;renderRail=function(){_rr();try{top31()}catch(_){}const R=$('#rail');if(R.hidden)return;const full=S.settings.rail31==='full',ev=railMode==='eval',c=cls(),ab=absent(),lt=lateL();
 R.classList.add('r31');R.classList.toggle('full31',full);R.classList.remove('mini');
 R.querySelectorAll(':scope>:not(.av)').forEach(x=>x.remove());
 const O=[['seat','المقعد'],['name','الاسم'],['pts','النقاط']],rs=S.settings.rsort||'seat',oi=Math.max(0,O.findIndex(x=>x[0]===rs));
 R.insertAdjacentHTML('afterbegin',`<div class="h31"><button class="sz31" data-r31="size" aria-label="${full?'تصغير القائمة: الصورة والاسم فقط':'توسيع القائمة: كل المعلومات'}">${ic(full?'shrink':'expand',16)}<span>${full?'تصغير':'توسيع'}</span></button>
  <div class="md31"><button data-rm="eval" class="${ev?'on':''}">السلوك</button><button data-rm="att" class="${ev?'':'on'}">الحضور</button></div>
  ${ev?`<div class="ac31"><button data-grp title="تقييم جماعي" aria-label="تقييم جماعي">${ic('groups',17)}<span>جماعي</span></button><button data-seat title="خريطة المقاعد" aria-label="خريطة المقاعد">${ic('grid',17)}<span>المقاعد</span></button>${full?`<button data-rs="${O[(oi+1)%3][0]}" class="rs31" title="تغيير الترتيب">ترتيب: ${O[oi][1]}</button>`:''}</div>`:`<button class="al31" data-allp>الكل حاضر</button>`}
  <small class="ct31">${c.students.length-ab.length} حاضر${ab.length?(full?' · '+ab.length+' غائب'+(ev?' (مخفي)':''):' · '+ab.length+' غ'):''}</small></div>`);
 R.querySelectorAll('.av[data-sid]').forEach(a=>{const s=c.students.find(x=>x.id===a.dataset.sid);if(!s)return;const sp=a.querySelector(':scope>span');
  [...a.childNodes].forEach(n=>{if(n!==sp)n.remove()});const isA=ab.includes(s.id),isL=lt.includes(s.id);
  let h=`<b class="n31"><bdi>${esc(first(s.name))}</bdi><bdi>${esc(fam31(s.name))}</bdi></b>`;
  if(full){const t=tally(s.id),T=tally(s.id,1);h+=`<b class="i31"><b class="${t.pts<0?'ng':'ps'}" dir="ltr">${pts(t.pts)||'0'}<small>اليوم</small></b><b dir="ltr">${pts(T.pts)||'0'}<small>المجموع</small></b><b class="st ${isA?'a':isL?'l':'p'}">${isA?'غائب':isL?'متأخر':'حاضر'}</b></b>`}
  else if(!ev)h+=`<b class="st31 ${isA?'a':isL?'l':'p'}">${isA?'غائب':isL?'متأخر':'حاضر'}</b>`;
  a.insertAdjacentHTML('beforeend',h);a.setAttribute('aria-label',s.name)});
 if(ev&&full)R.insertAdjacentHTML('beforeend',`<p class="hn31">نقرة: ${esc(quickB()?.n||'إيجابي')} · نقرتان: تنبيه · ضغط مطوّل: كل الخيارات</p><div class="ft31"><button data-rgr>الدرجات</button><button data-rrec>سجل الفصل</button></div>`)}}
$('#rail').addEventListener('click',e=>{const b=e.target.closest('[data-r31]');if(!b)return;e.stopPropagation();S.settings.rail31=S.settings.rail31==='full'?'compact':'full';saveS();renderRail();lay26()},true);
/* tap = positive, double tap = quiet alert, long press = all options */
let lp31=0,lpOn31=false,tap31=null,pd31=null;
const avOf31=sid=>$(`#rail [data-sid="${sid}"]`);
function award31(sid,neg){const s=cls().students.find(x=>x.id===sid);if(!s)return;const bh=neg?S.behaviors.neg[0]:quickB();if(!bh)return;const ents=addLog([sid],neg?'neg':'pos',bh.n,bh.v);const a=avOf31(sid);
 if(a){floatPts(a,pts(bh.v));const f=document.body.lastElementChild;if(neg&&f&&f.classList.contains('fpts'))f.classList.add('neg31');a.classList.remove('pop31','pin31');void a.offsetWidth;a.classList.add(neg?'pin31':'pop31')}
 toast(`${neg?'تنبيه: ':''}${bh.n} ${pts(bh.v)} · ${first(s.name)}`,()=>undoLog(ents))}
$('#rail').addEventListener('pointerdown',e=>{const b=e.target.closest('.av[data-sid]');if(!b||railMode!=='eval')return;e.stopImmediatePropagation();clearTimeout(lp31);lpOn31=false;pd31={x:e.clientX,y:e.clientY};
 const sid=b.dataset.sid;lp31=setTimeout(()=>{lpOn31=true;if(tap31){clearTimeout(tap31.t);tap31=null}try{navigator.vibrate&&navigator.vibrate(12)}catch(_){}selSid=sid;renderRail();const a=avOf31(sid);if(a)bmenu(a)},460)},true);
$('#rail').addEventListener('pointermove',e=>{if(pd31&&Math.hypot(e.clientX-pd31.x,e.clientY-pd31.y)>10){clearTimeout(lp31);pd31=null}},true);
for(const ev of ['pointerup','pointercancel','pointerleave'])$('#rail').addEventListener(ev,()=>{clearTimeout(lp31);pd31=null},true);
$('#rail').addEventListener('click',e=>{const b=e.target.closest('.av[data-sid]');if(!b||railMode!=='eval')return;e.stopImmediatePropagation();e.preventDefault();
 if(lpOn31){lpOn31=false;return}const sid=b.dataset.sid;
 if(tap31&&tap31.sid===sid){clearTimeout(tap31.t);tap31=null;return award31(sid,true)}
 if(tap31){clearTimeout(tap31.t);const p=tap31.sid;tap31=null;award31(p,false)}
 tap31={sid,t:setTimeout(()=>{tap31=null;award31(sid,false)},270)}},true);
/* ---------- templates ---------- */
const TPLB=[
 {id:'b-full',name:'درس متكامل',b:1,pages:[['cover','الغلاف','plain'],['h','التهيئة وفكرة الدرس','plain','ماذا نعرف؟ وماذا سنتعلّم اليوم؟'],['h','الشرح والأمثلة','grid','مثال 1'],['h','التمارين','lines','حلّ في دفترك ثم قارن مع زميلك'],['h','الختام والواجب','plain','ماذا تعلّمنا اليوم؟']]},
 {id:'b-ex',name:'حل التمارين',b:1,pages:[['h','تمرين 1','grid'],['h','تمرين 2','grid'],['h','تمرين 3','grid'],['h','تمرين 4','grid']]},
 {id:'b-rev',name:'مراجعة سريعة',b:1,pages:[['h','أسئلة سريعة','plain','سؤال 1'],['h','خريطة المفاهيم','dots'],['h','تذكرة الخروج','cream','سؤال واحد قبل أن تغادر']]}];
let TPLU=null;
async function tpls31(){if(!TPLU)TPLU=(await get('tpl31'))||[];return TPLB.concat(TPLU)}
function saveTpls31(){put('tpl31',TPLU)}
function tplPages31(t){const cc=FREE31?'#4B5BFF':ccOf(cls()),title=FREE31?t.name:lsn().title,x=W-56;
 if(!t.b)return t.pages.map(p=>({items:JSON.parse(JSON.stringify(p.items||[])),ox:0,oy:0,bgK:p.bgK||'plain',bgI:p.bgI||undefined,bgR:p.bgR||undefined,nm:p.nm||''}));
 return t.pages.map(([kind,nm,bg,sub],i)=>{const items=[];
  if(kind==='cover'){items.push({k:'title',x,y:Math.max(140,H*.32),date:hijri(),txt:title});if(!FREE31&&lsn().unit)items.push({k:'tx',x,y:Math.max(140,H*.32)+96,txt:lsn().unit,c:'#6B7280',size:24})}
  else{items.push({k:'tx',x,y:44,txt:nm,c:cc,size:34});if(sub)items.push({k:'tx',x,y:104,txt:sub,c:'#8A919C',size:22})}
  return{items,ox:0,oy:0,bgK:bg,nm}})}
function applyTpl31(t){const prev=board.pages.map(p=>({...p,items:p.items.slice()})),pc=board.cur,np=tplPages31(t).map(p=>{for(const k of Object.keys(p))if(p[k]===undefined)delete p[k];return p});
 const empty=board.pages.length===1&&board.pages[0].items.every(i=>i.k==='title')&&!board.pages[0].bgI&&!board.pages[0].pdf;
 if(empty){board.pages=np;board.cur=0}else{board.pages.splice(board.cur+1,0,...np);board.cur=board.cur+1}
 redraw();renderPages();save();try{zoomUI()}catch(_){}
 toast(`أُضيف قالب «${t.name}»: ${np.length} صفحات`,()=>{board.pages=prev;board.cur=pc;redraw();renderPages();save()})}
async function tplList31(){const L=$('#tl31');if(!L)return;const ts=await tpls31();
 L.innerHTML=ts.map(t=>{const n=t.pages.length,bg=t.b?t.pages.slice(0,4).map(p=>(BG29.find(b=>b[0]===p[2])||BG29[0])[2]):t.pages.slice(0,4).map(p=>p.bgI?`center/cover no-repeat url(${p.bgI})`:(BG29.find(b=>b[0]===p.bgK)||BG29[0])[2]);
  return `<div class="tc31"><button data-tu31="${t.id}" class="tt"><span class="st">${bg.map((g,i)=>`<i style="background:${g};--i:${i}"></i>`).join('')}</span><b>${esc(t.name)}</b><small>${n} صفحات${t.b?' · جاهز':''}</small></button>${t.b?'':`<button class="ed" data-te31="${t.id}" aria-label="تعديل ${esc(t.name)}">تعديل</button>`}</div>`}).join('')}
async function saveAsTpl31(){await tpls31();const pages=board.pages.map((p,i)=>({nm:p.nm||'صفحة '+(i+1),bgK:p.bgK||board.bg||'plain',bgI:p.bgI||null,bgR:p.bgR||null,items:p.items.filter(x=>x.k!=='title').map(clean)}));builder31({id:null,name:FREE31?'قالبي':lsn().title,pages})}
function shrink31(f,mx){return new Promise((res,rej)=>{const r=new FileReader();r.onload=()=>{const im=new Image();im.onload=()=>{const k=Math.min(1,mx/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=Math.round(im.width*k);c.height=Math.round(im.height*k);const g=c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,c.width,c.height);g.drawImage(im,0,0,c.width,c.height);res(c.toDataURL('image/jpeg',.85))};im.onerror=rej;im.src=r.result};r.onerror=rej;r.readAsDataURL(f)})}
async function pdfPages31(f,onp){await loadPdf();const doc=await pdfjsLib.getDocument({data:new Uint8Array(await f.arrayBuffer()),isEvalSupported:false}).promise,out=[];
 for(let i=1;i<=Math.min(doc.numPages,30);i++){const p=await doc.getPage(i),v0=p.getViewport({scale:1}),v=p.getViewport({scale:Math.min(2.5,1600/v0.width)}),c=document.createElement('canvas');c.width=Math.round(v.width);c.height=Math.round(v.height);const g=c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,c.width,c.height);await p.render({canvasContext:g,viewport:v}).promise;out.push(c.toDataURL('image/jpeg',.85));onp&&onp(i,doc.numPages)}return out}
document.body.insertAdjacentHTML('beforeend','<div class="tb31w" id="tb31" hidden role="dialog" aria-modal="true" aria-label="بناء قالب"></div><input type="file" id="tbI31" accept="image/*" multiple hidden><input type="file" id="tbP31" accept="application/pdf" hidden>');
let TB31=null;
function builder31(t){TB31=t?JSON.parse(JSON.stringify(t)):{id:null,name:'',pages:[]};$('#tb31').hidden=false;renderTB31()}
function renderTB31(msg){const m=$('#tb31'),t=TB31;
 m.innerHTML=`<div class="tbc31"><header><div><small>${t.id?'تعديل قالب':'قالب جديد'}</small><input id="tbN31" value="${esc(t.name||'')}" placeholder="اسم القالب، مثل: درس الرياضيات" aria-label="اسم القالب"></div><button class="x" data-tb="x" aria-label="إغلاق">${ic('x',20)}</button></header>
 <p class="hint31">أضف تصاميمك صورًا أو ملف PDF، فتصبح كل صورة أو صفحة خلفية لصفحة في اللوح، وتكتب فوقها أثناء الدرس. رتّب الصفحات وسمّها.</p>
 <div class="add31"><button data-tb="img">${ic('imgs',20)} صور التصاميم</button><button data-tb="pdf">${ic('book',20)} ملف PDF</button><button data-tb="blank">${ic('plus',20)} صفحة فارغة</button></div>${msg?`<p class="msg31">${esc(msg)}</p>`:''}
 <div class="pg31">${t.pages.map((p,i)=>`<div class="pc31" data-i="${i}"><span class="th" style="background:${p.bgI?`#fff center/contain no-repeat url(${p.bgI})`:(BG29.find(b=>b[0]===p.bgK)||BG29[0])[2]}"><em>${i+1}</em>${p.items&&p.items.length?`<small>${p.items.length} عنصر</small>`:''}</span>
  <input data-nm="${i}" value="${esc(p.nm||'')}" placeholder="اسم الصفحة" aria-label="اسم الصفحة ${i+1}">
  <span class="mv"><button data-up="${i}" aria-label="إلى الأعلى" ${i?'':'disabled'}>${ic('up31',16)}</button><button data-dn="${i}" aria-label="إلى الأسفل" ${i<t.pages.length-1?'':'disabled'}>${ic('dn31',16)}</button><button data-rm="${i}" aria-label="حذف الصفحة">${ic('trash',16)}</button></span></div>`).join('')||'<p class="e31">لا صفحات بعد. ابدأ بإضافة تصاميمك.</p>'}</div>
 <footer>${t.id?`<button class="dan" data-tb="del">حذف القالب</button>`:'<span></span>'}<span><button data-tb="x">إلغاء</button><button class="pri" data-tb="save" ${t.pages.length?'':'disabled'}>حفظ القالب</button></span></footer></div>`}
$('#tb31').addEventListener('input',e=>{const t=e.target;if(t.id==='tbN31')TB31.name=t.value;if(t.dataset.nm)TB31.pages[+t.dataset.nm].nm=t.value});
$('#tb31').addEventListener('click',async e=>{const b=e.target.closest('button');if(!b){if(e.target.id==='tb31')$('#tb31').hidden=true;return}const d=b.dataset,P=TB31.pages;
 if(d.tb==='x'){$('#tb31').hidden=true;return}
 if(d.tb==='img'){$('#tbI31').value='';return $('#tbI31').click()}
 if(d.tb==='pdf'){$('#tbP31').value='';return $('#tbP31').click()}
 if(d.tb==='blank'){P.push({nm:'صفحة '+(P.length+1),bgK:'plain',items:[]});return renderTB31()}
 if(d.up){const i=+d.up;[P[i-1],P[i]]=[P[i],P[i-1]];return renderTB31()}
 if(d.dn){const i=+d.dn;[P[i+1],P[i]]=[P[i],P[i+1]];return renderTB31()}
 if(d.rm){P.splice(+d.rm,1);return renderTB31()}
 if(d.tb==='del'){if(!d.sure){d.sure=1;b.textContent='اضغط مرة أخرى للحذف';return}await tpls31();TPLU=TPLU.filter(x=>x.id!==TB31.id);saveTpls31();$('#tb31').hidden=true;return toast('حُذف القالب')}
 if(d.tb==='save'){await tpls31();const t=TB31;t.name=(t.name||'').trim()||'قالبي';if(!t.id){t.id='u'+uid();TPLU.push(t)}else{const i=TPLU.findIndex(x=>x.id===t.id);if(i>=0)TPLU[i]=t;else TPLU.push(t)}saveTpls31();$('#tb31').hidden=true;
  toast(`حُفظ قالب «${t.name}». تجده في «اللوح» أعلى الشاشة`,null);return}});
$('#tbI31').addEventListener('change',async e=>{const fs=[...e.target.files];if(!fs.length)return;renderTB31('جارٍ تجهيز الصور…');for(const f of fs){try{TB31.pages.push({nm:f.name.replace(/\.[^.]+$/,''),bgK:'plain',bgI:await shrink31(f,1800),items:[]})}catch(_){}}renderTB31()});
$('#tbP31').addEventListener('change',async e=>{const f=e.target.files[0];if(!f)return;renderTB31('جارٍ قراءة ملف PDF…');
 try{const imgs=await pdfPages31(f,(i,n)=>{const m=$('#tb31 .msg31');if(m)m.textContent=`جارٍ تجهيز الصفحة ${i} من ${n}…`});imgs.forEach((u,i)=>TB31.pages.push({nm:'صفحة '+(i+1),bgK:'plain',bgI:u,items:[]}));renderTB31(imgs.length>=30?'أُضيفت أول 30 صفحة.':'')}
 catch(_){renderTB31('تعذّر فتح الملف. تأكد من الاتصال بالإنترنت أول مرة، أو أضف التصاميم صورًا.')}});
/* ---------- dated lesson archive ---------- */
GROUPS.find(g=>g[0]==='lessons')[3].push('arch');SUBS.lessons=[['lessons','الخطة','cal'],['arch','الأرشيف','archive']];
let arM31=0,arD31=null;
const pd31d=k=>new Date(k.replace(/-/g,'/'));
function taught31(c){const M={};const add=(d,l)=>{if(!d)return;const s=M[d]=M[d]||new Set();if(l)s.add(l)};
 for(const l of LOG)if(l.classId===c.id)add(l.day,l.lessonId);
 for(const d of ((S.attDays||{})[c.id]||[]))add(d,(c.plan||{})[d]);
 for(const [d,ls] of Object.entries(((S.arch||{})[c.id])||{}))for(const l of ls)add(d,l);
 for(const d of Object.keys(M))if(!M[d].size&&(c.plan||{})[d])M[d].add(c.plan[d]);return M}
function archHTML(c){const M=taught31(c),days=Object.keys(M).sort((a,b)=>pd31d(b)-pd31d(a));if(!arD31||!M[arD31])arD31=days[0]||null;
 const base=new Date();base.setDate(1);base.setMonth(base.getMonth()+arM31);const y=base.getFullYear(),mo=base.getMonth(),first0=new Date(y,mo,1).getDay(),nd=new Date(y,mo+1,0).getDate(),td=today();
 let cells='';for(let i=0;i<first0;i++)cells+='<i></i>';
 for(let d=1;d<=nd;d++){const k=y+'-'+(mo+1)+'-'+d,ls=M[k],l=ls&&S.lessons.find(x=>x.id===[...ls][0]);cells+=ls?`<button data-ard="${k}" class="on${k===arD31?' sel':''}${k===td?' td':''}" title="${l?esc(l.title):''}"><b>${d}</b><small>${l?esc(l.title):'حصة'}</small></button>`:`<span class="${k===td?'td':''}"><b>${d}</b></span>`}
 const mName=new Intl.DateTimeFormat('ar-SA-u-ca-gregory-nu-latn',{month:'long',year:'numeric'}).format(base),cnt=days.filter(k=>{const x=pd31d(k);return x.getMonth()===mo&&x.getFullYear()===y}).length;
 return `<div class="ar31" style="--cc:${ccOf(c)}"><aside class="cal31"><header><button data-arm="-1" aria-label="الشهر السابق">${ic('chev',16)}</button><div><b>${mName}</b><small>${cnt} ${cnt===1?'حصة':'حصص'} مؤرشفة</small></div><button data-arm="1" aria-label="الشهر التالي" ${arM31>=0?'disabled':''} class="nx">${ic('chev',16)}</button></header>
 <div class="wd31">${['ح','ن','ث','ر','خ','ج','س'].map(x=>`<i>${x}</i>`).join('')}</div><div class="gr31">${cells}</div>
 <div class="ls31"><h6>آخر الدروس</h6>${days.slice(0,6).map(k=>{const l=S.lessons.find(x=>x.id===[...M[k]][0]),dl=dateLbl(k);return `<button data-ard="${k}" class="${k===arD31?'on':''}"><span><b>${dl.w}</b><small>${dl.h}</small></span><em>${l?esc(l.title):'حصة'}</em></button>`}).join('')||'<p class="e31">لم تُؤرشف دروس بعد.</p>'}</div></aside>
 <section class="rec31" id="rec31">${arD31?recHTML31(c,arD31,M[arD31]):'<p class="e31">حين تُدرّس حصة يُحفظ هنا كل ما جرى فيها: الدرس والسبورات والحضور والمشاركات والواجب.</p>'}</section></div>`}
function recHTML31(c,day,ls){const dt=pd31d(day),ab=(S.att[day+':'+c.id]||[]),lt=((S.late||{})[day+':'+c.id]||[]),took=((S.attDays||{})[c.id]||[]).includes(day);
 const pres=c.students.filter(s=>!ab.includes(s.id));
 const P={};for(const l of LOG)if(l.classId===c.id&&l.day===day&&l.type!=='note'&&lv(l)>0){P[l.sid]=(P[l.sid]||0)+lv(l)}
 const part=Object.entries(P).sort((a,b)=>b[1]-a[1]).map(([sid,v])=>({s:c.students.find(x=>x.id===sid),v})).filter(x=>x.s);
 const hws=(c.hw||[]).filter(h=>h.given===day);
 return [...ls].map(lid=>{const l=S.lessons.find(x=>x.id===lid)||{title:'حصة',goals:[],unit:'',pages:''};
  return `<article class="rc31"><header class="rh"><div><small>${hd(dt,{weekday:'long'})} · ${hdate(dt)} · ${gdate(dt)}</small><h2>${esc(l.title)}</h2><p>${esc(l.unit||'')}${l.pages?' · ص '+esc(l.pages):''}</p></div><button class="btn" data-arop="${lid}">${ic('board',17)} افتح لوح الدرس</button></header>
  ${l.goals&&l.goals.length?`<ul class="gl">${l.goals.map(g=>`<li>${esc(g)}</li>`).join('')}</ul>`:''}
  <h4>${ic('pages',17)} السبورات</h4><div class="bd31" data-ark="${c.id}:${day}:${lid}"><p class="e31">جارٍ التحميل…</p></div>
  <div class="two31"><div><h4>${ic('people',17)} الحاضرون <em>${took?pres.length+' من '+c.students.length:'لم يُسجَّل'}</em></h4>${took?`<div class="fc31">${pres.map(s=>`<span title="${esc(s.name)}">${faceOf(s.id)}<small>${esc(first(s.name))}</small>${lt.includes(s.id)?'<i>متأخر</i>':''}</span>`).join('')}</div>${ab.length?`<p class="ab31">الغائبون: ${ab.map(id=>esc(first((c.students.find(s=>s.id===id)||{}).name||''))).join('، ')}</p>`:''}`:'<p class="e31">لم يُسجَّل الحضور في هذا اليوم.</p>'}</div>
  <div><h4>${ic('star',17)} المشاركون <em>${part.length}</em></h4>${part.length?`<div class="pt31">${part.map(({s,v})=>`<span>${faceOf(s.id)}<b>${esc(first(s.name))} ${esc(fam31(s.name))}</b><em dir="ltr">${pts(v)}</em></span>`).join('')}</div>`:'<p class="e31">لا مشاركات مسجّلة.</p>'}</div></div>
  <h4>${ic('pencil',17)} الواجب</h4>${hws.length?hws.map(h=>{const st=h.st||{},dn=Object.values(st).filter(v=>v==='done').length;return `<div class="hw31"><p>${esc(h.text||'')}</p><small>التسليم ${dateLbl(h.due).w} ${dateLbl(h.due).h}${Object.keys(st).length?` · سلّم ${dn} من ${c.students.length}`:''}</small></div>`}).join(''):'<p class="e31">لم يُعطَ واجب في هذه الحصة.</p>'}</article>`}).join('')}
async function fillBoards31(){for(const el of document.querySelectorAll('#classv .bd31[data-ark]')){const [cid,day,lid]=el.dataset.ark.split(':');let b=await get('a:'+cid+':'+day+':'+lid);
  if(!b){el.innerHTML='<p class="e31">لم تُكتب سبورة في هذه الحصة.</p>';continue}
  el.innerHTML='';b.pages.forEach((pg,i)=>{const bt=document.createElement('button');bt.className='th31';bt.setAttribute('aria-label','السبورة '+(i+1));bt.append(thumb(pg));const s=document.createElement('span');s.textContent=pg.nm||('صفحة '+(i+1));bt.append(s);bt.onclick=()=>viewer31(b,i);el.append(bt)})}}
document.body.insertAdjacentHTML('beforeend','<div class="vw31" id="vw31" hidden role="dialog" aria-modal="true" aria-label="السبورة"></div>');
let VW31=null;
function viewer31(b,i){VW31={b,i};const v=$('#vw31');v.hidden=false;rv31()}
function rv31(){const {b,i}=VW31,v=$('#vw31'),pg=b.pages[i],w=Math.min(innerWidth-48,1200),h=Math.round(w*H/W),c=document.createElement('canvas'),d=Math.min(devicePixelRatio||1,2);c.width=w*d;c.height=h*d;c.style.width=w+'px';c.style.height=h+'px';
 const g=c.getContext('2d'),s=w/W*d;g.fillStyle=(BG29.find(x=>x[0]===(pg.bgK||b.bg))||[])[0]==='green'?'#1F4D3A':(pg.bgK||b.bg)==='navy'?'#1B2130':'#fff';g.fillRect(0,0,c.width,c.height);g.setTransform(s,0,0,s,-(pg.ox||0)*s,-(pg.oy||0)*s);drawPBg31(g,pg);for(const it of pg.items){const bb=it._b;drawItem(g,it);if(bb)it._b=bb}
 v.innerHTML=`<div class="vc31"><header><b>${esc(pg.nm||'السبورة '+(i+1))}</b><span>${i+1} / ${b.pages.length}</span><button data-vw="p" ${i?'':'disabled'} aria-label="السابقة">${ic('chev',18)}</button><button data-vw="n" class="nx" ${i<b.pages.length-1?'':'disabled'} aria-label="التالية">${ic('chev',18)}</button><button data-vw="x" aria-label="إغلاق">${ic('x',18)}</button></header></div>`;v.querySelector('.vc31').append(c)}
$('#vw31').addEventListener('click',e=>{const b=e.target.closest('[data-vw]');if(!b){if(e.target.id==='vw31')$('#vw31').hidden=true;return}const k=b.dataset.vw;if(k==='x'){$('#vw31').hidden=true;return}VW31.i+=k==='n'?1:-1;rv31()});
{const _rc=renderClassv;renderClassv=function(){_rc();if(ctab!=='arch'||cvMode!=='full')return;const R=$('#classv'),c=S.classes.find(k=>k.id===cvId);if(!R||!c)return;const sub=R.querySelector('.csub')||R.querySelector('.ctabs');if(!sub)return;
 let n=sub.nextElementSibling;while(n&&!n.classList.contains('foot')){const z=n.nextElementSibling;n.remove();n=z}sub.insertAdjacentHTML('afterend',archHTML(c));fillBoards31()}}
$('#classv').addEventListener('click',e=>{const b=e.target.closest('[data-ard],[data-arm],[data-arop]');if(!b)return;e.stopPropagation();const d=b.dataset;
 if(d.ard){arD31=d.ard;const x=pd31d(d.ard),n=new Date();arM31=(x.getFullYear()-n.getFullYear())*12+x.getMonth()-n.getMonth();renderClassv();return}
 if(d.arm){arM31=Math.min(0,arM31+ +d.arm);renderClassv();return}
 if(d.arop){const c=S.classes.find(k=>k.id===cvId);S.cur.classId=c.id;S.cur.lessonId=d.arop;saveS();show(null);openBoard()}},true);
/* demo only: give the sample classes written boards on their past days, so the archive is not empty */
function v31mig(){if(S.v31)return;S.v31=1;S.settings.rail31=S.settings.rail31||'compact';S.arch=S.arch||{};
 for(const c of S.classes){if(!c.sample)continue;const M=taught31(c);Object.keys(M).sort((a,b)=>pd31d(b)-pd31d(a)).slice(0,6).forEach((day,di)=>{const lid=[...M[day]][0],l=S.lessons.find(x=>x.id===lid);if(!l)return;const x=1180-56;
  const p1={items:[{k:'title',x:1180-48,y:110,date:'',txt:l.title},...(l.goals||[]).slice(0,3).map((g,i)=>({k:'tx',x,y:230+i*58,txt:'• '+g,c:'#1a1a1a',size:26}))],ox:1180-W,oy:0,nm:'الغلاف وأهداف الدرس'};
  const p2={items:[{k:'tx',x,y:44,txt:'أمثلة',c:ccOf(c),size:34},{k:'tx',x,y:130,txt:(l.vocab||[]).slice(0,3).join('   ·   ')||'مثال محلول',c:'#2246d6',size:28},{k:'tx',x,y:210,txt:'1/2 = 2/4 = 3/6',c:'#1a1a1a',size:40}],ox:1180-W,oy:0,bgK:'grid',nm:'الشرح والأمثلة'};
  const pages=di%2?[p1,p2]:[p1,p2,{items:[{k:'tx',x,y:44,txt:'التمارين',c:ccOf(c),size:34},{k:'tx',x,y:120,txt:'حلّ التمارين 1 – 4 من الكتاب',c:'#555',size:24}],ox:1180-W,oy:0,bgK:'lines',nm:'التمارين'}];
  put('a:'+c.id+':'+day+':'+lid,{pages,cur:0,bg:'plain'});const A=S.arch[c.id]=S.arch[c.id]||{};A[day]=A[day]||[];if(!A[day].includes(lid))A[day].push(lid)})}
 saveS()}
/* ===== end v31 ===== */
