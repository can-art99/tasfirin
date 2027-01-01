/* ---- arka planlar (bir kez çizilir, sonra resim olarak kullanılır) ---- */
const pick2=a=>a[sr()*a.length|0];
function kat(ad,f){const c=document.createElement('canvas');c.width=Math.round((W+2*ex)*S*dpr);c.height=Math.round((H+2*ey)*S*dpr);const o=g;g=c.getContext('2d');g.scale(S*dpr,S*dpr);g.translate(ex,ey);sd=7;olc=1;f();g=o;bg[ad]=c}
const leke=(x,y,a,b,c,al)=>{g.save();g.globalAlpha=al;g.fillStyle=doku(c);g.beginPath();g.ellipse(x,y,a,b,0,0,T);g.fill();g.restore()};
function cini(y0,y1,x0=-ex,x1=W+ex){const b=54;R(x0,y0,x1-x0,y1-y0,0,'#f3eedd');for(let y=y1-b,r=0;y>y0-b;y-=b,r++)for(let x=x0-((x0%b)+b)%b,c=0;x<x1;x+=b,c++){const p=kd(x+1.8,y+1.8,b-3.6,b-3.6,4,.8),t=(r+c)%2;g.fillStyle=t?mix('#a5cfcb','#b3dbd6',sr()):mix('#b6dcd6','#bcdfdc',sr());g.fill(p);g.save();g.clip(p);
  g.fillStyle=tonlama(x,y,b,b,['#ffffff39','#ffffff03','#5d928e25']);g.fill(p);
  cizgi('M'+(x+5)+','+(y+18)+'v-9q0,-4 5,-4h32',1.7,'#fff9eebe');g.globalAlpha=.17;g.fillStyle=doku('#6fa9a6');g.fillRect(x,y+b*.62,b,b*.4);g.restore();kontur(p,.9,'#7fb0ac');
  if((r*5+c*3)%13===0){g.save();g.translate(x+b/2,y+b/2);g.rotate(Math.PI/4);for(let i=0;i<4;i++){g.rotate(T/4);const q=P2('M0,-3C-8,-9 -6,-18 0,-21C6,-18 8,-9 0,-3Z');g.fillStyle='#e8836b';g.fill(q);kontur(q,1.1,'#a8524a')}E(0,0,3.6,3.6,'#f6cf6a');g.restore()}}}
function tahtalar(x,y,w,h,n,c1,c2,k='#9a6048'){const b=h/n;for(let i=0;i<n;i++){const py=y+b*i;R(x,py,w,b+1,0,mix(c1,c2,sr()));damar(x,py,w,b);leke(x+sr()*w,py+b*.6,w*.22,b*.42,k,.2);leke(x+sr()*w,py+b*.4,w*.18,b*.3,'#fff6e2',.3);
  for(let q=0;q<3;q++){const yy=py+b*(.2+sr()*.65),xx=x+sr()*w*.8,l=80+sr()*200;cizgi(`M${xx},${yy}q${l/2},${(sr()-.5)*9} ${l},${(sr()-.5)*4}`,1,'#a46b532f')}
  if(i)cizgi(`M${x},${py}Q${x+w/2},${py+(sr()-.5)*3} ${x+w},${py}`,1.7,'#7d4a3e')}}
/* ---- odun ---- */
function odunUc(x,y,r){
  boya(elips(x,y,r,r*.96),'#a8734f',{d:3,w:2.1});const q=elips(x-.5,y-.5,r*.8,r*.76);g.fillStyle='#f0cf9c';g.fill(q);kontur(q,1.1,'#a8734f');
  for(const k of [.55,.32,.12])cizgi(elips(x+1,y,r*k,r*k*.92),1,'#c4905f');cizgi(`M${x+1},${y}l${r*.6},${-r*.35}`,1.2,'#a8734f');
}
function odunC(x,y,s=1,a=0){
  const e=olc;g.save();g.translate(x,y);g.rotate(a);g.scale(s,s);olc=s;
  boya(P2('M-34,-13Q0,-16 35,-13Q42,-12 42,0Q42,12 35,13Q0,15 -34,13Z'),'#b07a55',{d:5,w:2.2});
  cizgi('M-18,-7q18,-3 34,0M-12,2q16,2 42,-1M-20,9q12,-2 26,0M22,-8q8,1 12,0',1.3,'#7d4f3a');
  boya(elips(-34,0,8.5,13),'#f0cf9c',{g:0,w:2});cizgi(elips(-34,0,5,8),1,'#c4905f');cizgi(elips(-34,0,2,3.4),1,'#c4905f');
  boya(P2('M10,-13q4,-9 10,-11l4,5q-4,3 -5,7Z'),'#b07a55',{g:0,w:1.9});g.restore();olc=e;
}
// Çatılmış yanan odunlar. n: yakıta göre odun sayısı, h: alevin gücü
function odunAtesi(x,y,s,h,n){
  g.save();g.translate(x,y);g.scale(s,s);
  const D=[[-6,2,.06],[18,-7,-.22],[-16,-12,.42],[8,-20,-.5]].slice(0,n);
  E(4,10,64,8,'#4a2a32');for(const [a,b,r] of D)odunC(a,b,.92,r);
  g.globalAlpha=cl(h);for(const [a,b,r] of D){g.save();g.translate(a,b);g.rotate(r);cizgi('M-18,6q10,-3 20,1t22,-2M-6,-5q8,3 18,0',3.2,'#ff9a4a');cizgi('M-14,6q8,-2 14,0M12,5q8,-2 14,-1',1.6,'#ffe08a');g.restore()}
  for(let i=0;i<7;i++)E(-44+i*15,11+(i%2)*2,5,2.6,i%2?'#ffc46b':'#ff8a4a');g.globalAlpha=1;g.restore();
}
/* ---- pedallı çöp kutusu: elindeki yaklaşınca kapağı açılır ---- */
function copGovde(x=867,b=H-20){
  const w=84,h=100,t=b-h;yerGolge(x+6,b+1,w*.62,9);
  boya(kutu(x-15,b-8,30,13,5),'#c3ccc8',{g:0,w:2});
  const p=P2(`M${x-w/2},${t}L${x-w/2+5},${b-10}Q${x-w/2+6},${b} ${x-w/2+18},${b}L${x+w/2-18},${b}Q${x+w/2-6},${b} ${x+w/2-5},${b-10}L${x+w/2},${t}Z`);
  boya(p,'#f4ead4',{d:10});g.save();g.clip(p);R(x-60,b-27,120,11,0,'#e98568');R(x-60,b-13,120,4,0,'#5f9f9c');R(x-w/2+12,t+8,6,h-44,3,'rgba(255,255,255,.75)');g.restore();kontur(p);
  boya(kutu(x-29,t+24,58,32,8),'#5f9f9c',{d:3,w:2});Y(Dl('Çöp'),x,t+40,23,'#fff6e4');
}
let kapak=0;
function copKutusu(){
  const x=867,t=H-120,yakin=d?.ne==='mal'&&Math.hypot(d.x-x,d.y-t)<150?1:0;kapak=lerp(kapak,yakin,.25);
  if(kapak>.05){const q=elips(x,t,42,8);g.fillStyle='#4a3a42';g.fill(q);kontur(q,2)}
  copKapagi(x,t,kapak);
}
function copKapagi(x,t,k){
  g.save();g.translate(x+42,t-2);g.rotate(k*1.15);
  boya(P2('M-88,2Q-88,-22 -58,-27Q-42,-30 -26,-27Q4,-22 4,2Z'),'#e98568',{d:6});boya(kutu(-91,-3,98,10,5),'#d9745c',{g:0,w:2.2});boya(kutu(-54,-36,24,11,5),'#f6cf6a',{g:0,w:2});g.restore();
}
const AGIZ=P2('M796,346L796,318A222,164 0 0 1 1240,318L1240,346Z');
function agiz(){g.clip(AGIZ)}
function kova(x,y,w1,w2,h,c){yerGolge(x+6,y+h+2,w2*.56,11);boya(P2(`M${x-w1/2},${y}L${x-w2/2},${y+h-6}Q${x},${y+h+8} ${x+w2/2},${y+h-6}L${x+w1/2},${y}Z`),c,{d:10});g.fillStyle=tonlama(x-w2/2,y,w2,0,['#49354924','#ffffff56','#ffffff04','#4935491c']);g.fillRect(x-w2/2,y+9,w2,h-17);boya(elips(x,y,w1/2,14),mix(c,'#ffffff',.35),{g:0});const q=elips(x,y,w1/2-7,9);g.fillStyle='#51424c';g.fill(q);kontur(q,1.6)}
function kasa(x,y,w,h){yerGolge(x+w/2+6,y+h/2+10,w*.54,h*.54);boya(kd(x,y,w,h,12),'#cf9263',{d:8});boya(kd(x+11,y+11,w-22,h-22,7),'#b27350',{g:0,w:1.8});
 const p=kd(x+16,y+18,w-32,h-34,8,2.5);boya(p,'#fff7e8',{d:6,w:1.8});g.save();g.clip(p);for(const q of[x+28,x+36,x+w-40,x+w-32]){g.fillStyle='#8fc0bb';g.fillRect(q,y,4,h)}g.restore()}
// Oyundaki iki ekranın üst şeridi: göstergeler ve siparişler hep bu bandın içinde.
function ustSerit(){
 R(-ex,78,W+2*ex,9,0,'rgba(60,40,70,.16)');
 boya(kutu(-ex-12,-ey-12,W+2*ex+24,90+ey,0),tema().ust,{d:6,k:'#1f4a5a',a:.2,i:.2});
 cizgi(`M${-ex},72L${W+ex},72`,1.6,'#e9dcc0');
}
function alevcik(x,y,o=1,c='#ee7f52'){g.save();g.translate(x,y);g.scale(o,o);olc=o;boya(P2('M0,9C-8,8 -9,0 -4,-5C-3,-2 -1,-2 -1,-4C-1,-8 1,-10 3,-12C3,-6 9,-3 8,3C7,7 4,9 0,9Z'),c,{g:0,w:1.7});olc=1;g.restore()}
function tugla(x0,y0,x1,y1){R(x0,y0,x1-x0,y1-y0+10,0,'#f0d3b8');for(let y=y1-31,r=0;y>y0-35;y-=31,r++)for(let x=x0+(r%2?-38:0);x<x1;x+=76){const p=kd(x+1.5,y+1.5,73,28,4,1.1);g.fillStyle=mix('#dc8979','#edaa94',sr());g.fill(p);if(sr()<.66){g.save();g.clip(p);leke(x+sr()*70,y+20,36,13,'#a8483f',.3);leke(x+sr()*60,y+7,26,8,'#fff0dc',.35);g.restore()}kontur(p,1.4,'#a3594c')}}
function arkaFirin(){
 tahtalar(-ex,74,SAG+12+ex,H+ey-74,8+Math.round(DY/70),'#dfaa90','#e9bca0');
 tezgahCiz();
 const ft=firinTipi(),fr=ft.taban,X0=SAG+17,yL=fy(372),yF=H-34;
 // tuğla gövde
 g.save();g.beginPath();g.rect(X0-4,-ey-5,W+ex-X0+4,yL+ey);g.clip();(ft.duvar||tugla)(X0-6,-ey,W+ex,yL-10);
 leke(KX,fy(140),190,74,'#5d3540',.3);leke(KX,fy(118),124,44,'#4a2a38',.35);g.restore();
 // taş kaide
 g.save();g.beginPath();g.rect(X0-4,yL-12,W+ex-X0+4,yF-yL+14);g.clip();R(X0-4,yL-12,W+ex,H,0,fr[0]);for(let y=yL+2,r=0;y<yF;y+=58,r++)for(let x=X0-70+(r%2?-56:0);x<W+ex;x+=112){const p=kd(x+1,y+1,110,56,6,1.2);g.fillStyle=mix(fr[1],fr[2],sr());g.fill(p);g.save();g.clip(p);leke(x+74,y+44,54,20,fr[4],.25);leke(x+30,y+12,42,13,'#f0f6ee',.25);g.restore();kontur(p,1.5,fr[3])}g.restore();
 // zemin
 g.save();g.beginPath();g.rect(X0-4,yF-2,W+ex,H+ey);g.clip();R(X0-4,yF,W+ex-X0+4,H+ey-yF,0,'#c99f86');for(let x=X0-40;x<W+ex+60;x+=74){cizgi(`M${x},${yF}L${x+(x-KX)*.12},${H+ey}`,1.5,'#966a5a')}R(X0-4,yF,W+ex,6,0,'rgba(60,40,60,.2)');cizgi(`M${X0},${yF}L${W+ex},${yF}`,2.2);g.restore();
 // odunluk
 {const [kx,ky,kw,kh]=KOVA,c=kx+kw/2,r=kw/2-8,top=ky+16,ic=P2(`M${c-r},${yF}L${c-r},${top+r*.72}C${c-r},${top-r*.1} ${c+r},${top-r*.1} ${c+r},${top+r*.72}L${c+r},${yF}Z`);
  for(let i=0;i<9;i++){const a=Math.PI+(i+.5)*Math.PI/9,x=c+Math.cos(a)*(r+6),y=top+r*.72+Math.sin(a)*(r*.72+5);g.save();g.translate(x,y);g.rotate(a+Math.PI/2);boya(kd(-13,-9,26,18,4,1),mix('#f7e5c6','#ecd2aa',sr()),{d:3,w:1.9});g.restore()}
  g.fillStyle='#4b333c';g.fill(ic);g.save();g.clip(ic);leke(c,top+20,r,30,'#2a1a28',.5);
  const o=18;for(let s=0,y=yF-o;y>top+24;s++,y-=o*1.72)for(let x=c-r+o+1-(s%2?o:0);x<c+r+o;x+=o*2)odunUc(x+(sr()-.5)*3,y+(sr()-.5)*3,o*(.9+sr()*.14));
  g.restore();kontur(ic);kagit(c-38,yF-33,76,30,8);Y(Dl('Odun'),c,yF-18,22,INK)}
 boya(kd(SAG+4,-ey-5,13,H+2*ey+10,3),'#b27350',{d:4});
 g.save();g.translate(OX,FY+11);g.scale(OS,OS);const X2=(W+ex-OX)/OS+12;
 firinKemeri();
 // fırın içi
 g.save();agiz();R(780,90,480,270,0,tonlama(0,155,0,110,['#432837','#704145','#a56056']));leke(1018,150,230,70,'#33202c',.33);const z=P2('M836,234L1200,234L1264,354L772,354Z');g.fillStyle=tonlama(0,234,0,112,['#a45d56','#cf826e','#efa482']);g.fill(z);g.save();g.clip(z);leke(1080,250,190,26,'#6b3540',.23);leke(930,330,150,30,'#f3bd8a',.4);g.restore();
 cizgi('M836,234L1200,234',2);for(let i=0;i<=6;i++)cizgi(`M${836+60.7*i},234L${772+82*i},354`,1.2,'#8f4f4880');cizgi('M760,258L1270,258M760,294L1270,294',1.2,'#8f4f4880');
 // üç pişirme gözü
 for(const q of AYAR.goz){const p=P2(`M${q.x-44},246L${q.x+44},246Q${q.x+50},246 ${q.x+51},252L${q.x+55},330Q${q.x+55},338 ${q.x+47},338L${q.x-47},338Q${q.x-55},338 ${q.x-55},330L${q.x-51},252Q${q.x-50},246 ${q.x-44},246Z`);g.globalAlpha=.16;g.fillStyle='#fff0d0';g.fill(p);g.globalAlpha=.5;g.setLineDash([8,7]);kontur(p,1.6,'#ffe3b8');g.setLineDash([]);g.globalAlpha=1}
 g.restore();kontur(AGIZ);
 R(757,372,X2-757,15,0,'rgba(50,40,70,.2)');boya(P2(`M757,344L${X2},344L${X2},372L757,372Z`),'#f3e6cf',{d:6});
 // gözlerin sıcaklığı: üç alev hızlı, tek alev yavaş pişirir
 AYAR.goz.forEach((q,i)=>{for(let j=0;j<3;j++)alevcik(q.x+(j-1)*21,360,.8,j<3-i?'#ee7f52':'#e6d8c2')});
 // ısı göstergesi yatağı
 boya(kutu(848,86,322,36,17),'#fff7e8',{g:0});alevcik(864,105,1.02);const t=kutu(880,94,282,20,10);g.save();g.clip(t);R(880,94,106,20,0,'#a9cfd6');R(986,94,94,20,0,'#f6c765');R(1080,94,90,20,0,'#e27763');g.restore();kontur(t,1.8);cizgi('M986,94L986,114M1080,94L1080,114',1.8);
 g.restore();
 copGovde();ustSerit()}
const CAM=()=>[200,96,824,292+SY];
function arkaDukkan(){
 const t=tema();(t.duvar||cini)(-ey,404+SY);
 boya(kd(182,80,860,328+SY,8),t.cerceve,{d:6});R(200,96,824,292+SY,0,t.cam);
 g.save();askiYerine();
 yerGolge(1174,246,102,146);boya(kd(1070,96,196,280,14,2),t.cerceve,{d:6});boya(kd(1081,107,174,258,8,1.5),t.pano,{d:6});
 Y(Dl('Askıda'),1168,133,31,'#fff7e8');Y(EN_MI?'the hook':'ekmek',1168,161,31,'#fff7e8');for(let i=0;i<askiYeri();i++){const [x,y]=askiNokta(i);boya(kutu(x-3.5,y-12,7,17,3),'#f6cf6a',{g:0,w:1.6});boya(elips(x,y+5,5.5,5),'#f6cf6a',{g:0,w:1.6})}
 g.restore();temaSus(t);ustSerit()}
function onTezgah(){const a=SY,t=tema().tahta;tahtalar(-ex,402+a,W+2*ex,H+ey-402-a,4+Math.round((DY-SY)/45),t[0],t[1]);boya(P2(`M${-ex-9},${386+a}L${W+ex+9},${386+a}L${W+ex+9},${414+a}L${-ex-9},${414+a}Z`),t[2],{d:5});
 ortu(sepetY());acikDefter(270,434+a);kasaCiz(...kasaYer());susler();
}
// Sepetlerin altındaki çizgili keten örtü, önü dantelli
function ortu(B){
 const [zemin,c1,c2]=tema().ortu,u=B-46,al=B+74,p=P2(`M196,${u}L1032,${u}L1056,${al}L172,${al}Z`);let dan=`M172,${al}`;for(let i=0;i<34;i++)dan+=`q13,15 26,0`;
 g.save();g.globalAlpha=.2;g.fillStyle='#5a2a35';g.fill(P2(`M176,${al-4}L1062,${al-4}L1064,${al+13}L180,${al+13}Z`));g.restore();
 boya(P2(dan+'Z'),'#fffaf0',{g:0,w:1.8});for(let i=0;i<34;i++)boya(elips(185+i*26,al+2.5,2.1,2.1),'#dfa98e',{g:0,w:1});
 boya(p,zemin,{d:9,w:2.2});g.save();g.clip(p);
 for(const[a,b,c]of[[.035,.018,c1],[.068,.008,c2],[.932,.008,c2],[.965,.018,c1]]){const x=t=>[lerp(196,1032,t),lerp(172,1056,t)],[k,l]=x(a-b/2),[m,n]=x(a+b/2);g.fillStyle=c;g.fill(P2(`M${k},${u}L${m},${u}L${n},${al}L${l},${al}Z`))}
 for(const[y,h,c]of[[u+7,5,c1],[al-17,7,c1],[al-7,2.5,c2]])R(160,y,910,h,0,c);
 if(tema().kare){g.globalAlpha=.62;for(let x=170;x<1060;x+=44)R(x,u,22,130,0,c1);for(let y=u;y<al;y+=30)R(160,y,910,15,0,c1)}
 g.restore();kontur(p,2.2);
}
// Eski usul yazarkasa
const kasaYer=()=>[ADA.sol?112:94,sepetY()+68];
// Kasanın göstergesi son satışın tutarıdır. Kasa arka planla bir kez çizilir, rakamlar her karede üstüne konur.
function kasaTutar(){
 const [x,y]=kasaYer(),l=[...String(Math.min(999,G.sonSatis||0)),'₺'],n=l.length,w=n>3?14:17,a=n>3?15.4:20;g.save();g.translate(x,y);
 l.forEach((s,i)=>{const X=(i-(n-1)/2)*a;boya(kutu(X-w/2,-110,w,19,2),'#fffaf0',{g:0,w:1.3});Y(s,X,-99.5,n>3?15:16,INK)});g.restore();
}
function yazarKasa(x,y,r=KASA_RENK){
 g.save();g.translate(x,y);yerGolge(6,1,76,10);
 // çekmece ve gövde
 boya(kutu(-66,-30,132,30,5),r[4],{d:5,w:2.4});boya(kutu(-56,-24,112,18,3),r[5],{g:0,w:1.7});boya(elips(0,-15,6,4.5),r[3],{g:0,w:1.8});
 boya(P2('M-60,-30L60,-30L54,-62Q50,-74 40,-78L-40,-78Q-50,-74 -54,-62Z'),r[0],{d:8,w:2.4});
 // tuşlar
 for(let j=0;j<3;j++)for(let i=0;i<6;i++){const X=(i-2.5)*(14.5+j*.8)-4,Y0=-66+j*12;R(X-4.6,Y0-2,9.6,8,3,r[2]);boya(elips(X,Y0,4.9,3.9),i===5?'#e8856a':j===2&&i===0?'#f6cf6a':'#fffaf0',{g:0,w:1.4})}
 // gösterge kutusu
 boya(P2('M-44,-78L-44,-106Q-42,-120 -26,-121L26,-121Q42,-120 44,-106L44,-78Z'),r[1],{d:7,w:2.4});boya(kutu(-34,-113,68,25,4),'#3a2f3a',{g:0,w:2});
 cizgi('M-46,-82L46,-82',3.4,r[3]);boya(P2('M-14,-121Q0,-135 14,-121Z'),r[3],{g:0,w:1.9});
 // kol
 cizgi('M58,-52L76,-56L78,-76',7);cizgi('M58,-52L76,-56L78,-76',3.2,r[3]);boya(elips(78,-82,6.5,7.5),'#e8856a',{g:0,w:2});
 // fiş
 boya(P2('M-60,-58L-76,-62L-80,-38Q-74,-34 -70,-37L-60,-40Z'),'#fffdf5',{g:0,w:1.7});for(let i=0;i<3;i++)cizgi(`M${-74+i*.4},${-55+i*6}l9,2`,1.2,'#a99a92');
 g.restore();
}
// Açık hesap defteri ve kalemi
function acikDefter(x,y){
 g.save();g.translate(x,y);yerGolge(3,14,74,9);
 boya(P2('M-66,-13L66,-13L76,16L-76,16Z'),'#c9584a',{g:0,w:2.2});
 for(const s of[-1,1])boya(P2(`M0,-13Q${s*28},-24 ${s*61},-16L${s*70},11Q${s*32},3 0,14Z`),s<0?'#fffaf0':'#fff6e4',{d:3,w:2});
 for(let i=0;i<4;i++){const q=i*5.6;cizgi(`M${-55-i*2},${-10+q}Q-30,${-15+q} -9,${-9+q}`,1.2,'#a9b9c4');cizgi(`M9,${-9+q}Q32,${-15+q} ${(i%2?40:52)+i*2},${-11.5+q}`,1.2,'#a9b9c4')}
 cizgi('M-51,-12L-59,9',1.2,'#e39a80');cizgi('M-46,-10q5,-4 9,-1t10,-1M-48,2q6,-4 11,-1',1.7,'#5b6f86');cizgi('M16,-11q6,-3 12,-1',1.7,'#5b6f86');cizgi('M0,-13L0,14',1.8);
 g.translate(34,-1);g.rotate(-.5);boya(kutu(-28,-3.4,48,6.8,2),'#f3bf4e',{g:0,w:1.8});boya(P2('M-28,-3.4L-38,0L-28,3.4Z'),'#f6dfb8',{g:0,w:1.6});E(-36,0,1.8,1.3,INK);boya(kutu(18,-3.6,8,7.2,2.5),'#e8856a',{g:0,w:1.6});
 g.restore();
}
// Her arka plan ilk gerektiğinde çizilir. Yükleme ekranı hepsini sırayla hazırlar.
const KATLAR={yukleme:()=>arkaYukleme(),sokak:()=>arkaSokak(),firin:arkaFirin,dukkan:arkaDukkan,tezgah:onTezgah,defter:()=>arkaDefter()};
// Büyük tuvallerin belleği hemen geri verilir. iPhone kendisi bırakana kadar beklenirse sınır dolup ekran boş kalabilir.
const katSil=(...l)=>{for(const n of l)if(bg[n]){bg[n].width=bg[n].height=0;delete bg[n]}};
function arkalar(){katSil(...Object.keys(bg));for(const k in kisiBuf)kisiBuf[k].width=0;kisiBuf={};for(const k in DOKU)delete DOKU[k]}
const serBg=n=>{if(n!=='yukleme')katSil('yukleme');if(n==='dukkan')katSil('kahve','kahveOrta','kahveBacak','kahveOn');if(!bg[n])kat(n,KATLAR[n]);g.drawImage(bg[n],-ex,-ey,W+2*ex,H+2*ey)};
