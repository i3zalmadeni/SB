/* v68: الجوال. يضيف الصنف ph68 على <html> عندما تكون الشاشة جوالًا عموديًا،
   فتُعرض الرئيسية عمودًا واحدًا قابلًا للتمرير دون تصغير، ويُطوى الشريط الجانبي في السبورة افتراضيًا. */
const PH68=()=>Math.min(innerWidth,innerHeight)<600&&innerWidth<innerHeight;
function ph68(){document.documentElement.classList.toggle('ph68',PH68())}
ph68();addEventListener('resize',ph68);
/* السبورة على الجوال: الشريط الجانبي (درس اليوم والأدوات) مطوي افتراضيًا ليتّسع اللوح،
   ويُفتح بزر الحافة أو عند فتح أداة. الحالة خاصة بهذا الجهاز ولا تغيّر إعداد الآيباد. */
{let open68=false;
 const sw=f=>function(){if(!PH68()||!S||!S.settings)return f.apply(this,arguments);const o=S.settings.side45hide;S.settings.side45hide=!open68;try{return f.apply(this,arguments)}finally{S.settings.side45hide=o}};
 renderSide31=sw(renderSide31);tab45=sw(tab45);lay26=sw(lay26);
 let was=PH68();addEventListener('resize',()=>{const n=PH68();if(n===was)return;was=n;if(document.body.classList.contains('ws26')){try{renderSide31();lay26()}catch(_){}}});
 {const _o=openW31;openW31=function(){if(PH68())open68=true;return sw(_o).apply(this,arguments)}}
 document.getElementById('tab45').addEventListener('click',e=>{if(!PH68())return;e.stopImmediatePropagation();open68=!open68;if(open68)renderSide31();else{document.getElementById('side31').hidden=true;tab45()}lay26()},true)}
/* شريط أدوات السبورة على الجوال: أدوات بحجمها الكامل، والظاهر منها القلم والممحاة والتراجع،
   وزر «المزيد» يُظهر البقية. وإدارة الصف زر مستقل خارج الشريط. */
{const tr=document.getElementById('tray');
 const more=()=>{const w=tr.querySelector('.g31.w');if(w&&!w.querySelector('[data-mr68]'))w.insertAdjacentHTML('beforeend',`<button class="tb pg68" data-pg68 aria-label="الصفحات"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><rect x="8" y="3" width="12" height="15" rx="2"/><path d="M16 21H6a2 2 0 0 1-2-2V7"/></svg></button><button class="tb mr68" data-mr68 aria-label="المزيد من الأدوات" aria-expanded="false"><svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><circle cx="5" cy="12" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="19" cy="12" r="2"/></svg></button>`)};
 new MutationObserver(more).observe(tr,{childList:true,subtree:true});more();
 tr.addEventListener('click',e=>{if(e.target.closest('[data-pg68]')){e.stopPropagation();tr.classList.remove('x68');document.querySelector('#pages [data-p="nav"]')?.click();return}const b=e.target.closest('[data-mr68]');if(b){e.stopPropagation();const on=tr.classList.toggle('x68');b.setAttribute('aria-expanded',on);return}
  if(PH68()&&tr.classList.contains('x68')&&e.target.closest('.g31.w .tb'))setTimeout(()=>tr.classList.remove('x68'),0)},true);
 document.body.insertAdjacentHTML('beforeend',`<button id="ct68" class="ui" aria-label="إدارة الصف"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="8" r="3.2"/><path d="M3 19c.8-3.2 3.2-5 6-5s5.2 1.8 6 5"/><path d="M16 5.2a3 3 0 0 1 0 5.6M18 14.4c1.6.7 2.6 2.2 3 4.6"/></svg><span>إدارة الصف</span></button>`);
 {const c=document.getElementById('ct68');c.addEventListener('click',e=>{e.stopPropagation();pop31('ct',c)})}}
