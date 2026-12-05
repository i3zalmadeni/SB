/* ===== v37 home layout: full-height day column, now card, classes grid ===== */
{const _h=openVeil;openVeil=function(){_h();const H=document.querySelector('.home29');if(!H||H.classList.contains('l37'))return;
 const q=s=>H.querySelector(s),hd=q('.hd29'),br=q('.hbrand'),st=q('.st36'),ha=q('.ha28'),wc=q('.wc30'),now=q('.now29'),day=q('.day29'),sh=q('.sh29'),cg=q('.cg29'),be=q('.bento29');
 const sd=document.createElement('aside');sd.className='sd37';const mn=document.createElement('div');mn.className='mn37';const tp=document.createElement('div');tp.className='tp37';
 if(br)sd.append(br);if(day)sd.append(day);
 if(st)tp.append(st);if(ha)tp.append(ha);mn.append(tp);
 [wc,now,sh,cg].forEach(e=>e&&mn.append(e));
 hd&&hd.remove();be&&be.remove();
 H.prepend(mn);H.prepend(sd);H.classList.add('l37');
 const cur=day&&day.querySelector('.pr29.s-now,.pr29.s-next');if(cur)setTimeout(()=>cur.scrollIntoView({block:'nearest'}),50)}}
