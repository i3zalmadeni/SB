/* ===== v94: نسخة خام للمعلمين (مرة واحدة لكل معلم، بطلب المدير 2026-12-06) =====
   يحذف كل العمليات: تحضير الحصص والدروس، الواجبات، الحضور والتأخر والاستئذان، التقويمات والدرجات،
   تقييمات الطلاب (السجل)، أرشيف الحصص، وكتابة السبورة (مفاتيح a: و b: و rs50:).
   يبقى: الفصول والطلاب (من الإسناد)، جداول الحصص، المقاعد، الكتب وفهارسها وملفاتها، الإعدادات.
   العلامة S.wipe94 تتزامن مع السحابة فلا يتكرر الحذف. */
function wipe94(){if(S.wipe94)return;S.wipe94=Date.now();S.wipe93=S.wipe93||S.wipe94;
 S.lessons=[];
 for(const c of S.classes){c.plan={};c.pp72={};c.hw=[];c.assess=[];c.grades={}}
 for(const k of ['att','late','attDays','exc44','attN44','attT44','mk64','arch'])S[k]={};
 S.act44=[];if(S.cur)S.cur.lessonId=null;saveS();
 LOG=[];put('log',LOG);sess=null;put('sess',null);
 const ops=k=>/^(?:a|b|rs50):/.test(k);
 for(const k of Object.keys(mem))if(ops(k))delD50(k);
 try{const t=db&&db.transaction('kv').objectStore('kv').getAllKeys();if(t)t.onsuccess=()=>{for(const k of t.result.map(String))if(ops(k))delD50(k)}}catch(_){}}
/* ===== end v94 ===== */
