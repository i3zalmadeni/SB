/* ===== v93: حذف الدروس المحضرة سابقًا (مرة واحدة، بطلب المعلم 2026-12-06) =====
   يحذف تحضير الحصص (c.plan و c.pp72) وكل الدروس المحفوظة (S.lessons) وكتابة السبورة عليها (مفاتيح b: و rs50:b:).
   يبقى الأرشيف (a:) والحضور والواجبات والدرجات والسجل والكتب وفهارسها وسبورة «حصة حرة».
   العلامة S.wipe93 تتزامن مع السحابة فلا يتكرر الحذف على جهاز آخر. */
function wipe93(){if(S.wipe93)return;S.wipe93=Date.now();
 S.lessons=[];for(const c of S.classes){c.plan={};c.pp72={}}
 if(S.cur)S.cur.lessonId=null;saveS();
 const board=k=>{const m=/^(?:rs50:)?b:[^:]+:(.+)$/.exec(k);return !!m&&!/^free(\||$)/.test(m[1])};
 for(const k of Object.keys(mem))if(board(k))delD50(k);
 try{const t=db&&db.transaction('kv').objectStore('kv').getAllKeys();if(t)t.onsuccess=()=>{for(const k of t.result.map(String))if(board(k))delD50(k)}}catch(_){}}
/* ===== end v93 ===== */
