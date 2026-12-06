/* ===== v87: صورة الرئيسية = لوح صفي متحرك يرسمه التطبيق (SVG)، بدل الصورة الثابتة: سبورة يكتب عليها القلم، أعمدة تنمو، علامة صح، وطلاب يتفاعلون ===== */
const ART86=`<svg class="art86" viewBox="0 0 420 210" role="img" aria-label="سبورة ذكية في فصل: قلم يكتب، ورسم بياني ينمو، وطلاب يتفاعلون">
 <defs><linearGradient id="bd86" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#18a4ab"/><stop offset="1" stop-color="#0c6f82"/></linearGradient>
 <linearGradient id="sc86" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#eef8f9"/></linearGradient></defs>
 <g class="fl86"><circle cx="40" cy="40" r="22" fill="#f0b34a" opacity=".18"/><circle cx="392" cy="30" r="14" fill="#0f8a94" opacity=".15"/><circle cx="380" cy="168" r="9" fill="#f0b34a" opacity=".3"/></g>
 <rect x="70" y="20" width="270" height="150" rx="18" fill="url(#bd86)"/>
 <rect x="80" y="30" width="250" height="130" rx="12" fill="url(#sc86)"/>
 <rect x="190" y="170" width="30" height="16" fill="#17414f" opacity=".85"/><rect x="160" y="184" width="90" height="8" rx="4" fill="#17414f"/>
 <g class="br86"><rect x="98" y="110" width="16" height="36" rx="4" fill="#0f8a94"/><rect x="122" y="96" width="16" height="50" rx="4" fill="#18a4ab"/><rect x="146" y="80" width="16" height="66" rx="4" fill="#f0b34a"/></g>
 <line x1="92" y1="146" x2="172" y2="146" stroke="#17414f" stroke-width="2" stroke-linecap="round" opacity=".5"/>
 <path class="ln86" d="M190 128 C210 70 230 140 252 92 S292 60 312 74" fill="none" stroke="#0c6f82" stroke-width="5" stroke-linecap="round"/>
 <text class="tx86" x="262" y="56" text-anchor="middle" direction="rtl" font-family="Tajawal,sans-serif" font-size="20" font-weight="800" fill="#17414f">٢ + ٣ = ٥</text>
 <g class="ck86"><circle cx="296" cy="132" r="15" fill="#2fae74"/><path d="M288 132l6 6 10-12" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></g>
 <g class="pn86"><g transform="rotate(35)"><rect x="-4" y="-34" width="8" height="30" rx="3" fill="#17414f"/><rect x="-4" y="-38" width="8" height="6" rx="2" fill="#f0b34a"/><path d="M-4 -4 L0 6 L4 -4Z" fill="#0c6f82"/></g></g>
 <g class="st86"><g class="s1"><circle cx="30" cy="150" r="11" fill="#f0b34a"/><rect x="16" y="163" width="28" height="30" rx="12" fill="#0f8a94"/></g>
  <g class="s2"><circle cx="370" cy="110" r="11" fill="#0c6f82"/><rect x="356" y="123" width="28" height="30" rx="12" fill="#f0b34a"/></g>
  <g class="s3"><circle cx="388" cy="176" r="9" fill="#17414f"/><rect x="377" y="187" width="22" height="20" rx="9" fill="#18a4ab"/></g></g>
 <g class="hd86"><path d="M370 82 l0 -14" stroke="#0c6f82" stroke-width="3" stroke-linecap="round"/><circle cx="370" cy="64" r="5" fill="#f0b34a"/></g>
 <path class="sp86" d="M52 92 l3 7 7 3 -7 3 -3 7 -3 -7 -7 -3 7 -3z" fill="#f0b34a"/>
</svg>`;
function art86(){const h=document.querySelector('.hero53');if(!h||h.querySelector('.art86'))return;h.insertAdjacentHTML('afterbegin',ART86)}
{const _v=openVeil;openVeil=function(){const r=_v.apply(this,arguments);try{art86()}catch(_){}return r}}
/* ===== end v87 art ===== */
