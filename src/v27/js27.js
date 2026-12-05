/* ===== v27 board workspace: fixed top bar, docked tools, docked students, canvas never covered ===== */
S.settings.dock=S.settings.dock||'left';
document.body.classList.add('ws26');
const WS=document.createElement('div');WS.id='ws26';document.body.insertBefore(WS,$('#board'));
for(const s of ['#board','#c','#live','#vids','#selbar','.bframe','#fl']){const e=$(s);if(e)WS.appendChild(e)}
const TB=document.createElement('div');TB.id='top26';TB.className='ui';
TB.innerHTML=`<div class="t26r"></div><div class="t26m"><button class="tmc26" id="tm26" aria-label="المؤقت" aria-haspopup="dialog"><svg viewBox="0 0 36 36" aria-hidden="true"><circle cx="18" cy="18" r="15" class="tk"/><circle cx="18" cy="18" r="15" class="tv" id="tm26r"/></svg><b id="tm26t">المؤقت</b></button>
<div class="zm26" role="group" aria-label="التكبير"><button data-z="out" aria-label="تصغير"><i>−</i></button><button data-z="fit" aria-label="ملاءمة الشاشة" title="ملاءمة الشاشة"><b id="zm26t">100%</b></button><button data-z="in" aria-label="تكبير"><i>+</i></button></div></div><div class="t26l"></div>`;
document.body.appendChild(TB);
TB.querySelector('.t26r').append($('#homeB'),$('#clock'));
TB.querySelector('.t26m').append($('#pages'));
TB.querySelector('.t26l').append($('#acts'));
{const lk=$('.ui.lock');if(lk)TB.querySelector('.t26m').append(lk)}
/* layout */
function lay26(){const b=document.body,dock=S.settings.dock||'left',pres=b.classList.contains('present'),foc=b.classList.contains('focus');
 const railOpen=!$('#rail').hidden&&!pres,dk=foc?0:(dock==='bottom'?84:100),rw=railOpen?(innerWidth<900?280:330):0,railSide=dock==='right'?'left':'right';
 b.dataset.dock=dock;b.dataset.rside=railSide;b.dataset.r26=railOpen?'1':'0';
 const R=document.documentElement.style;R.setProperty('--dk',dk+'px');R.setProperty('--rw',rw+'px');
 R.setProperty('--wl',((dock==='left'?dk:0)+(railSide==='left'?rw:0))+'px');R.setProperty('--wr',((dock==='right'?dk:0)+(railSide==='right'?rw:0))+'px');R.setProperty('--wb',(dock==='bottom'?dk:0)+'px');
 size()}
size=function(){const r=WS.getBoundingClientRect();CX=r.left;CY=r.top;DPR=Math.min(devicePixelRatio||1,3);W=Math.max(50,Math.round(r.width));H=Math.max(50,Math.round(r.height));
 for(const k of [C,L]){k.width=Math.round(W*DPR);k.height=Math.round(H*DPR);k.style.width=W+'px';k.style.height=H+'px'}redraw();paintLive();try{posSelbar();syncVids()}catch(_){}};
addEventListener('resize',()=>{clearTimeout(window._l26);window._l26=setTimeout(lay26,130)});
new MutationObserver(lay26).observe($('#rail'),{attributes:true,attributeFilter:['hidden']});
new MutationObserver(()=>{clearTimeout(window._l26b);window._l26b=setTimeout(lay26,30)}).observe(document.body,{attributes:true,attributeFilter:['class']});
/* docked tool bar: quick class tools + where the bar sits */
const DK={left:'يسار',right:'يمين',bottom:'أسفل'};
{const _t=tray;tray=function(){_t();const T=$('#tray');if(T.querySelector('.q26'))return;
 const main=T.querySelector('[data-t=tools]');const q=`<span class="sep q26s"></span><button class="tb q26" data-q="timer" aria-label="المؤقت" title="المؤقت">${ic('timer')}</button><button class="tb q26" data-q="pick" aria-label="القرعة" title="القرعة">${ic('pick')}</button><button class="tb q26" data-q="groups" aria-label="المجموعات" title="المجموعات">${ic('groups')}</button><button class="tb q26" data-q="sig" aria-label="إشارات الصف" title="إشارات الصف">${ic('noise')}</button>`;
 if(main){main.insertAdjacentHTML('beforebegin',q);main.innerHTML=ic('plus')+'<span>إدراج</span>'}
 T.insertAdjacentHTML('beforeend',`<button class="dk26" data-dk aria-label="موضع الأدوات: ${DK[S.settings.dock]}" title="موضع الأدوات">${ic('grid',16)}<span>${DK[S.settings.dock]}</span></button>`)}}
$('#tray').addEventListener('click',e=>{const b=e.target.closest('[data-dk],[data-q]');if(!b)return;e.stopPropagation();
 if('dk' in b.dataset){const o=['left','right','bottom'];S.settings.dock=o[(o.indexOf(S.settings.dock)+1)%3];saveS();closePop();tray();lay26();toast('الأدوات في '+({left:'اليسار',right:'اليمين',bottom:'الأسفل'})[S.settings.dock]);return}
 const q=b.dataset.q;if(q==='timer')return openTP26(true);if(q==='pick'){try{if(typeof openDraw==='function')return openDraw()}catch(_){}return pickNext()}
 if(q==='groups')return toolsSheet('groups');if(q==='sig')return sigSheet()},true);
{const _tp=togglePop;togglePop=function(k,a){_tp(k,a);const p=$('#pop'),d=S.settings.dock;if(p.hidden||d==='bottom'||!a)return;const r=a.getBoundingClientRect(),w=p.offsetWidth,h=p.offsetHeight;
 p.style.bottom='auto';p.style.top=Math.max(72,Math.min(innerHeight-h-12,r.top+r.height/2-h/2))+'px';p.style.left=(d==='left'?r.right+12:r.left-w-12)+'px'}}
/* ted lives in the workspace */
{const _ap=document.body.append.bind(document.body);document.body.append=function(...n){if(n.length===1&&n[0]&&n[0].classList&&n[0].classList.contains('ted'))return WS.append(n[0]);return _ap(...n)}}
/* zoom with visible controls */
function z26(){const t=$('#zm26t');if(t)t.textContent=Math.round(zm()*100)+'%'}
{const _zu=zoomUI;zoomUI=function(){_zu();z26()}}
TB.querySelector('.zm26').addEventListener('click',e=>{const b=e.target.closest('[data-z]');if(!b)return;const z=b.dataset.z;
 if(z==='fit'){page().z=1;page().ox=0;page().oy=0;redraw();paintLive();try{posSelbar();syncVids()}catch(_){}save();zoomUI()}
 else{zoomAt(W/2,H/2,zm()*(z==='in'?1.25:.8));clearTimeout(window._zs);window._zs=setTimeout(save,400)}z26()});
/* professional timer: countdown or stopwatch, presets, full screen */
let t26={mode:'down',set:5*60000},sw26={acc:0,t0:0,run:false};
const swNow=()=>sw26.acc+(sw26.run?Date.now()-sw26.t0:0);
const f26=ms=>{ms=Math.max(0,Math.round(ms/1000));const m=Math.floor(ms/60),s=ms%60;return String(m).padStart(2,'0')+':'+String(s).padStart(2,'0')};
document.body.insertAdjacentHTML('beforeend',`<div class="ui tp26" id="tp26" hidden role="dialog" aria-label="المؤقت"></div><div class="fs26" id="fs26" hidden></div>`);
function tpState(){if(t26.mode==='up')return{ms:swNow(),run:sw26.run,f:1,st:sw26.run?'run':swNow()?'pause':'idle'};if(!tm)return{ms:t26.set,run:false,f:1,st:'idle'};const l=tLeft();return{ms:l,run:!tm.paused&&!tm.done,f:Math.max(0,Math.min(1,l/tm.tot)),st:tm.done?'done':tm.paused?'pause':'run'}}
function openTP26(force){const p=$('#tp26');if(!force&&!p.hidden){p.hidden=true;return}renderTP26();p.hidden=false;const a=$('#tm26').getBoundingClientRect();p.style.left=Math.max(12,Math.min(innerWidth-p.offsetWidth-12,a.left+a.width/2-p.offsetWidth/2))+'px'}
function renderTP26(){const p=$('#tp26'),s=tpState(),dn=t26.mode==='down';
 p.innerHTML=`<div class="tph"><div class="seg26"><button data-tm26="down" class="${dn?'on':''}">تنازلي</button><button data-tm26="up" class="${dn?'':'on'}">تصاعدي</button></div><button class="x26" data-tp="close" aria-label="إغلاق">${ic('x',18)}</button></div>
 <div class="tpd ${s.st}">${dn&&s.st==='idle'?`<button data-tp="m-" aria-label="دقيقة أقل">−</button>`:''}<b id="tp26n">${f26(s.ms)}</b>${dn&&s.st==='idle'?`<button data-tp="m+" aria-label="دقيقة أكثر">+</button>`:''}</div>
 ${dn?`<div class="tpp">${[1,2,3,5,10,15,20].map(m=>`<button data-tpm="${m}" class="${t26.set===m*60000&&s.st==='idle'?'on':''}">${m}<small>د</small></button>`).join('')}</div>`:''}
 <div class="tpa"><button class="go" data-tp="go">${s.st==='run'?ic('pause',18)+' إيقاف مؤقت':s.st==='pause'?ic('play',18)+' متابعة':s.st==='done'?ic('play',18)+' من جديد':ic('play',18)+' ابدأ'}</button>
 ${dn&&s.st!=='idle'?`<button data-tp="plus">+1 د</button>`:''}${s.st!=='idle'?`<button data-tp="reset">${dn?'إلغاء':'تصفير'}</button>`:''}<button data-tp="full" aria-label="ملء الشاشة">${ic('focus',18)} ملء الشاشة</button></div>`}
$('#tm26').onclick=()=>openTP26();
$('#tp26').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
 if(d.tm26){t26.mode=d.tm26;return renderTP26()}
 if(d.tpm){t26.set=+d.tpm*60000;tm=null;startTimer(+d.tpm);t26.mode='down';return tick26(true)}
 const k=d.tp;if(k==='close'){$('#tp26').hidden=true;return}
 if(k==='m-'||k==='m+'){t26.set=Math.max(60000,Math.min(90*60000,t26.set+(k==='m+'?60000:-60000)));return renderTP26()}
 if(k==='go'){if(t26.mode==='up'){if(sw26.run){sw26.acc=swNow();sw26.run=false}else{sw26.t0=Date.now();sw26.run=true}}
  else{if(!tm||tm.done)startTimer(t26.set/60000);else if(tm.paused){tm.end=Date.now()+tm.paused;tm.paused=0}else tm.paused=tm.end-Date.now()}return tick26(true)}
 if(k==='plus'&&tm){if(tm.done){tm.done=false;tm.end=Date.now()+60000;tm.tot=60000}else if(tm.paused)tm.paused+=60000;else tm.end+=60000;tm.tot=Math.max(tm.tot,tLeft());return tick26(true)}
 if(k==='reset'){if(t26.mode==='up')sw26={acc:0,t0:0,run:false};else{tm=null;try{renderFl()}catch(_){}}return tick26(true)}
 if(k==='full'){$('#tp26').hidden=true;$('#fs26').hidden=false;return tick26(true)}});
function renderFS26(){const s=tpState(),el=$('#fs26'),c=2*Math.PI*45;el.style.setProperty('--cc',ccOf(cls()));
 el.innerHTML=`<div class="fsw ${s.st}"><svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="45" class="tk"/><circle cx="50" cy="50" r="45" class="tv" id="fs26r" style="stroke-dasharray:${c};stroke-dashoffset:${c*(1-s.f)}"/></svg><div class="fsn"><small>${t26.mode==='up'?'الوقت المنقضي':s.st==='done'?'انتهى الوقت':'الوقت المتبقي'}</small><b id="fs26n">${f26(s.ms)}</b></div></div>
 <div class="fsa"><button data-fs="go">${s.run?ic('pause',20)+' إيقاف مؤقت':ic('play',20)+(s.st==='idle'?' ابدأ':' متابعة')}</button>${t26.mode==='down'&&tm?`<button data-fs="plus">+1 دقيقة</button>`:''}<button data-fs="x">${ic('x',20)} خروج</button></div>`}
$('#fs26').addEventListener('click',e=>{const b=e.target.closest('[data-fs]');if(!b)return;const k=b.dataset.fs;if(k==='x'){$('#fs26').hidden=true;return}
 const map={go:'go',plus:'plus'};const fake=document.createElement('button');fake.dataset.tp=map[k];$('#tp26').append(fake);fake.click();fake.remove();$('#tp26').hidden=true;tick26(true)});
let last26='';
function tick26(full){const s=tpState(),chip=$('#tm26'),c=2*Math.PI*15,act=t26.mode==='up'?(sw26.run||swNow()>0):!!tm;
 chip.dataset.st=act?s.st:'idle';chip.dataset.lv=t26.mode==='down'&&tm?(s.f<.2?'low':s.f<.5?'mid':'ok'):'ok';
 $('#tm26t').textContent=act?f26(s.ms):'المؤقت';const r=$('#tm26r');r.style.strokeDasharray=c;r.style.strokeDashoffset=act&&t26.mode==='down'?c*(1-s.f):act?0:c;
 const p=$('#tp26');if(!p.hidden){const key=t26.mode+s.st;if(full||key!==last26)renderTP26();else{const n=$('#tp26n');if(n)n.textContent=f26(s.ms)}}
 const fs=$('#fs26');if(!fs.hidden){const key='f'+t26.mode+s.st+(!!tm);if(full||key!==last26||!$('#fs26n'))renderFS26();else{$('#fs26n').textContent=f26(s.ms);const rr=$('#fs26r'),cc=2*Math.PI*45;if(rr&&t26.mode==='down')rr.style.strokeDashoffset=cc*(1-s.f)}}
 last26=(fs.hidden?'':'f')+t26.mode+s.st+(fs.hidden?'':!!tm)}
setInterval(()=>tick26(false),250);
{const _ts=toolsSheet;toolsSheet=function(v){if(v==='timer'){$('#sheet').hidden=true;return openTP26(true)}return _ts(v)}}
{const _st=startTimer;startTimer=function(m){_st(m);$('#bigt').hidden=true;tick26(true)}}
lay26();
