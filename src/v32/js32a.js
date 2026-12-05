/* ===== v32: one layout for 11" and 13" iPads (UI scales with the screen, the board keeps the space) ===== */
const K32=()=>{const L=Math.max(innerWidth,innerHeight);return Math.max(.8,Math.min(1,L/1366))};
document.head.insertAdjacentHTML('beforeend','<style id="z32"></style>');
function zoom32(){const k=K32(),R=document.documentElement.style;R.setProperty('--k',k);if(k>=.999){$('#z32').textContent='';return}
 $('#z32').textContent=`#top26,#tray,#rail,#side31{zoom:${k}}
 #ws26{top:calc(var(--tbh) * ${k})!important;left:calc(var(--wl) * ${k})!important;right:calc(var(--wr) * ${k})!important;bottom:calc(var(--wb) * ${k})!important}
 .home29{zoom:${k}}
 @media(min-width:1000px){#classv>*{zoom:${(1.14*k).toFixed(3)}}}
 @media(min-width:700px) and (max-width:999px){#classv>*{zoom:${Math.min(1.08,1.08*k/0.86).toFixed(3)}}}`}
zoom32();
{const _l=lay26;lay26=function(){zoom32();return _l()}}
