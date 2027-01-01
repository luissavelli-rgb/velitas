// Dibujos animados de las lecciones: cada explicación y cada pregunta tiene su gráfica.
// En la página: <div data-dib="nombre"></div>. En las preguntas: dib.q('l1q10', opción elegida).
(()=>{
const U='#2fc98c',R='#ff6b61',Y='#f7d046',G='#8fa6d6',B='#fff';
const css=document.createElement('style');
css.textContent=`
.dib{position:relative;margin:14px auto 18px;max-width:480px;cursor:pointer}.dib svg{border-radius:14px}
.dib p{margin:8px 52px 0 2px;color:var(--g);font-size:15px;line-height:1.4}
.dib>button{position:absolute;right:0;bottom:-8px;width:44px;height:44px;border:0;background:none;color:var(--g);font:800 22px/1 Figtree,system-ui,sans-serif;cursor:pointer}
.dib.mini{margin:0 0 10px}.dib.mini svg{background:#050c1d}
.dib text{font:800 14px Figtree,system-ui,sans-serif}
.duos{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin:14px 0}.duos>div{background:var(--p);border-radius:12px;padding:10px}.duos b{display:block;font-size:20px}.duos span{font-size:14px;line-height:1.35;color:var(--g);display:block}
@media(min-height:620px){.fija{position:sticky;top:6px;z-index:3;margin-bottom:10px;box-shadow:0 0 0 6px var(--bg)}}
@media(prefers-reduced-motion:no-preference){
.dib:not(.va) .z{opacity:0}
.va .z{animation:zf .4s ease-out backwards;animation-delay:var(--d)}
.va .zc{animation:zc .32s ease-out backwards;animation-delay:var(--d);transform-box:fill-box}
.va .zl{stroke-dasharray:1;animation:zl .8s ease-in-out backwards;animation-delay:var(--d)}
.va .zp{animation:zp .45s cubic-bezier(.3,1.6,.5,1) backwards;animation-delay:var(--d);transform-box:fill-box;transform-origin:center}
.va .zz{animation:zp .45s cubic-bezier(.3,1.6,.5,1) backwards,zz 1.6s ease-in-out infinite;animation-delay:var(--d),calc(var(--d) + .5s);transform-box:fill-box;transform-origin:center}
.va .zm{animation:zm 5s ease-in-out infinite;animation-delay:var(--d)}
.ya .z:not(.zz):not(.zm){animation:none}}
@keyframes zf{from{opacity:0}}@keyframes zc{from{opacity:0;transform:scaleY(0)}}@keyframes zl{from{stroke-dashoffset:1}to{stroke-dashoffset:0}}
@keyframes zp{from{opacity:0;transform:scale(.3)}}@keyframes zz{50%{transform:scale(1.14)}}
@keyframes zm{0%,25%{transform:none}50%,75%{transform:translateY(var(--m))}}`;
document.head.append(css);

// lienzo: n espacios para velas, precios de 0 a 100. d = segundos de espera antes de aparecer
function lienzo(n,H=150,der=0){let s='';const sp=(320-der)/n,x=i=>10+sp*(i+.5),y=v=>H-12-v/100*(H-24),w=Math.min(24,sp*.62);
 const st=d=>`style="--d:${(+d).toFixed(2)}s"`,o={x,y,sp,H,
 // cierres; cada vela abre donde cerró la anterior. [cierre, máximo, mínimo] para mechas a mano
 velas(a,ini,{i=0,d=0,p=.1,op=1}={}){let ab=ini;a.forEach((k,j)=>{const [c,mx,mn]=Array.isArray(k)?k:[k],hi=mx??Math.max(ab,c)+3+j*7%4,lo=mn??Math.min(ab,c)-3-j*5%4,f=c>=ab?U:R,t=y(Math.max(ab,c)),X=x(i+j);
  s+=`<g opacity="${op}"><path class="z" ${st(d+j*p)} d="M${X} ${y(hi)}V${y(lo)}" stroke="${f}" stroke-width="2"/><rect class="z zc" style="--d:${(d+j*p).toFixed(2)}s;transform-origin:50% ${c>=ab?100:0}%" x="${X-w/2}" y="${t}" width="${w}" height="${Math.max(2.5,Math.abs(y(ab)-y(c)))}" rx="2" fill="${f}"/></g>`;ab=c});return o},
 lin(v,t,{c=Y,d=0,a=0,b=n,r='',ty=-7,fin}={}){const X=x(a)-sp/2,Z=x(b-1)+sp/2;s+=`<path class="z ${r?'':'zl'}" pathLength="${r?'':1}" ${st(d)} d="M${X} ${y(v)}H${Z}" stroke="${c}" stroke-width="3" ${r?`stroke-dasharray="${r}"`:''}/>`.replace(' pathLength=""','');if(t)o.txt(fin?Z+6:X,y(v)+(fin?5:ty),t,{c,d:d+.4,px:1});return o},
 zona(a,b,{c=Y,d=0,i=0,j=n}={}){s+=`<rect class="z" ${st(d)} x="${x(i)-sp/2}" y="${y(b)}" width="${sp*(j-i)}" height="${y(a)-y(b)}" rx="4" fill="${c}" fill-opacity=".24"/>`;return o},
 poli(p,{c=Y,d=0,g=3}={}){s+=`<polyline class="z zl" pathLength="1" ${st(d)} fill="none" stroke="${c}" stroke-width="${g}" stroke-linejoin="round" stroke-linecap="round" points="${p.map(q=>x(q[0]).toFixed(1)+','+y(q[1]).toFixed(1)).join(' ')}"/>`;return o},
 aro(i,v,{c=B,d=0,r=11,m=1}={}){s+=`<circle class="z ${m?'zz':'zp'}" ${st(d)} cx="${x(i)}" cy="${y(v)}" r="${r}" fill="none" stroke="${c}" stroke-width="2.5"/>`;return o},
 fle(i,v,k,u,{c=B,d=0}={}){const X=x(k),Z=y(u),a=Math.atan2(Z-y(v),X-x(i)),q=r=>`${(X-11*Math.cos(a+r)).toFixed(1)} ${(Z-11*Math.sin(a+r)).toFixed(1)}`;s+=`<path class="z zl" pathLength="1" ${st(d)} d="M${x(i)} ${y(v)}L${X} ${Z}" stroke="${c}" stroke-width="3" stroke-linecap="round" fill="none"/><path class="z" ${st(d+.6)} d="M${q(.5)}L${X} ${Z}L${q(-.5)}" stroke="${c}" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;return o},
 txt(i,v,t,{c=B,d=0,a='start',px=0,f=14,z=0}={}){s+=`<text class="z ${z?'zz':''}" x="${px?i:x(i)}" y="${px?v:y(v)+5}" text-anchor="${a}" style="--d:${(+d).toFixed(2)}s;fill:${c};font-size:${f}px;paint-order:stroke;stroke:#050c1d;stroke-width:4px;stroke-linejoin:round">${t}</text>`;return o},
 caja(i,j,t='?',{d=0,c='#1c3568'}={}){s+=`<rect class="z" ${st(d)} x="${x(i)-sp/2}" y="8" width="${sp*(j-i)}" height="${H-16}" rx="7" fill="${c}"/>`;if(t)o.txt((x(i)+x(j-1))/2,H/2+9,t,{px:1,a:'middle',d:d+.1,f:26,z:1});return o},
 marco(i,j,a,b,{d=0,c=Y}={}){s+=`<rect class="z zz" ${st(d)} x="${x(i)-sp/2}" y="${y(b)}" width="${sp*(j-i)}" height="${y(a)-y(b)}" rx="8" fill="none" stroke="${c}" stroke-width="2.5"/>`;return o},
 // barras: [alto 0 a 100, color, texto de arriba, texto de abajo]
 barras(a,{i=0,d=0,p=.25}={}){a.forEach((b,j)=>{const X=x(i+j),W=sp*.68,h=(H-50)*b[0]/100,q=(d+j*p).toFixed(2);s+=`<rect class="z zc" style="--d:${q}s;transform-origin:50% 100%" x="${X-W/2}" y="${H-24-h}" width="${W}" height="${Math.max(2,h)}" rx="4" fill="${b[1]}"/>`;if(b[2])o.txt(X,H-30-h,b[2],{px:1,a:'middle',d:+q+.2});if(b[3])o.txt(X,H-8,b[3],{px:1,a:'middle',c:G,d:q,f:12})});return o},
 // fichas ✓ y ×
 fichas(a,{i=0,v=50,d=0,p=.12,r=13}={}){a.forEach((b,j)=>{const X=x(i+j),q=(d+j*p).toFixed(2),c=b===1?U:b===0?R:'#1c3568';s+=`<g class="z zp" style="--d:${q}s"><circle cx="${X}" cy="${y(v)}" r="${r}" fill="${c}"/><text x="${X}" y="${y(v)+5}" text-anchor="middle" style="fill:${b===1||b===0?'#07122a':B}">${b===1?'✓':b===0?'×':'?'}</text></g>`});return o},
 mueve(f,m,d=0){const a=s;s='';f(o);s=a+`<g class="zm" style="--m:${m}px;--d:${d}s">${s}</g>`;return o},
 fin:()=>`<svg viewBox="0 0 340 ${H}" aria-hidden="true">${s}</svg>`};return o}
const L=lienzo,ok=(o,i,v,d,t='✓')=>o.txt(i,v,t,{c:t==='✓'?U:R,d,f:26,a:'middle',z:1});

// velas que se repiten en varios dibujos
const rebota=[72,60,46,30,[42,46,20],56,66,58,44,30,[41,45,19],54,64];
const piso=(n=17,t='Piso')=>L(n,160).zona(17,25,{d:.2}).lin(21,'',{d:.1}).txt(10,152,t,{px:1,c:Y,d:.5});
const lateral=[54,64,52,44,56,66,55,43,52,63,50,45];

// ---------- dibujos de las explicaciones: [texto debajo, función] ----------
const X={
// Lección 1
mitad:['Bajaste 50%. Si después subes 50%, llegas solo a $150.000. Para volver tienes que subir 100%.',()=>L(4,170).barras([[100,Y,'$200.000','Empiezas'],[50,R,'$100.000','Pierdes 50%'],[75,G,'$150.000','Subes 50%'],[100,U,'$200.000','Subes 100%']],{p:.7}).fin()],
regla1:['Arriesgas siempre lo mismo: aunque pierdas varias, tu saldo baja despacio.',()=>L(9,120).barras([100,98,96,97,95,93,94,96,98].map((h,i)=>[h-20,i&&h<[100,98,96,97,95,93,94,96,98][i-1]?R:U,i?'':'Tu saldo',i||'Inicio']),{p:.12}).fin()],
regla2:['Si doblas después de cada pérdida, lo que arriesgas crece muy rápido.',()=>L(6,130).barras([3,6,12,25,50,100].map((h,i)=>[h,R,['$2.000','','$8.000','','$32.000','$64.000'][i]]),{p:.25}).fin()],
regla3:['Da vueltas sin camino claro. Puedes esperar a la próxima.',()=>L(16,130).lin(70,'',{c:G,r:'4 5'}).lin(38,'',{c:G,r:'4 5'}).velas(lateral,48,{d:.2}).txt(12,54,'Espero',{d:1.6,c:Y,z:1}).fin()],
// Lección 2
ema:['',()=>L(22,120).velas([30,42,36,48,56,50,62,70,64,58,48,42,50,38,32,40,50,60,56,68,74,80],24,{p:.05}).poli([[0,26],[3,32],[6,43],[9,53],[12,53],[15,46],[18,48],[21,62]],{d:.6}).fin()],
techo:['',()=>L(17,120).lin(82,'',{d:.1,c:R}).velas([40,54,68,[62,83],48,38,50,64,[70,84],58,46,56,66,[72,82],60,46,36],28,{d:.2,p:.07}).aro(3,82,{d:1.1}).aro(8,82,{d:1.4}).aro(13,82,{d:1.7}).fin()],
patron:['',()=>L(17,120).velas([44,58,72,52,34,46,60,73,53,35,46,59,71],32,{d:.1,p:.07}).marco(2,5,26,82,{d:1.2}).marco(7,10,26,82,{d:1.5}).caja(13,17,'?',{d:1.8}).fin()],
contamos:['Cada toque se anota: ✓ si la siguiente bajó, × si subió. Aquí ves tres; nosotros contamos 1.734.',()=>L(20,170).lin(62,'',{d:0}).velas([30,42,54,60,44,34,46,56,61,74,66,52,40,50,60,46,36,44],22,{d:.2,p:.13}).aro(3,60,{d:.9}).aro(8,61,{d:1.6}).aro(14,60,{d:2.4}).txt(3,86,'✓',{c:U,d:1.1,f:24,a:'middle'}).txt(8,90,'×',{c:R,d:1.8,f:24,a:'middle'}).txt(14,86,'✓',{c:U,d:2.6,f:24,a:'middle'}).fin()],
inventada:['Movemos la línea a donde no hay nada, con las mismas velas, y contamos otra vez.',()=>L(18,170).velas([34,46,58,50,38,30,42,54,62,70,60,48,40,52,60,52,44,56],26,{p:.06}).mueve(o=>o.lin(62,'Línea amarilla',{d:.8}),52,1.6).fin()],
doblando:['La línea roja gana poquito muchas veces, hasta que una mala racha se lleva casi todo.',()=>L(20,160).poli([[0,45],[2,49],[4,53],[6,57],[8,61],[10,65],[12,69],[13,72],[14,68],[14.4,60],[14.8,44],[15.2,10],[19,10]],{c:R,d:.2}).lin(45,'',{c:G,r:'4 5'}).txt(1,84,'Ganas un poquito…',{d:.8,a:'start'}).txt(10,24,'y de pronto',{c:R,d:1.5,a:'start'}).aro(15.2,12,{c:R,d:1.6}).fin()],
l1:['',()=>L(24,80).fichas([1,1,0,1,1,1],{v:72,p:.08,r:6}).fichas([1,0,0,1,0,1,1,0,1,0,0,1,1,0,1,0,1,0,0,1,1,0,1,0],{v:22,d:.7,p:.06,r:6}).txt(7,72,'6 casos son pocos',{d:.5,c:G}).fin()],
l2:['',()=>L(4,90).barras([[72,U,'Aquí sí','2023'],[34,R,'','2024'],[30,R,'','2025'],[36,R,'','2026']]).fin()],
l3:['',()=>L(18,90).velas([40,54,64,50,38,50,62,72,60,46,34,46,60,50,40,52,64,56],28,{p:.05}).lin(66,'La tuya',{d:.7}).lin(30,'Inventada',{d:1.3,c:G,ty:16}).fin()],
l4:['',()=>L(5,90).barras([[60,U,'Ganas'],[45,R,'Comisión'],[15,Y,'Queda']],{i:1,p:.5}).fin()],
anota:['Escribe antes de ver la vela. Después anota ✓ o ×.',()=>L(12,150).velas([44,58,50,64,56],34,{d:.1}).txt(7.2,86,'“Sube”',{c:U,d:.8,a:'middle'}).caja(5,6,'?',{d:.6}).fle(6,58,7.6,58,{d:1.1}).velas([74],56,{i:9,d:1.7}).txt(9,18,'✓',{c:U,d:2.1,a:'middle',f:26,z:1}).fin()],
l5:['',()=>L(12,90).barras([20,20,20,20,20,20].map(h=>[h,U]),{p:.08}).barras([3,6,12,25,50,100].map(h=>[h,R]),{i:6,d:.7,p:.12}).txt(0,60,'Siempre igual',{c:U,d:.4}).fin()],
// Lección 3
zona:['Primero se devuelve un poco antes. Después se pasa un poco y vuelve. La zona es la misma.',()=>L(16,180).zona(20,34,{d:.1}).txt(12,24,'Zona',{c:Y,d:.4}).velas([74,60,48,[40,51,35],54,66,58,44,[32,46,14],48,62,72],84,{d:.3,p:.14}).aro(3,35,{d:1.1}).aro(8,15,{d:2,c:R}).txt(4,14,'Un poco antes',{d:1.3,a:'middle',f:12}).txt(9,6,'Se pasa',{d:2.2,f:12,c:R}).fin()],
unpiso:['',()=>L(11,130).lin(18,'',{d:.1,c:U}).velas([70,54,36,[30,40,17],46,60,48,32,[40,44,17],56,72],84,{d:.2}).aro(3,18,{d:1}).aro(8,18,{d:1.5}).fin()],
untecho:['',()=>L(11,130).lin(82,'',{d:.1,c:R}).velas([30,46,64,[70,83],54,40,52,68,[60,83],44,28],16,{d:.2}).aro(3,82,{d:1}).aro(8,82,{d:1.5}).fin()],
toques:['Cada toque aguanta más o menos igual. No se vuelve más fuerte.',()=>L(18,180).lin(20,'',{d:.1}).velas([62,46,30,[36,40,19],54,66,52,36,[30,40,19],48,62,50,34,[28,38,19],44,58],78,{d:.2,p:.1}).aro(3,20,{d:.8,m:0}).aro(8,20,{d:1.4,m:0}).aro(13,20,{d:2,m:0}).txt(3,86,'1.º: 48%',{a:'middle',d:.9,f:13}).txt(8,86,'2.º: 49%',{a:'middle',d:1.5,f:13}).txt(13.6,86,'3.º: 45%',{a:'middle',d:2.1,f:13}).fin()],
moneda:['Llegó al piso. Los dos caminos son casi igual de probables.',()=>L(16,170).lin(36,'',{d:.1}).velas([80,70,58,64,50,[42,54,36]],88,{d:.2}).fle(6.4,42,12,84,{c:U,d:1.1}).fle(6.4,38,12,6,{c:R,d:1.4}).txt(12.4,84,'48%',{c:U,d:1.7,f:18}).txt(12.4,8,'52%',{c:R,d:2,f:18}).fin()],
salir:['Entras cerca del piso. El precio lo atraviesa y sales donde ya lo habías decidido. Después siguió cayendo sin ti.',()=>L(20,190,60).lin(52,'Piso',{d:.1,fin:1}).lin(40,'Salida',{c:R,d:.7,fin:1}).velas([84,72,60,[62,66,51]],92,{d:.2}).aro(3,62,{d:.7,m:0}).txt(4,72,'Entrada',{d:.9}).velas([56,60,48,38],62,{i:4,d:1.4,p:.25}).aro(7,40,{c:R,d:2.4}).velas([30,34,22,14,18,8],38,{i:8,d:2.8,p:.15,op:.38}).fin()],
// Lección 4
doslimites:['La misma pérdida planeada. Con la salida más lejos, compras menos.',()=>L(4,170).barras([[90,Y,'$200.000','Salida a 1%'],[45,Y,'$100.000','Salida a 2%'],[22,Y,'$50.000','Salida a 4%']],{i:.5,p:.5}).fin()],
pocas:['Ganas 2 de 5 y aun así terminas arriba, porque cada acierto vale el doble de lo que perdiste.',()=>L(6,150).barras([[30,R,'−1'],[60,U,'+2'],[30,R,'−1'],[30,R,'−1'],[60,U,'+2'],[30,Y,'= +1','Total']],{p:.35}).fin()],
goteo:['Muchas decisiones, mucho goteo. El precio no se movió en tu contra y aun así el saldo baja.',()=>L(20,140).poli([[0,80],[4,70],[8,60],[12,49],[16,39],[19,30]],{c:R,d:.3}).lin(80,'Sin comisiones',{c:G,r:'4 5',ty:-7}).txt(9,26,'Con comisiones',{c:R,d:1,a:'middle'}).fin()],
pausa:['Dos pérdidas planeadas y paras. Mañana la gráfica sigue ahí.',()=>L(8,140).barras([[86,Y,'Tu saldo','Inicio'],[78,R,'×','1'],[70,R,'×','2']],{p:.4}).caja(3.6,8,'',{d:1.3}).txt(5.3,50,'Pausa hasta mañana',{d:1.5,a:'middle',c:Y}).fin()],
desquite:['Aquí nadie paró. Subió lo que arriesgaba para recuperar y cayó más rápido.',()=>L(8,140).barras([[86,Y,'Tu saldo','Inicio'],[78,R,'×','1'],[70,R,'×','2'],[54,R,'×','3'],[30,R,'×','4'],[4,R,'×','5']],{p:.35}).fin()],
// Lección 5
buenarota:['Una regla que acierta 55 de cada 100 también se equivoca 45.',()=>{const o=L(20,120);for(let f=0;f<5;f++)o.fichas(Array.from({length:20},(_,i)=>(f*20+i)*55%100<55?1:0),{v:90-f*20,p:.02,d:f*.25,r:6});return o.fin()}],
chicogrande:['Aciertos pequeños y fallas grandes: más ✓ que ×, y el total queda abajo.',()=>L(7,150).lin(50,'',{c:G}).velas([66],50,{i:0,d:.3}).velas([66],50,{i:1,d:.5}).velas([66],50,{i:2,d:.7}).velas([8],50,{i:3,d:1}).velas([66],50,{i:4,d:1.3}).velas([6],50,{i:5,d:1.6}).txt(6,26,'Total −',{c:R,d:2,a:'middle'}).fin()],
p1:['',()=>L(20,90).fichas([1,1,1,1,1],{v:72,p:.08,r:7}).fichas([1,0,1,1,0,0,1,1,0,1,0,1,1,0,0,1,0,1,1,0],{v:24,d:.7,p:.05,r:7}).txt(6,72,'Lo que te muestran',{d:.5,c:G}).fin()],
p2:['',()=>L(6,100).barras([[70,U,'Gana'],[95,R,'Pierde']],{i:1.5,p:.5}).fin()],
p3:['',()=>L(14,110,60).lin(40,'Salida',{c:R,d:.3,fin:1}).velas([62,70,58,64,50,42],54,{d:.1}).aro(5,40,{c:R,d:1}).fin()],
// Lección 6
escalones:['Cada caída se detiene más arriba que la anterior. Esos son los escalones.',()=>L(18,170).velas([22,34,46,38,30,42,56,66,56,46,58,72,82,72,62,74,88],12,{d:.1,p:.08}).aro(4,27,{d:1.2}).aro(9,42,{d:1.5}).aro(14,58,{d:1.8}).poli([[3,18],[16,70]],{d:2}).fin()],
bajando:['Aquí cada subida llega menos lejos que la anterior.',()=>L(18,170).velas([78,66,54,62,70,58,44,34,44,54,42,28,18,28,38,26,12],88,{d:.1,p:.08}).aro(4,74,{d:1.2}).aro(9,58,{d:1.5}).aro(14,42,{d:1.8}).poli([[3,82],[16,34]],{d:2,c:R}).fin()],
dosocaminos:['Después de una tendencia clara, los dos caminos pesaron casi igual.',()=>L(16,170).velas([22,34,28,44,40,56],12,{d:.2}).fle(6.4,58,12,90,{c:U,d:1.1}).fle(6.4,52,12,20,{c:R,d:1.4}).txt(12.4,90,'49%',{c:U,d:1.7,f:18}).txt(12.4,20,'51%',{c:R,d:2,f:18}).fin()],
quiebre:['El último escalón estaba en la línea. El precio la cruza: tu idea de que subía ya no se sostiene.',()=>L(18,180).velas([24,38,50,40,34,48,62,54,46,60,70],14,{d:.1,p:.09}).lin(42,'Último escalón',{c:Y,a:8,d:1.1,ty:18}).velas([58,48,36,28],70,{i:11,d:1.6,p:.25}).aro(13,40,{c:R,d:2.5}).fin()]
};

// ---------- dibujos de las preguntas: [función base, [lo que se agrega según la opción]] ----------
const eje=()=>L(6,170,0).lin(66,'90',{c:G,r:'4 5'}).lin(40,'80, cerró aquí',{c:Y,d:.3}).lin(22,'75',{c:G,r:'4 5',ty:16});
const saldo=(a,o,i,d)=>o.barras(a,{i,d});
const Q={
l4q10:[()=>L(4,160).barras([[90,Y,'$200.000','Salida a 1%'],[0,G,'?','Salida a 2%']],{i:1,p:.5}),[o=>o.barras([[90,R,'Perderías $4.000']],{i:2,d:.1}),o=>o.barras([[45,U,'$100.000']],{i:2,d:.1}),o=>o.barras([[100,R,'Perderías $8.000']],{i:2,d:.1})]],
l4q20:[()=>L(8,150).barras([[86,Y,'Tu saldo','Inicio'],[78,R,'×','1'],[70,R,'×','2'],[62,R,'×','3']]).caja(4,8,'?',{d:1.2}),[o=>o.caja(4,8,'').barras([[38,R,'×'],[4,R,'×']],{i:4,d:.2}),o=>o.caja(4,8,'').txt(5.5,50,'Mañana sigues',{c:U,a:'middle',z:1}),o=>o.caja(4,8,'').barras([[54,R,'×'],[46,R,'×'],[38,R,'×']],{i:4,d:.2})]],
l4q21:[()=>L(11,150).fichas([1,0,0,1,0,0,0,1,0,0],{v:78,p:.08}).txt(0,44,'3 aciertos de 10',{d:1}),[o=>o.barras([[90,U,'+9'],[70,R,'−7']],{i:7,d:.1}),o=>o.barras([[90,U,'+9'],[70,R,'−7']],{i:7,d:.1}),o=>o.barras([[90,U,'+9'],[70,R,'−7']],{i:7,d:.1})]],
l4q22:[()=>L(3,160).barras([[60,Y,'','5 operaciones'],[60,Y,'','50 operaciones']],{i:.5,p:.5}),[o=>o.barras([[10,R,''],[90,R,'Comisión']],{i:.5,d:.1}),o=>o.barras([[10,R,''],[90,R,'Comisión']],{i:.5,d:.1}),o=>o.barras([[10,R,''],[90,R,'Comisión']],{i:.5,d:.1})]],
l4q23:[()=>L(16,170,60).lin(84,'Entrada',{c:B,r:'4 5',fin:1}).lin(40,'Salida',{c:R,d:.3,fin:1}).velas([76,80,66,58,48],84,{d:.4}).caja(7,16,'?',{d:1.2}),[o=>o.caja(7,16,'').velas([36,26,30,16,8],48,{i:5,d:.1}).txt(8,70,'Pierdes más',{c:R,d:.7}),o=>o.caja(7,16,'').velas([38],48,{i:5,d:.1}).txt(7,62,'Saliste a tiempo',{c:U,d:.5}),o=>o.caja(7,16,'').velas([36,26,30,16,8],48,{i:5,d:.1}).txt(8,70,'Pierdes el doble',{c:R,d:.7})]],
l5q10:[()=>L(10,120).fichas([1,0,1,0,0,0],{v:50,p:.14}).caja(6,10,'?',{d:1.1}),[0,1,2].map(()=>o=>{o.caja(6,10,'').txt(6.1,72,'5 de cada 10',{c:U,f:13}).txt(6.1,26,'pueden fallar',{c:R,d:.3,f:13})})],
l5q20:[()=>L(20,130).fichas([1,1,0,1,0,0,0,0,1,1],{i:0,v:60,p:.1,r:8}).marco(4,8,38,82,{d:1.2,c:R}).txt(5.5,14,'4 fallas seguidas',{c:R,d:1.4,a:'middle'}),[o=>o.txt(11,60,'Pasa muchas veces',{c:Y}),o=>o.txt(11,60,'Pasa muchas veces',{c:Y}),o=>o.txt(11,60,'Doblar no ayuda',{c:R})]],
l5q21:[()=>L(4,160).barras([[74,Y,'58%','Donde salió'],[0,G,'?','En otros']],{i:0,p:.5}),[o=>o.barras([[62,U,'54%']],{i:1,d:.1}).txt(2,50,'Más seguro',{c:U,d:.5}),o=>o.barras([[74,R,'58%']],{i:1,d:.1}).txt(2,50,'Optimista',{c:R,d:.5}),o=>o.barras([[62,U,'54%']],{i:1,d:.1}).txt(2,50,'Algo cuenta',{c:Y,d:.5})]],
l5q22:[()=>L(4,150).barras([[32,U,'+$1.000','7 veces'],[95,R,'−$3.000','3 veces']],{i:0,p:.6}),[0,1,2].map(()=>o=>o.txt(1.9,60,'+$7.000',{c:U}).txt(1.9,38,'−$9.000',{c:R,d:.3}).txt(1.9,16,'= −$2.000',{c:Y,d:.7}))],
l5q23:[()=>L(8,130).txt(3.5,80,'“97% de aciertos”',{c:Y,a:'middle',f:20,z:1}).fichas([2,2,2,2,2,2],{i:.5,v:26,d:.5}),[o=>o.fichas([1,0,1,1,0,0],{i:.5,v:26,d:.1}),0,o=>o.fichas([1,1,1,1,1,1],{i:.5,v:26,d:.1}).txt(3.5,2,'Solo las que mostraron',{c:R,a:'middle',d:.9,f:12})]],
l6q10:[()=>L(20,160).velas([22,34,46,38,30,42,56,66,56,46,58,72,82,72,62],12,{d:.1,p:.07}).caja(15,20,'?',{d:1.2}),[o=>o.aro(4,27,{d:.1}).aro(9,42,{d:.3}).aro(14,58,{d:.5}),o=>o.aro(2,50,{d:.1}).aro(7,70,{d:.3}).aro(12,86,{d:.5}),o=>o.aro(4,27,{d:.1}).aro(9,42,{d:.3}).aro(14,58,{d:.5})]],
l6q20:[()=>L(18,160).velas([22,34,28,44,40,56,50,66],12,{d:.1}).caja(10,18,'?',{d:1}),[0,1,2].map(()=>o=>{o.caja(10,18,'').fle(8.4,68,13,92,{c:U}).fle(8.4,62,13,22,{c:R,d:.3}).txt(13.4,88,'49%',{c:U,d:.6}).txt(13.4,20,'51%',{c:R,d:.8})})],
l6q21:[()=>L(20,160).velas([76,66,70,56,46],88,{i:1,d:.1}).txt(3,6,'Por horas',{a:'middle',c:G}).velas([24,36,30,48,60,54,72],16,{i:11,d:.7}).txt(14,6,'Por días',{a:'middle',c:G}),[o=>o.txt(10,92,'Son la misma moneda',{a:'middle',c:Y}),o=>o.txt(10,92,'Las dos son ciertas',{a:'middle',c:U}),o=>o.txt(10,92,'Las dos son ciertas',{a:'middle',c:Y})]],
l6q22:[()=>L(18,170).velas([24,38,50,40,34,48,62,54,46,60,70],14,{d:.1,p:.07}).lin(42,'Último escalón',{c:Y,a:8,d:.8,ty:18}).velas([58,48,34],70,{i:11,d:1.1,p:.2}).caja(15,18,'?',{d:1.8}),[o=>o.aro(13,38,{c:R}).txt(13,86,'Tu idea falló',{c:R,a:'middle'}),o=>o.caja(15,18,'').velas([24,12,6],34,{i:14,d:.1}),o=>o.caja(15,18,'').velas([24,12,6],34,{i:14,d:.1})]],
l6q23:[()=>L(16,160).velas(lateral,48,{p:.07,d:.1}).lin(70,'',{c:G,r:'4 5'}).lin(38,'',{c:G,r:'4 5'}),[o=>o.fle(1,54,11,62,{c:Y}).txt(12.5,50,'¿Cuál?',{c:R}),o=>o.fle(1,62,11,50,{c:Y}).txt(12.5,50,'¿Cuál?',{c:R}),o=>o.txt(12.4,54,'Espero',{c:Y,z:1})]],
// preguntas de nivel (al entrar)
n_regla:[()=>L(10,110).fichas([1,1,0,1,1,1,0,1,1,1],{v:50,p:.1}).txt(0,96,'8 de 10',{d:1,c:Y}),[]],
n_otros:[()=>L(4,150).barras([[74,Y,'55%','Un año'],[62,G,'49%','El siguiente'],[62,G,'50%','Y el otro']],{i:.5,p:.4}),[]],
n_piso:[()=>L(17,170).lin(78,'A',{c:G,r:'4 5'}).lin(50,'B',{c:G,r:'4 5',d:.1}).lin(20,'C',{c:G,r:'4 5',d:.2}).velas([68,54,38,[30,40,19],46,60,66,52,36,[28,38,19],44,58,62,46,34,[30,36,18],42],78,{i:0,d:.4,p:.06}),[]],
n_para:[()=>L(16,170).lin(30,'Piso',{d:.1,ty:18}).velas([80,66,54,42,[36,44,29],50,62,48,38],90,{d:.2,p:.08}).caja(10,16,'?',{d:1.1}),[]],
n_cual:[()=>L(14,170).velas([78,66,72,56,62,46,50,36,42,28,32,20],90,{i:1,d:.1,p:.07}),[]],
n_sigue:[()=>L(18,170).velas([20,32,26,42,36,52,46,62],12,{d:.1,p:.08}).caja(9,18,'?',{d:1}),[]],
l1q10:[()=>eje().txt(4,86,'¿Abrió dónde?',{a:'middle',d:.8}),[o=>o.velas([[40,44,18]],22,{i:4,d:.1}),o=>o.velas([[40,70,34]],66,{i:4,d:.1}),o=>o.velas([[40,46,34]],40,{i:4,d:.1})]],
l1q11:[()=>L(9,170).velas([70,62,[66,70,14]],78,{i:1}).txt(2.4,16,'¿Qué pasó aquí?',{d:.6,a:'end'}).aro(3,16,{d:.5}),[o=>o.fle(4.2,70,4.2,30,{c:R,d:.1}).fle(5.2,18,5.2,62,{c:U,d:.8}).txt(5.8,46,'se devolvió',{d:1.3}),o=>o.lin(66,'Terminó aquí',{a:4,b:9,d:.1}),o=>o.caja(5,9,'?',{d:.1})]],
l1q20:[()=>L(10,150).velas([24,36,48,60,72],12,{p:.18}).caja(6,10,'?',{d:1}),[o=>o.txt(6,88,'47 arriba',{d:.1,c:U,f:13}).txt(6,8,'53 abajo',{d:.4,c:R,f:13}),o=>o.fle(0,30,4,88,{d:.1}).txt(0,92,'Ya pasó',{c:Y,d:.7}),o=>o.txt(6,88,'47 arriba',{d:.1,c:U,f:13}).txt(6,8,'53 abajo',{d:.4,c:R,f:13})]],
l1q21:[()=>L(7,160).barras([[100,Y,'','Inicio'],[96,R,'×','1'],[92,R,'×','2'],[88,R,'×','3']]).caja(4,7,'?',{d:1}),[o=>o.caja(4,7,'').barras([[80,R,'×'],[64,R,'×'],[32,R,'×']],{i:4,d:.2}),o=>o.caja(4,7,'').barras([[84,R,'×'],[88,U,'✓'],[92,U,'✓']],{i:4,d:.2}),o=>o.caja(4,7,'').barras([[0,R,'×']],{i:4,d:.2}).txt(5.2,40,'Sin saldo',{c:R,d:.6,a:'middle'})]],
l1q22:[()=>L(17,150).lin(72,'',{c:G,r:'4 5'}).lin(36,'',{c:G,r:'4 5'}).velas(lateral,48,{p:.07}).caja(12,17,'?',{d:1}),[o=>o.caja(12,17,'').fle(12.5,54,15.5,86,{c:U}).fle(12.5,50,15.5,14,{c:R,d:.3}),o=>o.caja(12,17,'').txt(14,54,'Espero',{c:Y,a:'middle',z:1}),o=>o.caja(12,17,'').fle(12.5,54,15.5,86,{c:U}).fle(12.5,50,15.5,14,{c:R,d:.3})]],
l1q23:[()=>L(10,130).fichas([1,1,1,1,1],{i:0,v:68}).txt(5,68,'“nunca falla”',{d:.8,c:Y}).fichas([2,2,2,2,2,2,2,2,2,2],{v:20,d:.9,p:.05}),[o=>o.fichas([1,0,0,1,0,1,1,0,1,0],{v:20,d:.1,p:.14}),0,0]],
l2sol:[()=>L(4,150).barras([[74,Y,'55%','2023'],[0,G,'?','2024'],[0,G,'?','2025'],[0,G,'?','2026']]),[o=>o.barras([[66,R,'49%']],{i:2,d:.3})]],
l2q0:[()=>L(10,130).fichas([1,1,0,1,1,1,0,1,1,1],{v:50,p:.1}).txt(0,92,'8 de 10, hoy',{d:1,c:Y}),[o=>o.txt(0,8,'Son solo 10 casos',{c:R}),o=>o.fichas([1,0,0,1,0,1,0,1,1,0],{v:12,d:.1,p:.1,r:11}),o=>o.txt(0,8,'Son solo 10 casos',{c:R})]],
l2q1:[()=>L(4,160).barras([[72,Y,'55%','Un año'],[64,R,'49%','Otro año']],{i:1,p:.6}).lin(62,'La mitad',{c:G,r:'4 5'}),[o=>o.txt(3,50,'Ya no',{c:R,a:'middle',z:1}),o=>o.txt(0,50,'Suerte',{a:'middle',c:Y,z:1}),o=>o.txt(3,50,'?',{a:'middle',f:30,z:1})]],
l2q2:[()=>{const o=L(8,130);[[0,0],[0,1],[1,0],[1,1]].forEach((p,i)=>o.velas([p[0]?70:46],p[0]?46:70,{i:i*2,d:i*.35}).velas([p[1]?70:46],p[1]?46:70,{i:i*2+1,d:i*.35+.15}));return o},[0,1,2].map(()=>o=>{[0,1,2].forEach(i=>ok(o,i*2+.5,10,i*.2));ok(o,6.5,10,.6,'×')})],
l2q3:[()=>L(8,150).velas([34],66,{i:1}).txt(1,86,'Fallaste',{c:R,a:'middle',d:.3}).caja(3,8,'?',{d:.6}),[0,1,2].map(j=>o=>{o.caja(3,8,'').fle(3.4,54,5.6,84,{c:U}).fle(3.4,46,5.6,14,{c:R,d:.2}).txt(6,84,'mitad',{c:U,d:.6}).txt(6,14,'mitad',{c:R,d:.8})})],
l2q4:[()=>L(20,150).poli([[0,30],[4,38],[8,46],[12,54],[14,58]],{c:U}).txt(0,74,'60 rondas ganadas',{d:.7}).caja(15,20,'?',{d:.9}),[o=>o.caja(15,20,'').poli([[14,58],[15.5,60],[16.2,8],[19,8]],{c:R}),o=>o.lin(30,'Sin doblar',{c:Y,b:15,ty:18}),o=>o.caja(15,20,'').poli([[14,58],[15.5,60],[16.2,4],[19,4]],{c:R})]],
l3q10:[()=>L(12,170,40).lin(34,'100',{d:.1,fin:1}).velas([80,66,50,[46,54,29]],88,{d:.2}).aro(3,30,{d:.9}).txt(2.4,14,'99,8',{d:1}).velas([60,72],46,{i:4,d:1.1}).caja(7,12,'?',{d:1.5}),[0,1,2].map(()=>o=>{o.caja(7,12,'').zona(24,44,{d:.1}).txt(8,52,'La zona',{c:Y,d:.3})})],
l3q20:[()=>piso(17).velas([72,56,40,[36,42,20],54,64,50,36,[42,46,20],56,46,34,[28,36,21]],84,{d:.2,p:.08}).caja(13,17,'?',{d:1.4}),[0,1,2].map(()=>o=>{o.caja(13,17,'').fle(13,32,15.6,82,{c:U}).fle(13,24,15.6,4,{c:R,d:.3})})],
l3q21:[()=>piso(16).velas([76,60,44,[34,46,20],50,62,48,[34,50,20],44],86,{d:.2,p:.09}).caja(10,16,'?',{d:1.2}),[o=>o.caja(10,16,'').velas([34,24,14,8],44,{i:9,d:.1}).lin(14,'',{c:R,a:9,d:.2}).txt(13,30,'Salgo',{c:R,d:.7}),0,0].map((f,i)=>f||(o=>{o.caja(10,16,'').fle(10,40,14,84,{c:U}).fle(10,32,14,6,{c:R,d:.3})}))],
l3q22:[()=>L(5,180).lin(80,'Entrada',{c:B,r:'4 5',a:0,b:4}).lin(58,'Salida cerca',{c:Y,d:.5,b:4,ty:15}).lin(20,'Salida lejos',{c:R,d:1,b:4,ty:15}).fle(2.6,78,2.6,24,{c:R,d:1.3}),[o=>o.txt(3,40,'Más pérdida',{c:R,f:13}),o=>o.txt(3,40,'Más pérdida',{c:R,f:13}),o=>o.txt(3,40,'Igual pérdida',{c:U,f:13})]],
l3q23:[()=>L(16,180,60).lin(50,'Salida',{c:R,d:.1,fin:1}).velas([80,70,62,66,56,44],88,{d:.2,p:.14}).aro(5,48,{c:R,d:1.1}).caja(7,16,'?',{d:1.3}),[o=>o.caja(7,16,'').velas([36,40,28,20,24,12],44,{i:7,d:.5,op:.35}).txt(7,78,'Ya saliste',{c:U,d:.2}),o=>o.caja(7,16,'').velas([36,40,28,20,24,12],44,{i:7,d:.1}).lin(4,'',{c:R,a:5,d:.7}).txt(7,78,'Pierdes más',{c:R,d:.9}),o=>o.caja(7,16,'').velas([36,40,28,20,24,12],44,{i:7,d:.1}).txt(7,78,'Pierdes más',{c:R,d:.7})]]
};

const visto=new Map(),io=new IntersectionObserver(l=>l.forEach(e=>{if(e.isIntersecting){e.target.classList.add('va');if(e.target.dataset.k)visto.set(e.target.dataset.k,e.target.dataset.o);io.unobserve(e.target)}}),{threshold:.35});
const otra=e=>{e.classList.remove('va','ya');void e.offsetWidth;e.classList.add('va')};
document.addEventListener('click',e=>{const d=e.target.closest?.('.dib');if(d)otra(d)});
function arma(raiz=document){raiz.querySelectorAll('[data-dib]').forEach(e=>{const [t,f]=X[e.dataset.dib];e.classList.add('dib');e.innerHTML=f()+(t?`<p>${t}</p><button type="button" aria-label="Repetir el dibujo">↻</button>`:'');e.removeAttribute('data-dib');io.observe(e)})}
const busca=()=>{arma();document.querySelectorAll('.dib[data-k]:not([data-m])').forEach(e=>{e.dataset.m=1;io.observe(e)})};
new MutationObserver(busca).observe(document.body||document.documentElement,{childList:true,subtree:true});busca();
window.dib={lienzo,nombres:[Object.keys(X),Object.keys(Q)],q(k,o){const [f,op]=Q[k],s=f();if(o!==undefined&&op[o])op[o](s);return`<div class="dib ${visto.get(k)===String(o)?'va ya':''}" data-k="${k}" data-o="${o}">${s.fin()}</div>`}};
})();
