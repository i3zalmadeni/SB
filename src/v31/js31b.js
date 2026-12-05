/* ---------- one capsule, two groups: writing & editing | class management (pattern studied from Explain Everything) ---------- */
Object.assign(I,{hlx:'<path d="M30 8l10 10-16 16H14V24z"/><path d="M14 34l-6 6h10"/><path d="M24 14l10 10"/>',
 sticky:'<path d="M9 9h30v20L29 39H9z"/><path d="M29 39V29h10"/>',eq:'<path d="M6 26l5 0 5 12 8-30h18"/><path d="M28 18l10 12M38 18L28 30"/>',
 scan:'<path d="M8 16V9h7M33 9h7v7M40 32v7h-7M15 39H8v-7"/><path d="M8 24h32"/>',stk:'<path d="M24 6l5 11 12 1-9 8 3 12-11-6-11 6 3-12-9-8 12-1z"/>',
 more31:'<circle cx="12" cy="24" r="3" fill="currentColor"/><circle cx="24" cy="24" r="3" fill="currentColor"/><circle cx="36" cy="24" r="3" fill="currentColor"/>'});
const ED31=[['eraser','الممحاة','erase'],['fill','التعبئة','fill'],['shape','الأشكال','shape'],['text','النص','text'],['select','تحديد ونقل','select'],['laser','الليزر','laser']];
tray=function(){const h=board?H_():{u:[],r:[]},P=S.settings.pens,wide=innerWidth>=1000,pr=document.body.classList.contains('present');
 document.body.className=document.body.className.replace(/\bt-\w+/g,'').trim()+' t-'+tool;const T=$('#tray');T.className='ui tray cap31';
 T.innerHTML=`<div class="g31 w">
 <button class="tb ins31" data-x31="ins" aria-label="إدراج جديد" title="إدراج جديد">${ic('plus',22)}</button>
 <button class="tb${tool==='hand'?' on':''}" data-t="hand" aria-label="تحريك اللوح" title="تحريك اللوح">${ic('hand',22)}</button>
 <button class="tb pn31${tool==='pen'?' on':''}" data-pen="${slot}" style="--c:${pen().c}" aria-label="القلم" title="القلم: المسه مرة أخرى لخياراته">${ic('pencil',22)}<i class="cd"></i></button>
 ${tool==='pen'&&wide?`<span class="sws31">${P.map((p,i)=>`<button class="sw31${i===slot?' on':''}" data-pen="${i}" style="--c:${p.c}" aria-label="قلم ${i+1}"></button>`).join('')}</span>`:''}
 <button class="tb pn31${tool==='hl'?' on':''}" data-hl style="--c:${S.settings.hl.c}" aria-label="قلم التظليل" title="قلم التظليل">${ic('hlx',22)}<i class="cd"></i></button>
 ${ED31.map(([k,n,i])=>`<button class="tb${tool===k?' on':''}" data-t="${k}" aria-label="${n}" title="${n}">${ic(i,22)}</button>`).join('')}
 <span class="sep"></span><button class="tb" data-t="undo" aria-label="تراجع" ${h.u.length?'':'disabled'}>${ic('undo',22)}</button><button class="tb" data-t="redo" aria-label="إعادة" ${h.r.length?'':'disabled'}>${ic('redo',22)}</button></div>
 ${FREE31?'':`<div class="g31 c" role="group" aria-label="أدوات إدارة الفصل">${Object.entries(W31).map(([k,[n,i]])=>`<button class="tb${SIDE31.includes(k)?' on':''}" data-x31="w:${k}" aria-label="${n}" title="${n}">${ic(i,22)}</button>`).join('')}${pr?'':`<button class="tb" data-x31="ct" aria-label="المزيد من أدوات الفصل" title="المزيد">${ic('more31',22)}</button>`}</div>`}`};
$('#tray').addEventListener('click',e=>{const b=e.target.closest('[data-x31]');if(!b)return;e.stopImmediatePropagation();const k=b.dataset.x31;
 if(k.startsWith('w:')){togW31(k.slice(2));return tray()}
 if(k==='ins'||k==='ct')return pop31(k,b)},true);
{const _r=renderSide31;renderSide31=function(){_r();try{const T=$('#tray');Object.keys(W31).forEach(k=>{const b=T.querySelector(`[data-x31="w:${k}"]`);if(b)b.classList.toggle('on',SIDE31.includes(k))})}catch(_){}}}
$('#p31').addEventListener('click',e=>{const b=e.target.closest('[data-x31b]');if(!b)return;e.stopPropagation();$('#p31').hidden=true;const k=b.dataset.x31b;
 if(k==='rail'){$('#rail').hidden=false;renderRail();lay26()}if(k==='seat'){try{seatView()}catch(_){}}},true);
/* pen details: nib, line style, width, opacity, colours, my pens */
const OP31=[1,.75,.5,.25];
{const _rp=renderPop;renderPop=function(){_rp();if(popK!=='pen')return;const p=pen(),P=S.settings.pens,o=p.o||1;
 $('#pop').insertAdjacentHTML('afterbegin',`<h6>أقلامي</h6><div class="my31">${P.map((q,i)=>`<button data-slot31="${i}" class="${i===slot?'on':''}" style="--c:${q.c}" aria-label="قلم ${i+1}"><i></i><span>${['الأول','الثاني','الثالث','الرابع'][i]||i+1}</span></button>`).join('')}</div>
 <h6>رأس القلم</h6><div class="nib31"><button data-nib31="0" class="${p.cw?'':'on'}"><svg viewBox="0 0 64 24" fill="none" stroke="currentColor" stroke-linecap="round"><path d="M4 16C16 4 24 4 32 12S48 20 60 8" stroke-width="1"/><path d="M4 16C16 4 24 4 32 12" stroke-width="3.6"/></svg><span>يتبع ضغط القلم</span></button><button data-nib31="1" class="${p.cw?'on':''}"><svg viewBox="0 0 64 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M4 16C16 4 24 4 32 12S48 20 60 8"/></svg><span>سُمك ثابت</span></button></div>
 <h6>الشفافية</h6><div class="op31">${OP31.map(v=>`<button data-op31="${v}" class="${Math.abs(o-v)<.01?'on':''}"><i style="background:${p.c};opacity:${v}"></i>${Math.round(v*100)}%</button>`).join('')}</div>`)}}
$('#pop').addEventListener('click',e=>{const b=e.target.closest('[data-slot31],[data-nib31],[data-op31]');if(!b)return;e.stopImmediatePropagation();const d=b.dataset,p=pen();
 if(d.slot31){slot=+d.slot31;tool='pen'}if(d.nib31)p.cw=d.nib31==='1'?1:0;if(d.op31){const v=+d.op31;if(v>=1)delete p.o;else p.o=v}saveS();renderPop();tray()},true);
C.addEventListener('pointerdown',()=>{if(!act||!act.it)return;if(tool==='pen'){const p=pen();if(p.o&&p.o<1)act.it.o=p.o;if(p.cw&&act.k==='stroke')act.it.pen=0}else if(tool==='shape'){const p=pen();if(p.o&&p.o<1)act.it.o=p.o}});
{const _di=drawItem;drawItem=function(g,s){if(s.k==='note31')return drawNote31(g,s);if(s.o&&s.o<1){g.save();g.globalAlpha=s.o;_di(g,s);g.restore();return}return _di(g,s)}}
/* sticky notes */
const NC31=[['#FFE27A','#5B4300'],['#FFC4D6','#6B1735'],['#BFE8FF','#0B3F5C'],['#C9F2C7','#164A1B'],['#E3D6FF','#33206B']];
function drawNote31(g,s){g.save();g.direction='rtl';g.textAlign='right';g.textBaseline='top';g.font=`500 ${s.size||26}px ${BF()}`;const pad=18,lines=wrap(g,s.txt||'',s.w-pad*2),lh=(s.size||26)*1.45,h=Math.max(120,pad*2+lines.length*lh);s.h=h;
 g.shadowColor='rgba(30,30,20,.22)';g.shadowBlur=16;g.shadowOffsetY=6;g.fillStyle=s.bg;g.beginPath();g.moveTo(s.x,s.y);g.lineTo(s.x+s.w,s.y);g.lineTo(s.x+s.w,s.y+h);g.lineTo(s.x+22,s.y+h);g.lineTo(s.x,s.y+h-22);g.closePath();g.fill();g.shadowColor='transparent';
 g.fillStyle='rgba(0,0,0,.08)';g.beginPath();g.moveTo(s.x,s.y+h-22);g.lineTo(s.x+22,s.y+h-22);g.lineTo(s.x+22,s.y+h);g.closePath();g.fill();
 g.fillStyle=s.fg;lines.forEach((l,i)=>g.fillText(l,s.x+s.w-pad,s.y+pad+i*lh));g.restore();s._b=[s.x,s.y,s.x+s.w,s.y+h]}
document.body.insertAdjacentHTML('beforeend','<div class="dl31" id="dl31" hidden role="dialog" aria-modal="true"></div>');
function noteDlg31(it){const m=$('#dl31'),ci=it?Math.max(0,NC31.findIndex(c=>c[0]===it.bg)):0;m.hidden=false;m.dataset.k='note';m._it=it||null;m._c=ci;
 m.innerHTML=`<div class="dc31"><h3>${it?'تعديل الملاحظة':'ملاحظة لاصقة'}</h3><textarea id="nt31" rows="4" placeholder="اكتب الملاحظة">${esc(it?it.txt:'')}</textarea><div class="nc31">${NC31.map((c,i)=>`<button data-nc="${i}" class="${i===ci?'on':''}" style="background:${c[0]}" aria-label="لون ${i+1}"></button>`).join('')}</div><footer><button data-dl="x">إلغاء</button><button class="pri" data-dl="ok">${it?'حفظ':'أضف إلى اللوح'}</button></footer></div>`;setTimeout(()=>$('#nt31').focus(),30)}
/* equations */
const EQK31=['x','y','=','+','−','×','÷','²','³','√','π','±','≤','≥','≠','∞','°','∠','△','⊥','∥','½','¼','¾','(',')','⁄','∑','≈','%'];
function eqDlg31(){const m=$('#dl31');m.hidden=false;m.dataset.k='eq';m.innerHTML=`<div class="dc31"><h3>معادلة</h3><input id="eq31" dir="ltr" placeholder="مثال: x² + 3x = 10" autocomplete="off"><div class="eqk31">${EQK31.map(k=>`<button data-eqk="${esc(k)}">${esc(k)}</button>`).join('')}</div>
 <div class="eqt31"><span>قوالب:</span>${['a/b + c/d','x² + bx + c = 0','√(a² + b²)','(a + b)²','y = mx + b'].map(t=>`<button data-eqt="${esc(t)}" dir="ltr">${esc(t)}</button>`).join('')}</div><footer><button data-dl="x">إلغاء</button><button class="pri" data-dl="ok">أضف إلى اللوح</button></footer></div>`;setTimeout(()=>$('#eq31').focus(),30)}
$('#dl31').addEventListener('click',e=>{const m=$('#dl31'),b=e.target.closest('button');if(!b){if(e.target.id==='dl31')m.hidden=true;return}const d=b.dataset;
 if(d.nc){m._c=+d.nc;m.querySelectorAll('[data-nc]').forEach(x=>x.classList.toggle('on',x===b));return}
 if(d.eqk||d.eqt){const i=$('#eq31'),v=d.eqk||d.eqt,s0=i.selectionStart??i.value.length,e0=i.selectionEnd??i.value.length;i.value=i.value.slice(0,s0)+v+i.value.slice(e0);i.focus();i.setSelectionRange(s0+v.length,s0+v.length);return}
 if(d.dl==='x'){m.hidden=true;return}
 if(d.dl==='ok'){if(m.dataset.k==='note'){const t=$('#nt31').value.trim(),c=NC31[m._c||0];m.hidden=true;if(!t&&!m._it)return;
   if(m._it){rec({a:'set',its:[m._it],key:'txt',from:[m._it.txt],to:[t]});m._it.bg=c[0];m._it.fg=c[1];delete m._it._b;redraw();save()}
   else{const w=Math.min(320,W*.4);rec({a:'add',its:[{k:'note31',x:ox()+(W-w)/2,y:oy()+Math.max(90,H*.28),w,txt:t,bg:c[0],fg:c[1],size:26}]});tool='select';tray();sel={its:[page().items[page().items.length-1]]};paintLive();posSelbar()}return}
  if(m.dataset.k==='eq'){const t=$('#eq31').value.trim();m.hidden=true;if(!t)return;rec({a:'add',its:[{k:'tx',x:ox()+W*.62,y:oy()+Math.max(110,H*.32),txt:t,c:pen().c,size:44}]});toast('أُضيفت المعادلة. المسها بأداة النص لتعديلها')}}});
C.addEventListener('pointerdown',e=>{if(tool!=='text'||!board)return;const x=bx(e),y=by(e),it=[...page().items].reverse().find(s=>s.k==='note31'&&s._b&&hit(s,x,y,0));if(!it)return;e.stopImmediatePropagation();noteDlg31(it)},true);
/* stickers: an original, flat clip-art set */
const ST31=[
 ['نجمة','<path d="M60 8l15 31 34 4-25 23 7 34-31-17-31 17 7-34L11 43l34-4z" fill="#FFC531" stroke="#B57F00" stroke-width="5" stroke-linejoin="round"/><circle cx="48" cy="58" r="5" fill="#5B3B00"/><circle cx="72" cy="58" r="5" fill="#5B3B00"/><path d="M50 74q10 8 20 0" stroke="#5B3B00" stroke-width="5" fill="none" stroke-linecap="round"/>'],
 ['ممتاز','<circle cx="60" cy="54" r="40" fill="#0E9F8A"/><circle cx="60" cy="54" r="31" fill="none" stroke="#fff" stroke-width="4" stroke-dasharray="6 6"/><path d="M40 92l-8 22 14-6 8 12 6-26M80 92l8 22-14-6-8 12-6-26" fill="#E5397A"/><text x="60" y="64" font-family="IBM Plex Sans Arabic,sans-serif" font-size="25" font-weight="700" fill="#fff" text-anchor="middle">ممتاز</text>'],
 ['أحسنت','<rect x="8" y="30" width="104" height="56" rx="28" fill="#4B5BFF"/><text x="60" y="66" font-family="IBM Plex Sans Arabic,sans-serif" font-size="27" font-weight="700" fill="#fff" text-anchor="middle">أحسنت</text><circle cx="100" cy="30" r="12" fill="#FFC531"/>'],
 ['صح','<circle cx="60" cy="60" r="48" fill="#2FA36B"/><path d="M36 62l16 16 32-34" stroke="#fff" stroke-width="12" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'],
 ['خطأ','<circle cx="60" cy="60" r="48" fill="#E5484D"/><path d="M42 42l36 36M78 42L42 78" stroke="#fff" stroke-width="12" stroke-linecap="round"/>'],
 ['كأس','<path d="M36 18h48v26a24 24 0 0 1-48 0z" fill="#FFC531" stroke="#B57F00" stroke-width="4"/><path d="M36 26H20q0 22 20 24M84 26h16q0 22-20 24" fill="none" stroke="#B57F00" stroke-width="5"/><rect x="54" y="68" width="12" height="18" fill="#B57F00"/><rect x="38" y="86" width="44" height="16" rx="4" fill="#7A4F00"/><path d="M60 30l4 8 9 1-7 6 2 9-8-5-8 5 2-9-7-6 9-1z" fill="#fff"/>'],
 ['فكرة','<path d="M60 12a32 32 0 0 0-18 58v12h36V70a32 32 0 0 0-18-58z" fill="#FFE27A" stroke="#B57F00" stroke-width="5"/><rect x="44" y="86" width="32" height="8" rx="3" fill="#8A93A6"/><rect x="48" y="98" width="24" height="8" rx="3" fill="#8A93A6"/><path d="M52 62l8-14 8 14" stroke="#B57F00" stroke-width="4" fill="none"/><path d="M14 40l10 4M106 40l-10 4M60 2v-0" stroke="#FFC531" stroke-width="5" stroke-linecap="round"/>'],
 ['سؤال','<circle cx="60" cy="60" r="48" fill="#8A4FD8"/><text x="60" y="84" font-family="Readex Pro,sans-serif" font-size="66" font-weight="700" fill="#fff" text-anchor="middle">؟</text>'],
 ['انتبه','<path d="M60 12l52 92H8z" fill="#FFC531" stroke="#B57F00" stroke-width="5" stroke-linejoin="round"/><rect x="54" y="42" width="12" height="36" rx="6" fill="#3A2A00"/><circle cx="60" cy="90" r="7" fill="#3A2A00"/>'],
 ['قلب','<path d="M60 104S12 74 12 42a24 24 0 0 1 48-6 24 24 0 0 1 48 6c0 32-48 62-48 62z" fill="#E5397A"/><path d="M30 40a12 12 0 0 1 12-12" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round" opacity=".7"/>'],
 ['صاروخ','<path d="M60 8c20 14 26 40 18 70H42C34 48 40 22 60 8z" fill="#EEF1F6" stroke="#3B4A6B" stroke-width="4"/><circle cx="60" cy="44" r="10" fill="#2F7FE0" stroke="#3B4A6B" stroke-width="4"/><path d="M42 64L26 84l18-4M78 64l16 20-18-4" fill="#E5397A"/><path d="M50 80l10 30 10-30" fill="#F26A1B"/>'],
 ['إبهام','<path d="M34 54h14l12-34c10 0 14 8 12 18l-4 14h26c6 0 10 6 8 12l-8 30c-2 6-6 8-12 8H34z" fill="#FFC9A0" stroke="#8B5A2B" stroke-width="4" stroke-linejoin="round"/><rect x="12" y="52" width="22" height="56" rx="5" fill="#2F7FE0"/>'],
 ['سهم','<path d="M8 50h70V28l34 32-34 32V70H8z" fill="#F26A1B"/>'],
 ['فقاعة','<path d="M14 18h92a8 8 0 0 1 8 8v52a8 8 0 0 1-8 8H50l-24 20 4-20H14a8 8 0 0 1-8-8V26a8 8 0 0 1 8-8z" fill="#fff" stroke="#2B3445" stroke-width="5"/>'],
 ['ساعة','<circle cx="60" cy="62" r="44" fill="#fff" stroke="#2B3445" stroke-width="6"/><path d="M60 34v28l18 12" stroke="#E5397A" stroke-width="7" fill="none" stroke-linecap="round"/><rect x="50" y="6" width="20" height="10" rx="3" fill="#2B3445"/>'],
 ['كتاب','<path d="M10 24q24-10 50 4 26-14 50-4v76q-24-10-50 4-26-14-50-4z" fill="#fff" stroke="#0B5D47" stroke-width="5" stroke-linejoin="round"/><path d="M60 28v76" stroke="#0B5D47" stroke-width="5"/><path d="M22 44h26M22 58h26M72 44h26M72 58h26" stroke="#7FB8A6" stroke-width="4" stroke-linecap="round"/>'],
 ['ميدالية','<path d="M40 8h14l10 34H50zM80 8H66L56 42h14z" fill="#2F7FE0"/><circle cx="60" cy="74" r="34" fill="#FFC531" stroke="#B57F00" stroke-width="5"/><text x="60" y="88" font-family="Readex Pro,sans-serif" font-size="38" font-weight="700" fill="#7A4F00" text-anchor="middle">1</text>'],
 ['كسر','<circle cx="60" cy="60" r="48" fill="#fff" stroke="#2B3445" stroke-width="5"/><path d="M60 60V12A48 48 0 0 1 108 60z" fill="#4B5BFF"/><path d="M60 12v96M12 60h96" stroke="#2B3445" stroke-width="4"/>']];
const stSrc31=i=>'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" width="240" height="240">${ST31[i][1]}</svg>`);
async function placeImg31(src,w0,h0){const id='i'+uid();put('img:'+id,src);const im=new Image();im.src=src;await im.decode().catch(()=>{});IMG[id]=im;
 const w=w0,h=h0;rec({a:'add',its:[{k:'img',id,x:ox()+(W-w)/2+(Math.random()-.5)*60,y:oy()+Math.max(90,(H-h)/2-30)+(Math.random()-.5)*40,w,h}]});tool='select';tray();sel={its:[page().items[page().items.length-1]]};paintLive();posSelbar();rec31(id)}
function rec31(id){S.recent31=[id,...(S.recent31||[]).filter(x=>x!==id)].slice(0,10);saveS()}
{const _ai=addImage;addImage=async function(f){await _ai(f);const it=page().items[page().items.length-1];if(it&&it.k==='img')rec31(it.id)}}
let ins31v='main';
function insHTML31(p){if(ins31v==='st'){p.innerHTML=`<header class="ih31"><button data-iv="main" aria-label="رجوع">${ic('chev',18)}</button><b>الملصقات</b><span></span></header><div class="st31">${ST31.map((s,i)=>`<button data-st31="${i}" aria-label="${s[0]}"><img src="${stSrc31(i)}" alt=""><span>${s[0]}</span></button>`).join('')}</div>`;return}
 const R=(S.recent31||[]).slice(0,8);
 p.innerHTML=`<header class="ih31"><span></span><b>إدراج جديد</b><span></span></header>
 <div class="qk31"><button data-in="snap">${ic('scan',30)}<span>مسح ضوئي</span></button><button data-in="eq">${ic('eq',30)}<span>معادلة</span></button><button data-in="rec">${ic('recd',30)}<span>تسجيل الشرح</span></button></div>
 <div class="il31">${[['photo','صورة من الاستوديو','photo','#E5484D'],['video','مقطع فيديو','video','#2F7FE0'],['book','الكتاب أو ملف PDF','book','#E39B20'],['note','ملاحظة لاصقة','sticky','#C9A100'],['st','الملصقات','stk','#2FA36B'],['tpl','صفحات من قالب','layers','#4B5BFF'],['page','صفحة جديدة','pages','#7C8696']].map(([k,n,i,c])=>`<button data-in="${k}" style="--ic:${c}"><span class="i">${ic(i,24)}</span><span class="n">${n}</span>${['st','tpl'].includes(k)?`<span class="ch">${ic('chev',16)}</span>`:''}</button>`).join('')}</div>
 ${R.length?`<h6>صور استخدمتها مؤخرًا</h6><div class="rc31i" id="rc31i">${R.map(id=>`<button data-rimg="${id}" aria-label="صورة"></button>`).join('')}</div>`:''}`;
 R.forEach(id=>get('img:'+id).then(src=>{const b=p.querySelector(`[data-rimg="${id}"]`);if(b&&src)b.style.backgroundImage=`url("${src}")`;else if(b)b.remove()}))}
$('#p31').addEventListener('click',async e=>{const b=e.target.closest('[data-in],[data-iv],[data-st31],[data-rimg]');if(!b)return;e.stopPropagation();const d=b.dataset,p=$('#p31');
 if(d.iv){ins31v=d.iv;return renderP31()}
 if(d.st31){p.hidden=true;ins31v='main';return placeImg31(stSrc31(+d.st31),150,150)}
 if(d.rimg){p.hidden=true;const src=await get('img:'+d.rimg);if(!src)return;const im=new Image();im.src=src;await im.decode().catch(()=>{});const w=Math.min(im.naturalWidth||400,W*.5,(H-220)*(im.naturalWidth||4)/(im.naturalHeight||3)),h=w*(im.naturalHeight||3)/(im.naturalWidth||4);return placeImg31(src,w,h)}
 const k=d.in;if(k==='st'){ins31v='st';return renderP31()}
 p.hidden=true;
 if(k==='eq')return eqDlg31();if(k==='note')return noteDlg31();
 if(k==='tpl'){const a=$('#bs31');return pop31('bs',a)}
 if(k==='page'){const t=$('#pages [data-p=add]');if(t)t.click();return}
 toolsSheet();const t=$(`#sheet [data-tool="${k}"]`);if(t)t.click()},true);
{const _p=pop31;pop31=function(k,a){if(k==='ins'&&($('#p31').hidden||p31k!=='ins'))ins31v='main';return _p(k,a)}}
addEventListener('resize',()=>{clearTimeout(window._t31);window._t31=setTimeout(()=>{try{tray()}catch(_){}},150)});
