/* ===== v53 home: teacher sidebar (photo from the core, welcome, today's schedule, date & time, sign out)
   and a main side with the lesson now / next, then the classes. Builds on the v37 layout (.l37) ===== */
I.out53='<path d="M21 8h-9a4 4 0 0 0-4 4v24a4 4 0 0 0 4 4h9"/><path d="M30 15l9 9-9 9M39 24H19"/>';
I.in53='<path d="M27 8h9a4 4 0 0 1 4 4v24a4 4 0 0 1-4 4h-9"/><path d="M18 15l9 9-9 9M27 24H8"/>';
{const _h=openVeil;openVeil=function(){_h();const H=document.querySelector('.home29.l37');if(!H||H.classList.contains('l53'))return;
 const q=s=>H.querySelector(s),sd=q('.sd37'),tp=q('.tp37'),br=q('.sd37 .hbrand'),wc=q('.wc30'),now=q('.now29');if(!sd)return;
 const t=TP(),d=new Date(),h=d.getHours(),LC=window.LawhCore,signed=!!(LC&&LC.signedIn),me=LC&&LC.me;
 const nm=(t.name||(me&&me.full_name?me.full_name.split(' ').slice(0,2).join(' '):'')).trim();
 if(br&&tp)tp.prepend(br);
 sd.insertAdjacentHTML('afterbegin',`<div class="pf53"><button class="av53" data-prof30 aria-label="ملفي">${avatar30(104)}<i class="d1"></i><i class="d2"></i><i class="d3"></i></button>
  <small>${h<12?'صباح الخير':'مساء الخير'}</small><h2>مرحبًا${nm?'، '+esc(nm):''}</h2>${t.spec?`<span class="sp53">${esc(t.spec)}</span>`:''}</div>`);
 sd.insertAdjacentHTML('beforeend',`<div class="dt53"><div class="ck53"></div><div class="ds53"><b>${hd(d,{weekday:'long'})}</b><span>${hdate(d)}</span><span>${gdate(d)}</span></div></div>
  <button class="out53" ${signed?'data-lc-out':'data-lc-in'}>${ic(signed?'out53':'in53',18)}<span>${signed?'تسجيل الخروج':'تسجيل الدخول'}</span></button>`);
 const clk=q('#clk36');if(clk)q('.ck53').append(clk);else q('.ck53').innerHTML=`<b class="clk clk36" id="clk36">${clockHTML36(d)}</b>`;
 if(wc)wc.remove();
 if(now){const hr=document.createElement('section');hr.className='hero53';now.replaceWith(hr);hr.append(now)}
 H.classList.add('l53');$('#veil').classList.add('v53')}}
/* ===== end v53 ===== */
/* ===== v54: no top bar (its buttons move to the sidebar), time before the schedule, richer class cards, calm waves ===== */
I.gear54='<circle cx="24" cy="24" r="6"/><path d="M24 6v6M24 36v6M6 24h6M36 24h6M11.3 11.3l4.2 4.2M32.5 32.5l4.2 4.2M11.3 36.7l4.2-4.2M32.5 15.5l4.2-4.2"/>';
I.board54='<rect x="6" y="9" width="36" height="24" rx="4"/><path d="M17 41l7-8 7 8"/>';
I.arr54='<path d="M30 12L18 24l12 12"/>';
I.cal54='<rect x="7" y="10" width="34" height="30" rx="5"/><path d="M7 19h34M16 6v8M32 6v8"/>';
I.ok54='<path d="M12 25l8 8 16-18"/>';
function card54(c){const td=today(),u=upcoming(c,1)[0],G=dayGrid(),busy=G.rows.filter(r=>r.c===c),live=busy.find(r=>r.st==='now'),meets=busy.some(r=>r.st==='next');
 const taken=((S.attDays||{})[c.id]||[]).includes(td),ab=(S.att[td+':'+c.id]||[]).length,P=(typeof pendingHwAt==='function'?pendingHwAt(c):[]).length,n=c.students.length;
 let pct=0;try{const st=lstat32(c),tot=S.lessons.length;pct=tot?Math.round(Object.keys(st.done).filter(k=>S.lessons.some(l=>l.id===k)).length/tot*100):0}catch(_){}
 const badge=live?'<span class="bg54 lv54"><i></i>الحصة الآن</span>':meets?`<span class="bg54">${ic('cal54',14)}اليوم</span>`:taken?`<span class="bg54 ok54"><b>${ic('ok54',12)}</b>حُضِّر اليوم</span>`:'';
 const when=u?(u.today?'اليوم':DAYS[u.d.getDay()])+' · الحصة '+(u.p+1)+' · '+tfmt(u.t):'لا حصص مجدولة';
 return `<span class="il54"><i class="o1"></i><i class="o2"></i><i class="sp sa">✦</i><i class="sp sb">✦</i><span class="ic54">${sIc(c,46)}</span><i class="sh54"></i>${badge}</span>
 <span class="bd54"><span class="ch54">${ic('cal54',14)}${esc(when)}</span><b class="cn">${esc(c.name)}</b><span class="cs">${esc(c.subject||'مادة غير محددة')}</span>
 <span class="mt54"><span>${ic('people',15)}${n} طالبًا</span><span class="${taken?'':'mu'}">${ic('ok54',15)}${taken?'الحضور '+(n-ab)+'/'+n:'لم يُحضَّر اليوم'}</span></span>
 <span class="pg54"><span><small>التقدم في الدروس</small><b>${pct}%</b></span><i><em style="width:${pct}%"></em></i></span>
 <span class="ft54"><span class="go54">${ic('arr54',16)}افتح الفصل</span><small class="${P?'hw':''}">${P?P+' '+(P>2&&P<11?'واجبات':'واجب')+' للمراجعة':perWeek(c)+' حصص أسبوعيًا'}</small></span></span>`}
{const _h=openVeil;openVeil=function(){_h();const H=document.querySelector('.home29.l53');if(!H||H.classList.contains('l54'))return;
 const q=s=>H.querySelector(s),sd=q('.sd37'),tp=q('.tp37'),hero=q('.hero53'),br=q('.hbrand'),dt=q('.dt53'),day=q('.sd37 .day29'),out=q('.out53'),mn=q('.mn37');
 if(dt&&day)day.before(dt);
 if(out){const r=document.createElement('div');r.className='ac54';r.innerHTML=`<button class="hx54" data-hset aria-label="الإعدادات" title="الإعدادات">${ic('gear54',20)}</button><button class="hx54" data-vclose aria-label="لوح حر" title="لوح حر">${ic('board54',20)}</button>`;out.replaceWith(r);r.prepend(out)}
 if(br&&hero)hero.prepend(br);
 if(tp)tp.remove();
 H.querySelectorAll('.cl29').forEach(b=>{const c=S.classes.find(k=>k.id===b.dataset.vcls);if(!c)return;b.classList.add('c54');b.style.setProperty('--cc',ccOf(c));b.innerHTML=card54(c)});
 const old=q('.wvw36');if(old)old.remove();
 if(mn&&typeof WV36==='string')mn.insertAdjacentHTML('beforeend','<div class="wv54" aria-hidden="true">'+WV36+'</div>');
 H.classList.add('l54')}}
/* ===== end v54 ===== */

