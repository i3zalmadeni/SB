/* ---------- v50: resources on the board (board, textbook, files, browser) + «مكتبتي» ---------- */
const SV50={
 board:'<rect x="3" y="4" width="18" height="13" rx="2.5"/><path d="M8.5 21h7M12 17v4"/>',
 book:'<path d="M12 6.5C10 5 7.5 4.5 4 4.8v13.4c3.5-.3 6 .2 8 1.8 2-1.6 4.5-2.1 8-1.8V4.8c-3.5-.3-6 .2-8 1.7z"/><path d="M12 6.5V20"/>',
 pdf:'<path d="M14 3H7.5A2.5 2.5 0 0 0 5 5.5v13A2.5 2.5 0 0 0 7.5 21h9a2.5 2.5 0 0 0 2.5-2.5V8z"/><path d="M14 3v5h5M9 13h6M9 16.5h4"/>',
 deck:'<rect x="3" y="3.5" width="18" height="12" rx="2"/><path d="M12 15.5V20M8.5 20.5h7M10.5 7.5l3.5 2-3.5 2z"/>',
 img:'<rect x="3" y="4" width="18" height="16" rx="2.5"/><circle cx="9" cy="9.5" r="1.8"/><path d="M21 15.5l-5-5L6 20"/>',
 media:'<rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="M10.2 9.2l4.6 2.8-4.6 2.8z"/>',
 web:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.4 2.6 3.6 5.6 3.6 9s-1.2 6.4-3.6 9c-2.4-2.6-3.6-5.6-3.6-9S9.6 5.6 12 3z"/>',
 lib:'<path d="M3 7.5A2.5 2.5 0 0 1 5.5 5H9l2 2.2h7.5A2.5 2.5 0 0 1 21 9.7v7.8a2.5 2.5 0 0 1-2.5 2.5h-13A2.5 2.5 0 0 1 3 17.5z"/>',
 up:'<path d="M12 15.5V4M7.5 8.5L12 4l4.5 4.5M4 15v3.5A2.5 2.5 0 0 0 6.5 21h11a2.5 2.5 0 0 0 2.5-2.5V15"/>',
 link:'<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>',
 x:'<path d="M6.5 6.5l11 11M17.5 6.5l-11 11"/>',
 nx:'<path d="M14.5 6l-6 6 6 6"/>',pv:'<path d="M9.5 6l6 6-6 6"/>',
 rl:'<path d="M20 12a8 8 0 1 1-2.4-5.7"/><path d="M20 4v5h-5"/>',
 out:'<path d="M14 4h6v6M20 4l-9 9"/><path d="M18 14v4.5a1.5 1.5 0 0 1-1.5 1.5h-11A1.5 1.5 0 0 1 4 18.5v-11A1.5 1.5 0 0 1 5.5 6H10"/>',
 star:'<path d="M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.9l-5.2 2.7 1-5.8L3.5 9.7l5.9-.9z"/>',
 dots:'<circle cx="6" cy="12" r="1.2"/><circle cx="12" cy="12" r="1.2"/><circle cx="18" cy="12" r="1.2"/>',
 search:'<circle cx="11" cy="11" r="6.5"/><path d="M20 20l-4.2-4.2"/>',
 home:'<path d="M4 11l8-7 8 7M6 9.5V20h12V9.5"/>',
 shield:'<path d="M12 3l7 3v5.5c0 4.5-3 8-7 9.5-4-1.5-7-5-7-9.5V6z"/><path d="M9 12l2 2 4-4"/>'
};
const sv50=(k,w)=>`<svg viewBox="0 0 24 24" width="${w||18}" height="${w||18}" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${SV50[k]}</svg>`;
const TC50={board:'#2F62F5',book:'#0E9CC4',pdf:'#4A5578',deck:'#7C5CF2',img:'#16A06E',slides:'#7C5CF2',media:'#E14B4F',web:'#1F47C9',link:'#1F47C9'};
const TI50={board:'board',book:'book',pdf:'pdf',deck:'deck',img:'img',slides:'deck',media:'media',web:'web',link:'link'};
const TN50={pdf:'مستند PDF',deck:'عرض تقديمي',img:'صورة',slides:'عرض صور',media:'فيديو أو صوت',link:'رابط',book:'كتاب'};
const short50=(s,n)=>{s=String(s||'');n=n||16;return s.length>n?s.slice(0,n-1)+'…':s};
const size50=b=>!b?'':b>1048576?(b/1048576).toFixed(b>10485760?0:1)+' م.ب':Math.max(1,Math.round(b/1024))+' ك.ب';
const date50=t=>{try{return new Date(t).toLocaleDateString('ar-SA-u-nu-latn-ca-gregory',{day:'numeric',month:'short'})}catch(_){return''}};
const norm50=s=>String(s||'').toLowerCase().replace(/[أإآ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي').replace(/[ًٌٍَُِّْـ]/g,'');
/* storage that does not keep big files in memory */
const putD50=(k,v)=>new Promise(res=>{if(!db){mem[k]=v;return res()}try{const t=db.transaction('kv','readwrite');t.objectStore('kv').put(v,k);t.oncomplete=()=>res();t.onerror=()=>res();t.onabort=()=>res()}catch(e){mem[k]=v;res()}});
const delD50=k=>{delete mem[k];if(!db)return;try{db.transaction('kv','readwrite').objectStore('kv').delete(k)}catch(e){}};
let persist50=false;function askPersist50(){if(persist50)return;persist50=true;try{navigator.storage&&navigator.storage.persist&&navigator.storage.persist().catch(()=>{})}catch(_){}}
const LIB50=()=>(S.lib50=S.lib50||[]);
const FOLD50=()=>(S.lib50f=S.lib50f||[]);

/* ---------- resource tabs ---------- */
let RS50={list:[],cur:'main'};
const rsK50=()=>'rs50:'+bkey();
const rKey50=id=>id==='main'?bkey():bkey()+'|'+id;
const hasBook50=()=>!FREE31&&!!bk45(lsn());
function rOf50(id){if(id==='main')return{id:'main',t:'board',name:'اللوح'};if(id==='book'){const bk=FREE31?null:bk45(lsn());return{id:'book',t:'book',name:'الكتاب',ref:bk&&bk.id}}return RS50.list.find(r=>r.id===id)}
function saveRS50(){try{put(rsK50(),{list:RS50.list,cur:RS50.cur})}catch(_){}}
function ser50(b){return{pages:b.pages.map(p=>{const o={items:p.items.map(clean),ox:p.ox||0,oy:p.oy||0};for(const f of PF31)if(p[f]!=null)o[f]=p[f];return o}),cur:b.cur,bg:b.bg,bgImg:b.bgImg||null}}
function flush50(){if(!board||!board._k)return;clearTimeout(st);try{commitText();clearSel()}catch(_){}const d=ser50(board);put(board._k,d);try{arch31(board._k,d)}catch(_){}}
function nOf50(id){const b=(S.books||[]).find(x=>x.id===id)||LIB50().find(x=>x.id===id);return b?b.n||1:1}
function ensTab50(o){let r=RS50.list.find(x=>x.t===o.t&&x.ref===o.ref&&(o.t!=='web'));if(o.t==='web')r=RS50.list.find(x=>x.t==='web');
 if(!r){r=Object.assign({id:o.t==='web'?'web':'r'+uid()},o);RS50.list.push(r);
  while(RS50.list.length>6){const i=RS50.list.findIndex(x=>x.id!==RS50.cur&&x!==r);if(i<0)break;RS50.list.splice(i,1)}}
 else Object.assign(r,o);saveRS50();return r.id}
async function init50(r){const pg=x=>Object.assign({items:[],ox:0,oy:0},x);
 if(r.t==='book'){const l=lsn(),bk=bk45(l);if(!bk)return null;const rg=lessonRange(l),off=bk.off||0;let a=rg?rg[0]+off:1,b=rg?rg[1]+off:a;a=Math.max(1,Math.min(bk.n,a));b=Math.max(a,Math.min(bk.n,b,a+19));const P=[];for(let p=a;p<=b;p++)P.push(pg({pdf:{id:bk.id,p}}));return{pages:P,cur:0,bg:'plain'}}
 if(r.t==='pdf'||r.t==='deck'){const n=nOf50(r.ref),P=[];for(let p=1;p<=Math.min(n,60);p++)P.push(pg({pdf:{id:r.ref,p}}));return{pages:P,cur:0,bg:'plain'}}
 if(r.t==='img'){const v=await get('lf50:'+r.ref);if(!v)return null;return{pages:[pg({bgI:v})],cur:0,bg:'plain'}}
 if(r.t==='slides'){const v=await get('lf50:'+r.ref);if(!v||!v.length)return null;return{pages:v.map(u=>pg({bgI:u})),cur:0,bg:'plain'}}
 return null}
async function sw50(id){const r=rOf50(id);if(!r||!board)return false;
 if(id==='book'&&!r.ref){toast('أضف كتاب الفصل من «بيانات الفصل» ليُفتح هنا');try{openCP44(cls().id,{board:true,keep:1});formMeta44(cls())}catch(_){}return false}
 if(r.t==='web'||r.t==='media'){if(RS50.cur!==id){try{flush50()}catch(_){}}RS50.cur=id;saveRS50();await showPane50(r);renderRs50();return true}
 hidePane50();
 if(board._k===rKey50(id)){RS50.cur=id;saveRS50();renderRs50();renderPages();return true}
 flush50();let b=await get(rKey50(id));
 if(!b||!b.pages||!b.pages.length){b=await init50(r);if(!b){toast('تعذّر فتح هذا الملف. ربما حُذف من مكتبتي');return false}}
 b=JSON.parse(JSON.stringify(b));b._k=rKey50(id);if(!(b.cur<b.pages.length))b.cur=0;
 board=b;RS50.cur=id;saveRS50();try{$('#pgpop').hidden=true}catch(_){}redraw();renderAll();save();renderRs50();return true}
function close50(id){const i=RS50.list.findIndex(r=>r.id===id);if(i<0)return;const was=RS50.cur===id;RS50.list.splice(i,1);saveRS50();if(was)sw50('main');else renderRs50()}
function renderRs50(){const h=$('#rs50');if(!h)return;const T=[rOf50('main')];if(!FREE31)T.push(rOf50('book'));T.push(...RS50.list);
 h.innerHTML=T.map(r=>{const on=r.id===RS50.cur,cl=r.id!=='main'&&r.id!=='book';return `<button class="rt50${on?' on':''}" data-r50="${r.id}" style="--tc:${TC50[r.t]}" title="${esc(r.name)}" aria-pressed="${on}">${sv50(TI50[r.t],17)}<span>${esc(short50(r.name,r.t==='web'?12:16))}</span>${cl&&on?`<span class="x50" data-x50="${r.id}" role="button" aria-label="إغلاق ${esc(r.name)}">${sv50('x',12)}</span>`:''}</button>`}).join('')
  +`<button class="ad50" data-lib50 aria-label="مكتبتي: افتح ملفًا أو موقعًا" title="مكتبتي">${sv50('lib',17)}<span>مكتبتي</span></button>`;
 const on=h.querySelector('.on');if(on)try{on.scrollIntoView({block:'nearest',inline:'nearest'})}catch(_){}
 document.body.classList.toggle('rs50pdf',!!(board&&page()&&page().pdf&&RS50.cur!=='main'))}
{const RS=document.createElement('div');RS.id='rs50';RS.setAttribute('role','tablist');RS.setAttribute('aria-label','مصادر الحصة');$('#clock').after(RS);
 RS.addEventListener('click',e=>{const x=e.target.closest('[data-x50]');if(x){e.stopPropagation();return close50(x.dataset.x50)}
  if(e.target.closest('[data-lib50]'))return openLib50();const t=e.target.closest('[data-r50]');if(t)sw50(t.dataset.r50)})}
{const _ob=openBoard;openBoard=async function(){const r=await _ob.apply(this,arguments);hidePane50();let s=null;try{s=await get(rsK50())}catch(_){}RS50={list:(s&&s.list)||[],cur:'main'};renderRs50();return r}}

/* ---------- textbook / PDF tabs: page by page, in printed numbering ---------- */
function insP50(id,p){const n=nOf50(id);p=Math.max(1,Math.min(n,p));let i=board.pages.findIndex(x=>x.pdf&&x.pdf.id===id&&x.pdf.p===p);if(i>=0)return i;
 let at=board.pages.findIndex(x=>x.pdf&&x.pdf.id===id&&x.pdf.p>p);if(at<0)at=board.pages.length;board.pages.splice(at,0,{items:[],ox:0,oy:0,pdf:{id,p}});return at}
function goPdf50(id,p){const i=insP50(id,p);goPage(i);save()}
function off50(id){const b=(S.books||[]).find(x=>x.id===id);return b?b.off||0:0}
openPdfPages=function(id,a,b){const bk=FREE31?null:bk45(lsn()),isB=bk&&bk.id===id,meta=(S.books||[]).find(x=>x.id===id)||LIB50().find(x=>x.id===id);
 const tid=isB?'book':ensTab50({t:'pdf',ref:id,name:meta?meta.name:'ملف PDF'});
 sw50(tid).then(ok=>{if(!ok)return;try{$('#sheet').hidden=true}catch(_){}const n=nOf50(id);a=Math.max(1,Math.min(n,a));b=Math.max(a,Math.min(n,b||a,a+19));for(let p=a;p<=b;p++)insP50(id,p);goPdf50(id,a);toast(isB?'الكتاب مفتوح في تبويب مستقل. تنقّل بين صفحاته بالسهمين':'فُتح الملف في تبويب مستقل')})};
{const _rp=renderPages;renderPages=function(){_rp();try{const pg=page();document.body.classList.toggle('rs50pdf',!!(pg&&pg.pdf&&RS50.cur!=='main'));if(!pg||!pg.pdf||RS50.cur==='main')return;
 const id=pg.pdf.id,n=nOf50(id),o=RS50.cur==='book'?off50(id):0,P=$('#pages'),nav=P.querySelector('[data-p=nav]');
 if(nav)nav.innerHTML=`${ic('pages')}<span class="pn50">${RS50.cur==='book'?'ص ':''}${pg.pdf.p-o}</span><small class="pt50">/ ${n-o}</small>`;
 P.insertAdjacentHTML('afterbegin',`<button data-p50="-1" aria-label="الصفحة السابقة" ${pg.pdf.p<=1?'disabled':''}>${sv50('pv',18)}</button>`);
 P.insertAdjacentHTML('beforeend',`<button data-p50="1" aria-label="الصفحة التالية" ${pg.pdf.p>=n?'disabled':''}>${sv50('nx',18)}</button>`)}catch(_){}}}
$('#pages').addEventListener('click',e=>{const b=e.target.closest('[data-p50]');if(!b)return;e.stopPropagation();const pg=page();if(!pg||!pg.pdf)return;goPdf50(pg.pdf.id,pg.pdf.p+(+b.dataset.p50))},true);
{const _rp=renderPgPop;renderPgPop=function(){_rp();try{const pg=page();if(!pg||!pg.pdf||RS50.cur==='main')return;const id=pg.pdf.id,o=RS50.cur==='book'?off50(id):0,n=nOf50(id);
 $('#pgpop').insertAdjacentHTML('afterbegin',`<form class="gp50"><label for="gp50">${RS50.cur==='book'?'اذهب إلى صفحة الكتاب':'اذهب إلى الصفحة'}</label><input id="gp50" inputmode="numeric" value="${pg.pdf.p-o}" aria-label="رقم الصفحة"><span>من ${n-o}</span><button class="btn sm pri">اذهب</button></form>`);
 const f=$('#pgpop .gp50');f.addEventListener('submit',ev=>{ev.preventDefault();const v=+digits(f.querySelector('input').value);if(!v)return;$('#pgpop').hidden=true;goPdf50(id,v+o)})}catch(_){}}}
addEventListener('keydown',e=>{if(!board||$('#veil')&&!$('#veil').hidden)return;if(/INPUT|TEXTAREA|SELECT/.test((document.activeElement||{}).tagName||'')||(document.activeElement||{}).isContentEditable)return;const pg=page();if(!pg||!pg.pdf||RS50.cur==='main')return;
 if(e.key==='ArrowLeft'||e.key==='PageDown'){e.preventDefault();goPdf50(pg.pdf.id,pg.pdf.p+1)}else if(e.key==='ArrowRight'||e.key==='PageUp'){e.preventDefault();goPdf50(pg.pdf.id,pg.pdf.p-1)}});

/* ---------- pane over the board: browser and media ---------- */
const PN50=document.createElement('div');PN50.id='pn50';PN50.hidden=true;$('#ws26').appendChild(PN50);
let MU50=null;
function hidePane50(){if(PN50.hidden)return;const v=PN50.querySelector('video,audio');if(v)try{v.pause()}catch(_){}PN50.hidden=true;PN50.innerHTML='';document.body.classList.remove('pane50');if(MU50){URL.revokeObjectURL(MU50);MU50=null}}
async function showPane50(r){document.body.classList.add('pane50');PN50.hidden=false;if(r.t==='web')return rWeb50(r);
 const it=LIB50().find(x=>x.id===r.ref);PN50.innerHTML=`<div class="md50"><header><b>${esc(r.name)}</b><small>${esc(TN50.media)}</small></header><div class="mv50"><i>جارٍ التحميل…</i></div></div>`;
 const f=await get('lf50:'+r.ref);if(RS50.cur!==r.id)return;const box=PN50.querySelector('.mv50');if(!f){box.innerHTML='<i>تعذّر العثور على الملف. ربما حُذف من مكتبتي.</i>';return}
 if(MU50)URL.revokeObjectURL(MU50);MU50=URL.createObjectURL(f);const au=/^audio/.test((it&&it.mime)||f.type||'');
 box.innerHTML=au?`<div class="au50">${sv50('media',56)}<audio controls src="${MU50}"></audio></div>`:`<video controls playsinline preload="metadata" src="${MU50}"></video>`}
/* the browser */
const SITES50=[['GeoGebra','https://www.geogebra.org/classic','رسم وهندسة تفاعلية'],['PhET','https://phet.colorado.edu/ar/','محاكاة علوم ورياضيات'],['ويكيبيديا','https://ar.wikipedia.org','الموسوعة العربية'],['عين','https://ien.edu.sa','دروس المنهج السعودي'],['مدرستي','https://schools.madrasati.sa','منصة مدرستي'],['يوتيوب','https://www.youtube.com','فيديو بنسخة مخففة']];
function url50(s){s=String(s||'').trim();if(!s)return'';if(/^https?:\/\//i.test(s))return s;if(/^[\w.-]+\.[a-z]{2,}([\/?#].*)?$/i.test(s)&&!/\s/.test(s))return'https://'+s;return'https://www.google.com/search?q='+encodeURIComponent(s)}
function emb50(u){try{const x=new URL(u),h=x.hostname.replace(/^www\.|^m\./,'');let v='';
 if(h==='youtu.be')v=x.pathname.slice(1);else if(/(^|\.)youtube\.com$/.test(h)){if(x.pathname==='/watch')v=x.searchParams.get('v')||'';else{const m=x.pathname.match(/^\/(shorts|embed|live)\/([\w-]+)/);if(m)v=m[2]}}
 if(v&&/^[\w-]{6,}$/.test(v))return{src:'https://www.youtube-nocookie.com/embed/'+v+'?rel=0&modestbranding=1&playsinline=1',yt:1};return{src:u,yt:0}}catch(_){return{src:u,yt:0}}}
let BLK50=false;
document.addEventListener('securitypolicyviolation',e=>{const d=(e.effectiveDirective||e.violatedDirective||'');if(/frame|child|default/.test(d)&&/^https?:/.test(e.blockedURI||'')){BLK50=true;const r=rOf50('web');if(r&&RS50.cur==='web'&&!PN50.hidden)blk50(r)}});
function blk50(r){const v=PN50.querySelector('.vw50');if(!v)return;v.querySelector('iframe')?.remove();const cd=v.querySelector('.bl50');if(cd)cd.hidden=false;const hn=PN50.querySelector('.hn50');if(hn)hn.hidden=true}
function webLinks50(){const L=LIB50().filter(x=>x.k==='link'),lid=FREE31?null:lsn().id;return{les:lid?L.filter(x=>(x.ls||[]).includes(lid)):[],all:L}}
function rWeb50(r){const u=r.url||'',E=u?emb50(u):null,W=webLinks50(),saved=u&&LIB50().some(x=>x.k==='link'&&x.url===u);
 const card=x=>`<a class="lk50" href="${esc(x[1])}" data-go50="${esc(x[1])}"><b>${esc(x[0])}</b><small>${esc(x[2]||x[1].replace(/^https?:\/\/(www\.)?/,'').replace(/\/$/,''))}</small></a>`;
 PN50.innerHTML=`<div class="wb50"><form class="ab50" autocomplete="off">
 <button type="button" class="ib50" data-wh50 aria-label="صفحة البداية" title="صفحة البداية">${sv50('home',18)}</button>
 <button type="button" class="ib50" data-wb50="-1" aria-label="رجوع" ${!(r.hi>0)?'disabled':''}>${sv50('pv',18)}</button>
 <button type="button" class="ib50" data-wb50="1" aria-label="تقدّم" ${!(r.hist&&r.hi<r.hist.length-1)?'disabled':''}>${sv50('nx',18)}</button>
 <button type="button" class="ib50" data-wr50 aria-label="إعادة التحميل" ${u?'':'disabled'}>${sv50('rl',17)}</button>
 <label class="ad50i">${sv50(u?'web':'search',16)}<input id="u50" name="u" type="text" inputmode="url" value="${esc(u)}" placeholder="اكتب عنوان موقع أو كلمة للبحث" aria-label="عنوان الموقع أو البحث"></label>
 <button class="btn pri sm">افتح</button>
 ${u?`<button type="button" class="ib50${saved?' on':''}" data-ws50 aria-label="${saved?'محفوظ في مكتبتي':'احفظ الرابط في مكتبتي'}" title="${saved?'محفوظ في مكتبتي':'احفظ الرابط في مكتبتي'}">${sv50('star',18)}</button><a class="ex50" href="${esc(u)}" target="_blank" rel="noopener">${sv50('out',16)}<span>افتح في Safari</span></a>`:''}
 </form>
 ${u?`<div class="hn50"${BLK50?' hidden':''}>${E.yt?`${sv50('shield',15)} يوتيوب بنسخة التضمين المخففة: بلا اقتراحات جانبية ولا تتبع، وقد تظهر إعلانات في بعض المقاطع.`:'إذا بقيت الصفحة بيضاء فالموقع يمنع عرضه داخل التطبيقات. افتحه في Safari بالزر أعلاه.'}</div>`:''}
 <div class="vw50">${u?`${BLK50?'':`<iframe src="${esc(E.src)}" title="${esc(u)}" referrerpolicy="no-referrer" allow="fullscreen; autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>`}
  <div class="bl50"${BLK50?'':' hidden'}>${sv50('web',44)}<h4>هذه النسخة من لَوح لا تعرض المواقع داخل الصفحة</h4><p>تعمل لَوح الآن داخل عارض Claude، وهو يمنع عرض أي موقع خارجي بداخله. افتح الموقع في Safari، وارجع إلى اللوح بتبديل التطبيقات. وحين تعمل لَوح من نطاقها الخاص ستُفتح هنا المواقع التي تسمح بذلك.</p><div class="row50"><a class="btn pri" href="${esc(u)}" target="_blank" rel="noopener">${sv50('out',16)} افتح في Safari</a>${saved?'':'<button type="button" class="btn" data-ws50>احفظ الرابط في مكتبتي</button>'}</div><small>${esc(u)}</small></div>`
 :`<div class="sp50">${W.les.length?`<h5>روابط هذا الدرس</h5><div class="lg50">${W.les.map(x=>card([x.name,x.url])).join('')}</div>`:''}
  ${W.all.length?`<h5>روابطي</h5><div class="lg50">${W.all.map(x=>card([x.name,x.url])).join('')}</div>`:''}
  <h5>مواقع تعليمية</h5><div class="lg50">${SITES50.map(card).join('')}</div>
  <p class="nt50">${sv50('shield',15)} لا يمكن لصفحة ويب أن تحجب إعلانات موقع آخر. نحجب ما يمكن حجبه: مقاطع يوتيوب تُفتح بنسخة التضمين المخففة. ولتصفح أنظف في Safari استعمل «إظهار القارئ» من قائمة الصفحة بجانب العنوان.</p></div>`}</div></div>`;
 const f=PN50.querySelector('.ab50');f.addEventListener('submit',e=>{e.preventDefault();const v=url50(f.querySelector('input').value);if(v)web50go(v)});
 const fr=PN50.querySelector('iframe');if(fr){fr.addEventListener('load',()=>{fr.dataset.ok=1});setTimeout(()=>{if(BLK50)blk50(r)},600)}}
function web50go(u,nohist){const r=rOf50('web');if(!r)return openWeb50(u);if(!nohist){r.hist=(r.hist||[]).slice(0,(r.hi??-1)+1);r.hist.push(u);r.hi=r.hist.length-1}r.url=u;saveRS50();rWeb50(r);renderRs50()}
function openWeb50(u){const id=ensTab50({t:'web',name:'المتصفح'}),r=rOf50(id);if(u){r.hist=(r.hist||[]).slice(0,(r.hi??-1)+1);r.hist.push(u);r.hi=r.hist.length-1;r.url=u}saveRS50();hideLib50();sw50(id)}
PN50.addEventListener('click',e=>{const r=rOf50('web');if(!r||RS50.cur!=='web')return;
 const g=e.target.closest('[data-go50]');if(g){e.preventDefault();return web50go(g.dataset.go50)}
 if(e.target.closest('[data-wh50]')){r.url='';saveRS50();rWeb50(r);return}
 const b=e.target.closest('[data-wb50]');if(b&&r.hist){r.hi=Math.max(0,Math.min(r.hist.length-1,(r.hi||0)+(+b.dataset.wb50)));r.url=r.hist[r.hi];saveRS50();return rWeb50(r)}
 if(e.target.closest('[data-wr50]'))return rWeb50(r);
 if(e.target.closest('[data-ws50]')){const u=r.url;if(!u)return;if(LIB50().some(x=>x.k==='link'&&x.url===u))return toast('الرابط محفوظ في مكتبتي');let nm=u;try{nm=new URL(u).hostname.replace(/^www\./,'')}catch(_){}LIB50().unshift({id:'l'+uid(),k:'link',name:nm,url:u,at:Date.now(),ls:FREE31?[]:[lsn().id]});saveS();toast('حُفظ الرابط في مكتبتي، ومرتبط بهذا الدرس');rWeb50(r)}});

/* ---------- «مكتبتي» ---------- */
const LB50={flt:'all',q:'',fd:'',op:null,ren:null,help:null,link:false};
const LBX=document.createElement('div');LBX.id='lb50';LBX.hidden=true;LBX.className='ui';document.body.appendChild(LBX);
function openLib50(){LB50.op=null;LB50.ren=null;LBX.hidden=false;rLib50();askPersist50();est50()}
function hideLib50(){LBX.hidden=true}
async function est50(){try{const e=await navigator.storage.estimate();const t=LBX.querySelector('.ft50 .us50');if(t&&e&&e.usage!=null)t.textContent='المساحة المستخدمة على هذا الجهاز: '+size50(e.usage)}catch(_){}}
function items50(){const lid=FREE31?null:lsn().id,bk=(S.books||[]).map(b=>({id:b.id,k:'book',name:b.name,n:b.n,at:0,virt:1}));let L=[...LIB50(),...bk];
 const f=LB50.flt;if(f==='les')L=L.filter(x=>lid&&(x.ls||[]).includes(lid));else if(f==='doc')L=L.filter(x=>x.k==='pdf');else if(f==='deck')L=L.filter(x=>x.k==='deck'||x.k==='slides');else if(f==='img')L=L.filter(x=>x.k==='img');else if(f==='media')L=L.filter(x=>x.k==='media');else if(f==='link')L=L.filter(x=>x.k==='link');else if(f==='book')L=L.filter(x=>x.k==='book');
 if(LB50.fd)L=L.filter(x=>x.f===LB50.fd);if(LB50.q){const q=norm50(LB50.q);L=L.filter(x=>norm50(x.name+' '+(x.url||'')).includes(q))}return L}
function card50(x){const lid=FREE31?null:lsn().id,lk=lid&&(x.ls||[]).includes(lid),op=LB50.op===x.id,meta=[TN50[x.k],x.n>1&&x.k!=='img'?x.n+(x.k==='slides'||x.k==='deck'?' شريحة':' صفحة'):'',size50(x.size),x.at?date50(x.at):''].filter(Boolean).join('، ');
 const th=x.th?`<img src="${x.th}" alt="">`:`<span style="--tc:${TC50[x.k]}">${sv50(TI50[x.k],30)}</span>`;
 return `<article class="cd50${op?' op':''}" style="--tc:${TC50[x.k]}"><button class="o50" data-o50="${x.id}" aria-label="افتح ${esc(x.name)}"><span class="th50">${th}</span><span class="in50">${LB50.ren===x.id?'':`<b>${esc(x.name)}</b>`}<small>${esc(x.k==='link'?(x.url||'').replace(/^https?:\/\/(www\.)?/,''):meta)}</small>${lk?'<em>هذا الدرس</em>':''}</span></button>
 ${LB50.ren===x.id?`<form class="rn50"><input value="${esc(x.name)}" aria-label="الاسم الجديد"><button class="btn sm pri">حفظ</button></form>`:''}
 ${x.virt?'':`<button class="mn50" data-m50="${x.id}" aria-label="خيارات ${esc(x.name)}" aria-expanded="${op}">${sv50('dots',20)}</button>`}
 ${op?`<div class="ac50">${lid?`<button class="btn sm" data-a50="ln" data-id="${x.id}">${lk?'إلغاء الربط بهذا الدرس':'اربطه بهذا الدرس'}</button>`:''}
  <label class="fs50">المجلد<select data-a50="fd" data-id="${x.id}"><option value="">بلا مجلد</option>${FOLD50().map(f=>`<option ${x.f===f?'selected':''}>${esc(f)}</option>`).join('')}</select></label>
  <button class="btn sm" data-a50="rn" data-id="${x.id}">إعادة تسمية</button><button class="btn sm dan" data-a50="del" data-id="${x.id}">حذف</button></div>`:''}</article>`}
function rLib50(){const L=items50(),lid=FREE31?null:lsn().id,nLes=lid?LIB50().filter(x=>(x.ls||[]).includes(lid)).length:0;
 const F=[['all','الكل'],...(lid?[['les','هذا الدرس'+(nLes?' '+nLes:'')]]:[]),['doc','المستندات'],['deck','العروض'],['img','الصور'],['media','فيديو وصوت'],['link','الروابط'],...((S.books||[]).length?[['book','الكتب']]:[])];
 LBX.innerHTML=`<section class="sh50" role="dialog" aria-modal="true" aria-labelledby="lbh50"><header class="hd50"><span class="ic50">${sv50('lib',24)}</span><div><h3 id="lbh50">مكتبتي</h3><p>ملفاتك وروابطك محفوظة على هذا الجهاز، وتفتحها في تبويب مستقل داخل أي حصة.</p></div><button class="cl50" data-c50 aria-label="إغلاق">${sv50('x',20)}</button></header>
 <div class="tg50">
  <label class="tl50" style="--tc:#2F62F5">${sv50('up',26)}<b>رفع ملفات</b><small>PDF، صور، فيديو، صوت</small><input type="file" multiple data-up50="file" accept="application/pdf,.pdf,image/*,video/*,audio/*,.pptx,.ppt,.key,.docx,.doc,.xlsx" hidden></label>
  <label class="tl50" style="--tc:#7C5CF2">${sv50('deck',26)}<b>عرض تقديمي</b><small>ملف PDF أو صور الشرائح</small><input type="file" multiple data-up50="deck" accept="application/pdf,.pdf,image/*,.pptx,.ppt,.key" hidden></label>
  <button class="tl50" data-lk50 style="--tc:#1F47C9">${sv50('link',26)}<b>حفظ رابط</b><small>لموقع أو مقطع تحتاجه</small></button>
  <button class="tl50" data-web50 style="--tc:#0E9CC4">${sv50('web',26)}<b>المتصفح</b><small>افتح موقعًا في تبويب</small></button>
 </div>
 ${LB50.help?`<div class="hp50" role="status"><b>${esc(LB50.help)}</b><p>ملفات PowerPoint وKeynote وWord لا تُعرض داخل المتصفح. صدّرها PDF ثم ارفعها هنا: في Keynote «مشاركة ← تصدير ← PDF»، وفي PowerPoint «ملف ← تصدير ← PDF». تبقى الحركات والانتقالات خارج ملف PDF.</p><button class="btn sm" data-hx50>حسنًا</button></div>`:''}
 ${LB50.link?`<form class="lf50"><label>الرابط<input name="u" inputmode="url" placeholder="https://" required></label><label>الاسم<input name="n" placeholder="مثال: محاكاة الكسور"></label>${lid?'<label class="ck50"><input type="checkbox" name="l" checked> اربطه بهذا الدرس</label>':''}<button class="btn pri sm">حفظ</button><button type="button" class="btn sm" data-lx50>إلغاء</button></form>`:''}
 <div class="fl50"><div class="ch50" role="tablist">${F.map(([k,n])=>`<button role="tab" aria-selected="${LB50.flt===k}" class="${LB50.flt===k?'on':''}" data-f50="${k}">${esc(n)}</button>`).join('')}</div><label class="sr50">${sv50('search',16)}<input type="search" value="${esc(LB50.q)}" placeholder="ابحث في مكتبتي" aria-label="ابحث في مكتبتي" data-q50></label></div>
 <div class="fd50"><span>المجلدات</span><button class="${!LB50.fd?'on':''}" data-d50="">الكل</button>${FOLD50().map(f=>`<button class="${LB50.fd===f?'on':''}" data-d50="${esc(f)}">${sv50('lib',14)} ${esc(f)}</button>`).join('')}<form class="nf50"><input placeholder="مجلد جديد" aria-label="اسم مجلد جديد" maxlength="30"><button class="btn sm" aria-label="أضف المجلد">+</button></form></div>
 <div class="gr50">${L.length?L.map(card50).join(''):`<div class="em50">${sv50('lib',40)}<b>${LB50.q||LB50.flt!=='all'||LB50.fd?'لا ملفات تطابق هذا الاختيار':'مكتبتك فارغة'}</b><p>${LB50.q||LB50.flt!=='all'||LB50.fd?'غيّر البحث أو التصنيف.':'ارفع كتبًا وعروضًا وصورًا ومقاطع، واحفظ روابط مواقعك. كل ما ترفعه يبقى هنا لكل حصصك.'}</p></div>`}</div>
 <footer class="ft50"><span class="us50"></span><span>تُحفظ الملفات في متصفح هذا الآيباد فقط، والمزامنة مع حسابك تأتي مع ربط لَوح بالسحابة.</span></footer></section>`;
 const rn=LBX.querySelector('.rn50 input');if(rn){rn.focus();rn.select()}est50()}
LBX.addEventListener('click',e=>{if(e.target===LBX||e.target.closest('[data-c50]'))return hideLib50();
 const o=e.target.closest('[data-o50]');if(o){if(LB50.ren)return;return open50(o.dataset.o50)}
 const m=e.target.closest('[data-m50]');if(m){LB50.op=LB50.op===m.dataset.m50?null:m.dataset.m50;LB50.ren=null;return rLib50()}
 const f=e.target.closest('[data-f50]');if(f){LB50.flt=f.dataset.f50;LB50.op=null;return rLib50()}
 const d=e.target.closest('[data-d50]');if(d){LB50.fd=d.dataset.d50;return rLib50()}
 if(e.target.closest('[data-lk50]')){LB50.link=!LB50.link;rLib50();const i=LBX.querySelector('.lf50 input');if(i)i.focus();return}
 if(e.target.closest('[data-lx50]')){LB50.link=false;return rLib50()}
 if(e.target.closest('[data-hx50]')){LB50.help=null;return rLib50()}
 if(e.target.closest('[data-web50]'))return openWeb50();
 const a=e.target.closest('button[data-a50]');if(!a)return;const x=LIB50().find(y=>y.id===a.dataset.id);if(!x)return;const lid=lsn().id;
 if(a.dataset.a50==='ln'){x.ls=x.ls||[];x.ls=x.ls.includes(lid)?x.ls.filter(z=>z!==lid):[...x.ls,lid];saveS();return rLib50()}
 if(a.dataset.a50==='rn'){LB50.ren=x.id;return rLib50()}
 if(a.dataset.a50==='del'){if(!a.dataset.sure){a.dataset.sure=1;a.textContent='اضغط مرة أخرى للحذف';return}del50(x)}});
LBX.addEventListener('change',async e=>{const t=e.target;
 if(t.matches('select[data-a50=fd]')){const x=LIB50().find(y=>y.id===t.dataset.id);if(x){x.f=t.value||'';saveS();rLib50()}return}
 if(t.matches('input[data-up50]')&&t.files&&t.files.length){const fl=[...t.files];t.value='';await up50(fl,t.dataset.up50)}});
LBX.addEventListener('input',e=>{if(!e.target.matches('[data-q50]'))return;LB50.q=e.target.value;const p=e.target.selectionStart;rLib50();const i=LBX.querySelector('[data-q50]');i.focus();try{i.setSelectionRange(p,p)}catch(_){}});
LBX.addEventListener('submit',e=>{e.preventDefault();const f=e.target;
 if(f.classList.contains('nf50')){const v=f.querySelector('input').value.trim();if(!v)return;if(!FOLD50().includes(v))FOLD50().push(v);saveS();LB50.fd=v;return rLib50()}
 if(f.classList.contains('rn50')){const x=LIB50().find(y=>y.id===LB50.ren),v=f.querySelector('input').value.trim();if(x&&v){x.name=v;saveS();RS50.list.forEach(r=>{if(r.ref===x.id)r.name=v});saveRS50();renderRs50()}LB50.ren=null;return rLib50()}
 if(f.classList.contains('lf50')){const fd=new FormData(f),u=url50(fd.get('u'));if(!u)return;let nm=(fd.get('n')||'').trim();if(!nm)try{nm=new URL(u).hostname.replace(/^www\./,'')}catch(_){nm=u}
  LIB50().unshift({id:'l'+uid(),k:'link',name:nm,url:u,at:Date.now(),ls:fd.get('l')&&!FREE31?[lsn().id]:[]});saveS();LB50.link=false;LB50.flt='link';toast('حُفظ الرابط');rLib50()}});
addEventListener('keydown',e=>{if(e.key==='Escape'&&!LBX.hidden)hideLib50()});
function del50(x){const i=LIB50().indexOf(x);if(i<0)return;LIB50().splice(i,1);saveS();delD50('pdf:'+x.id);delD50('lf50:'+x.id);
 const tabs=RS50.list.filter(r=>r.ref===x.id);tabs.forEach(r=>close50(r.id));LB50.op=null;toast('حُذف من مكتبتي');rLib50()}
function open50(id){const x=LIB50().find(y=>y.id===id)||(S.books||[]).map(b=>Object.assign({k:'book'},b)).find(y=>y.id===id);if(!x)return;
 if(x.k==='link')return openWeb50(x.url);hideLib50();
 if(x.k==='book'){const bk=FREE31?null:bk45(lsn());if(bk&&bk.id===x.id)return sw50('book');return sw50(ensTab50({t:'pdf',ref:x.id,name:x.name}))}
 const t=x.k==='deck'?'deck':x.k;sw50(ensTab50({t,ref:x.id,name:x.name}))}
/* uploads */
function img2url50(f,max){return new Promise((res,rej)=>{const u=URL.createObjectURL(f),i=new Image();i.onload=()=>{const k=Math.min(1,max/Math.max(i.naturalWidth,i.naturalHeight)),c=document.createElement('canvas');c.width=Math.max(1,Math.round(i.naturalWidth*k));c.height=Math.max(1,Math.round(i.naturalHeight*k));const g=c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,c.width,c.height);g.drawImage(i,0,0,c.width,c.height);URL.revokeObjectURL(u);res(c.toDataURL('image/jpeg',.86))};i.onerror=()=>{URL.revokeObjectURL(u);rej(new Error('img'))};i.src=u})}
async function pth50(doc){const pg=await doc.getPage(1),v0=pg.getViewport({scale:1}),v=pg.getViewport({scale:260/v0.width}),c=document.createElement('canvas');c.width=Math.round(v.width);c.height=Math.round(v.height);const g=c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,c.width,c.height);await pg.render({canvasContext:g,viewport:v}).promise;return c.toDataURL('image/jpeg',.8)}
const kind50=f=>/pdf$/i.test(f.type)||/\.pdf$/i.test(f.name)?'pdf':/^image\//.test(f.type)?'img':/^(video|audio)\//.test(f.type)||/\.(mp4|m4v|mov|webm|mp3|wav|m4a|aac|ogg)$/i.test(f.name)?'media':'other';
async function up50(files,mode){askPersist50();const ls=FREE31?[]:[lsn().id],bad=[],made=[];const nm=f=>f.name.replace(/\.[^.]+$/,'');
 const imgs=files.filter(f=>kind50(f)==='img');toast('جارٍ حفظ الملفات في مكتبتي…');
 if(mode==='deck'&&imgs.length>1){try{imgs.sort((a,b)=>a.name.localeCompare(b.name,undefined,{numeric:true}));const A=[];for(const f of imgs)A.push(await img2url50(f,2000));const id='l'+uid();await putD50('lf50:'+id,A);
  const th=await img2url50(imgs[0],260);LIB50().unshift({id,k:'slides',name:'عرض '+nm(imgs[0]),n:A.length,size:imgs.reduce((s,f)=>s+f.size,0),at:Date.now(),th,ls});made.push(id)}catch(e){bad.push('الصور')}
  files=files.filter(f=>kind50(f)!=='img')}
 for(const f of files){const k=kind50(f);try{
  if(k==='pdf'){const buf=await f.arrayBuffer();await loadPdf();const doc=await pdfjsLib.getDocument({data:new Uint8Array(buf.slice(0)),isEvalSupported:false}).promise,id='l'+uid();await putD50('pdf:'+id,buf);pdfDocs[id]=doc;let th='';try{th=await pth50(doc)}catch(_){}
   LIB50().unshift({id,k:mode==='deck'?'deck':'pdf',name:nm(f),n:doc.numPages,size:f.size,at:Date.now(),th,ls});made.push(id)}
  else if(k==='img'){const id='l'+uid(),u=await img2url50(f,2200);await putD50('lf50:'+id,u);LIB50().unshift({id,k:'img',name:nm(f),n:1,size:f.size,at:Date.now(),th:await img2url50(f,260),ls});made.push(id)}
  else if(k==='media'){if(f.size>600*1048576){bad.push(f.name+' (أكبر من 600 م.ب)');continue}const id='l'+uid();await putD50('lf50:'+id,f);LIB50().unshift({id,k:'media',name:nm(f),size:f.size,at:Date.now(),mime:f.type||'',ls});made.push(id)}
  else bad.push(f.name)}catch(e){bad.push(f.name)}}
 saveS();LB50.help=bad.length?'لم يُحفظ: '+bad.join('، '):null;LB50.flt=ls.length?'les':'all';LB50.fd='';
 if(made.length)toast(made.length===1?'حُفظ في مكتبتي':'حُفظت '+made.length+' ملفات في مكتبتي');else if(!bad.length)toast('لم يُختر ملف');
 if(!LBX.hidden)rLib50();if(made.length===1&&!bad.length)open50(made[0])}
/* «مكتبتي» from «المزيد» too */
try{const M=$('#m47');if(M&&!M.querySelector('[data-m="lib50"]')){M.insertAdjacentHTML('afterbegin',`<button data-m="lib50">${sv50('lib',20)}<span>مكتبتي والمتصفح</span></button>`);M.addEventListener('click',e=>{if(!e.target.closest('[data-m="lib50"]'))return;e.stopPropagation();M.hidden=true;try{$('#mr47').classList.remove('on')}catch(_){}openLib50()},true)}}catch(_){}
addEventListener('resize',()=>{try{renderRs50()}catch(_){}});
