/* ===== v28: Al-Ahsa living oasis home, floating-style docks ===== */
function v28mig(){if(!S.v28){S.v28=1;S.settings.dock='bottom';saveS()}}
/* ---- the oasis scene: Al-Qara, Ibrahim Palace, palm groves, a spring; sky follows the time of day ---- */
function palm28(x,b,h,s,cls,d){const cx=x+h*.06,cy=b-h;let f='';const A=[-160,-135,-112,-90,-68,-45,-20,-178,0];
 A.forEach((a,i)=>{const r=(a*Math.PI)/180,L=(38+(i%3)*7)*s,dx=Math.cos(r)*L,dy=Math.sin(r)*L*.55+(Math.abs(a+90)>60?L*.35:0);
  f+=`<path d="M0 0Q${(dx*.5).toFixed(1)} ${(dy*.5-12*s).toFixed(1)} ${dx.toFixed(1)} ${dy.toFixed(1)}Q${(dx*.55).toFixed(1)} ${(dy*.5-3*s).toFixed(1)} 0 0z"/>`});
 const tw=4.2*s;return `<g class="pm ${cls}"><path class="tr" d="M${x-tw} ${b}Q${x+h*.03} ${b-h*.5} ${cx-tw*.45} ${cy}L${cx+tw*.45} ${cy}Q${x+h*.03+tw} ${b-h*.5} ${x+tw} ${b}z"/><g class="cr" style="animation-delay:${d}s" transform="translate(${cx.toFixed(1)} ${cy.toFixed(1)})">${f}<circle r="${3.2*s}" class="dt"/></g></g>`}
function scene28(){const far=[[40,250,70,.7],[120,252,86,.8],[930,250,80,.75],[1010,252,64,.65],[1160,250,90,.8]].map((p,i)=>palm28(p[0],p[1],p[2],p[3],'f',i*.7)).join('');
 const near=[[70,300,150,1.25],[205,306,118,1.05],[1060,304,140,1.2],[1150,308,112,1]].map((p,i)=>palm28(p[0],p[1],p[2],p[3],'n',i*.9+.3)).join('');
 const mid=[[300,270,96,.9],[360,274,78,.8],[860,272,92,.9],[800,276,70,.75]].map((p,i)=>palm28(p[0],p[1],p[2],p[3],'m',i*.6+.2)).join('');
 return `<svg class="oasis28" viewBox="0 0 1200 320" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
 <defs><linearGradient id="o28w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5FD4C6"/><stop offset="1" stop-color="#17B3A3"/></linearGradient>
 <linearGradient id="o28q" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--q1)"/><stop offset="1" stop-color="var(--q2)"/></linearGradient>
 <radialGradient id="o28s"><stop offset="0" stop-color="var(--sun)" stop-opacity=".95"/><stop offset=".35" stop-color="var(--sun)" stop-opacity=".35"/><stop offset="1" stop-color="var(--sun)" stop-opacity="0"/></radialGradient></defs>
 <circle class="sun" cx="980" cy="70" r="120" fill="url(#o28s)"/><circle class="sun" cx="980" cy="70" r="26" fill="var(--sun)"/>
 <path class="q" fill="url(#o28q)" d="M380 262C410 230 430 170 470 160C500 152 512 120 548 116C578 112 590 140 612 128C636 114 650 92 690 96C730 100 742 138 770 146C800 154 816 196 846 214C870 230 900 248 930 262z"/>
 <path class="qs" d="M470 178C520 172 560 150 610 150M548 128C600 126 650 112 700 116M500 210C580 200 660 184 760 190M440 236C540 228 660 226 860 236" />
 <g class="pal"><path d="M556 262V214h14v-8h8v8h12v-8h8v8h12v-8h8v8h14v48z"/><path d="M596 214c0-26 13-42 31-46 18 4 31 20 31 46z" class="dm"/><path d="M627 168v-12" class="mn"/><circle cx="627" cy="153" r="3" class="mn"/><path d="M640 262V196h22v66z"/><path d="M640 196l11-14 11 14z" class="dm"/><path d="M606 262v-18a9 9 0 0 1 18 0v18z" class="dr"/></g>
 ${far}${mid}
 <path class="gr" d="M0 278C200 262 420 270 600 268C800 266 1000 258 1200 270V320H0z"/>
 <ellipse class="sp" cx="600" cy="296" rx="210" ry="18" fill="url(#o28w)"/><path class="wv" d="M450 294h80M560 300h110M690 292h70M500 302h40"/>
 ${near}
 <g class="gl"><circle cx="300" cy="120" r="2"/><circle cx="520" cy="80" r="1.6"/><circle cx="760" cy="110" r="2.2"/><circle cx="880" cy="60" r="1.5"/><circle cx="180" cy="90" r="1.8"/></g></svg>`}
function sky28(){const h=new Date().getHours();return h<6||h>=19?'night':h<10?'dawn':h<15?'day':'dusk'}
/* home */
{const _ov=openVeil;openVeil=function(){_ov();const v=$('#veil');v.classList.add('v28');
 const G=dayGrid(),busy=G.rows.filter(r=>r.c),live=busy.find(r=>r.st==='now'),nx=busy.find(r=>r.st==='next'),m=live||nx,dd=new Date(),h=dd.getHours(),per=S.settings.period,ST={done:'انتهت',now:'الآن',next:'قادمة'};
 const greet=h<12?'صباح الخير':'مساء الخير',done=busy.filter(r=>r.st==='done').length;
 let card;if(m){const c=m.c,l=m.l,pct=live?Math.min(100,Math.round((G.cur-m.m)/per*100)):0;
  card=`<div class="nw28" style="--cc:${ccOf(c)}" data-subj="${subjOf(c).k}"><div class="nh"><span class="sg">${sIc(c,26)}</span><span><small>${live?'<i class="lv"></i> الحصة الآن':(G.off?'أول حصة يوم '+hd(G.d,{weekday:'long'}):'الحصة التالية')}</small><b>${tfmt(m.t)} – ${t2(m.m+per)}</b></span>${live?`<span class="pc"><svg viewBox="0 0 36 36"><circle cx="18" cy="18" r="15"/><circle cx="18" cy="18" r="15" class="v" style="stroke-dasharray:94.2;stroke-dashoffset:${94.2*(1-pct/100)}"/></svg><em>${pct}%</em></span>`:''}</div>
  <div class="nc">${esc(c.name)} · ${esc(c.subject||'')}</div><h2>${esc(l.title)}</h2><p>${esc(l.unit||'')}${l.pages?' · ص '+esc(l.pages):''}</p>
  <button class="go" data-vgo="${c.id}" data-vl="${l.id}">${ic('play',20)} ${live?'ادخل الحصة':'ابدأ الحصة'}</button></div>`}
 else card=`<div class="nw28" style="--cc:#0B5D47"><div class="nh"><span class="sg">${ic('check',24)}</span><span><small>${busy.length?'انتهت حصصك اليوم':'لا حصص لك اليوم'}</small><b>يومك اكتمل</b></span></div><h2>أحسنت</h2><p>آخر لوح: ${esc(cls().name)} · ${esc(lsn().title)}</p><button class="go" data-vclose>${ic('board',20)} افتح اللوح</button></div>`;
 const tiles=G.rows.map((r,i)=>{const brk=i>0&&r.m-G.rows[i-1].m>per+10?`<div class="br28" aria-label="الفسحة"><span>الفسحة</span></div>`:'';
  if(!r.c)return brk+`<div class="pt28 free is-${r.st}"><span class="n">${r.i+1}</span><b class="t">${tfmt(r.t)}</b><span class="c">فراغ</span></div>`;
  const pct=r.st==='now'?Math.min(100,Math.round((G.cur-r.m)/per*100)):0;
  return brk+`<button class="pt28 busy is-${r.st}" style="--cc:${ccOf(r.c)}" data-subj="${subjOf(r.c).k}" data-per="${r.c.id}" data-perl="${r.l.id}"><span class="n">${r.i+1}</span><b class="t">${tfmt(r.t)}</b><span class="ic">${sIc(r.c,18)}</span><span class="c">${esc(r.c.name)}</span><span class="l">${esc(r.l.title)}</span><span class="s">${r.st==='now'?'<i class="lv"></i>':''}${ST[r.st]}</span>${pct?`<i class="pb" style="width:${pct}%"></i>`:''}</button>`}).join('');
 const cards=v.querySelector('.hcg');const cg=cards?cards.outerHTML:'';
 v.innerHTML=`<div class="home28" data-sky="${sky28()}" role="dialog" aria-label="الرئيسية">
 <section class="hero28">${scene28()}<header class="tb28"><span class="hbrand">${LOGO}<span><b>لَوح</b><small>واحة الأحساء</small></span></span><span class="ha28"><button class="hx" data-hset>${ic('gear',18)}<span>الإعدادات</span></button><button class="hx" data-vclose>${ic('board',18)}<span>اللوح</span></button></span></header>
 <div class="hg28"><small>${hd(dd,{weekday:'long',day:'numeric',month:'long'})}</small><h1>${greet}</h1><p>${G.off?'لا دوام اليوم. هذه حصص يوم '+hd(G.d,{weekday:'long'})+'.':`لديك <b>${busy.length}</b> حصص اليوم${done?'، أنهيت <b>'+done+'</b>':''}.`}</p></div>${card}</section>
 <section class="day28"><h3>${ic('cal',18)} ${G.off?'حصص يوم '+hd(G.d,{weekday:'long'}):'يومك'}</h3><div class="tl28">${tiles}</div></section>
 <section class="cls28"><h3>${ic('grid',18)} فصولي</h3>${cg}</section></div>`;
 v.hidden=false;v.scrollTop=0}}
