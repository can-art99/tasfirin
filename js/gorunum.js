/* ============ DÜKKÂN GÖRÜNÜMÜ ============ */
// Mağazadaki parçaların çizimleri. Yalnız görünüm değişir, oyunun dengesi aynı kalır.
// TAK takılı parçalar, ONIZ mağazada denenen parçalar.
let TAK={sus:[]},ONIZ=null;
const secili=k=>ONIZ&&k in ONIZ?ONIZ[k]:TAK[k];
const TEMA0={cerceve:'#d29a6c',pano:'#e69782',cam:'#dfeee6',ust:'#5f9f9c',tahta:['#dfa98e','#e8bb9e','#f0c99e'],ortu:['#fbf1dc','#8fc0b8','#e39a80']};
const tema=()=>({...TEMA0,...TEMA[secili('tema')]});
function temaSus(t){if(!t.sus)return;g.save();g.beginPath();g.rect(-ex,74,W+2*ex,H);g.clip();t.sus();g.restore()}
 const karo=(b,zemin,renk,motif)=>(y0,y1,x0=-ex,x1=W+ex)=>{R(x0,y0,x1-x0,y1-y0,0,zemin);for(let y=y1-b,r=0;y>y0-b;y-=b,r++)for(let x=x0-((x0%b)+b)%b,c=0;x<x1;x+=b,c++){const p=kutu(x+1.6,y+1.6,b-3.2,b-3.2,5);g.fillStyle=renk(r,c);g.fill(p);g.save();g.clip(p);leke(x+b*.7,y+b*.75,b*.5,b*.25,'#3a4a78',.1);leke(x+b*.3,y+b*.2,b*.4,b*.2,'#ffffff',.3);g.translate(x+b/2,y+b/2);motif(r,c,b);g.restore();kontur(p,1.4,'#8f98ac')}};
 const lale=(c1,c2,y)=>(r,c,b)=>{const o=b/64;g.scale(o,o);if((r+c)%2){g.rotate((r%2)*Math.PI);boya(P2('M0,24C-3,10 -2,4 0,0C2,4 3,10 0,24Z'),y,{g:0,w:1});for(const s of[-1,1])boya(P2(`M0,18C${s*14},16 ${s*18},4 ${s*20},-6C${s*10},-2 ${s*3},6 0,18Z`),y,{g:0,w:1});boya(P2('M0,4C-13,2 -13,-14 -9,-24C-6,-17 -3,-16 0,-26C3,-16 6,-17 9,-24C13,-14 13,2 0,4Z'),c1,{g:0,w:1.2})}
   else{for(let i=0;i<8;i++){g.rotate(T/8);boya(P2('M0,-5C-6,-12 -4,-21 0,-25C4,-21 6,-12 0,-5Z'),i%2?c2:c1,{g:0,w:1})}boya(elips(0,0,6,6),'#f6cf6a',{g:0,w:1.2});for(const a of[-1,1])for(const e of[-1,1])E(a*27,e*27,4,4,c2)}};
const TEMA={
  iznik:{ad:Dl('İznik Çinisi'),
   duvar:karo(64,'#c9d6e4',()=>'#f8f8f2',lale('#d8513f','#2f62ad','#2f8f86')),
   cerceve:'#3d6aa8',pano:'#355f9c',
   ust:'#2f5a9a',tahta:['#c98f68','#d9a47a','#e8bd92'],ortu:['#f6f8fb','#2f62ad','#d8513f'],
   sus(){}},
  koy:{ad:Dl('Köy Evi'),
   duvar(y0,y1,x0=-ex,x1=W+ex){R(x0,y0,x1-x0,y1-y0,0,'#fbf3e2');for(let i=0;i<46;i++)leke(x0+sr()*(x1-x0),y0+sr()*(y1-y0-90),70,20,i%2?'#e6cfa8':'#ffffff',.4);
     const u=y1-128;for(let x=x0;x<x1;x+=46){const p=kd(x,u,45,130,3,1);boya(p,mix('#a9c08d','#bccf9f',sr()),{d:4,w:1.7})}boya(kd(x0-8,u-12,x1-x0+16,16,3),'#8fa873',{d:3,w:2});
     boya(kd(x0-8,-2,x1-x0+16,1,1),'#8a5a3c',{g:0})},
   cerceve:'#9a6a48',pano:'#7f9a68',
   ust:'#7d9a62',tahta:['#a87650','#bb8a60','#cf9f72'],ortu:['#fffaf0','#d9574a','#d9574a'],kare:1,
   sus(){for(const [x,t] of[[60,0],[118,1],[176,0]]){const y=84;cizgi(`M${x},${y-30}L${x},${y+8}`,2);if(t){for(let i=0;i<7;i++)boya(P2(`M${x+(i%2?5:-5)},${y+12+i*13}q${i%2?15:-15},5 ${i%2?13:-13},22q${i%2?-12:12},-4 ${i%2?-13:13},-22Z`),i%3?'#d8483a':'#e2653f',{g:0,w:1.5})}
      else{for(let i=-3;i<4;i++)cizgi(`M${x},${y+4}Q${x+i*4},${y+34} ${x+i*7},${y+66}`,3,'#7f9a5a');for(let i=-3;i<4;i++)for(let j=0;j<3;j++)E(x+i*(4+j*1.4),y+36+j*13,4,3,j%2?'#b8a2d4':'#93789f');boya(kutu(x-7,y+4,14,9,3),'#e2b36a',{g:0,w:1.5})}}}},
  ramazan:{ad:Dl('Ramazan Akşamı'),
   duvar:karo(58,'#3b3f74',(r,c)=>(r+c)%2?'#4b5190':'#555c9e',(r,c,b)=>{if((r+c)%2)return;const p=new Path2D();for(let i=0;i<16;i++){const a=i*T/16,q=i%2?9:17;p[i?'lineTo':'moveTo'](Math.cos(a)*q,Math.sin(a)*q)}p.closePath();boya(p,'#e9bd5c',{g:0,w:1.3});boya(elips(0,0,5,5),'#4b5190',{g:0,w:1.1})}),
   cerceve:'#c0924e',pano:'#8a4a72',cam:'#2d3264',
   ust:'#3c3f78',tahta:['#a8705a','#bb8268','#cf977a'],ortu:['#f7ecd6','#8a4a72','#d9a441'],aksam:1,
   sus(){cizgi(`M${-ex},78Q640,150 ${W+ex},78`,2.6,'#2a2446');for(let i=0;i<15;i++){const t=(i+.5)/15,x=lerp(-ex,W+ex,t),y=78+4*36*t*(1-t);boya(elips(x,y+7,5,6.5),i%2?'#ffe08a':'#f6a86a',{g:0,w:1.4})}
     for(const [x,o,c] of[[92,1,'#d9654e'],[236,.8,'#4fa79d'],[985,.8,'#e0a040']]){g.save();g.translate(x,88);g.scale(o,o);cizgi('M0,-30L0,12',2.4);boya(P2('M-14,24Q0,2 14,24Z'),'#d9a441',{g:0,w:2});boya(P2('M-18,24L18,24L26,64L16,92L-16,92L-26,64Z'),c,{d:4,w:2.2});for(const s of[-1,0,1])boya(P2(`M${s*13-5},34Q${s*13},26 ${s*13+5},34L${s*14+5},80L${s*14-5},80Z`),'#ffe3a0',{g:0,w:1.5});boya(kutu(-18,90,36,8,3),'#d9a441',{g:0,w:2});cizgi('M0,98L0,114',2.4,'#d9a441');g.restore()}}},
  sahil:{ad:Dl('Sahil Kasabası'),
   duvar(y0,y1,x0=-ex,x1=W+ex){R(x0,y0,x1-x0,y1-y0,0,'#fffdf6');for(let x=x0,i=0;x<x1;x+=50,i++){boya(kd(x,y0,49,y1-y0,2,.8),i%2?'#fdfaf0':'#e4f1f3',{d:2,w:1.4})}boya(kd(x0-8,y1-116,x1-x0+16,14,3),'#4d93b4',{d:3,w:2})},
   cerceve:'#4d93b4',pano:'#e98568',
   ust:'#3f88ab',tahta:['#cbb08c','#dcc4a0','#ecd9b8'],ortu:['#fffdf6','#4d93b4','#e98568'],
   sus(){// ağ, can simidi, balık
     g.save();g.beginPath();g.moveTo(-ex,76);g.quadraticCurveTo(70,240,182,76);g.closePath();g.clip();for(let i=-20;i<30;i++){cizgi(`M${i*18-60},60l170,190`,1.6,'#b99a6c');cizgi(`M${i*18+60},60l-170,190`,1.6,'#b99a6c')}g.restore();cizgi(`M${-ex},76Q70,240 182,76`,4,'#a07c50');
     g.save();g.translate(106,196);for(const [r,w,c] of[[31,24,INK],[31,19,'#fffaf0']]){g.strokeStyle=c;g.lineCap='butt';g.lineWidth=w;g.beginPath();g.arc(0,0,r,0,T);g.stroke()}for(let i=0;i<4;i++){g.strokeStyle='#e2604c';g.lineWidth=19;g.beginPath();g.arc(0,0,31,i*T/4+.2,i*T/4+.95);g.stroke()}g.restore()}}};

/* ---- fırın ---- */
const FIRIN={
 sahil:{taban:['#4d93b4','#5a9fc0','#6db0cd','#35708d','#35708d'],kemer:i=>i%2?'#4d93b4':'#fffdf6',ayak:'#4d93b4',
  duvar(x0,y0,x1,y1){R(x0,y0,x1-x0,y1-y0+10,0,'#dfe8e6');for(let y=y1-31,r=0;y>y0-35;y-=31,r++)for(let x=x0+(r%2?-38:0);x<x1;x+=76){const p=kd(x+1.5,y+1.5,73,28,4,1);g.fillStyle=mix('#fffdf6','#eef3ee',sr());g.fill(p);if(sr()<.4){g.save();g.clip(p);leke(x+sr()*60,y+18,30,10,'#8fb7c4',.3);g.restore()}kontur(p,1.4,'#9fb4bb')}}},
 cini:{taban:['#dfe8ef','#f1f5f5','#fbfbf6','#8fa3bd','#a9bccf'],kemer:i=>i%2?'#2f62ad':'#f8f8f2',ayak:'#2f62ad',
  duvar(x0,y0,x1,y1){const b=46;R(x0,y0,x1-x0,y1-y0+10,0,'#c9d6e4');for(let y=y1-b,r=0;y>y0-b;y-=b,r++)for(let x=x0,c=0;x<x1;x+=b,c++){const p=kutu(x+1.2,y+1.2,b-2.4,b-2.4,4);g.fillStyle='#f8f8f2';g.fill(p);g.save();g.translate(x+b/2,y+b/2);const o=.68;g.scale(o,o);if((r+c)%2)for(let i=0;i<8;i++){g.rotate(T/8);boya(P2('M0,-5C-6,-12 -4,-21 0,-25C4,-21 6,-12 0,-5Z'),i%2?'#2f62ad':'#d8513f',{g:0,w:1.2})}else{boya(P2('M0,-24L24,0L0,24L-24,0Z'),'#2f8f86',{g:0,w:1.4});boya(P2('M0,-12L12,0L0,12L-12,0Z'),'#f6cf6a',{g:0,w:1.2})}g.restore();kontur(p,1.4,'#8f98ac')}}},
 tas:{taban:['#8d7460','#a98c74','#b99b81','#7a6250','#7a6250'],kemer:()=>mix('#a9a49a','#c4beb1',sr()),ayak:'#b3ada1',
  duvar(x0,y0,x1,y1){R(x0,y0,x1-x0,y1-y0+10,0,'#b7a488');for(let y=y1-44,r=0;y>y0-50;y-=44,r++)for(let x=x0-sr()*40;x<x1;){const w=48+sr()*52,p=kd(x+2,y+2,w-4,40,17,3);boya(p,mix(['#d8c6a4','#c9b394','#dfd2b8'][sr()*3|0],'#efe2c6',sr()*.6),{d:4,w:1.6});x+=w}}},
 bakir:{taban:['#3f6a62','#4a7a70','#578a7e','#2f544d','#2f544d'],kemer:i=>i%2?'#f0c465':'#e2ae4e',ayak:'#e2ae4e',
  duvar(x0,y0,x1,y1){R(x0,y0,x1-x0,y1-y0+10,0,'#a3522f');for(let y=y1-62,r=0;y>y0-66;y-=62,r++)for(let x=x0-(r%2?52:0);x<x1;x+=104){const p=kd(x+1,y+1,102,60,4,.6);boya(p,mix('#d1764a','#dd8a5a',sr()),{d:5,w:1.8});g.save();g.clip(p);leke(x+30,y+14,38,9,'#ffd2a8',.5);g.restore();for(const a of[10,51,92])for(const e of[9,52])boya(elips(x+a+1,y+e,3,3),'#f3c08c',{g:0,w:1.1})}}},
 kara:{taban:['#5b4a44','#6d5950','#7b665b','#463833','#463833'],kemer:i=>i%3===1?'#e8705a':'#f6e7cd',ayak:'#e8705a',
  duvar(x0,y0,x1,y1){R(x0,y0,x1-x0,y1-y0+10,0,'#8a8590');for(let y=y1-31,r=0;y>y0-35;y-=31,r++)for(let x=x0+(r%2?-38:0);x<x1;x+=76){const p=kd(x+1.5,y+1.5,73,28,4,1);g.fillStyle=mix('#44424f','#5a5766',sr());g.fill(p);g.save();g.clip(p);if(sr()<.6)leke(x+sr()*60,y+7,26,8,'#a9a5b8',.3);g.restore();kontur(p,1.4,'#2b2833')}}}};
const FIRIN0={taban:['#8aa6aa','#8fadb0','#9ab7b8','#66848b','#5f7f88'],kemer:()=>mix('#f5ddc5','#ffeede',sr()),ayak:'#f5dfc9'};
const firinTipi=()=>FIRIN[secili('firin')]||FIRIN0;
/* ---- kürek ---- */
const KUREK={
 ceviz(){boya(KY,'#9a6244',{d:8,w:2.4});for(const s of[-1,1])cizgi(`M${s*50},-80C${s*44},-30 ${s*54},20 ${s*46},64`,1.2,'#6d3f2c');const c='#e3b27c';g.save();g.translate(0,-52);for(const s of[-1,1])cizgi(`M0,34C${s*22},30 ${s*30},12 ${s*30},-6`,2.6,c);cizgi('M0,40L0,6',2.6,c);boya(P2('M0,8C-15,4 -15,-14 -10,-26C-7,-18 -3,-17 0,-28C3,-17 7,-18 10,-26C15,-14 15,4 0,8Z'),c,{g:0,w:1.4});g.restore();cizgi('M-58,-78L58,-78M-55,74L55,74',2.4,c)},
 metal(){boya(KY,'#cfd8dc',{d:8,w:2.4,k:'#3a5668'});for(let j=0;j<5;j++)for(let i=0;i<4;i++)boya(kutu((i-1.5)*29-4,-70+j*29,8,17,4),'#7d8f98',{g:0,w:1.4});boya(P2('M-24,80L24,80L13,112L-13,112Z'),'#aab8be',{g:0,w:2});for(const s of[-1,1])E(s*9,92,2.6,2.6,INK)},
 boyali(){boya(KY,'#f3cfa4',{d:8,w:2.4});g.save();g.clip(KY);R(-80,44,160,60,0,'#3f8f8a');for(let i=0;i<9;i++){const x=(i-4)*18;boya(P2(`M${x-9},44L${x+9},44L${x},60Z`),i%2?'#e8705a':'#f6cf6a',{g:0,w:1.3})}R(-80,-98,160,16,0,'#3f8f8a');g.restore();cizgi('M-74,44L74,44M-74,-82L74,-82',2);kontur(KY,2.4)},
 yuvarlak(){const p=elips(0,0,82,92);boya(p,'#e2a878',{d:8,w:2.4});boya(elips(0,0,69,78),'#eebd90',{g:0,w:1.5});for(let i=0;i<24;i++){const a=i*T/24;E(Math.cos(a)*75.5,Math.sin(a)*85,2.3,2.3,'#a8653f')}}};
const KUREK_SAP={ceviz:'#7d4a34',metal:'#5b4a48',boyali:'#e8705a',yuvarlak:'#b87850'};
/* ---- kasa ---- */
const KASA_RENK=['#4f8f8a','#5fa19b','#35635f','#e9bd5a','#a8653f','#c0794b'];
const KASA={
pirinc(){yazarKasa(0,0,['#cf9a3e','#e0b050','#8f6426','#f6dc92','#7d4a34','#96603f']);
 for(const s of[-1,1]){cizgi(`M${s*8},-124C${s*20},-146 ${s*38},-140 ${s*34},-128C${s*31},-120 ${s*22},-124 ${s*26},-130`,2.6,'#8f6426')}boya(P2('M-12,-122C-16,-140 -6,-146 0,-156C6,-146 16,-140 12,-122Z'),'#f6dc92',{g:0,w:2});boya(elips(0,-134,4.5,6),'#d9654e',{g:0,w:1.5})},
ahsap(){yerGolge(4,1,78,10);boya(kutu(-70,-62,140,62,6),'#b57647',{d:7,w:2.4});for(const x of[-62,4]){boya(kutu(x,-52,58,42,4),'#cb8c59',{g:0,w:1.9});boya(elips(x+29,-31,6,5),'#f0c465',{g:0,w:1.7})}
 boya(kutu(-76,-72,152,13,4),'#8f5a38',{d:3,w:2.3});boya(P2('M-46,-72L-40,-104L40,-104L46,-72Z'),'#c98a58',{d:5,w:2.3});boya(kutu(-34,-113,68,30,4),'#3a2f3a',{g:0,w:2});
 for(const [x,c] of[[-60,'#f6cf6a'],[60,'#dfe6e6']])for(let i=0;i<3;i++)boya(elips(x,-75-i*5,9,3.6),c,{g:0,w:1.5})}
,pastel(){yerGolge(5,1,76,10);boya(P2('M-68,0L-68,-22Q-66,-34 -54,-34L54,-34Q66,-34 68,-22L68,0Z'),'#fff3e0',{d:5,w:2.4});boya(kutu(-26,-21,52,9,4),'#e39ab0',{g:0,w:1.7});
 boya(P2('M-60,-34C-60,-66 -46,-84 -36,-88L36,-88C46,-84 60,-66 60,-34Z'),'#f2a9bd',{d:8,w:2.4});for(let j=0;j<3;j++)for(let i=0;i<5;i++)boya(kutu(-39+i*16-j*1,-78+j*14,12,9,4),i===4?'#7fcabf':'#fffaf0',{g:0,w:1.5});
 boya(P2('M-50,-88C-50,-116 -34,-124 0,-124C34,-124 50,-116 50,-88Z'),'#8fd3c8',{d:7,w:2.4});boya(kutu(-34,-113,68,22,8),'#3a2f3a',{g:0,w:2});cizgi('M-48,-88L48,-88',3.6,'#fffaf0')}
};
function kasaCiz(x,y){const f=KASA[secili('kasa')];if(!f)return yazarKasa(x,y);g.save();g.translate(x,y);f();g.restore()}
/* ---- masa süsü: tezgâhın sağında iki yer var ---- */
const cicek=(x,y,c)=>{for(let i=0;i<6;i++)boya(elips(x+Math.cos(i*T/6)*7,y+Math.sin(i*T/6)*7,5.2,5.2),c,{g:0,w:1.4});boya(elips(x,y,4.4,4.4),'#f6cf6a',{g:0,w:1.3})};
const SUS={
radyo(){yerGolge(4,1,60,8);cizgi('M30,-70L52,-112',2.6);boya(P2('M-56,-4L-56,-46Q-54,-74 -26,-74L26,-74Q54,-74 56,-46L56,-4Z'),'#b56a43',{d:7,w:2.4});boya(kutu(-46,-60,54,48,8),'#f3dcae',{g:0,w:1.9});for(let i=0;i<6;i++)cizgi(`M${-38+i*8},-54L${-38+i*8},-18`,2.4,'#b98a5c');boya(kutu(15,-60,32,19,4),'#ffe9a8',{g:0,w:1.8});cizgi('M26,-58L26,-43',2,'#d9574a');for(const x of[22,40])boya(elips(x,-25,7,7),'#f0c465',{g:0,w:1.9});for(const s of[-1,1])boya(kutu(s*40-7,-5,14,6,2),'#6d3f2c',{g:0,w:1.8})},
semaver(){yerGolge(4,1,44,8);boya(P2('M-30,0L-24,-12L24,-12L30,0Z'),'#c98a2e',{g:0,w:2.2});boya(P2('M-14,-12L-32,-46C-40,-76 -26,-88 -22,-92L22,-92C26,-88 40,-76 32,-46L14,-12Z'),'#e6b24c',{d:8,w:2.4});cizgi('M-35,-64Q0,-56 35,-64',2,'#a8701f');for(const s of[-1,1]){cizgi(`M${s*32},-78q${s*20},-2 ${s*16},16t${-s*18},10`,7);cizgi(`M${s*32},-78q${s*20},-2 ${s*16},16t${-s*18},10`,3.4,'#7d4a34')}boya(kutu(-26,-98,52,8,3),'#f0c465',{g:0,w:2});boya(P2('M-15,-98C-26,-108 -20,-122 -10,-124L10,-124C20,-122 26,-108 15,-98Z'),'#fffaf0',{d:4,w:2.2});cizgi('M17,-116L32,-124',6);cizgi('M17,-116L32,-124',2.6,'#fffaf0');cicek(0,-111,'#e8705a');boya(elips(0,-127,4,4),'#d8513f',{g:0,w:1.6});boya(kutu(-5,-38,10,12,2),'#c98a2e',{g:0,w:1.8});cizgi('M-9,-41L9,-41',4,INK)},
gramofon(){yerGolge(4,1,54,8);boya(kutu(-50,-34,100,34,5),'#9a5c3c',{d:6,w:2.4});boya(kutu(-40,-26,80,18,3),'#b57647',{g:0,w:1.7});boya(elips(-6,-36,40,9),'#3a2f3a',{g:0,w:2});boya(elips(-6,-37,11,3),'#e8705a',{g:0,w:1.4});cizgi('M40,-34C52,-60 34,-66 20,-74',8);cizgi('M40,-34C52,-60 34,-66 20,-74',4,'#f0c465');boya(P2('M26,-68C8,-66 -10,-78 -38,-66C-54,-90 -46,-122 -18,-134C-10,-108 14,-96 26,-82Z'),'#e6b24c',{d:7,w:2.4});boya(elips(-32,-100,14,37,.42),'#a8701f',{g:0,w:2.1});cizgi('M50,-18l12,0l0,10',3.4)},
vazo(){yerGolge(3,1,32,7);for(const [x,y] of[[-24,-104],[0,-122],[25,-102],[-8,-90],[14,-86]])cizgi(`M${x*.2},-54Q${x*.4},-80 ${x},${y}`,2.6,'#5f9a5a');for(const s of[-1,1])boya(elips(s*20,-74,5,12,s*.9),'#7fae6a',{g:0,w:1.6});boya(P2('M-11,-60C-9,-46 -30,-40 -28,-18Q-26,0 -14,0L14,0Q26,0 28,-18C30,-40 9,-46 11,-60Z'),'#4f9fb0',{d:6,w:2.4});cizgi('M-26,-28q7,-8 13,0t13,0t13,0t13,0',2.4,'#fffaf0');boya(elips(0,-60,12,3.6),'#fffaf0',{g:0,w:1.9});cicek(-24,-106,'#e8705a');cicek(0,-124,'#fffaf0');cicek(25,-104,'#f3a0b4');cicek(-8,-90,'#f3a0b4');cicek(14,-85,'#e8705a')},
vapur(){yerGolge(3,1,62,7);boya(kutu(-44,-9,88,9,3),'#7d4a34',{g:0,w:2.1});for(const s of[-1,1])boya(kutu(s*26-4,-16,8,9,1),'#7d4a34',{g:0,w:1.8});boya(P2('M-66,-38L68,-38L54,-14L-54,-14Z'),'#2f4a68',{d:5,w:2.4});cizgi('M-60,-29L62,-29',3,'#d9574a');boya(kutu(-52,-58,106,20,3),'#fffaf0',{d:4,w:2.2});boya(kutu(-38,-76,74,18,3),'#fffaf0',{d:3,w:2.2});for(let i=0;i<7;i++)boya(kutu(-46+i*14,-53,9,9,2),'#8fc7d2',{g:0,w:1.3});for(let i=0;i<5;i++)boya(kutu(-32+i*13,-71,8,8,2),'#8fc7d2',{g:0,w:1.3});boya(P2('M-14,-76L-11,-108L11,-108L14,-76Z'),'#f0b83f',{d:3,w:2.2});R(-11.4,-100,23,8,0,'#3a2f3a')},
kure(){yerGolge(3,1,42,8);const k=elips(0,-60,43,43);boya(k,'#dff0f5',{g:0,w:2.4});g.save();g.clip(k);E(0,-20,50,20,'#ffffff');cizgi('M-46,-36Q0,-48 46,-36',1.6);boya(kutu(-20,-58,34,24,1),'#f0a080',{g:0,w:1.8});boya(P2('M-26,-57L-3,-77L20,-57Z'),'#ffffff',{g:0,w:1.8});boya(kutu(-8,-48,10,14,2),'#7d4a34',{g:0,w:1.4});boya(P2('M26,-38L17,-38L26,-72L35,-38Z'),'#5f9a6a',{g:0,w:1.6});for(let i=0;i<20;i++)E(Math.sin(i*7.3)*36,-62+Math.cos(i*4.1)*33,1.9,1.9,'#ffffff');g.restore();kontur(k,2.4);cizgi('M-31,-74Q-26,-88 -14,-92',3.4,'#ffffff');boya(P2('M-34,-28L34,-28L42,0L-42,0Z'),'#b56a43',{d:4,w:2.4});cizgi('M-37,-14L37,-14',2.4,'#f0c465')}};
const susYer=i=>[1106+i*110,sepetY()+60];
function susler(){(secili('sus')||[]).forEach((id,i)=>{g.save();g.translate(...susYer(i));g.scale(.8,.8);olc=.8;SUS[id]();g.restore();olc=1})}
/* ---- sepet: arka ürünün arkasında, on önünde kalır ---- */
const SEPET={
 hasir:{dy:-9,arka(){boya(elips(0,2,66,17),'#b97f55',{g:0,w:2.3})},on(){const p=P2('M-66,2Q0,44 66,2L56,45Q0,64 -56,45Z');boya(p,'#e8bd82',{d:7,w:2.3});g.save();g.clip(p);for(let j=0;j<5;j++)for(let i=0;i<12;i++)cizgi(`M${-70+i*12+(j%2)*6},${10+j*10+Math.sin((i+.5)/12*Math.PI)*17}l6,6l6,-6`,1.4,'#b17a45');g.restore();
  const b=P2('M-68,0Q0,42 68,0L62,17Q52,34 44,24Q34,46 22,33Q10,52 -2,36Q-14,52 -24,32Q-36,45 -45,23Q-55,32 -62,17Z');boya(b,'#fffaf0',{g:0,w:2.2});g.save();g.clip(b);g.globalAlpha=.6;for(let x=-70;x<70;x+=16)R(x,-6,8,60,0,'#d9574a');for(let i=0;i<4;i++){g.beginPath();g.moveTo(-70,2+i*13);g.quadraticCurveTo(0,44+i*13,70,2+i*13);g.strokeStyle='#d9574a';g.lineWidth=6;g.stroke()}g.restore();kontur(b,2.2)}},
 tepsi:{dy:4,arka(){for(const s of[-1,1]){cizgi(`M${s*66},22q${s*14},-2 ${s*14},8t${-s*14},8`,6.5);cizgi(`M${s*66},22q${s*14},-2 ${s*14},8t${-s*14},8`,3,'#f0c465')}boya(elips(0,30,70,27),'#c8693d',{d:5,w:2.4});boya(elips(0,26,58,20),'#e59a68',{g:0,w:1.8});for(let i=0;i<28;i++){const a=i*T/28;E(Math.cos(a)*64,29+Math.sin(a)*23.5,1.7,1.5,'#8f4526')}}},
 kasa:{dy:-9,arka(){boya(kutu(-60,-20,120,40,3),'#a86f48',{g:0,w:2.2});boya(P2('M-54,6L54,6L60,20L-60,20Z'),'#fff8ea',{g:0,w:1.5})},on(){for(const y of[12,33]){boya(kutu(-64,y,128,18,3),'#d9a372',{d:4,w:2.2});cizgi(`M-48,${y+9}q30,-4 62,0`,1.1,'#a86f48')}for(const s of[-1,1]){boya(kutu(s*55-8,8,16,46,3),'#c48b5a',{g:0,w:2});for(const y of[21,42])E(s*55,y,2.2,2.2,INK)}}},
 tabak:{dy:-10,arka(){boya(P2('M-24,30L24,30L32,52L-32,52Z'),'#2f62ad',{d:3,w:2.2});const p=P2('M-68,8Q-54,42 0,42Q54,42 68,8Z');boya(p,'#f8f8f2',{d:5,w:2.3});g.save();g.clip(p);for(let i=-4;i<5;i++){const x=i*15,y=33-i*i*.75;boya(P2(`M${x},${y+7}C${x-9},${y+3} ${x-8},${y-5} ${x-6},${y-9}L${x},${y-4}L${x+6},${y-9}C${x+8},${y-5} ${x+9},${y+3} ${x},${y+7}Z`),i%2?'#2f62ad':'#d8513f',{g:0,w:1.2})}g.restore();boya(elips(0,8,68,18),'#f8f8f2',{g:0,w:2.3});boya(elips(0,8,57,13.5),'#cfe0ee',{g:0,w:1.6})}}};
function sepetTipi(u,x,y,o,golge){
 const s=SEPET[secili('sepet')],e=olc,ic=f=>{g.save();g.translate(x,y);g.scale(o,o);olc=o;f();g.restore();olc=e};
 ic(()=>{if(golge)yerGolge(5,52,66,10);s.arka()});urun(u,x,y+s.dy*o,o*URUN_OLCU[u.tip],1,false);if(s.on)ic(s.on)}
/* ---- kedi: kasanın arkasında, tezgâhın kenarında oturur ---- */
const KEDI_RENK={g:'#f3b36a',k:'#fff3df',c:'#d98a45'};
const KEDI={sarman:{...KEDI_RENK,tas:'#4f9f9a',min:'#d9654e'},tekir:{g:'#b3aaa0',k:'#f3ede2',c:'#5f5650',tas:'#d9654e',min:'#4f9f9a',goz:['#b9cf7a','#b9cf7a'],cizgili:1},van:{g:'#fffaf0',k:'#ffffff',c:'#f0b27a',tas:'#2f62ad',min:'#e9bd5a',goz:['#7cc0e0','#f0b040']},kara:{g:'#4c4552',k:'#6a6272',c:'#3a3340',tas:'#f0b040',min:'#8f7fb8',goz:['#f6d35a','#f6d35a']}};
function kediGoz(c,s){boya(elips(s*10,-4,4.6,5),c[s<0?0:1],{g:0,w:1.5});E(s*10,-4,1.7,3.8,INK)}
function kediTasma(c){if(c.cizgili)for(const s of[-1,1])cizgi(`M${s*25},-36l${-s*11},4M${s*27},-26l${-s*12},3M${s*28},-16l${-s*11},2`,3,'#5f5650');boya(P2('M-19,-51Q0,-41 20,-51L22,-43Q0,-33 -21,-43Z'),c.tas,{g:0,w:1.8});boya(elips(0,-35,5,5.5),'#f6cf6a',{g:0,w:1.6})}
function kediMinder(id,x,y,o){const c=KEDI[id],e=olc;g.save();g.translate(x,y);g.scale(o,o);olc=o;yerGolge(4,8,60,10);boya(P2('M-52,-4Q-56,14 -30,16L36,16Q62,14 58,-4Q30,-14 0,-13Q-34,-14 -52,-4Z'),c.min,{d:5,w:2.2});cizgi('M-50,4Q0,14 56,4',1.6,'#fff3dc');g.restore();olc=e;kedi(x,y,o,c);olc=e}
function dukkanKedi(){const k=secili('kedi');if(k)kediMinder(k,ADA.sol?112:96,396+SY,1.02)}
