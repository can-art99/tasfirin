/* ---- arka planlar (bir kez çizilir, sonra resim olarak kullanılır) ---- */
const pick2=a=>a[sr()*a.length|0];
function kat(ad,f){const c=document.createElement('canvas');c.width=Math.ceil((W+2*ex)*S*dpr);c.height=Math.ceil((H+2*ey)*S*dpr);const o=g;g=c.getContext('2d');g.scale(S*dpr,S*dpr);g.translate(ex,ey);sd=7;olc=1;f();g=o;bg[ad]=c}
const leke=(x,y,a,b,c,al)=>{g.save();g.globalAlpha=al;g.fillStyle=doku(c);g.beginPath();g.ellipse(x,y,a,b,0,0,T);g.fill();g.restore()};
function cini(y0,y1,x0=-ex,x1=W+ex){const b=54;R(x0,y0,x1-x0,y1-y0,0,'#f3eedd');for(let y=y1-b,r=0;y>y0-b;y-=b,r++)for(let x=x0-((x0%b)+b)%b,c=0;x<x1;x+=b,c++){const p=kd(x+1.8,y+1.8,b-3.6,b-3.6,4,.8),t=(r+c)%2;g.fillStyle=t?mix('#a5cfcb','#b3dbd6',sr()):mix('#b6dcd6','#bcdfdc',sr());g.fill(p);g.save();g.clip(p);
  g.fillStyle=tonlama(x,y,b,b,['#ffffff39','#ffffff03','#5d928e25']);g.fill(p);
  cizgi('M'+(x+5)+','+(y+18)+'v-9q0,-4 5,-4h32',1.7,'#fff9eebe');g.globalAlpha=.17;g.fillStyle=doku('#6fa9a6');g.fillRect(x,y+b*.62,b,b*.4);g.restore();kontur(p,.9,'#7fb0ac');
  if((r*5+c*3)%13===0){g.save();g.translate(x+b/2,y+b/2);g.rotate(Math.PI/4);for(let i=0;i<4;i++){g.rotate(T/4);const q=P2('M0,-3C-8,-9 -6,-18 0,-21C6,-18 8,-9 0,-3Z');g.fillStyle='#e8836b';g.fill(q);kontur(q,1.1,'#a8524a')}E(0,0,3.6,3.6,'#f6cf6a');g.restore()}}}
function tahtalar(x,y,w,h,n,c1,c2,k='#9a6048'){const b=h/n;for(let i=0;i<n;i++){const py=y+b*i;R(x,py,w,b+1,0,mix(c1,c2,sr()));damar(x,py,w,b);leke(x+sr()*w,py+b*.6,w*.22,b*.42,k,.2);leke(x+sr()*w,py+b*.4,w*.18,b*.3,'#fff6e2',.3);
  for(let q=0;q<3;q++){const yy=py+b*(.2+sr()*.65),xx=x+sr()*w*.8,l=80+sr()*200;cizgi(`M${xx},${yy}q${l/2},${(sr()-.5)*9} ${l},${(sr()-.5)*4}`,1,'#a46b532f')}
  if(i)cizgi(`M${x},${py}Q${x+w/2},${py+(sr()-.5)*3} ${x+w},${py}`,1.7,'#7d4a3e')}}
function komurC(x,y,r){const p=new Path2D();for(let i=0;i<7;i++){const a=i/7*T,q=r*(.84+.2*Math.sin(i*5.3+r));p.lineTo(x+Math.cos(a)*q,y+Math.sin(a)*q)}p.closePath();boya(p,'#5d535c',{d:r*.25,k:'#1d1420',a:.3,i:.2,w:2});cizgi(`M${x-r*.45},${y-r*.2}L${x},${y-r*.5}L${x+r*.3},${y-r*.1}`,1.4,'#948a94')}
const AGIZ=P2('M796,346L796,318A222,164 0 0 1 1240,318L1240,346Z');
function agiz(){g.clip(AGIZ)}
function kova(x,y,w1,w2,h,c){yerGolge(x+6,y+h+2,w2*.56,11);boya(P2(`M${x-w1/2},${y}L${x-w2/2},${y+h-6}Q${x},${y+h+8} ${x+w2/2},${y+h-6}L${x+w1/2},${y}Z`),c,{d:10});g.fillStyle=tonlama(x-w2/2,y,w2,0,['#49354924','#ffffff56','#ffffff04','#4935491c']);g.fillRect(x-w2/2,y+9,w2,h-17);boya(elips(x,y,w1/2,14),mix(c,'#ffffff',.35),{g:0});const q=elips(x,y,w1/2-7,9);g.fillStyle='#51424c';g.fill(q);kontur(q,1.6)}
function kasa(x,y,w,h){yerGolge(x+w/2+6,y+h/2+10,w*.54,h*.54);boya(kd(x,y,w,h,12),'#cf9263',{d:8});boya(kd(x+11,y+11,w-22,h-22,7),'#b27350',{g:0,w:1.8});
 const p=kd(x+16,y+18,w-32,h-34,8,2.5);boya(p,'#fff7e8',{d:6,w:1.8});g.save();g.clip(p);for(const q of[x+28,x+36,x+w-40,x+w-32]){g.fillStyle='#8fc0bb';g.fillRect(q,y,4,h)}g.restore()}
function arkaFirin(){
 cini(-ey,216);
 R(22,196,752,13,0,'rgba(60,40,70,.14)');for(const x of[60,400,730])boya(P2(`M${x-10},194L${x+10},194L${x+3},214L${x-3},214Z`),'#b27350',{g:0});boya(kd(18,176,760,19,5),'#dda878',{d:5});
 tahtalar(-ex,214,780+ex,H+ey-214,7,'#dfa98e','#e8bb9e');boya(P2(`M${-ex-5},209L782,209L782,221L${-ex-5},221Z`),'#eac096',{g:0});
 for(const a of KASALAR)kasa(24,a.y,170,a.h);
 R(220,237,334,343,21,'#62243a2a');boya(kd(214,228,330,344,20,2),'#fae1c4',{d:9,k:'#a0522d'});damar(221,235,315,330);for(let i=0;i<9;i++){const y=256+i*36;cizgi(`M${230+sr()*40},${y}q${80+sr()*60},${(sr()-.5)*16} ${170+sr()*70},${(sr()-.5)*8}`,1,'#d9b07c55')}leke(380,408,130,120,'#fffdf6',.75);leke(330,330,70,40,'#fffdf6',.5);
 kova(650,492,112,92,92,'#b4c8ca');Y('Çöp',650,546,24,INK);
 // zemin
 R(780,360,W+ex-780,H+ey-360,0,'#8aa6aa');g.save();g.beginPath();g.rect(782,360,W+ex-780,H+ey);g.clip();for(let y=376,r=0;y<H+ey;y+=72,r++)for(let x=720+(r%2?-62:0);x<W+ex;x+=124){const p=kd(x+1,y+1,122,70,5,1);g.fillStyle=mix('#8fadb0','#9ab7b8',sr());g.fill(p);g.save();g.clip(p);leke(x+80,y+52,60,24,'#5f7f88',.25);leke(x+34,y+16,46,16,'#f0f6ee',.25);g.restore();kontur(p,1.5,'#66848b')}g.restore();
 // tuğla gövde
 g.save();g.beginPath();g.rect(780,-ey-5,W+ex-780,365+ey);g.clip();R(780,-ey,W+ex-780,360+ey,0,'#f0d3b8');for(let y=352-31,r=0;y>-ey-35;y-=31,r++)for(let x=780+(r%2?-38:0);x<W+ex;x+=76){const p=kd(x+1.5,y+1.5,73,28,4,1.1);g.fillStyle=mix('#dc8979','#edaa94',sr());g.fill(p);if(sr()<.66){g.save();g.clip(p);leke(x+sr()*70,y+20,36,13,'#a8483f',.3);leke(x+sr()*60,y+7,26,8,'#fff0dc',.35);g.restore()}kontur(p,1.4,'#a3594c')}g.restore();
 g.save();g.beginPath();g.rect(786,70,W+ex-786,280);g.clip();leke(1018,150,200,74,'#5d3540',.3);leke(1018,128,130,44,'#4a2a38',.35);g.restore();
 boya(kd(771,-ey-5,14,H+2*ey+10,3),'#b27350',{d:4});
 firinKemeri();
 // fırın içi
 g.save();agiz();R(780,90,480,270,0,tonlama(0,155,0,110,['#432837','#704145','#a56056']));leke(1018,150,230,70,'#33202c',.33);const z=P2('M836,234L1200,234L1264,354L772,354Z');g.fillStyle=tonlama(0,234,0,112,['#a45d56','#cf826e','#efa482']);g.fill(z);g.save();g.clip(z);leke(1080,250,190,26,'#6b3540',.23);leke(930,330,150,30,'#f3bd8a',.4);g.restore();
 cizgi('M836,234L1200,234',2);for(let i=0;i<=6;i++)cizgi(`M${836+60.7*i},234L${772+82*i},354`,1.4,'#8f4f48');cizgi('M760,258L1270,258M760,294L1270,294',1.4,'#8f4f48');g.restore();kontur(AGIZ);
 R(780,372,W+ex-780,15,0,'rgba(50,40,70,.2)');boya(P2(`M776,344L${W+ex+9},344L${W+ex+9},372L776,372Z`),'#f3e6cf',{d:6});cizgi(`M776,353L${W+ex},353`,1.2,'#c9ad92');for(const x of[900,1030,1165])cizgi(`M${x},353L${x},371`,1.5,'#a88a78');
 // ısı göstergesi yatağı
 boya(kutu(866,86,304,36,17),'#fff7e8',{g:0});const t=kutu(874,94,288,20,10);g.save();g.clip(t);R(870,94,112,20,0,'#a9cfd6');R(982,94,94,20,0,'#f6c765');R(1076,94,90,20,0,'#e27763');g.restore();kontur(t,1.8);cizgi('M982,94L982,114M1076,94L1076,114',1.8);
 kova(1223,480,102,80,100,'#c3ccc8');cizgi('M1182,512Q1223,522 1264,512',1.5,'#8d9a98');for(const[a,b,r]of[[1192,474,16],[1254,474,17],[1222,466,22],[1206,454,15],[1239,453,14]])komurC(a,b,r);Y('Kömür',1223,545,24,INK)}
function arkaDukkan(){
 cini(-ey,430);bg.cam=[224,92,800,322];
 boya(kd(206,74,836,360,8),'#d29a6c',{d:6});R(224,92,800,322,0,'#dfeee6');
 yerGolge(1174,260,102,160);boya(kd(1070,96,196,306,14,2),'#d29a6c',{d:6});boya(kd(1081,107,174,284,8,1.5),'#e69782',{d:6});
 Y('Askıda',1168,136,32,'#fff7e8');Y('ekmek',1168,165,32,'#fff7e8');for(let i=0;i<6;i++){const x=1112+(i%3)*56,y=212+(i/3|0)*94;boya(kutu(x-3.5,y-12,7,17,3),'#f6cf6a',{g:0,w:1.6});boya(elips(x,y+5,5.5,5),'#f6cf6a',{g:0,w:1.6})}
 for(const[x,y,w,h]of[[30,296,128,140],[112,328,108,110]]){boya(P2(`M${x+16},${y}C${x-10},${y+h*.4} ${x-6},${y+h*.8} ${x+4},${y+h}L${x+w-4},${y+h}C${x+w+8},${y+h*.8} ${x+w+10},${y+h*.4} ${x+w-16},${y}Z`),'#f5e6c8',{d:10});boya(P2(`M${x+12},${y+2}C${x+2},${y-18} ${x+w*.4},${y-12} ${x+w*.5},${y-16}C${x+w*.7},${y-12} ${x+w},${y-20} ${x+w-12},${y+2}Q${x+w/2},${y+12} ${x+12},${y+2}Z`),'#ecd6ae',{d:4});Y('UN',x+w*.46,y+h*.5,36,'#c9685a');cizgi(`M${x+w*.2},${y+h*.72}q${w*.25},6 ${w*.5},0`,1.4,'#b99a72')}}
function onTezgah(){tahtalar(-ex,426,W+2*ex,H+ey-426,4,'#dfa98e','#e8bb9e');boya(P2(`M${-ex-9},412L${W+ex+9},412L${W+ex+9},436L${-ex-9},436Z`),'#f0c99e',{d:5});
 yerGolge(618,512,418,62);const p=kd(204,446,812,112,44,2);boya(p,'#dba673',{d:7});for(let i=0;i<32;i++){cizgi(`M${236+i*24.4},448q-6,6 1,12M${236+i*24.4},544q6,6 -1,12`,1.5,'#9a6048')}const q=kd(222,460,776,84,34,2);boya(q,'#fff7e8',{d:6,w:1.8});g.save();g.clip(q);for(const x of[246,258,956,968]){g.fillStyle='#8fc0bb';g.fillRect(x,440,5,120)}g.restore();kontur(q,1.8)}
function arkalar(){bg={};kisiBuf={};for(const k in DOKU)delete DOKU[k];kat('firin',arkaFirin);kat('dukkan',arkaDukkan);kat('tezgah',onTezgah)}
const serBg=n=>g.drawImage(bg[n],-ex,-ey,W+2*ex,H+2*ey);
