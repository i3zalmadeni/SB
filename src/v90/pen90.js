/* ===== v90: الكتابة بقلم الآيباد على السبورة: أخف وأدق ولا تضيع ضربات =====
   1) الرسم الحي تدريجي: كل إطار يرسم المقاطع الجديدة فقط بدل إعادة رسم الضربة كلها.
   2) عند رفع القلم تُرسم الضربة الجديدة وحدها على اللوح بدل إعادة رسم الصفحة كلها، ويُحدَّث شريط الأدوات بعد التوقف.
   3) القلم يتقدّم على راحة اليد: لمسة يد بدأت قبل القلم تُلغى ويكتب القلم.
   4) إذا ضاع حدث رفع القلم لا يتجمّد اللوح: الضربة العالقة تُحفظ وتبدأ الجديدة.
   5) لمستا راحة اليد أثناء الكتابة لا تقطعان ضربة القلم (لا تكبير).
   6) تنعيم ضغط القلم لخط أنظف، ومنع قائمة التحديد والمكبّر في iPadOS. ===== */
const inc90=s=>s&&!s.k&&s.p&&!s.h&&!s.d&&!s.fill&&!(s.o&&s.o<1);
let LV90={it:null};
{const _pl=paintLive;
 const draw90=()=>{if(!act||act.k!=='stroke'||!inc90(act.it)||sel||laser.length>1){LV90={it:null};return _pl()}
  const s=act.it,p=s.p,n=p.length/3,z=zm(),X=ox(),Y=oy();
  if(LV90.it!==s||LV90.w!==L.width||LV90.h!==L.height||LV90.z!==z||LV90.ox!==X||LV90.oy!==Y){
   lx.setTransform(1,0,0,1,0,0);lx.clearRect(0,0,L.width,L.height);LV90={it:s,i:1,sx:p[0],sy:p[1],w:L.width,h:L.height,z,ox:X,oy:Y,dot:0}}
  view(lx);lx.lineCap='round';lx.lineJoin='round';lx.strokeStyle=s.c;lx.globalAlpha=1;lx.setLineDash([]);
  if(n<2){if(!LV90.dot){lx.fillStyle=s.c;lx.beginPath();lx.arc(p[0],p[1],wid(s,p[2]||.5)/2+.4,0,7);lx.fill();LV90.dot=1}return}
  for(;LV90.i<n-1;LV90.i++){const i=LV90.i,x=p[i*3],y=p[i*3+1],mx=(x+p[i*3+3])/2,my=(y+p[i*3+4])/2;
   lx.lineWidth=wid(s,p[i*3+2]);lx.beginPath();lx.moveTo(LV90.sx,LV90.sy);lx.quadraticCurveTo(x,y,mx,my);lx.stroke();LV90.sx=mx;LV90.sy=my}};
 paintLive=function(){if(act&&act.k==='stroke'&&inc90(act.it)&&!sel&&laser.length<2){if(raf)return;raf=requestAnimationFrame(()=>{raf=0;draw90()});return}
  LV90={it:null};return _pl()}}
/* شريط الأدوات يُعاد بناؤه بعد توقف الكتابة لا بعد كل ضربة */
let tq90=0;const tray90=()=>{clearTimeout(tq90);tq90=setTimeout(()=>{try{tray()}catch(_){}},260)};
{const _rec=rec;rec=function(op){const it=op&&op.a==='add'&&op.its&&op.its.length===1&&op.its[0];
 if(!board||!it||it.k||!it.p||page().items.includes(it))return _rec(op);
 apply(op,true);const h=H_();h.u.push(op);h.r=[];
 try{view(cx);drawItem(cx,it)}catch(_){redraw()}
 save();tray90()}}
/* القلم أولًا، وتنظيف الإيماءة العالقة */
const gone90=new Set();
for(const n of ['pointerup','pointercancel'])addEventListener(n,e=>gone90.add(e.pointerId),true);
addEventListener('pointerdown',e=>{if(e.target!==C)return;
 if(!act){gone90.clear();return}
 if(gone90.has(act.id)&&act.id!==e.pointerId){try{endPointer({pointerId:act.id})}catch(_){act=null}}
 if(act&&e.pointerType==='pen'&&act.ty90&&act.ty90!=='pen'){const a=act;act=null;LV90={it:null};if(a.k==='pan')save();paintLive()}
 gone90.delete(e.pointerId)},true);
C.addEventListener('pointerdown',e=>{if(act&&act.id===e.pointerId&&!act.ty90)act.ty90=e.pointerType});
/* تنعيم ضغط القلم (يزيل القفزات في سُمك الخط) */
C.addEventListener('pointermove',e=>{if(!act||act.k!=='stroke'||act.id!==e.pointerId||!act.it.pen)return;const q=act.it.p;
 for(let i=Math.max(5,act.sm90||5);i<q.length;i+=3)q[i]=q[i-3]*.55+q[i]*.45;act.sm90=q.length+2});
/* منع المكبّر وقائمة التحديد في iPadOS (كانت تُلغي الضربة أحيانًا) */
for(const n of ['touchstart','touchmove'])C.addEventListener(n,e=>{if(e.cancelable)e.preventDefault()},{passive:false});
/* ===== end v90 ===== */
