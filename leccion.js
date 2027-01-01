// Motor de las lecciones nuevas (de la 4 en adelante): navegación, repaso, avance guardado y gráficas.
// Cada lección solo pone sus partes (<section data-t>), sus preguntas y sus datos. Uso: const L=Lec(llave,estado inicial);... L.empieza({n,Q,draw,fin})
(()=>{
const $=i=>document.getElementById(i);
const col=k=>k[3]>=k[0]?'var(--up)':'var(--dn)'; // k = [apertura, máximo, mínimo, cierre]
const vela=(k,x,w,y)=>{const t=y(Math.max(k[0],k[3])),b=y(Math.min(k[0],k[3]));return`<path d="M${x} ${y(k[1])}V${y(k[2])}" stroke="${col(k)}" stroke-width="${w>30?4:1.5}"/><rect x="${x-w/2}" y="${t}" width="${w}" height="${Math.max(2,b-t)}" rx="${w>30?4:0}" fill="${col(k)}"/>`};
const pj=(red,m)=>{const a=red?'#f2495c':'#1fc77e',d=red?'#c02a40':'#119a5e',i='#13203f';return`<svg viewBox="0 0 120 168" aria-hidden="true"><path d="M60 6V40M42 132V154M78 132V154" stroke="${d}" stroke-width="9" stroke-linecap="round"/><path d="M34 156h16M70 156h16" stroke="#fff" stroke-width="10" stroke-linecap="round"/><path d="M20 84Q6 ${m==='yay'?'76 6 54':'90 8 108'}M100 84Q114 ${m==='yay'?'76 114 54':'90 112 108'}" stroke="${d}" stroke-width="9" fill="none" stroke-linecap="round"/><rect x="18" y="28" width="84" height="108" rx="16" fill="${a}"/><circle cx="43" cy="66" r="15" fill="#fff"/><circle cx="77" cy="66" r="15" fill="#fff"/><circle cx="46" cy="68" r="7.5" fill="${i}"/><circle cx="80" cy="68" r="7.5" fill="${i}"/>${red?`<path d="M32 46h20M68 46h20" stroke="${i}" stroke-width="4" stroke-linecap="round"/>`:''}<path d="${m==='yay'?'M44 92Q60 118 76 92Z':'M48 95Q60 107 72 95'}" fill="${m==='yay'?i:'none'}" stroke="${i}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>`};
const quieto=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
const V=window.V={$,vela,pj,quieto,cop:n=>(n<0?'-':'')+'$'+Math.round(Math.abs(n)).toLocaleString('es-CO'),usd:n=>'USD '+n.toLocaleString('es-CO',{maximumFractionDigits:n<1000?2:0}),dec:(n,d=1)=>n.toFixed(d).replace('.',','),
lim:c=>[Math.min(...c.map(k=>k[2])),Math.max(...c.map(k=>k[1]))],
// velas con dibujos encima o debajo: ex(y,x,ancho,alto,paso)
chart(el,c,n,lo,hi,ex,der=0){const W=el.clientWidth;if(!W)return;const H=+el.getAttribute('height'),y=v=>H-24-(v-lo)/(hi-lo)*(H-48),sp=(W-20-der)/n,x=i=>10+sp*(i+.5);el.innerHTML=(ex?ex(y,x,W,H,sp):'')+c.map((k,i)=>vela(k,x(i),Math.max(2.5,sp*.66),y)).join('')},
raya:(y,x1,x2,c,d='')=>`<path d="M${x1} ${y}H${x2}" stroke="${c}" stroke-width="2.5" ${d?`stroke-dasharray="${d}"`:''}/>`,
// juego: una gráfica en pausa, dos botones y la respuesta real. o={svg,bot,msg,G,ini:g=>velas visibles,pinta(g,n,i),texto(g,bien,i,todas),lista,sig}
anima(de,a,paso,fin){if(quieto()){paso(a);fin();return 0}let f=de;const t=setInterval(()=>{f++;paso(f);if(f>=a){clearInterval(t);fin()}},150);return t}};
document.querySelectorAll('[data-c]').forEach(e=>e.insertAdjacentHTML('afterbegin',pj(e.dataset.c==='r')));
window.son&&(son.velita=pj(false,'yay'));
window.Lec=(KEY,st0)=>{const S=[...document.querySelectorAll('section')],nuevo=()=>JSON.parse(JSON.stringify({v:0,q:{},...st0}));let cur=0,o;
const L={st:nuevo(),save(){try{localStorage.setItem(KEY,JSON.stringify(L.st))}catch{}},
pinta(){o.draw[cur]?.()},
quiz(id){const st=L.st,Q=o.Q;$(id).innerHTML=Q[id].map((q,i)=>{const a=st.q[id+i]||[],ok=a.includes(q[2]);return`<fieldset><legend>${q[0]}</legend>${dib.q(`l${o.n}${id}${i}`,a.at(-1))}${q[1].map((p,j)=>`<button class="b o ${ok&&j===q[2]?'ok':''}" data-q="${id}" data-i="${i}" data-j="${j}" ${ok||a.includes(j)?'disabled':''}>${p[0]}${ok&&j===q[2]?' ✓':''}</button>`).join('')}<div aria-live="polite">${a.length?`<p><b>${ok?'Eso es.':'Todavía no. Prueba otra.'}</b> ${q[1][a.at(-1)][1]}</p>`:''}</div></fieldset>`}).join('');
 document.querySelectorAll(`[data-q=${id}]`).forEach(b=>b.onclick=()=>{const i=b.dataset.i,k=id+i,bien=+b.dataset.j===Q[id][i][2];(st.q[k]=st.q[k]||[]).push(+b.dataset.j);L.save();L.quiz(id);bien?son.ok(`[data-q=${id}][data-i='${i}'].ok`):son.no();if(id==='q2'&&$('again'))son.fin();$(id).querySelector(`[data-i="${i}"]:not(:disabled)`)?.focus()});
 if(id==='q2')fin()}};
function fin(){const Q=o.Q.q2,st=L.st;if(!Q.every((q,i)=>(st.q['q2'+i]||[]).includes(q[2]))){$('fin').innerHTML='';return}
 const n=Q.filter((q,i)=>st.q['q2'+i][0]===q[2]).length;
 $('fin').innerHTML=`<div style="display:flex;justify-content:center;gap:18px"><div style="width:104px">${pj(0,'yay')}</div><div style="width:104px">${pj(1,'yay')}</div></div><div class="k"><p><strong>Terminaste la lección. ${n} de ${Q.length} al primer intento.</strong></p>${o.fin.map(t=>`<p>${t}</p>`).join('')}</div><button class="b" id="again">Empezar de nuevo</button><p></p>`;
 $('again').onclick=()=>{L.st=nuevo();o.reinicia?.();L.save();Object.keys(o.Q).forEach(L.quiz);go(0)}}
function show(foc){const i=S.findIndex(s=>s.id===location.hash.slice(1));cur=i<0?0:i;o.sale?.();S.forEach((s,j)=>s.hidden=j!==cur);L.st.v=Math.max(L.st.v,cur);L.save();
 document.querySelectorAll('nav button').forEach((b,j)=>{b.toggleAttribute('aria-current',j===cur);b.className=j<=L.st.v?'v':''});$('don').textContent=`Parte ${cur+1} de ${S.length}: ${S[cur].dataset.t}`;
 $('pv').hidden=!cur;$('nx').hidden=cur===S.length-1;$('nx').classList.add('m');$('nx').textContent='Siguiente';L.pinta();scrollTo(0,0);if(foc)S[cur].querySelector('h1,h2').focus({preventScroll:true})}
const go=i=>{location.hash=S[i].id};
L.empieza=p=>{o=p;$('nav').innerHTML=S.map((s,i)=>`<button data-n="${i}" aria-label="${s.dataset.t}"></button>`).join('');$('nx').onclick=()=>go(cur+1);$('pv').onclick=()=>go(cur-1);document.querySelectorAll('[data-n]').forEach(b=>b.onclick=()=>go(+b.dataset.n));
 addEventListener('hashchange',()=>show(true));let lw=innerWidth;addEventListener('resize',()=>{if(innerWidth!==lw){lw=innerWidth;L.pinta()}});
 try{Object.assign(L.st,JSON.parse(localStorage.getItem(KEY)||'{}'))}catch{}Object.keys(o.Q).forEach(L.quiz);show()};
// juego de dos botones: g.c velas, g.n visibles antes de decidir, g.r respuesta (1 o 0). Guarda las respuestas en st.g
L.juego=j=>{let ver=false,fr=999,t=0;const G=j.G,dibuja=()=>{const st=L.st,all=st.g.length===G.length,op=ver||all,i=op?st.g.length-1:st.g.length,g=G[i],n=op?Math.min(g.c.length,fr):g.n,done=op&&n===g.c.length;
 $('nx').classList.toggle('m',all);$('nx').textContent=all?'Siguiente':'Saltar el juego';$(j.bot).hidden=op;j.pinta(g,n,i);
 if(!done){$(j.msg).innerHTML='';return}
 const ac=st.g.filter((a,q)=>a===G[q].r).length,[a,b]=j.texto(g,st.g[i]===g.r,all);
 $(j.msg).innerHTML=`<div class="k"><p><strong>${st.g[i]===g.r?'Acertaste':'Esta vez no'}: ${a}</strong></p><p>Llevas ${ac} de ${i+1}. ${b}</p></div><button class="b ${all?'':'m'}" id="gn" style="width:100%">${all?'Jugar otra vez':'Siguiente gráfica'}</button>`;
 $('gn').onclick=()=>{if(all)L.st.g=[];ver=false;L.save();dibuja();$(j.svg).scrollIntoView({block:'center'})}};
 $(j.bot).querySelectorAll('[data-g]').forEach(b=>b.onclick=()=>{const st=L.st;if(st.g.length>=G.length)return;st.g.push(+b.dataset.g);ver=true;L.save();clearInterval(t);const i=st.g.length-1,g=G[i],[lo,hi]=V.lim(g.c);$(j.svg).scrollIntoView({block:'center'});
  t=V.anima(g.n,g.c.length,f=>{fr=f;dibuja();son.precio((g.c[f-1][3]-lo)/(hi-lo))},()=>{fr=999;dibuja();st.g[i]===g.r?son.ok('#'+j.msg+' .k'):son.no()})});
 return{dibuja,para(){clearInterval(t);fr=999},nuevo(){ver=false}}};
return L}})();
