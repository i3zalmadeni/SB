/* v71: زر «رجوع» في شاشة «من الحاضر اليوم؟»، لمن بدأ الحصة بالخطأ.
   يغلق الشاشة دون اعتماد الحضور، ويعود إلى صفحة الفصل إن بدأ الحصة منها، وإلا إلى الرئيسية.
   وإن فُتحت الشاشة من السبورة (تحضير) فالرجوع يغلقها فقط. */
{let back71=null;
 {const _s=startPeriod;startPeriod=function(cid){back71={cp:!$('#cp44').hidden?CP.cid:null};return _s.apply(this,arguments)}}
 {const _a=attFull;attFull=function(){const r=_a.apply(this,arguments),h=$('#attF .afh>div');
  if(h&&!h.querySelector('[data-afback]'))h.insertAdjacentHTML('afterbegin',`<button class="bk71" data-afback aria-label="رجوع">${ic('chev',18)}<span>رجوع</span></button>`);return r}}
 $('#attF').addEventListener('click',e=>{
  if(e.target.closest('[data-afgo]')){back71=null;return}
  if(!e.target.closest('[data-afback]'))return;e.stopPropagation();
  const b=back71;back71=null;$('#attF').hidden=true;
  if(b){try{if(b.cp)openCP44(b.cp);else openVeil()}catch(_){openVeil()}}},true)}
