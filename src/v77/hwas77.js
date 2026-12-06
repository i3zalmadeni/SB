/* ===== v77 (sw v79): صفحتا «الواجبات» و«التقويم» في صفحة الفصل بهوية لوح (تركواز، كحلي، ذهبي، Tajawal).
   بطاقات ملخص ملونة، تصفية بالحالة، بطاقات واجبات وتقويمات في شبكة، وصفحة واجب/تقويم برأس تركوازي وجدول طلاب بنمط جدول الطلاب.
   يُعيد كتابة hwHTML44 / hwOne44 / asHTML44 / asOne44 / gbook44 ويستعمل نفس data-a فتبقى الأحداث والحفظ كما هي. ===== */
const F77={hw:'all',as:'all',hs:'all'};
const GC77={fix:['#c58a12','#fff4dc'],now:['#0f8a94','#e3f6f7'],next:['#17414f','#e8eef2'],end:['#1f9d63','#e6f6ee'],draft:['#71859a','#eef2f5']};
const HWG77=[['fix','تحتاج مراجعة التسليم','تحتاج مراجعة'],['now','الحالية','جارٍ'],['next','القادمة','قادم'],['end','المنتهية','منتهٍ']];
const ASG77=[['fix','تحتاج إلى تصحيح','يحتاج تصحيح'],['now','الجارية','جارٍ'],['next','القادمة','قادم'],['draft','المسودات','مسودة'],['end','المنتهية','منتهٍ']];
const LV77=[['متقدم','ok','#1f9d63'],['متمكن','info','#0f8a94'],['قريب من التمكن','warn','#c58a12'],['يحتاج دعمًا','bad','#d9534f']];
const lvI77=r=>r>=.9?0:r>=.75?1:r>=.6?2:3;
const ring77=(p,col,lab)=>`<span class="rg77" style="--p:${p===null?0:Math.round(p*100)};--k:${col}"><b>${p===null?'—':Math.round(p*100)+'<small>%</small>'}</b>${lab?`<small>${lab}</small>`:''}</span>`;
const days77=k=>Math.round((pk44(k)-pk44(today()))/864e5);
function due77(h){const t=pk44(today());if(pk44(h.given||today())>t){const n=days77(h.given);return['يبدأ '+(n===1?'غدًا':`بعد ${n} أيام`),'next']}
 if(!h.due)return['بلا موعد تسليم','mut'];const n=days77(h.due);
 if(n<0)return[h.rev?'انتهى':`انتهى منذ ${-n===1?'يوم':-n===2?'يومين':-n+' أيام'}`,h.rev?'mut':'late'];
 if(n===0)return['التسليم اليوم','today'];return[n===1?'التسليم غدًا':`يتبقى ${n===2?'يومان':n+' أيام'}`,'soon']}
function kpi77(T){return `<div class="k77">${T.map(([icn,t,v,s,col,bg,f,ring])=>`<${f?'button':'div'} class="kt77${f?' cl':''}" style="--tc:${col};--tb:${bg}" ${f||''}>${ring!==undefined?`<span class="rg77 ki" style="--p:${ring===null?0:Math.round(ring*100)};--k:${col}">${ic(icn,20)}</span>`:`<span class="i">${ic(icn,19)}</span>`}<span class="tx"><span class="t">${t}</span><b>${v}</b><small>${s}</small></span></${f?'button':'div'}>`).join('')}</div>`}
function fbar77(G,cur,cnt,key,all){return `<div class="fl77" role="group" aria-label="تصفية">${[['all',all||'الكل']].concat(G.map(g=>[g[0],g[1]])).filter(([k])=>k==='all'||cnt[k]).map(([k,n])=>`<button class="${cur===k?'on':''}" data-f77="${key}" data-v="${k}" style="${k!=='all'?`--k:${GC77[k][0]}`:''}">${k!=='all'?'<i></i>':''}${n}<em>${k==='all'?Object.values(cnt).reduce((a,b)=>a+b,0):cnt[k]}</em></button>`).join('')}</div>`}
function face77(s){return `<span class="fc" style="--av:${avc(s.id)}">${faceOf(s.id)}</span>`}
/* ---------- الواجبات ---------- */
function hwCard77(c,h,g){const x=hwCount44(c,h),d=due77(h),G=HWG77.find(z=>z[0]===g),w=v=>x.n?v/x.n*100:0,un=x.n-x.done-x.sub-x.part-x.miss;
 return `<button class="cd77 g-${g}" style="--gc:${GC77[g][0]};--gb:${GC77[g][1]}" data-a="hwo" data-v="${h.id}">
 <span class="tp77">${chip44([G[2],g==='fix'?'warn':g==='end'?'ok':g==='next'?'mut':'info'])}<span class="du77 ${d[1]}">${ic('clock',14)} ${d[0]}</span></span>
 <b class="ti77">${esc(hwTitle44(h))}</b>${h.text?`<p>${esc(h.text)}</p>`:''}
 <span class="mt77">${h.lessonId?`<span>${ic('book',14)} ${esc(lt44(h.lessonId))}</span>`:''}<span>${ic('cal',14)} ${fdt44(h.given)}${h.due?' ← '+fdt44(h.due):''}</span><span>${ic('people',14)} ${x.n}</span>${h.link?`<span>${ic('clip',14)} رابط</span>`:''}</span>
 <span class="sb77" aria-hidden="true"><i class="ok" style="width:${w(x.done)}%"></i><i class="in" style="width:${w(x.sub)}%"></i><i class="wa" style="width:${w(x.part)}%"></i><i class="ba" style="width:${w(x.miss)}%"></i></span>
 <span class="lg77"><span class="ok"><i></i>${x.done} مكتمل</span>${x.sub?`<span class="in"><i></i>${x.sub} سلّم</span>`:''}${x.part?`<span class="wa"><i></i>${x.part} يحتاج مراجعة</span>`:''}${x.miss?`<span class="ba"><i></i>${x.miss} لم ينجز</span>`:''}${un?`<span class="mu"><i></i>${un} لم يُرصد</span>`:''}</span>
 <span class="ft77"><span><b>${x.done}</b> من ${x.n} أنجزوا</span><span class="go">${g==='fix'?'راجع التسليم':'رصد الحالة'} ${ic('chev',14)}</span></span></button>`}
hwHTML44=function(c){if(CP.hw){const h=(c.hw||[]).find(x=>x.id===CP.hw);if(h)return hwOne44(c,h)}
 const H=c.hw||[],cnt={};H.forEach(h=>{const g=hwGroup44(h);cnt[g]=(cnt[g]||0)+1});
 const tot=H.filter(h=>h.rev).reduce((a,h)=>{const n=hwCount44(c,h);a.d+=n.done;a.n+=n.n;return a},{d:0,n:0});
 const need=c.students.filter(s=>H.some(h=>h.rev&&['miss','part'].includes((h.st||{})[s.id]))).sort((a,b)=>a.name.localeCompare(b.name,'ar'));
 if(F77.hw!=='all'&&!cnt[F77.hw])F77.hw='all';
 const top=`<div class="hd77"><div class="tl77"><h2>${ic('pencil',22)} واجبات الفصل</h2><p>أسند الواجبات ورصد تسليم كل طالب، وتُحتسب في الدرجات عند اعتماد المراجعة.</p></div><button class="bt44 pri ad77" data-a="q" data-v="hwnew">${ic('plus',18)}<span>واجب جديد</span></button></div>`;
 if(!H.length)return `<div class="x77 hw77">${top}<div class="em77">${ic('pencil',38)}<b>لا واجبات بعد</b><span>أنشئ أول واجب لهذا الفصل، ثم رصد تسليم الطلاب بلمسة.</span><button class="bt44 pri" data-a="q" data-v="hwnew">${ic('plus',16)} واجب جديد</button></div></div>`;
 const k=kpi77([['check','نسبة الإنجاز',tot.n?pct44(tot.d/tot.n):'—','في الواجبات المراجَعة','#0f8a94','#e3f6f7','',tot.n?tot.d/tot.n:null],
  ['pencil','الواجبات الحالية',cnt.now||0,`من ${H.length} ${H.length>2&&H.length<11?'واجبات':'واجبًا'}`,'#17414f','#e8eef2',cnt.now?'data-f77="hw" data-v="now"':''],
  ['clock','تحتاج مراجعة',cnt.fix||0,'انتهى موعد تسليمها','#c58a12','#fff4dc',cnt.fix?'data-f77="hw" data-v="fix"':''],
  ['alert','طلاب للمتابعة',need.length,'لم ينجزوا أو يحتاجون مراجعة','#d9534f','#fdeceb','']]);
 const nd=need.length?`<div class="nd77"><b>${ic('alert',17)} يحتاجون متابعة في الواجبات</b><div>${need.map(s=>{const m=H.filter(h=>h.rev&&(h.st||{})[s.id]==='miss').length;return `<button data-a="file" data-v="${s.id}" data-w="hw">${face77(s)}<span>${esc(s.name.split(' ').slice(0,2).join(' '))}${m?`<small>${m} لم ينجز</small>`:''}</span></button>`}).join('')}</div></div>`:'';
 const L=G=>H.filter(h=>hwGroup44(h)===G).slice().reverse();
 const body=F77.hw==='all'?HWG77.map(([g,n])=>{const A=L(g);return A.length?`<h3 class="gh77" style="--gc:${GC77[g][0]}"><i></i>${n}<em>${A.length}</em></h3><div class="gr77">${A.map(h=>hwCard77(c,h,g)).join('')}</div>`:''}).join(''):`<div class="gr77">${L(F77.hw).map(h=>hwCard77(c,h,F77.hw)).join('')}</div>`;
 return `<div class="x77 hw77">${top}${k}${nd}${fbar77(HWG77,F77.hw,cnt,'hw','كل الواجبات')}${body}</div>`};
hwOne44=function(c,h){const T=hwTargets44(c,h),x=hwCount44(c,h),st=h.st||{},g=hwGroup44(h),d=due77(h),un=x.n-x.done-x.sub-x.part-x.miss;
 const S5=[['all','الكل',x.n,'#17414f'],['done','مكتمل',x.done,'#1f9d63'],['sub','تم التسليم',x.sub,'#0f8a94'],['part','يحتاج مراجعة',x.part,'#c58a12'],['miss','لم ينجز',x.miss,'#d9534f'],['','لم يُرصد',un,'#71859a']];
 if(F77.hs!=='all'&&!S5.find(s=>s[0]===F77.hs&&s[2]))F77.hs='all';
 const R=T.filter(s=>F77.hs==='all'||(st[s.id]||'')===F77.hs);
 return `<div class="x77 hw77 one77"><div class="fh44"><button class="bt44 gh" data-a="hwback">${ic('chev',16)}<span>كل الواجبات</span></button><span class="sp"></span><button class="bt44" data-a="hwedit" data-v="${h.id}">${ic('pencil',16)}<span>تعديل</span></button><button class="bt44" data-a="hwall">${ic('check',16)}<span>الكل مكتمل</span></button>${h.rev?'':`<button class="bt44 gd77" data-a="hwrev">${ic('check',16)}<span>اعتماد المراجعة ورصد الدرجة</span></button>`}</div>
 <header class="hh77"><div class="hm77"><span class="tp77">${chip44(h.rev?['رُوجع '+fdt44(h.rev),'ok']:['لم يُراجع بعد','warn'])}<span class="du77 ${d[1]}">${ic('clock',14)} ${d[0]}</span></span><h2>${esc(hwTitle44(h))}</h2>${h.text?`<p>${esc(h.text)}</p>`:''}
  <div class="mp77"><span>${ic('book',15)} ${esc(lt44(h.lessonId)||'بلا درس')}</span><span>${ic('cal',15)} أُسند ${fdt44(h.given)}</span><span>${ic('clock',15)} التسليم ${h.due?fdt44(h.due):'—'}</span><span>${ic('people',15)} ${T.length} طالبًا</span>${h.link?`<a href="${esc(h.link)}" target="_blank" rel="noopener">${ic('clip',15)} الرابط المرفق</a>`:''}</div></div>
  ${ring77(x.n?x.done/x.n:null,'#f0b34a','أنجزوا')}</header>
 <div class="sf77" role="group" aria-label="تصفية الطلاب بالحالة">${S5.map(([k,n,v,col])=>`<button class="${F77.hs===k?'on':''}${v||k==='all'?'':' z'}" style="--k:${col}" data-f77="hs" data-v="${k}" ${v||k==='all'?'':'disabled'}><b>${v}</b><span>${n}</span></button>`).join('')}</div>
 <div class="tw77"><table class="tb77 hwt77"><thead><tr><th>الطالب</th><th>حالة الواجب</th><th>ملاحظة</th></tr></thead><tbody>${R.length?R.map(s=>{const v=st[s.id]||'';return `<tr class="r-${v||'none'}"><th scope="row"><button class="nm77" data-a="file" data-v="${s.id}" data-w="hw">${face77(s)}<span><b>${esc(s.name)}</b><small>رقم ${s.num||c.students.indexOf(s)+1}</small></span></button></th><td><div class="sg77">${['done','sub','part','miss'].map(k=>`<button class="${k}${v===k?' on':''}" data-a="hws" data-v="${k}" data-s="${s.id}" aria-pressed="${v===k}">${v===k?ic('check',14):''}${HWS44[k][0]}</button>`).join('')}</div></td><td><input class="an44 in77" data-i="hwn" data-s="${s.id}" value="${esc((h.nt||{})[s.id]||'')}" placeholder="ملاحظة للطالب"></td></tr>`}).join(''):`<tr><td colspan="3" class="e77">لا طلاب بهذه الحالة</td></tr>`}</tbody></table></div>
 <p class="nt77">${ic('alert',15)} يرصد المعلم حالة كل طالب بلمسة. التسليم الإلكتروني من الطلاب يحتاج ربط حساباتهم.</p></div>`};
/* ---------- التقويم ---------- */
function lvBar77(c,a){const T=asTargets44(c,a),n=[0,0,0,0];let m=0;T.forEach(s=>{const g=gOf44(c,a,s.id);if(g!==null){n[lvI77(g/(a.max||1))]++;m++}});
 return m?`<span class="lb77" title="${LV77.map((l,i)=>l[0]+': '+n[i]).join('، ')}">${n.map((v,i)=>v?`<i style="flex:${v};background:${LV77[i][2]}"></i>`:'').join('')}</span>`:`<span class="lb77 e"></span>`}
function asCard77(c,a,g){const i=asInfo44(c,a),G=ASG77.find(z=>z[0]===g),dn=a.date?days77(a.date):null;
 const when=dn===null?'':dn===0?'اليوم':dn===1?'غدًا':dn===-1?'أمس':dn>0?`بعد ${dn===2?'يومين':dn+' أيام'}`:fdt44(a.date);
 return `<button class="cd77 as g-${g}" style="--gc:${GC77[g][0]};--gb:${GC77[g][1]}" data-a="${g==='draft'?'asedit':'aso'}" data-v="${a.id}">
 <span class="tp77"><span class="ty77">${esc(a.type||'تقويم')}</span>${chip44([G[2],g==='draft'?'mut':g==='fix'?'warn':g==='end'?'ok':'info'])}</span>
 <span class="bd77"><span class="tx77"><b class="ti77">${esc(a.name)}</b><span class="mt77">${a.skill?`<span>${ic('target',14)} ${esc(a.skill)}</span>`:''}${a.date?`<span>${ic('cal',14)} ${fdt44(a.date)}${when&&dn>=-1&&dn<=7?` · ${when}`:''}</span>`:''}<span>${ic('people',14)} ${i.n}</span><span>الدرجة من ${a.max}</span></span></span>${ring77(i.avg,i.avg===null?'#c3d3da':LV77[lvI77(i.avg)][2],'المتوسط')}</span>
 ${lvBar77(c,a)}
 <span class="ft77"><span><b>${i.g}</b> من ${i.n} صُحح</span><span class="go">${g==='draft'?'أكمل المسودة':g==='next'?'التفاصيل':'رصد الدرجات'} ${ic('chev',14)}</span></span></button>`}
asHTML44=function(c){if(CP.as){const a=(c.assess||[]).find(x=>x.id===CP.as);if(a)return asOne44(c,a)}
 const v=CP.sub.as||'list',SB=[['list','التقويمات','chart'],['book','سجل الدرجات','list'],['an','تحليل النتائج','target']];
 const A=(c.assess||[]).filter(a=>!a.auto),cnt={};A.forEach(a=>{const g=asGroup44(c,a);cnt[g]=(cnt[g]||0)+1});
 const avs=c.students.map(s=>stuAvg44(c,s.id)).filter(x=>x!==null),cls=avs.length?avs.reduce((a,b)=>a+b,0)/avs.length:null;
 const top=`<div class="hd77"><div class="tl77"><h2>${ic('chart',22)} تقويم الطلاب</h2><p>أنشئ التقويمات ورصد الدرجات، وتابع مستوى الفصل في كل مهارة.</p></div><button class="bt44 pri ad77" data-a="q" data-v="asnew">${ic('plus',18)}<span>تقويم جديد</span></button></div>
 <nav class="sv77" role="tablist">${SB.map(([k,n,icn])=>`<button role="tab" aria-selected="${v===k}" class="${v===k?'on':''}" data-a="sub" data-v="${k}">${ic(icn,17)}<span>${n}</span></button>`).join('')}</nav>`;
 const k=kpi77([['chart','متوسط الفصل',cls===null?'—':pct44(cls),cls===null?'لا درجات بعد':LV77[lvI77(cls)][0],'#0f8a94','#e3f6f7','',cls],
  ['check','تقويمات معتمدة',A.filter(a=>!a.draft).length,`${cnt.end||0} مكتملة التصحيح`,'#1f9d63','#e6f6ee',''],
  ['pencil','تحتاج تصحيحًا',cnt.fix||0,'درجات لم تُرصد كلها','#c58a12','#fff4dc',cnt.fix?'data-f77="as" data-v="fix"':''],
  ['cal','القادمة والمسودات',(cnt.next||0)+(cnt.draft||0),`${cnt.next||0} قادمة · ${cnt.draft||0} مسودة`,'#17414f','#e8eef2','']]);
 if(v==='book')return `<div class="x77 as77">${top}${gbook44(c)}</div>`;
 if(v==='an')return `<div class="x77 as77 an77">${top}${asAn44(c)}</div>`;
 if(!A.length)return `<div class="x77 as77">${top}<div class="em77">${ic('chart',38)}<b>لا تقويمات بعد</b><span>أنشئ تقويمًا: اختبارًا قصيرًا أو مشروعًا أو أداءً عمليًا، ثم رصد نتائجه هنا.</span><button class="bt44 pri" data-a="q" data-v="asnew">${ic('plus',16)} تقويم جديد</button></div></div>`;
 if(F77.as!=='all'&&!cnt[F77.as])F77.as='all';
 const L=g=>A.filter(a=>asGroup44(c,a)===g);
 const body=F77.as==='all'?ASG77.map(([g,n])=>{const X=L(g);return X.length?`<h3 class="gh77" style="--gc:${GC77[g][0]}"><i></i>${n}<em>${X.length}</em></h3><div class="gr77">${X.map(a=>asCard77(c,a,g)).join('')}</div>`:''}).join(''):`<div class="gr77">${L(F77.as).map(a=>asCard77(c,a,F77.as)).join('')}</div>`;
 return `<div class="x77 as77">${top}${k}${fbar77(ASG77,F77.as,cnt,'as','كل التقويمات')}${body}</div>`};
asOne44=function(c,a){const T=asTargets44(c,a),i=asInfo44(c,a),N=(c.gnote44||{})[a.id]||{},gs=T.map(s=>gOf44(c,a,s.id)).filter(x=>x!==null),mx=+a.max||1;
 return `<div class="x77 as77 one77"><div class="fh44"><button class="bt44 gh" data-a="asback">${ic('chev',16)}<span>كل التقويمات</span></button><span class="sp"></span><button class="bt44" data-a="asedit" data-v="${a.id}">${ic('pencil',16)}<span>تعديل</span></button></div>
 <header class="hh77"><div class="hm77"><span class="tp77"><span class="ty77">${esc(a.type||'تقويم')}</span>${chip44(i.g>=i.n&&i.n?['اكتمل التصحيح','ok']:[`صُحح ${i.g} من ${i.n}`,'warn'])}</span><h2>${esc(a.name)}</h2>${a.items?`<p>${esc(a.items)}</p>`:''}
  <div class="mp77">${a.skill?`<span>${ic('target',15)} ${esc(a.skill)}</span>`:''}${a.lessonId?`<span>${ic('book',15)} ${esc(lt44(a.lessonId))}</span>`:''}${a.date?`<span>${ic('cal',15)} ${fdt44(a.date)}</span>`:''}<span>${ic('people',15)} ${T.length} طالبًا</span><span>الدرجة من ${a.max}</span>${a.crit?`<span>المعيار: ${esc(a.crit)}</span>`:''}</div></div>
  ${ring77(i.avg,'#f0b34a','متوسط الفصل')}</header>
 ${kpi77([['check','مصحح',`${i.g}/${i.n}`,i.g<i.n?`بقي ${i.n-i.g}`:'اكتمل','#0f8a94','#e3f6f7',''],['star','أعلى درجة',gs.length?Math.max(...gs):'—',`من ${a.max}`,'#1f9d63','#e6f6ee',''],['alert','أدنى درجة',gs.length?Math.min(...gs):'—',`من ${a.max}`,'#d9534f','#fdeceb',''],['target','يحتاجون دعمًا',gs.filter(g=>g/mx<.6).length,'أقل من 60%','#c58a12','#fff4dc','']])}
 <div class="lv77">${LV77.map((l,k)=>{const n=gs.filter(g=>lvI77(g/mx)===k).length;return `<span style="--k:${l[2]}"><i></i>${l[0]}<b>${n}</b></span>`}).join('')}${lvBar77(c,a)}</div>
 <div class="tw77"><table class="tb77 gr"><thead><tr><th>الطالب</th><th>الدرجة</th><th>المستوى</th><th>ملاحظات المعلم</th></tr></thead><tbody>${T.map(s=>{const g=gOf44(c,a,s.id),L=g===null?null:lvl44(g/mx);return `<tr class="${g===null?'r-none':''}"><th scope="row"><button class="nm77" data-a="file" data-v="${s.id}" data-w="as">${face77(s)}<span><b>${esc(s.name)}</b><small>رقم ${s.num||c.students.indexOf(s)+1}</small></span></button></th><td class="gd"><span class="gw77"><input class="gi44" type="number" inputmode="decimal" min="0" max="${a.max}" step="0.5" data-i="gr" data-s="${s.id}" value="${g===null?'':g}" placeholder="—" aria-label="درجة ${esc(s.name)}"><small>/ ${a.max}</small></span><i class="br61" style="--k:${L?LV77[lvI77(g/mx)][2]:'#c3d3da'}"><i style="width:${g===null?0:g/mx*100}%"></i></i></td><td>${L?chip44(L):chip44(['لم يُصحح','mut'])}</td><td><input class="an44 in77" data-i="gn" data-s="${s.id}" value="${esc(N[s.id]||'')}" placeholder="ملاحظة"></td></tr>`}).join('')}</tbody></table></div></div>`};
gbook44=function(c){const A=(c.assess||[]).filter(a=>!a.draft);if(!A.length)return `<div class="em77">${ic('lessons',38)}<b>لا تقويمات معتمدة بعد</b><span>يظهر سجل الدرجات بعد اعتماد أول تقويم.</span></div>`;
 return `<p class="nt77">${ic('pencil',15)} اكتب الدرجة في الخانة وتُحفظ فورًا. لون الخانة يدل على المستوى. هذا السجل للمعلم فقط.</p>
 <div class="tw77"><table class="tb77 gb77"><thead><tr><th>الطالب</th>${A.map(a=>`<th><button data-a="aso" data-v="${a.id}">${esc(a.name)}</button><small>من ${a.max}</small></th>`).join('')}<th class="av">المتوسط</th></tr></thead><tbody>${c.students.map(s=>{const av=stuAvg44(c,s.id);return `<tr><th scope="row"><button class="nm77" data-a="file" data-v="${s.id}" data-w="as">${face77(s)}<span><b>${esc(s.name)}</b></span></button></th>${A.map(a=>{const g=gOf44(c,a,s.id),inT=asTargets44(c,a).includes(s);return `<td>${inT?`<input class="gi44 l${g===null?'n':lvI77(g/(a.max||1))}" type="number" inputmode="decimal" min="0" max="${a.max}" step="0.5" data-i="gb" data-a2="${a.id}" data-s="${s.id}" value="${g===null?'':g}" aria-label="${esc(s.name)}: ${esc(a.name)}">`:'<span class="na77">—</span>'}</td>`}).join('')}<td class="av">${av===null?'—':`<b style="color:${LV77[lvI77(av)][2]}">${pct44(av)}</b>`}</td></tr>`}).join('')}</tbody></table></div>`};
document.addEventListener('click',e=>{const b=e.target.closest('[data-f77]');if(!b||!b.closest('#cp44'))return;e.stopPropagation();const y=$('#cp44').scrollTop;F77[b.dataset.f77]=F77[b.dataset.f77]===b.dataset.v&&b.dataset.f77!=='hs'?'all':b.dataset.v;rtab44();$('#cp44').scrollTop=y},true);
/* لون خانة سجل الدرجات يتحدث مع الكتابة */
document.addEventListener('change',e=>{const t=e.target;if(!t.matches||!t.matches('#cp44 .gb77 input[data-i="gb"]'))return;const v=t.value,mx=+t.max||1;t.className='gi44 l'+(v===''?'n':lvI77(+v/mx))});
document.addEventListener('click',e=>{const b=e.target.closest('#cp44 [data-a="hwo"],#cp44 [data-a="hwback"],#cp44 [data-a="tab"]');if(b)F77.hs='all'},true);
