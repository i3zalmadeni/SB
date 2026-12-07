/* v98: القرعة: بعد اختيار الاسم «إجابة صحيحة» (+1 تقييم إيجابي) أو «إجابة خاطئة» (−1 تقييم سلبي). لمسة ثانية على نفس الزر تلغي التقييم */
let rt98={};
function rateHTML98(sid){const r=rt98[sid],k=r&&r.k;
 return `<div class="rt98${k?' done':''}" data-sid="${sid}"><button data-rt98="pos" class="pos${k==='pos'?' on':''}" aria-pressed="${k==='pos'}"><i>✓</i><span>إجابة صحيحة</span><b>⁦+1⁩</b></button><button data-rt98="neg" class="neg${k==='neg'?' on':''}" aria-pressed="${k==='neg'}"><i>✗</i><span>إجابة خاطئة</span><b>⁦−1⁩</b></button></div>`}
function refresh98(){document.querySelectorAll('.rt98[data-sid]').forEach(el=>{el.outerHTML=rateHTML98(el.dataset.sid)})}
function rate98(sid,k){if(!sid)return;const prev=rt98[sid];
 if(prev){LOG=LOG.filter(x=>x.id!==prev.id);delete rt98[sid]}
 if(prev&&prev.k===k){put('log',LOG);try{renderRail();refreshDrawer()}catch(_){}toast('أُلغي التقييم');return refresh98()}
 let e;try{e=addLog([sid],k,k==='pos'?'إجابة صحيحة':'إجابة خاطئة',k==='pos'?1:-1)[0]}catch(_){return toast('تعذّر حفظ التقييم')}
 e.ev=1;put('log',LOG);rt98[sid]={id:e.id,k};
 const s=cls().students.find(x=>x.id===sid);toast(`${k==='pos'?'إجابة صحيحة +1':'إجابة خاطئة −1'}${s?' · '+first(s.name):''}`);refresh98()}
{const _p=pick31;pick31=function(){rt98={};return _p.apply(this,arguments)}}
{const _wb=wBody31;wBody31=function(k){let h=_wb(k);if(k==='pick'&&pk31&&h.includes('id="pk31"'))h=h.replace('<div class="act31">',rateHTML98(pk31)+'<div class="act31">');return h}}
{const _dd=drawDone;drawDone=function(){_dd.apply(this,arguments);const D=$('#draw22');if(!D||D.hidden||!drawW)return;const r=D.querySelector('.dres');if(r&&!D.querySelector('.rt98'))r.insertAdjacentHTML('afterend',rateHTML98(drawW))}}
document.addEventListener('click',e=>{const b=e.target.closest('[data-rt98]');if(!b)return;e.stopPropagation();e.preventDefault();const w=b.closest('.rt98');rate98(w&&w.dataset.sid,b.dataset.rt98)},true);
