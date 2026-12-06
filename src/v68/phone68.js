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
