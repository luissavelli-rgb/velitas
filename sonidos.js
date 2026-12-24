// Sonidos suaves de Velitas, hechos en el navegador (sin archivos de audio).
// son.tap() toque · son.ok(selector) acierto, con animación sobre ese elemento · son.no() prueba otra · son.precio(0..1) nota según la altura · son.sube()/son.baja() · son.fin() logro
(()=>{
const KEY='velitas-sonido',ESC=[261.6,293.7,329.6,392,440,523.3,587.3,659.3,784,880,1046.5];
let on=true,cx,out,pend=false;try{on=localStorage.getItem(KEY)!=='no'}catch{}
function abrir(){if(!on)return null;try{if(!cx){cx=new(window.AudioContext||window.webkitAudioContext)();out=cx.createGain();out.gain.value=.5;
 const lim=cx.createDynamicsCompressor(),eco=cx.createDelay(.5),vol=cx.createGain(),filtro=cx.createBiquadFilter();eco.delayTime.value=.17;vol.gain.value=.2;filtro.type='lowpass';filtro.frequency.value=1800;
 out.connect(lim);out.connect(eco);eco.connect(filtro);filtro.connect(vol);vol.connect(lim);vol.connect(eco);lim.connect(cx.destination)}
 if(cx.state==='suspended')cx.resume();return cx}catch{return null}}
// una nota de marimba: tono redondo con un brillo corto encima
function nota(f,t=0,v=.3,d=.45){const c=abrir();if(!c)return;const a=c.currentTime+t+.005;[[1,v,d],[4,v*.16,d*.22]].forEach(([m,g,l])=>{const o=c.createOscillator(),e=c.createGain();o.frequency.value=f*m;e.gain.setValueAtTime(0,a);e.gain.linearRampToValueAtTime(g,a+.006);e.gain.exponentialRampToValueAtTime(.0008,a+l);o.connect(e);e.connect(out);o.start(a);o.stop(a+l+.02)})}
const hacer=f=>(...a)=>{pend=false;window.son.ultimo=f.name;f(...a)};
// celebración: el botón salta y brilla, caen velitas de colores y Velita se asoma
let racha=0,capa,turno=0;const quieta=matchMedia('(prefers-reduced-motion:reduce)'),FR=['¡Eso es!','¡Muy bien!','¡Así se lee!','¡Lo viste!','¡Qué buen ojo!'];
function base(){if(!capa){capa=document.createElement('div');capa.id='fiesta';capa.setAttribute('aria-hidden','true');capa.style.cssText='position:fixed;inset:0;overflow:hidden;pointer-events:none;z-index:9';document.body.append(capa)}return capa}
function papelitos(x,y,n){if(quieta.matches)return;const c=base();for(let i=0;i<n;i++){const p=document.createElement('i'),q=['#2fc98c','#f7d046','#fff','#2fc98c','#ff6b61'][i%5],g=Math.random()*6.28,v=60+Math.random()*130;
 p.style.cssText=`position:absolute;left:${x-4}px;top:${y-9}px;width:8px;height:18px;border-radius:2px;background:linear-gradient(${q},${q}) center/8px 11px no-repeat,linear-gradient(${q},${q}) center/2px 18px no-repeat`;c.append(p);
 const a=Math.cos(g)*v,b=Math.sin(g)*v-90,t=Math.random()*720-360;p.animate([{transform:'none',opacity:1},{transform:`translate(${a}px,${b}px) rotate(${t/2}deg)`,opacity:1,offset:.35,easing:'ease-in'},{transform:`translate(${a*1.3}px,${b+330}px) rotate(${t}deg)`,opacity:0}],{duration:1300+Math.random()*600,easing:'ease-out'}).onfinish=()=>p.remove()}}
function celebra(q){const e=typeof q==='string'?document.querySelector(q):q;if(e)e.animate([{boxShadow:'0 0 0 0 #2fc98c'},{boxShadow:'0 0 26px 6px #2fc98c',offset:.3},{boxShadow:'0 0 0 0 #2fc98c00'}],{duration:1100});if(quieta.matches)return;
 if(e)e.animate([{transform:'scale(1)'},{transform:'scale(.96)'},{transform:'scale(1.05)'},{transform:'scale(.99)'},{transform:'scale(1)'}],{duration:480,easing:'ease-out'});
 const r=e?.getBoundingClientRect(),y=r?Math.min(innerHeight-80,Math.max(80,r.top+Math.min(r.height,300)/2)):innerHeight/2;papelitos(r?r.left+r.width/2:innerWidth/2,y,28);
 const c=base();c.querySelector('.salta')?.remove();const d=document.createElement('div');d.className='salta';d.style.cssText='position:absolute;right:14px;bottom:0;width:104px;text-align:center';
 d.innerHTML=`<span style="display:inline-block;white-space:nowrap;background:#f7d046;color:#1b1500;font:800 17px Figtree,system-ui,sans-serif;border-radius:12px;padding:6px 12px;margin:0 0 6px -60px">${FR[turno++%FR.length]}</span>${window.son.velita||''}`;const v=d.querySelector('svg');if(v)v.style.cssText='background:none;border-radius:0;width:104px';c.append(d);
 d.animate([{transform:'translateY(110%)'},{transform:'translateY(-14px)',offset:.16},{transform:'translateY(0)',offset:.24},{transform:'translateY(-26px)',offset:.36},{transform:'translateY(0)',offset:.48},{transform:'translateY(-12px)',offset:.57},{transform:'translateY(0)',offset:.66},{transform:'translateY(0)',offset:.84},{transform:'translateY(110%)'}],{duration:1900,easing:'ease-in-out',fill:'forwards'}).onfinish=()=>d.remove()}
const S={tap(){nota(523.3,0,.14,.16)},ok(q){const k=2**(Math.min(racha++,4)*2/12);[523.3,659.3,784,1046.5].forEach((f,i)=>nota(f*k,i*.075,.26,i===3?1:.35));[1568,2093].forEach((f,i)=>nota(f*k,.34+i*.07,.09,.7));setTimeout(()=>celebra(q),0)},no(){racha=0;nota(329.6,0,.2,.3);nota(293.7,.11,.18,.4)},
 precio(x){nota(ESC[Math.max(0,Math.min(10,Math.round(x*10)))],0,.15,.22)},sube(){[392,523.3,659.3].forEach((f,i)=>nota(f,i*.08,.22,.5))},baja(){[659.3,523.3,392].forEach((f,i)=>nota(f,i*.08,.22,.5))},
 fin(){const z=.75;[392,523.3,659.3,784].forEach((f,i)=>nota(f,z+i*.11,.24,.6));[523.3,659.3,784,1046.5].forEach(f=>nota(f,z+.5,.17,1.6));setTimeout(()=>papelitos(innerWidth/2,innerHeight*.35,60),z*1000+450)}};
window.son={ultimo:''};for(const k in S)window.son[k]=hacer(S[k]);
// cada botón suena con un toque, a menos que haya sonado algo más preciso
addEventListener('click',e=>{const b=e.target.closest?.('button');if(!b||b.id==='son')return;pend=true;setTimeout(()=>{if(pend)window.son.tap()},0)},true);
const h=document.querySelector('.mk,.top');if(h){const b=document.createElement('button');b.id='son';b.type='button';b.style.cssText='float:right;min-height:44px;margin:-9px 0 0 8px;padding:0 4px;border:0;background:none;color:var(--g);font:600 15px Figtree,system-ui,sans-serif;cursor:pointer';
 const ver=()=>{b.textContent=on?'Sonido: sí':'Sonido: no';b.setAttribute('aria-pressed',on)};ver();b.onclick=()=>{on=!on;try{localStorage.setItem(KEY,on?'si':'no')}catch{}ver();if(on)window.son.ok();else cx?.suspend()};h.prepend(b)}
})();
