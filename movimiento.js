// Movimiento de Velitas: lo que aparece entra suave, las velas se dibujan una por una y los personajes respiran y parpadean.
(()=>{
const quieto=matchMedia('(prefers-reduced-motion:reduce)'),css=document.createElement('style');
css.textContent=`@media(prefers-reduced-motion:no-preference){
section:not([hidden])>*,#bv>*{animation:entra .5s cubic-bezier(.2,.8,.3,1) backwards}
${[2,3,4,5,6].map(i=>`section:not([hidden])>:nth-child(${i}),#bv>:nth-child(${i}){animation-delay:${(i-1)*.07}s}`).join('')}section:not([hidden])>:nth-child(n+7){animation-delay:.42s}
#em>*,#gm>*,#re>*,#pm>*,.op{animation:entra .4s ease-out backwards}.op:nth-child(2){animation-delay:.07s}.op:nth-child(3){animation-delay:.14s}.op:nth-child(4){animation-delay:.21s}.op:nth-child(5){animation-delay:.28s}
.bar i::before,.le i::before{animation:crece 1s cubic-bezier(.2,.8,.3,1) backwards .2s}
.ch>svg,.duo svg{animation:respira 2.6s ease-in-out infinite;transform-origin:50% 100%}.duo svg+svg{animation-delay:-1.1s}.ch>div{transform-origin:0 50%}
svg circle[r="15"],svg circle[r="7.5"]{animation:parpadea 4.2s infinite;transform-box:fill-box;transform-origin:center}
.b{transition:transform .12s,border-color .2s,background .2s}.b:active:not(:disabled){transform:scale(.96)}
.b.m:not(:disabled){animation:late 3.2s ease-in-out infinite 1.5s}
}
@keyframes entra{from{opacity:0;transform:translateY(16px)}}@keyframes crece{from{width:0}}
@keyframes respira{50%{transform:translateY(-4px) scaleY(1.025)}}@keyframes parpadea{0%,94%,100%{transform:scaleY(1)}97%{transform:scaleY(.08)}}
@keyframes late{0%,86%,100%{box-shadow:0 0 0 0 #f7d04600}91%{box-shadow:0 0 0 7px #f7d04644}}`;
document.head.append(css);
// dibuja las velas de una gráfica de izquierda a derecha
function velas(s){if(quieto.matches||!s)return;const e=[...s.children].filter(x=>(x.tagName==='rect'&&!x.getAttribute('rx'))||(x.tagName==='path'&&x.getAttribute('stroke-width')==='1.5')||(x.tagName==='rect'&&x.getAttribute('rx')==='0'));if(e.length<20)return;
 e.forEach((x,i)=>x.animate([{opacity:0,transform:'translateY(14px)'},{opacity:1,transform:'none'}],{duration:260,delay:i*Math.min(10,900/e.length),fill:'backwards',easing:'ease-out'}))}
window.mueve={velas};
const vista=s=>setTimeout(()=>s.querySelectorAll('svg').forEach(velas),30);
new MutationObserver(l=>l.forEach(m=>{if(m.target.tagName==='SECTION'&&!m.target.hidden)vista(m.target)})).observe(document.body,{attributes:true,attributeFilter:['hidden'],subtree:true});
addEventListener('load',()=>document.querySelectorAll('section:not([hidden])').forEach(vista));
})();
