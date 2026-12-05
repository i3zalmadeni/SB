/* v33: scale anchored popups on smaller iPads */
function sc32(p,a){if(!p||p.hidden)return;const k=K32();if(k>=.999){p.style.scale='';return}p.style.scale='1';const pr=p.getBoundingClientRect();let ox=pr.width/2,oy=pr.height/2;
 const ar=a&&a.getBoundingClientRect?a.getBoundingClientRect():null;
 if(ar){ox=Math.max(0,Math.min(pr.width,ar.left+ar.width/2-pr.left));const cy=ar.top+ar.height/2;oy=cy<pr.top?0:cy>pr.bottom?pr.height:cy-pr.top;if(ar.right<=pr.left+4)ox=0;else if(ar.left>=pr.right-4)ox=pr.width}
 p.style.transformOrigin=ox+'px '+oy+'px';p.style.scale=String(k)}
{const _f=placeP31;placeP31=function(){_f();const p=$('#p31');sc32(p,p31a&&p31a.isConnected?p31a:$(p31k==='bs'?'#bs31':'#tray'))}}
{const _f=togglePop;togglePop=function(k,a){_f(k,a);sc32($('#pop'),a)}}
{const _f=placeB;placeB=function(){_f();const m=$('#bmenu');sc32(m,m._a)}}
{const _f=renderPgPop;renderPgPop=function(){_f();sc32($('#pgpop'),$('#pages'))}}
if(typeof openTP26==='function'){const _f=openTP26;openTP26=function(x){_f(x);sc32($('#tp26'),$('#tm26'))}}
5302:const K32=()=>{const L=Math.max(innerWidth,innerHeight),M=Math.min(innerWidth,innerHeight),b=Math.min(1,L/1366,M/960);return b>=.985?1:Math.max(.62,Math.pow(b,1.4))};
