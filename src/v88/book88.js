/* ===== v88: صفحات الكتاب على اللوح تحتفظ بالحجم والمكان: إذا صغّر المعلم صفحة الكتاب أو حرّكها، تفتح بقية صفحات الكتاب نفسه بالحجم والمكان نفسيهما.
   يُحفظ آخر عرض (z, ox, oy) لكل كتاب في board.vw88 عند مغادرة صفحته، ويُطبَّق على الصفحة التي ينتقل إليها ===== */
function keep88(){try{const cur=page();if(cur&&cur.pdf&&cur.z!=null){board.vw88=board.vw88||{};board.vw88[cur.pdf.id]={z:cur.z,ox:cur.ox||0,oy:cur.oy||0}}}catch(_){}}
/* goPdf50 may insert the new page before the current one, so the view is kept before that */
let in88=false;
{const _p=goPdf50;goPdf50=function(){keep88();in88=true;try{return _p.apply(this,arguments)}finally{in88=false}}}
{const _g=goPage;goPage=function(i){if(!in88)keep88();try{const t=board.pages[i],v=t&&t.pdf&&(board.vw88||{})[t.pdf.id];if(v){t.z=v.z;t.ox=v.ox;t.oy=v.oy}}catch(_){}return _g(i)}}
/* ===== end v88 ===== */
