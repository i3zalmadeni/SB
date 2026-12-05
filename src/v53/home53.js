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
  <button class="out53" ${signed?'data-lc-out':'data-lc-in'}>${ic(signed?'out53':'in53',18)}<span>${signed?'تسجيل الخروج':'الدخول بحساب النواة'}</span></button>`);
 const clk=q('#clk36');if(clk)q('.ck53').append(clk);else q('.ck53').innerHTML=`<b class="clk clk36" id="clk36">${clockHTML36(d)}</b>`;
 if(wc)wc.remove();
 if(now){const hr=document.createElement('section');hr.className='hero53';now.replaceWith(hr);hr.append(now)}
 H.classList.add('l53');$('#veil').classList.add('v53')}}
/* ===== end v53 ===== */
