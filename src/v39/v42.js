
/* ===== v42: board snapshot for «الخروج بدون حفظ»; present-safe student taps ===== */
let snap42=null;
{const _ob=openBoard;openBoard=async function(){const r=await _ob.apply(this,arguments);try{snap42=board&&!FREE31?{k:cls().id+':'+lsn().id,pages:JSON.stringify(board.pages),cur:board.cur}:null}catch(_){snap42=null}return r}}
$('#modal').addEventListener('click',e=>{const m=$('#modal');if(m.dataset.k!=='sum')return;const b=e.target.closest('[data-snosave]');if(!b)return;e.stopImmediatePropagation();
 if(!b.dataset.sure){b.dataset.sure=1;b.textContent='اضغط مرة أخرى: تعود الصبورة كما كانت قبل الحصة';return}
 const c=cls();try{if(snap42&&snap42.k===c.id+':'+lsn().id){board.pages=JSON.parse(snap42.pages);board.cur=Math.min(snap42.cur,board.pages.length-1);redraw();save()}}catch(_){}
 try{if(typeof recS!=='undefined'&&recS&&recS.state!=='inactive'){recS.ondataavailable=null;recS.onstop=null;recS.stop()}}catch(_){}
 closeModal();tm=null;renderFl();$('#bigt').hidden=true;$('#sig').hidden=true;document.body.classList.remove('present','focus');openClass(c.id);toast('خرجت بدون حفظ، وعادت الصبورة كما كانت')},true);
['dblclick','contextmenu'].forEach(ev=>document.addEventListener(ev,e=>{if(document.body.classList.contains('present')&&e.target.closest('#rail'))e.preventDefault()},true));
{const _a=award31;award31=function(sid,neg){if(neg&&document.body.classList.contains('present'))return;return _a(sid,neg)}}
