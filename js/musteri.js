/* ============ KENDİNE GÖRE HUYU OLAN MÜŞTERİLER ============
   turist: ürünün adını bilmez, tarif eder. mudavim: postacı, ilk gelişinde söyler, sonra "her zamankinden" der.
   dolmuscu: çok aceleci, bahşişi bol. kararsiz: beklerken bir kez fikir değiştirir. aile: üç ürün ister ama sabırlıdır.
   emekli: emekli öğretmen, sıradan müşteridir, kıraathanede de oturur.
   gun: ilk gelebileceği gün, pay: siparişte gelme olasılığı. Her biri günde en çok bir kez gelir. */
const HUY={
 dolmuscu:{gun:3,pay:.1,sabir:.6,enAz:42},
 turist:{gun:4,pay:.1,sabir:1.25},
 mudavim:{gun:5,pay:.13,sabir:1.2},
 kararsiz:{gun:6,pay:.09,sabir:1.15},
 aile:{gun:7,pay:.09,sabir:1.45}};
const MUD_DEGIS=5; // müdavim bu kadar kez aldıktan sonra alışkanlığını değiştirir

function huyluSec(kul){
 const o=G.ozet.huylu||(G.ozet.huylu={}),r=Math.random();let t=0;
 for(const k in HUY)if(G.gun>=HUY[k].gun&&!o[k]&&!kul.includes(k)&&(k==='dolmuscu'||aciklar().length>1)&&r<(t+=HUY[k].pay)){o[k]=1;return k}
 return null;
}
function huyluHazirla(m){
 const M=METIN_SOZ.huy,a=aciklar(),h=HUY[m.tip];m.huy=1;m.istek=undefined;
 if(m.tip==='aile')m.s=Array.from({length:3},()=>pick(a));
 else if(m.tip!=='mudavim')m.s=[pick(m.tip==='turist'&&a.length>2&&Math.random()<.6?a.filter(t=>t!=='somun'):a)];
 else{
  const q=G.mud;
  if(!q||q.n>=MUD_DEGIS){const l=a.filter(t=>t!==q?.t);G.mud={t:pick(l),n:0};m.s=[G.mud.t];m.soz=sozSec(m,q?M.mudYeni:M.mudIlk,siparisYaz(m.s))}
  else{m.s=[q.t];m.gizli=1;m.soz=sozSec(m,M.mudHep)}
 }
 if(m.tip==='turist'){m.gizli=1;m.soz=sozSec(m,M.tarif[m.s[0]])}
 else if(m.tip!=='mudavim')m.soz=sozSec(m,M[m.tip],siparisYaz(m.s));
 m.sab=Math.max(h.enAz||0,m.sab*h.sabir);m.kal=m.sab;
}
// Kararsız beklerken bir kez döner. İstediği tezgâhta hazırsa fikrini değiştirmez.
function huyAdim(m){
 if(m.tip!=='kararsiz'||m.dondu||!m.s.length||m.kal>m.sab*.8)return;
 m.dondu=1;const l=aciklar().filter(t=>t!==m.s[0]);if(!l.length||G.raf.some(u=>u.tip===m.s[0]))return;
 m.s=[pick(l)];m.kal=m.sab;m.soz=sozSec(m,METIN_SOZ.huy.dondu,siparisYaz(m.s));Ses.cal('konusma');
}
// Yanlış ürün gelince turist gösterir, müdavim hatırlatır. Ondan sonra siparişi balonda da görünür.
function huyYanlis(m){
 if(!m.gizli)return false;
 m.gizli=0;m.soz=sozSec(m,m.tip==='turist'?METIN_SOZ.huy.goster:METIN_SOZ.huy.hatirlat,siparisYaz(m.s));return true;
}
function huyTesekkur(m,tip){
 if(m.tip==='mudavim'&&G.mud)G.mud.n++;
 const M=METIN_SOZ.huy;if(!m.gizli||m.kalite<=.6)return '';
 return sozSec(m,m.tip==='turist'?M.turistSag:M.mudSag,AYAR.urun[tip].ad);
}
// Bahşişin ürün fiyatına oranı. Sormadan bilinen siparişin ödülü de budur.
const huyBahsis=m=>m.tip==='dolmuscu'?(m.kal/m.sab>.2?.4:0):m.gizli?.3:0;
// Balonda ve bilette ürün yerine duran soru işareti
function soruKutu(x,y,o=1){boya(kutu(x-20*o,y-18*o,40*o,36*o,10*o),'#f6cf6a',{d:3,w:2});Y('?',x,y+1,28*o,INK)}

/* ---- çizimleri ---- */
Object.assign(KISI,{
 turist:{t:'#f6b193',u:'#4fa79d',w:43,c:-95,j:28},mudavim:{t:'#e3ad86',u:'#466a94',w:42,c:-96,j:26},dolmuscu:{t:'#d39a70',u:'#c9705c',w:45,c:-92,j:36},
 kararsiz:{t:'#f3c6a5',u:'#a993c4',w:42,c:-97,j:24},aile:{t:'#e9b794',u:'#6f9a78',w:43,c:-94,j:32},emekli:{t:'#efc4a5',u:'#a8784f',w:37,c:-88,j:21,ust:-228}});
CANLI.ten(['turist','mudavim','dolmuscu','kararsiz','aile','emekli'].flatMap(k=>[KISI[k].t,...[.08,.22].map(q=>mix(KISI[k].t,'#c4695a',q))]).concat('#f8d3b8'));
Object.assign(KAS,{turist:'#c99a55',mudavim:'#5a3a30',dolmuscu:'#2f2226',kararsiz:'#7d5038',aile:'#5d3d30',emekli:'#aaa39a'});
Object.assign(BURUN,{turist:[8,7.5],mudavim:[8.5,8],dolmuscu:[11.5,9.5],kararsiz:[6.5,7],aile:[9,8],emekli:[10,10]});
/* arka: gövdenin arkası, ust: giysi, sac: yüzün üstü. b(yol,renk,ayar) boyar. */
const KISI_CIZ={
 turist:{
  arka(b){b('M-52,-168C-58,-150 -56,-128 -46,-120L46,-120C56,-128 58,-150 52,-168Z','#e6c078',{i:.2})},
  ust(b){
   g.save();g.clip(GOVDE);for(const[x,y,r]of[[-70,-46,.2],[-56,10,1],[66,-50,.6],[58,8,.1],[-88,-6,.8],[90,-10,.4],[-22,24,.5],[24,28,1.1]]){for(let i=0;i<5;i++){const a=r+i*T/5;E(x+Math.cos(a)*7,y+Math.sin(a)*7,6,4.6,'#fff3d8',a)}E(x,y,4,4,'#ee9f4e')}g.restore();
   b('M-34,-94L-16,-99L0,-74L-20,-58Z','#63bdb1',{d:3,w:2});b('M34,-94L16,-99L0,-74L20,-58Z','#63bdb1',{d:3,w:2});cizgi('M0,-74L0,40',1.8);
   // tezgâhın üstünde görünsün diye makine göğsünde asılı
   cizgi('M-42,-90L-18,-54M42,-90L18,-54',6.2);cizgi('M-42,-90L-18,-54M42,-90L18,-54',3,'#6b4a3c');g.save();g.translate(0,-29);
   boya(kutu(-15,-41,16,10,3),'#4d454f',{g:0,w:2});boya(kutu(-27,-33,54,36,7),'#5e5661',{d:5,w:2.3});R(-27,-24,54,6,0,'#c9ced0');boya(elips(2,-13,14.5,14.5),'#c9ced0',{g:0,w:2.2});boya(elips(2,-13,9.5,9.5),'#36485e',{g:0,w:1.8});E(-1,-17,3.2,2.4,'#cfe6f0');boya(elips(-20,-28,2.6,2.6),'#d9604e',{g:0,w:1.3});g.restore()},
  sac(b){
   b('M-45,-148C-50,-172 -46,-186 -36,-190L36,-190C46,-186 50,-172 45,-148C42,-164 36,-172 26,-173L-26,-173C-36,-172 -42,-164 -45,-148Z','#e9c67f',{d:3,i:.2});
   // güneşten yanmış burun ve yanaklar
   g.save();g.globalAlpha=.5;for(const s of[-1,1])E(s*21,-131,12,7,'#e2604c');g.restore();
   b('M-36,-186C-38,-226 -22,-238 0,-238C22,-238 38,-226 36,-186Z','#f3dba4',{d:6});g.save();g.clip(P2('M-36,-186C-38,-226 -22,-238 0,-238C22,-238 38,-226 36,-186Z'));for(let i=0;i<4;i++)cizgi(`M-40,${-224+i*9}q40,-7 80,0`,1.1,'#c9a35f');for(let i=-4;i<5;i++)cizgi(`M${i*9},-238q${i},20 ${i*1.6},50`,1,'#c9a35f');R(-42,-203,84,13,0,'#d9604e');g.restore();cizgi('M-36.500,-203Q0,-209 36.500,-203M-36.500,-190Q0,-196 36.500,-190',1.8);
   b('M-72,-184C-56,-198 56,-198 72,-184C64,-172 30,-179 0,-179C-30,-179 -64,-172 -72,-184Z','#f3dba4',{d:4});cizgi('M-60,-184C-30,-192 30,-192 60,-184',1.1,'#c9a35f')}},
 mudavim:{
  ust(b){
   b('M-30,-96L0,-62L30,-96L17,-99L0,-80L-17,-99Z','#dfe8ef',{g:0});b('M-6,-79L6,-79L9,-36L0,-26L-9,-36Z','#2f4a6b',{d:2,w:1.9});cizgi('M0,-26L0,40',2);
   for(const y of[-10,14])boya(elips(9,y,3.8,3.8),'#f0c04f',{g:0,w:1.4});b('M-62,-50L-32,-50L-34,-26L-60,-26Z','#466a94',{g:0,w:1.7});cizgi('M-62,-43L-32,-43',1.5);boya(kutu(-55,-62,17,8,2.5),'#f0c04f',{g:0,w:1.5});
   // çanta kayışı ile mektuplar
   cizgi('M46,-89L-70,38',12.5);cizgi('M46,-89L-70,38',8.4,'#a8683f');
   g.save();g.translate(58,-8);g.rotate(.13);for(const[y,r,c]of[[-34,-.2,'#fffaf0'],[-30,.12,'#fbe3bd']]){g.save();g.translate(0,y);g.rotate(r);boya(kutu(-22,-15,44,30,2),c,{d:2,w:1.8});cizgi('M-22,-14L0,3L22,-14',1.4);g.restore()}
   b('M-32,-22L32,-22L29,36L-29,36Z','#c08050',{d:5});b('M-34,-26L34,-26L30,2Q0,16 -30,2Z','#d2925f',{d:4});boya(kutu(-6,0,12,14,3),'#f0c04f',{g:0,w:1.7});g.restore()},
  sac(b){
   b('M-44,-180L-35,-184L-36,-146L-44,-150ZM44,-180L35,-184L36,-146L44,-150Z','#6b4638',{g:0});
   b('M-46,-184C-58,-214 -34,-236 0,-236C34,-236 58,-214 46,-184C24,-192 -24,-192 -46,-184Z','#3f628c',{d:6});
   b('M-46,-198C-24,-206 24,-206 46,-198L46,-182C24,-190 -24,-190 -46,-182Z','#f0c04f',{d:3,w:2.2});
   b('M-50,-183C-28,-193 28,-193 50,-183C40,-169 20,-173 0,-173C-20,-173 -40,-169 -50,-183Z','#2f4a6b',{d:3,w:2.3});
   boya(kutu(-13,-222,26,18,4),'#fffaf0',{g:0,w:1.9});cizgi('M-13,-221L0,-211L13,-221',1.5);
   b('M0,-123C-7,-130 -17,-128 -24,-120C-15,-117 -6,-117 0,-120C6,-117 15,-117 24,-120C17,-128 7,-130 0,-123Z','#6b4638',{d:2,w:1.9})}},
 dolmuscu:{
  ust(b,t){
   b('M-21,-99C-20,-70 20,-70 21,-99L14,-80C6,-74 -6,-74 -14,-80Z',mix(t,'#c4695a',.12),{g:0});b('M-20,-90L0,-34L20,-90C10,-72 -10,-72 -20,-90Z','#fffaf0',{g:0,w:2});
   b('M-40,-91L-18,-100L-2,-34L-30,-60Z','#d98672',{d:3});b('M40,-91L18,-100L2,-34L30,-60Z','#d98672',{d:3});cizgi('M0,-34L0,40',1.9);
   g.save();g.clip(GOVDE);for(const x of[-84,-66,-48,-20,20,48,66,84])cizgi(`M${x},${-60+Math.abs(x)*.2}L${x},40`,1.5,'#a8503f');g.restore();for(const y of[-14,10])boya(elips(7,y,3.6,3.6),'#fff1dc',{g:0,w:1.4});
   // omuzda havlu
   b('M30,-94C44,-100 62,-92 70,-82L80,8C68,15 50,15 40,9Z','#fffaf0',{d:5});for(const y of[-12,-4])cizgi(`M42,${y}q18,5 36,-2`,3,'#5f9fb0');for(let i=0;i<7;i++)cizgi(`M${43+i*5.6},12l0,6`,1.4);
   // kolye
   cizgi('M-13,-84Q0,-50 13,-84',1.8,'#d9a441');boya(elips(0,-66,4,4),'#f0c04f',{g:0,w:1.3})},
  sac(b){
   b('M-47,-150C-60,-214 -26,-230 6,-226C46,-226 58,-200 47,-150C46,-170 42,-182 36,-186C12,-180 -14,-182 -32,-190C-40,-180 -45,-168 -47,-150Z','#33262b',{d:5,i:.2});for(const x of[-22,-6,12])cizgi(`M${x},-222q8,14 4,30`,1.4,'#6b555a');
   // başa kaldırılmış gözlük
   cizgi('M-46,-190Q0,-204 46,-190',4.2);for(const s of[-1,1])b(`M${s*6},-203Q${s*24},-210 ${s*39},-202Q${s*40},-185 ${s*24},-183Q${s*8},-184 ${s*6},-203Z`,'#4d5f78',{d:3,w:2.2});for(const s of[-1,1])cizgi(`M${s*20-6},-190l9,-10`,2.2,'#a9c4d8');
   b('M0,-124C-10,-135 -30,-132 -40,-113C-30,-107 -10,-109 0,-116C10,-109 30,-107 40,-113C30,-132 10,-135 0,-124Z','#33262b',{d:3,w:2});
   g.save();g.globalAlpha=.32;g.fillStyle=doku('#33262b');g.beginPath();g.ellipse(0,-100,27,11,0,0,T);g.fill();g.restore()}},
 kararsiz:{
  ust(b){
   cizgi('M-90,2q9,-11 18,0t18,0t18,0t18,0t18,0t18,0t18,0t18,0t18,0t18,0',6.4,'#8569a8');cizgi('M-94,16q9,-11 18,0t18,0t18,0t18,0t18,0t18,0t18,0t18,0t18,0t18,0',3.2,'#fff1dc');
   // iki yarısı iki renk atkı
   b('M-36,-100C-44,-76 -20,-62 2,-62L2,-86C-14,-84 -28,-90 -36,-100Z','#ee8f55',{d:4});b('M36,-100C44,-76 20,-62 -2,-62L-2,-86C14,-84 28,-90 36,-100Z','#5f9f8c',{d:4});
   b('M-24,-72L-6,-66L-9,-8L-29,-10Z','#5f9f8c',{d:4});b('M4,-66L23,-71L30,-22L10,-18Z','#ee8f55',{d:4});for(let i=0;i<4;i++){cizgi(`M${-27+i*5.4},-9l-.6,8`,1.6);cizgi(`M${12+i*5.4},${-18-i}l1,8`,1.6)}},
  sac(b){
   b('M-46,-150C-60,-168 -56,-198 -40,-204C-38,-222 -16,-228 -6,-220C2,-238 20,-236 20,-224C40,-226 54,-204 46,-190C54,-178 52,-162 46,-150C44,-166 38,-176 28,-178C20,-170 6,-172 0,-182C-8,-170 -24,-168 -32,-178C-40,-172 -44,-162 -46,-150Z','#a56c48',{d:5,i:.25});
   cizgi('M4,-226C2,-240 12,-246 20,-240M-20,-208q8,-7 16,0M14,-208q9,-6 16,3M-36,-190q6,-8 13,-2',1.7,'#6f4530')}},
 aile:{
  ust(b){
   b('M-28,-97L0,-70L28,-97L16,-99L0,-82L-16,-99Z','#87b290',{g:0});
   // göğsünde bebek askısı
   g.save();g.translate(0,-25);cizgi('M-54,-66L-36,-40M54,-66L36,-40',15);cizgi('M-54,-66L-36,-40M54,-66L36,-40',10.6,'#d9a36b');
   b('M-40,-44C-30,-54 30,-54 40,-44L42,66L-42,66Z','#e3b27a',{d:6});cizgi('M-30,-4Q0,8 30,-4',1.6,'#a8683f');
   // bebek
   boya(elips(0,-40,26,24),'#f8d3b8',{d:4,w:2.3});b('M-27,-42C-30,-74 30,-74 27,-42C14,-52 -14,-52 -27,-42Z','#f0b84f',{d:4,w:2.3});boya(elips(0,-69,6.5,6.5),'#fff5e4',{d:2,w:1.9});cizgi('M-25,-45C-12,-53 12,-53 25,-45',4.4);cizgi('M-25,-45C-12,-53 12,-53 25,-45',2,'#fff5e4');
   for(const s of[-1,1]){E(s*9,-36,2.5,3.1,INK);E(s*9+.8,-37.4,.9,1,'#fff');E(s*15,-29,4.4,3,'#ee9a86')}cizgi('M-4,-28q4,4 8,0',1.9);for(const s of[-1,1])boya(elips(s*33,-20,7.5,7),'#f8d3b8',{g:0,w:1.9});g.restore()},
  sac(b){
   b('M-46,-152C-58,-212 -24,-228 4,-226C42,-226 56,-204 46,-152C44,-170 38,-180 30,-184C16,-176 -6,-178 -20,-188C-30,-184 -44,-172 -46,-152Z','#7a4f3c',{d:5,i:.22});cizgi('M-20,-188C-26,-200 -24,-212 -14,-220M8,-224q8,12 6,28',1.5,'#553029');
   g.save();g.globalAlpha=.42;g.fillStyle=doku('#6b4336');g.beginPath();g.ellipse(0,-105,31,16,0,0,T);g.fill();g.restore();
   // uykusuz gözaltı
   for(const s of[-1,1])cizgi(`M${s*17-6},-142q6,4 12,0`,1.4,'#b97f68')}},
 emekli:{
  ust(b){
   b('M-28,-96L0,-52L28,-96L16,-99L0,-80L-16,-99Z','#fffaf0',{g:0});b('M-6,-79L6,-79L9,-38L0,-26L-9,-38Z','#7d5f9a',{d:2,w:1.9});for(const y of[-66,-54,-42])cizgi(`M-6,${y}L6,${y-5}`,1.8,'#d9c4ea');
   b('M-46,-88L-28,-95L-2,-22L-4,40L-40,40C-42,0 -50,-50 -46,-88Z','#b88a5c',{d:5});b('M46,-88L28,-95L2,-22L4,40L40,40C42,0 50,-50 46,-88Z','#b88a5c',{d:5});for(const y of[-8,16])boya(elips(-10,y,3.8,3.8),'#6f4a35',{g:0,w:1.4});
   for(const s of[-1,1]){const p=P2(`M${s*14},8L${s*36},5L${s*36},26L${s*14},29Z`);g.save();g.globalAlpha=.75;kontur(p,1.6);g.restore()}
   // cebinde kırmızı kalem
   b('M-38,-46L-20,-44L-20,-34L-38,-36Z','#a8784f',{g:0,w:1.6});cizgi('M-32,-58L-31,-43',5.6);cizgi('M-32,-58L-31,-43',2.8,'#d9604e');cizgi('M-25,-55L-25,-42',5.2);cizgi('M-25,-55L-25,-42',2.5,'#3f6aa8')},
  sac(b){
   for(const s of[-1,1])b(`M${s*37},-140C${s*46},-134 ${s*57},-142 ${s*54},-152C${s*63},-158 ${s*59},-171 ${s*51},-171C${s*52},-183 ${s*41},-188 ${s*37},-180C${s*39},-168 ${s*39},-154 ${s*37},-140Z`,'#d9d3c8',{d:3,i:.2,w:2.1});
   for(const q of['M-4,-211C-8,-222 -2,-230 7,-228','M5,-211C6,-219 13,-223 19,-219'])cizgi(q,2.6,'#aaa39a');
   b('M0,-123C-10,-132 -32,-130 -46,-112C-32,-107 -12,-107 0,-114C12,-107 32,-107 46,-112C32,-130 10,-132 0,-123Z','#e4ddd2',{d:3,w:2});cizgi('M-30,-116q10,-6 19,-5M30,-116q-10,-6 -19,-5',1.3,'#b9afa2')}}
};
