
/* ===== v41: pages popover closes on navigation; class-tools grid toggles widgets ===== */
{const _g=goPage;goPage=function(i){_g(i);const p=$('#pgpop');if(!p.hidden){p.hidden=true;renderPages()}}}
$('#p31').addEventListener('click',e=>{const b=e.target.closest('[data-x41]');if(!b)return;e.stopPropagation();togW31(b.dataset.x41);$('#p31').hidden=true;tray()},true);
