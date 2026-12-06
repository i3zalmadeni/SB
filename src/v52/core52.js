/* ---------- v52: الربط بالنواة الرقمية ----------
   - الدخول بحساب النواة (البريد أو المعرّف) عبر Supabase Auth.
   - فصول المعلم وطلابها حسب إسناد التدريس (lawh_my_classes).
   - مزامنة مخزن لوح المحلي (مفتاح ← قيمة) مع جدول lawh_docs: كل كتابة محلية تُعلَّم «بانتظار الرفع»
     وتُرفع عند توفر الاتصال، وعند الفتح تُسحب تغييرات الأجهزة الأخرى. يعمل دون إنترنت كما كان.
   لا مكتبات خارجية: طلبات fetch مباشرة لواجهات Supabase. */
(function(){
const CFG={url:'https://kbhovmnvqzgihhyibqkq.supabase.co',key:'sb_publishable_hfzNlh9tCpuC2zCf4T_2FA_42ujADOX',domain:'id.invalid'};
const SKIP=/^(pdf|vid|rec|img|lf50|sb71):|^sess$/; // ملفات كبيرة وحالة الجلسة ونسخ الأساس لا تُرفع
const BASE='sb71:'; // v71: آخر نسخة متفق عليها مع السحابة لكل مفتاح (أساس الدمج الثلاثي)
const LS=k=>{try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}};
const LSs=(k,v)=>{try{v==null?localStorage.removeItem(k):localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const dev=LS('lawh.dev')||(()=>{const d=(navigator.platform||'جهاز')+'-'+Math.random().toString(36).slice(2,8);LSs('lawh.dev',d);return d})();
let H=null; // واجهة لوح الداخلية تُمرَّر من start()
let auth=LS('lawh.auth'),me=LS('lawh.me'),dirty=LS('lawh.dirty')||{},seen=LS('lawh.seen')||{},silent=false,pushT=0,busy=null,status='idle',lastErr='';
const saveDirty=()=>LSs('lawh.dirty',dirty);
const saveSeen=()=>LSs('lawh.seen',seen);
const ndirty=()=>Object.keys(dirty).length;
const E=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

/* ---------- Supabase REST ---------- */
async function authReq(grant,body){
 const r=await fetch(CFG.url+'/auth/v1/token?grant_type='+grant,{method:'POST',headers:{apikey:CFG.key,'Content-Type':'application/json'},body:JSON.stringify(body)});
 const j=await r.json().catch(()=>({}));if(!r.ok)throw Object.assign(new Error(j.error_description||j.msg||j.error||'auth'),{status:r.status,code:j.error_code||j.error});
 auth={access_token:j.access_token,refresh_token:j.refresh_token,expires_at:Date.now()+(j.expires_in||3600)*1000,user:{id:j.user.id,email:j.user.email}};LSs('lawh.auth',auth);return auth}
let refreshing=null;
async function token(){
 if(!auth)throw new Error('signed_out');
 if(Date.now()<auth.expires_at-60000)return auth.access_token;
 refreshing=refreshing||authReq('refresh_token',{refresh_token:auth.refresh_token}).catch(e=>{if(e.status===400||e.status===401){auth=null;LSs('lawh.auth',null);status='expired'}throw e}).finally(()=>refreshing=null);
 return (await refreshing).access_token}
async function api(path,opt={}){
 const t=await token();
 const r=await fetch(CFG.url+path,{...opt,headers:{apikey:CFG.key,Authorization:'Bearer '+t,'Content-Type':'application/json',...(opt.headers||{})}});
 if(!r.ok){const j=await r.json().catch(()=>({}));throw Object.assign(new Error(j.message||('HTTP '+r.status)),{status:r.status})}
 return r.status===204||r.headers.get('content-length')==='0'?null:r.json().catch(()=>null)}
const rpc=(fn,args)=>api('/rest/v1/rpc/'+fn,{method:'POST',body:JSON.stringify(args||{})});
const online=()=>navigator.onLine!==false;

/* ---------- local store helpers (use lawh's own db/get/put) ---------- */
function rawPut(k,v){silent=true;try{H.put(k,v)}finally{silent=false}}
function rawDel(k){silent=true;try{delete H.mem[k];const db=H.db();if(db)db.transaction('kv','readwrite').objectStore('kv').delete(k)}catch(e){}finally{silent=false}}
const allKeys=()=>new Promise(res=>{const db=H.db();if(!db)return res(Object.keys(H.mem));try{const q=db.transaction('kv').objectStore('kv').getAllKeys();q.onsuccess=()=>res(q.result.map(String));q.onerror=()=>res([])}catch(e){res([])}});
const clearAll=()=>new Promise(res=>{for(const k in H.mem)delete H.mem[k];const db=H.db();if(!db)return res();try{const t=db.transaction('kv','readwrite');t.objectStore('kv').clear();t.oncomplete=res;t.onerror=res}catch(e){res()}});
const plain=v=>v!=null&&!(v instanceof Blob)&&!(v instanceof ArrayBuffer)&&!ArrayBuffer.isView(v);

/* ---------- change tracking (called from lawh's put/delete) ---------- */
function mark(k,del){if(silent||!(auth||LS('lawh.owner'))||SKIP.test(String(k)))return;dirty[k]={t:Date.now(),del:del?1:0};saveDirty();clearTimeout(pushT);pushT=setTimeout(()=>push(),2500);paint()}

/* ---------- v71: دمج ثلاثي بدل «آخر كتابة تكسب» ----------
   حين يعدّل جهاز دون اتصال ويعدّل جهاز آخر الفصل نفسه، كان الرفع يستبدل نسخة السحابة كاملة فتضيع تعديلات الجهاز الآخر.
   الآن قبل الرفع: إن تغيّرت نسخة السحابة منذ آخر مزامنة، تُدمج (الأساس، المحلي، السحابي):
   الكائنات مفتاحًا بمفتاح، والقوائم ذات المعرّف (الطلاب، التقييمات…) عنصرًا بعنصر، وقوائم القيم (الغائبون…) كمجموعات،
   وعند تعارض القيمة نفسها يكسب الجهاز الحالي. */
const isO=v=>v!==null&&typeof v==='object'&&!Array.isArray(v);
const J=v=>JSON.stringify(v);
const eq=(a,b)=>a===b||J(a)===J(b);
const idArr=a=>a.every(x=>isO(x)&&x.id!=null);
const prim=a=>a.every(x=>x===null||typeof x!=='object');
const uniq=a=>new Set(a.map(J)).size===a.length;
function m3(b,l,r){
 if(eq(l,r)||eq(r,b))return l;
 if(eq(l,b))return r;
 if(isO(l)&&isO(r)){const B=isO(b)?b:{},o={};
  for(const k of new Set([...Object.keys(l),...Object.keys(r)])){
   if(k in l&&k in r)o[k]=m3(B[k],l[k],r[k]);
   else if(k in l){if(!(k in B)||!eq(B[k],l[k]))o[k]=l[k]} // حُذف في السحابة ولم يتغيّر هنا ← يُحذف
   else if(!(k in B)||!eq(B[k],r[k]))o[k]=r[k]}             // أُضيف أو عُدّل في السحابة ← يُضاف
  return o}
 if(Array.isArray(l)&&Array.isArray(r)){const ba=Array.isArray(b)?b:[];
  if(l.length+r.length&&idArr(l)&&idArr(r)&&idArr(ba)){
   const key=x=>String(x.id),bm=new Map(ba.map(x=>[key(x),x])),lm=new Map(l.map(x=>[key(x),x])),rm=new Map(r.map(x=>[key(x),x])),out=[];
   for(const i of [...lm.keys(),...[...rm.keys()].filter(i=>!lm.has(i))]){const x=lm.get(i),y=rm.get(i),z=bm.get(i);
    if(x&&y)out.push(m3(z,x,y));else if(x){if(!z||!eq(z,x))out.push(x)}else if(!z||!eq(z,y))out.push(y)}
   return out}
  if(prim(l)&&prim(r)&&prim(ba)&&uniq(l)&&uniq(r)&&uniq(ba)){
   const S=a=>new Set(a.map(J)),bs=S(ba),ls=S(l),rs=S(r),out=[],done=new Set();
   for(const x of [...l,...r]){const k=J(x);if(done.has(k))continue;done.add(k);
    if((ls.has(k)&&rs.has(k))||(ls.has(k)&&!bs.has(k))||(rs.has(k)&&!bs.has(k)))out.push(x)}
   return out}}
 return l}
// القيمة الحالية للمفتاح: الحالة والسجل من الذاكرة الحية للتطبيق إن كانت محمّلة
async function cur(k){if(k==='state'&&H.S&&H.S())return H.S();if(k==='log'&&H.L&&H.L())return H.L();return k in H.mem?H.mem[k]:H.get(k)}
// كتابة نتيجة الدمج محليًا، وتحديث كائنات التطبيق الحية في مكانها حتى لا يمحوها الحفظ التالي
function apply(k,v){
 if(k==='state'&&H.S&&H.S()&&isO(v)){const S=H.S();for(const x of Object.keys(S))if(!(x in v))delete S[x];Object.assign(S,v);rawPut(k,S);return}
 if(k==='log'&&H.L&&H.L()&&Array.isArray(v)){const L=H.L();L.splice(0,L.length,...v);rawPut(k,L);return}
 rawPut(k,v)}
const inList=ks=>'('+ks.map(k=>'"'+String(k).replace(/\\/g,'\\\\').replace(/"/g,'\\"')+'"').join(',')+')';
let merged=0; // عدد المفاتيح التي دُمجت مع تعديلات جهاز آخر (لإعادة رسم الواجهة)

/* ---------- push / pull ---------- */
async function push(){
 if(!H||!auth||!online()||!ndirty())return;
 if(busy)return busy.then(()=>push());
 busy=(async()=>{status='sync';paint();
  try{const keys=Object.keys(dirty),snap={...dirty},rows=[],dels=[],live=keys.filter(k=>!snap[k].del),remote={};
   // 1) هل تغيّرت نسخة السحابة لهذه المفاتيح منذ آخر مزامنة؟ (نطلب التاريخ فقط، والبيانات لما تغيّر)
   for(let i=0;i<live.length;i+=50){const part=live.slice(i,i+50);
    const vs=await api('/rest/v1/lawh_docs?select=key,updated_at,device&key=in.'+encodeURIComponent(inList(part)))||[];
    const stale=vs.filter(r=>r.updated_at!==seen[r.key]&&r.device!==dev).map(r=>r.key);
    if(stale.length)for(const r of await api('/rest/v1/lawh_docs?select=key,data,updated_at&key=in.'+encodeURIComponent(inList(stale)))||[])remote[r.key]=r}
   // 2) القيمة المرفوعة = المحلي، أو دمجه مع السحابة إن تغيّرت
   for(const k of keys){if(snap[k].del){dels.push(k);continue}let v=await cur(k);if(v===undefined){dels.push(k);continue}if(!plain(v)){delete dirty[k];continue}
    const R=remote[k];if(R&&plain(R.data)){const m=m3(await H.get(BASE+k),v,R.data);if(!eq(m,v)){apply(k,m);v=m;merged++}}
    rows.push({user_id:auth.user.id,key:k,data:v,device:dev})}
   let batch=[],size=0;const flush=async()=>{if(!batch.length)return;
    const back=await api('/rest/v1/lawh_docs?on_conflict=user_id,key&select=key,updated_at',{method:'POST',headers:{Prefer:'resolution=merge-duplicates,return=representation'},body:JSON.stringify(batch)});
    for(const r of back||[])seen[r.key]=r.updated_at;for(const r of batch)rawPut(BASE+r.key,JSON.parse(JSON.stringify(r.data)));saveSeen();batch=[];size=0};
   for(const r of rows){const s=JSON.stringify(r.data).length;if(size+s>3e6)await flush();batch.push(r);size+=s}await flush();
   for(const k of dels){await api('/rest/v1/lawh_docs?key=eq.'+encodeURIComponent(k),{method:'DELETE',headers:{Prefer:'return=minimal'}});rawDel(BASE+k);delete seen[k]}saveSeen();
   for(const k of keys)if(dirty[k]&&dirty[k].t===snap[k].t)delete dirty[k];saveDirty();
   LSs('lawh.lastPush',Date.now());status='ok';lastErr=''}
  catch(e){status=e.message==='signed_out'||status==='expired'?'expired':'err';lastErr=e.message}
  finally{busy=null;paint()}})();
 return busy}
async function pull(){
 if(!H||!auth||!online())return [];
 const since=LS('lawh.since')||'1970-01-01T00:00:00Z',changed=[];let max=since,off=0;
 for(;;){const rows=await api('/rest/v1/lawh_docs?select=key,data,updated_at,device&updated_at=gt.'+encodeURIComponent(since)+'&order=updated_at.asc&limit=200&offset='+off);
  for(const r of rows||[]){if(r.updated_at>max)max=r.updated_at;
   if(dirty[r.key])continue; // تعديل محلي لم يُرفع بعد: يُدمج مع هذه النسخة عند الرفع، ولا تُستبدل به
   seen[r.key]=r.updated_at;if(r.device===dev)continue;apply(r.key,r.data);rawPut(BASE+r.key,JSON.parse(JSON.stringify(r.data)));changed.push(r.key)}
  if(!rows||rows.length<200)break;off+=200}
 saveDirty();saveSeen();LSs('lawh.since',max);return changed}
async function remoteCount(){const r=await api('/rest/v1/lawh_docs?select=key&limit=1');return (r||[]).length}

/* ---------- teacher photo from the core (core_my_photo): kept as a small data URL so it shows offline ---------- */
async function fetchPhoto(){
 const p=await rpc('core_my_photo').catch(()=>null);if(!p||!p.path||!p.bucket)return;
 const id=p.bucket+'/'+p.path,cur=LS('lawh.photo');if(cur&&cur.id===id)return;
 const enc=String(p.path).split('/').map(encodeURIComponent).join('/');let url;
 if(p.public)url=CFG.url+'/storage/v1/object/public/'+p.bucket+'/'+enc;
 else{const j=await api('/storage/v1/object/sign/'+p.bucket+'/'+enc,{method:'POST',body:JSON.stringify({expiresIn:600})}).catch(()=>null);if(!j||!j.signedURL)return;url=CFG.url+'/storage/v1'+j.signedURL}
 const r=await fetch(url);if(!r.ok)return;const bm=await createImageBitmap(await r.blob());
 const s=256,cv=document.createElement('canvas');cv.width=cv.height=s;const k=Math.max(s/bm.width,s/bm.height),w=bm.width*k,h=bm.height*k;
 cv.getContext('2d').drawImage(bm,(s-w)/2,(s-h)/2,w,h);LSs('lawh.photo',{id,data:cv.toDataURL('image/jpeg',.85)})}
function applyPhoto(S){const ph=LS('lawh.photo');if(!auth||!ph||!S)return false;S.settings=S.settings||{};const tp=S.settings.teacher=S.settings.teacher||{name:'',spec:'',photo:''};
 if(tp.photoSrc===ph.id)return false;tp.photo=ph.data;tp.photoSrc=ph.id;return true}

/* ---------- classes from the core (teaching assignments) ---------- */
async function fetchClasses(){
 const rows=await rpc('lawh_my_classes');const by={},subj=new Set();
 for(const r of rows||[]){subj.add(r.subject_code);const k=r.section_id+'_'+r.subject_code;
  const c=by[k]=by[k]||{id:'n_'+k,section_id:r.section_id,subject_code:r.subject_code,subject:r.subject,grade:r.grade||'',section:r.section,students:[]};
  if(r.student_id)c.students.push({id:r.student_id,name:r.full_name,no:r.student_no||''})}
 const list=Object.values(by);for(const c of list)c.name=(c.grade?c.grade+'/':'')+c.section+(subj.size>1?' · '+c.subject:'');
 LSs('lawh.classes',{at:Date.now(),list});return list}
function merge(S){
 const ph=applyPhoto(S);
 const pack=LS('lawh.classes');if(!auth||!pack||!S||!S.classes)return ph;
 const list=pack.list,ids=new Set(list.map(c=>c.id));let ch=false;
 // الفصول من إسناد النواة فقط: يُحذف أي فصل آخر على الجهاز (فصل جديد، تجريبي، أو لمعلم آخر)
 const keep=S.classes.filter(c=>ids.has(c.id));if(keep.length!==S.classes.length)ch=true;
 for(const n of list){let c=keep.find(x=>x.id===n.id);
  if(!c){c={id:n.id,name:n.name,students:[],plan:{}};keep.push(c);ch=true}
  const old=new Map((c.students||[]).map(s=>[s.id,s]));
  const st=n.students.map(s=>({...(old.get(s.id)||{}),id:s.id,name:s.name,...(s.no?{no:s.no}:{})}));
  if(JSON.stringify(st)!==JSON.stringify(c.students)||c.name!==n.name){ch=true;c.students=st;c.name=n.name}
  c.core={section_id:n.section_id,subject_code:n.subject_code,subject:n.subject};if(c.subject!==n.subject){c.subject=n.subject;ch=true}}
 if(!keep.length){S.classes=[];S.cur=S.cur||{};if(S.cur.classId!=null){S.cur.classId=null;ch=true}return ch||ph} // لا إسناد: لا فصول
 S.settings=S.settings||{};const tp=S.settings.teacher=S.settings.teacher||{name:'',spec:'',photo:''};
 if(me&&me.full_name&&!tp.name){tp.name=me.full_name.split(' ').slice(0,2).join(' ');ch=true}
 if(!tp.spec){const sj=[...new Set(list.map(c=>c.subject))].join('، ');if(sj){tp.spec=sj;ch=true}}
 S.classes=keep;if(!S.classes.some(c=>c.id===S.cur?.classId)){S.cur=S.cur||{};S.cur.classId=S.classes[0].id}
 return ch||ph}

/* ---------- login screen ---------- */
const CSS=`#lc{position:fixed;inset:0;z-index:99999;background:#f6f7f5;display:flex;align-items:center;justify-content:center;font-family:"IBM Plex Sans Arabic",system-ui,sans-serif;direction:rtl;color:#111}
#lc .card{width:min(420px,92vw);background:#fff;border-radius:22px;padding:30px 28px;box-shadow:0 20px 50px -24px rgba(0,0,0,.25)}
#lc h1{font-family:"Aref Ruqaa",serif;font-size:44px;margin:0;color:#0f5a43;text-align:center}
#lc p{margin:6px 0 20px;text-align:center;color:#555;font-size:15px}
#lc label{display:block;font-size:14px;margin:12px 0 6px;color:#333}
#lc input{width:100%;box-sizing:border-box;font:inherit;font-size:17px;padding:12px 14px;border:1.5px solid #dfe3df;border-radius:12px;background:#fbfcfb}
#lc input:focus{outline:none;border-color:#0f5a43}
#lc .go{width:100%;margin-top:18px;padding:13px;border:0;border-radius:12px;background:#0f5a43;color:#fff;font:inherit;font-size:17px;font-weight:700;cursor:pointer}
#lc .go[disabled]{opacity:.6}
#lc .err{color:#c0392b;font-size:14px;min-height:20px;margin-top:10px;text-align:center}
#lc .alt{display:block;margin:14px auto 0;background:none;border:0;color:#666;font:inherit;font-size:14px;text-decoration:underline;cursor:pointer}
#lc .q{display:flex;gap:10px;margin-top:16px}#lc .q button{flex:1}
.lcbox{border:1px solid #e3e7e3;border-radius:14px;padding:12px 14px;margin-bottom:12px;text-align:start}.lcbox .row{display:flex;flex-wrap:wrap;gap:8px}
.lcbox .lcst{font-size:13px;color:#555;margin:4px 0 10px}.lcbox .lcst.bad{color:#c0392b}`;
function overlay(html){let o=document.getElementById('lc');if(!o){const s=document.createElement('style');s.textContent=CSS;document.head.append(s);o=document.createElement('div');o.id='lc';document.body.append(o)}o.innerHTML=`<div class="card"><h1>لَوح</h1>${html}</div>`;o.hidden=false;return o}
const closeOverlay=()=>{const o=document.getElementById('lc');if(o)o.remove()};
function askChoice(msg,a,b){return new Promise(res=>{const o=overlay(`<p>${msg}</p><div class="q"><button class="go" data-a>${a}</button><button class="go" data-b style="background:#e9ece9;color:#111">${b}</button></div>`);o.querySelector('[data-a]').onclick=()=>res(true);o.querySelector('[data-b]').onclick=()=>res(false)})}
function loginForm(canSkip){return new Promise(res=>{
 const o=overlay(`<p>ادخل بحساب النواة الرقمية لتظهر فصولك وتُحفظ بياناتك في السحابة.</p>
  <form autocomplete="on"><label>البريد أو المعرّف</label><input name="u" dir="ltr" autocomplete="username" autocapitalize="none" required>
  <label>كلمة المرور</label><input name="p" type="password" dir="ltr" autocomplete="current-password" required>
  <button class="go">دخول</button><div class="err"></div></form>
  ${canSkip?'<button class="alt" data-skip>المتابعة دون حساب (البيانات على هذا الجهاز فقط)</button>':''}`);
 const f=o.querySelector('form'),er=o.querySelector('.err'),bt=f.querySelector('.go');
 f.onsubmit=async e=>{e.preventDefault();er.textContent='';
  if(!online()){er.textContent='لا يوجد اتصال بالإنترنت. الدخول أول مرة يحتاج اتصالًا.';return}
  let u=f.u.value.trim().toLowerCase();if(!u.includes('@'))u+='@'+CFG.domain;bt.disabled=true;bt.textContent='جارٍ الدخول…';
  try{await authReq('password',{email:u,password:f.p.value});res(true)}
  catch(x){er.textContent=x.status===400?'البريد أو المعرّف أو كلمة المرور غير صحيحة.':'تعذّر الاتصال بالنواة. حاول مرة أخرى.';bt.disabled=false;bt.textContent='دخول'}};
 const sk=o.querySelector('[data-skip]');if(sk)sk.onclick=()=>{if(!LS('lawh.owner'))LSs('lawh.local',1);res(false)};
 setTimeout(()=>f.u.focus(),50)})}

/* ---------- after sign-in: who am I, adopt or replace local data ---------- */
async function afterLogin(){
 overlay('<p>جارٍ تجهيز فصولك…</p>');
 const r=await rpc('lawh_me').catch(()=>null);me=(r&&r[0])||{full_name:auth.user.email};LSs('lawh.me',me);
 const owner=LS('lawh.owner');
 if(owner&&owner!==auth.user.id){await clearAll();dirty={};saveDirty();seen={};saveSeen();LSs('lawh.since',null)} // جهاز لمعلم آخر
 else if(!owner){
  const st=await H.get('state'),hasLocal=st&&st.classes&&st.classes.some(c=>!c.sample),hasRemote=await remoteCount();
  if(hasLocal&&!hasRemote){for(const k of await allKeys())if(!SKIP.test(k))dirty[k]={t:Date.now(),del:0};saveDirty()}
  else if(hasLocal&&hasRemote){const up=await askChoice('على هذا الجهاز بيانات سابقة، ولحسابك بيانات محفوظة في السحابة. أيّهما تعتمد؟','بيانات السحابة','بيانات هذا الجهاز');
   if(up){await clearAll();dirty={};saveDirty();seen={};saveSeen()}else{for(const k of await allKeys())if(!SKIP.test(k))dirty[k]={t:Date.now(),del:0};saveDirty()}}
  else if(hasRemote){await clearAll();seen={};saveSeen()}}
 LSs('lawh.owner',auth.user.id);LSs('lawh.local',null);
 await push();await pull();await fetchClasses().catch(()=>{});await fetchPhoto().catch(()=>{})}

/* ---------- boot: runs inside lawh's start(), after openDB() and before state is read ---------- */
async function boot(host){H=host;
 if(!auth&&!LS('lawh.local')&&(online()||!LS('lawh.owner'))){if(await loginForm(true))await afterLogin().catch(e=>{lastErr=e.message})}
 else if(auth&&online()){
  const t=new Promise(r=>setTimeout(r,8000));
  await Promise.race([t,(async()=>{try{await push();await pull();await fetchClasses();await fetchPhoto().catch(()=>{})}catch(e){lastErr=e.message;status=status==='expired'?status:'err'}})()])}
 closeOverlay();hookUI();setTimeout(syncBooks,1500)}

/* ---------- live sync while open ---------- */
// السحب يحدث عند الفتح، وعند العودة للتطبيق، وعند الطلب؛ وإن تغيّرت بيانات الصف من جهاز آخر يُعاد تحميل لوح ليعرضها.
async function syncNow(manual,soft){
 if(!auth){if(manual)signIn();return}
 if(!online()){if(manual)H.toast('لا يوجد اتصال. ستُرفع التغييرات تلقائيًا عند الاتصال');return}
 await push();let ch=[];try{ch=await pull();if(manual){await fetchClasses();await fetchPhoto().catch(()=>{})}}catch(e){status='err';lastErr=e.message}
 // البيانات الجديدة تُكتب في كائنات التطبيق الحية؛ وإعادة التحميل لعرضها تكون عند العودة للتطبيق أو بالطلب، لا في منتصف الحصة (soft)
 let reload=!soft&&(ch.includes('state')||ch.includes('log')||merged>0);merged=0;
 try{if(manual&&!reload&&merge(H.S())){H.saveS();reload=true}}catch(e){}
 syncBooks();
 if(reload){if(manual)H.toast('تحدّثت البيانات');setTimeout(()=>location.reload(),manual?700:0)}
 else if(manual)H.toast(status==='ok'?'تمت المزامنة':'تعذّرت المزامنة');paint()}
// v71: عند عودة الاتصال تُرفع التغييرات وتُسحب تغييرات الأجهزة الأخرى تلقائيًا، دون أي ضغطة
addEventListener('online',()=>{H&&setTimeout(()=>syncNow(false,true),1500)});
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden')push();else syncNow(false)});
// احتياط: بعض الأجهزة لا تُطلق حدث «online»، فنحاول كل ٣٠ ثانية إن وُجد ما ينتظر الرفع أو فشلت المزامنة الأخيرة
setInterval(()=>{if(H&&auth&&online()&&(ndirty()||status==='err'))syncNow(false,true)},30000);

/* ---------- account box in the backup panel, and status in the footer ---------- */
function stText(){
 if(!auth)return LS('lawh.owner')?'انتهت الجلسة. ادخل مرة أخرى لاستئناف المزامنة.':'البيانات محفوظة على هذا الجهاز فقط.';
 const n=ndirty();if(!online())return n?`دون اتصال: ${n} تغيير بانتظار الرفع.`:'دون اتصال. ستُرفع التغييرات عند الاتصال.';
 if(status==='sync')return 'جارٍ المزامنة…';if(status==='err')return 'تعذّرت المزامنة الأخيرة، وستُعاد تلقائيًا.';
 if(n)return `${n} تغيير بانتظار الرفع.`;const t=LS('lawh.lastPush');return 'محفوظ في السحابة'+(t?' · آخر رفع '+new Date(t).toLocaleTimeString('ar-SA-u-nu-latn',{hour:'numeric',minute:'2-digit'}):'')+'.'}
function box(){return auth?`<div class="lcbox"><b>${E(me&&me.full_name||auth.user.email)}</b><div class="lcst ${status==='err'?'bad':''}" data-lcst>${stText()}</div><div class="row" style="margin:0"><button class="btn sm pri" data-lc-sync>مزامنة الآن</button><button class="btn sm" data-lc-cls>تحديث الفصول من النواة</button><button class="btn sm ghost" data-lc-out>تسجيل الخروج</button></div></div>`
 :`<div class="lcbox"><b>الحساب</b><div class="lcst" data-lcst>${stText()}</div><button class="btn sm pri" data-lc-in>الدخول بحساب النواة</button></div>`}
function paint(){for(const e of document.querySelectorAll('[data-lcst]')){e.textContent=stText();e.classList.toggle('bad',status==='err'||(!auth&&!!LS('lawh.owner')))}
 for(const e of document.querySelectorAll('[data-lcfm]'))e.textContent=auth?(ndirty()||!online()?'بانتظار الرفع':'محفوظ في السحابة'):'محفوظ على هذا الجهاز'}
let hooked=false;
function hookUI(){if(hooked)return;hooked=true;
 H.wrapBox(bb=>function(){return box()+bb.apply(this,arguments)});
 H.wrapFbar(fb=>function(){return fb.apply(this,arguments).replace('محفوظ على هذا الجهاز','<span data-lcfm>'+(auth?(ndirty()?'بانتظار الرفع':'محفوظ في السحابة'):'محفوظ على هذا الجهاز')+'</span>')});
 document.addEventListener('click',e=>{if(e.target.closest('[data-hset]'))setTimeout(()=>{const c=document.querySelector('#hset .hsc');if(c&&!c.querySelector('.lcbox'))c.querySelector('h3').insertAdjacentHTML('afterend',box())},0)},true);
 document.addEventListener('click',async e=>{const b=e.target.closest('[data-lc-sync],[data-lc-out],[data-lc-in],[data-lc-cls]');if(!b)return;e.stopPropagation();const hs=document.getElementById('hset');if(hs)hs.hidden=true;
  if('lcSync' in b.dataset||'lcCls' in b.dataset)return syncNow(true);
  if('lcIn' in b.dataset)return signIn();
  if('lcOut' in b.dataset)return signOut()},true)}
async function signIn(){if(await loginForm(true)){await afterLogin().catch(e=>lastErr=e.message);closeOverlay();location.reload()}else closeOverlay()}
async function signOut(){
 if(ndirty()){if(!online())return H.toast('اتصل بالإنترنت أولًا لرفع تغييراتك قبل الخروج');await push();if(ndirty())return H.toast('تعذّر رفع التغييرات. حاول مرة أخرى')}
 if(!await askChoice('سيُمسح ما على هذا الجهاز من بياناتك، ويبقى محفوظًا في حسابك على النواة.','تسجيل الخروج','إلغاء')){closeOverlay();return}
 try{await api('/auth/v1/logout',{method:'POST'})}catch(e){}
 await clearAll();for(const k of ['lawh.auth','lawh.me','lawh.owner','lawh.dirty','lawh.seen','lawh.since','lawh.classes','lawh.lastPush','lawh.local','lawh.photo'])LSs(k,null);location.reload()}

/* ---------- v92: ملفات الكتب في السحابة ----------
   ملف الكتاب (PDF) كان يبقى على الجهاز الذي رُفع منه، ولا ينتقل إلا اسمه وفهرسه.
   الآن يُرفع إلى مخزن المعلم الخاص في Supabase (lawh-books/<المعلم>/<الكتاب>.pdf) ويُعلَّم الكتاب cloud92،
   وأي جهاز آخر لا يجد الملف عنده ينزّله تلقائيًا ويحفظه ليعمل دون إنترنت. الحذف من جهاز يحذفه من السحابة. */
const BKT='lawh-books';
const bkPath=id=>BKT+'/'+auth.user.id+'/'+encodeURIComponent(id)+'.pdf';
async function sto(path,opt={}){const t=await token();return fetch(CFG.url+'/storage/v1/object/'+path,{...opt,headers:{apikey:CFG.key,Authorization:'Bearer '+t,...(opt.headers||{})}})}
const bkSeen=()=>LS('lawh.bk92')||[];
let bkBusy=null;const bkGet={},have=new Set();
const CAP=500*1048576; // حد مجموع كتب المعلم في السحابة: ٥٠٠ ميجابايت
async function bookFile(id){ // تنزيل ملف كتاب واحد من السحابة (يُستدعى أيضًا حين يُفتح كتاب لا ملف له هنا)
 if(!auth||!online())return null;
 return bkGet[id]=bkGet[id]||(async()=>{try{const r=await sto('authenticated/'+bkPath(id));if(!r.ok)return null;
  const buf=await r.arrayBuffer();if(!buf.byteLength)return null;H.mem['pdf:'+id]=buf;rawPut('pdf:'+id,buf);have.add(id);return buf}catch(e){return null}})().finally(()=>delete bkGet[id])}
function syncBooks(){
 if(!H||!auth||!online())return Promise.resolve();
 return bkBusy=bkBusy||(async()=>{const S=H.S();if(!S)return;const B=S.books||[];let ch=false,big=0,full=0,got=0;
  let used=B.reduce((n,b)=>n+(b.cloud92&&b.sz92||0),0);
  for(const b of B){const k='pdf:'+b.id;if(have.has(b.id)&&b.cloud92)continue;let buf=H.mem[k];if(!buf)try{buf=await H.get(k)}catch(e){}
   if(buf)have.add(b.id);
   if(buf&&!b.cloud92){const sz=buf.byteLength||buf.size||0;if(used+sz>CAP){if(!b.full92){b.full92=1;ch=true;full++}continue}
    try{const r=await sto(bkPath(b.id),{method:'POST',headers:{'Content-Type':'application/pdf','x-upsert':'true'},body:buf});
     if(r.ok){b.cloud92=1;b.sz92=sz;used+=sz;delete b.big92;delete b.full92;ch=true}else if(r.status===413||/size|large/i.test(await r.text().catch(()=>''))){if(!b.big92){b.big92=1;ch=true;big++}}}catch(e){}}
   else if(!buf&&b.cloud92){if(await bookFile(b.id))got++}}
  // حذف ملفات الكتب التي حُذفت من حساب المعلم (من هذا الجهاز أو غيره) — فقط ما رآه هذا الجهاز في السحابة من قبل
  const now=B.filter(b=>b.cloud92).map(b=>b.id),gone=bkSeen().filter(id=>!B.some(b=>b.id===id));
  for(const id of gone)try{await sto(BKT,{method:'DELETE',headers:{'Content-Type':'application/json'},body:JSON.stringify({prefixes:[auth.user.id+'/'+encodeURIComponent(id)+'.pdf']})})}catch(e){}
  LSs('lawh.bk92',now);
  if(ch)H.saveS();
  if(full)H.toast('امتلأت مساحة كتبك في السحابة (٥٠٠ ميجابايت). احذف كتابًا لا تحتاجه ليُرفع الجديد');
  else if(big)H.toast('ملف الكتاب أكبر من 50 ميجابايت فبقي على هذا الجهاز فقط');
  else if(got)H.toast(got>1?'نُزّلت الكتب من حسابك':'نُزّل كتاب من حسابك')})().catch(()=>{}).finally(()=>bkBusy=null)}
// بعد كل مزامنة، وبعد إضافة كتاب أو حذفه (حفظ الحالة)
setInterval(()=>{if(H&&auth&&online()){const S=H.S(),B=(S&&S.books)||[],ids=B.filter(b=>b.cloud92).map(b=>b.id).join();
 const used=B.reduce((n,b)=>n+(b.cloud92&&b.sz92||0),0);
 if(B.some(b=>!b.cloud92&&!b.big92&&(!b.full92||used<CAP-1048576))||ids!==bkSeen().join()||B.some(b=>b.cloud92&&!have.has(b.id)))syncBooks()}},20000);

window.LawhCore={boot,merge,mark,push,pull,syncNow,m3,syncBooks,bookFile,_S:()=>H&&H.S(),_save:()=>H&&H.saveS(),_L:()=>H&&H.L&&H.L(),_saveL:()=>H&&H.L&&H.put('log',H.L()),get signedIn(){return !!auth},get me(){return me}};
})();
