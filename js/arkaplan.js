/* ---- arka planlar (önbellek) ---- */
function kat(ad,f){const c=document.createElement('canvas');c.width=Math.ceil((W+2*ex)*S*dpr);c.height=Math.ceil((H+2*ey)*S*dpr);const o=g;g=c.getContext('2d');g.scale(S*dpr,S*dpr);g.translate(ex,ey);sd=7;f();
 // doku
 const n=document.createElement('canvas');n.width=n.height=128;const q=n.getContext('2d'),im=q.createImageData(128,128);for(let i=0;i<im.data.length;i+=4){const v=sr()*255;im.data[i]=im.data[i+1]=im.data[i+2]=v;im.data[i+3]=13}q.putImageData(im,0,0);g.setTransform(1,0,0,1,0,0);g.fillStyle=g.createPattern(n,'repeat');g.fillRect(0,0,c.width,c.height);g=o;bg[ad]=c}
function cini(y0,y1,x0=-ex,x1=W+ex){const b=46;R(x0,y0,x1-x0,y1-y0,0,'#0f4a50');for(let y=y1-b,r=0;y>y0-b;y-=b,r++)for(let x=x0-((x0%b)+b)%b,c=0;x<x1;x+=b,c++){const c1=mix(pick2(['#1f7d80','#237f7c','#1a7178','#2a8a86']),'#0f4a50',sr()*.25);R(x+1.5,y+1.5,b-3,b-3,5,c1);R(x+5,y+5,b-16,4,2,'rgba(255,255,255,.10)');if((r*5+c*3)%11===0){g.save();g.translate(x+b/2,y+b/2);for(let i=0;i<4;i++){g.rotate(T/4);E(0,-10,4.5,9,'#f0d9a6')}E(0,0,4,4,'#d9632f');g.restore()}}}
const pick2=a=>a[sr()*a.length|0];
function ahsap(x,y,w,h,r1,r2,n){for(let i=0;i<n;i++){const py=y+h*i/n;R(x,py,w,h/n+1,0,mix(r1,r2,sr()));g.strokeStyle='rgba(50,20,10,.16)';g.lineWidth=1.6;for(let k=0;k<4;k++){const q=py+sr()*h/n;g.beginPath();g.moveTo(x,q);for(let t=0;t<=w;t+=90)g.lineTo(x+t,q+Math.sin(t*.01+i+k)*4);g.stroke()}R(x,py,w,2,0,'rgba(40,15,8,.35)')}}
function arkaFirin(){
 cini(-ey,214);
 // raf
 g.globalAlpha=.3;R(26,188,748,22,4,'#04181b');g.globalAlpha=1;R(22,176,752,20,5,'#8a5527');R(22,176,752,7,4,'#c48a4c');for(const x of[60,400,730]){g.beginPath();g.moveTo(x-9,196);g.lineTo(x+9,196);g.lineTo(x,216);g.fillStyle='#5d3517';g.fill()}
 // tezgâh
 ahsap(-ex,214,780+ex,H+ey-214,'#7b4526','#8c5230',7);R(-ex,208,780+ex,10,0,'#b57845');
 // hamur kasaları
 for(const y of[226,408]){g.globalAlpha=.35;R(30,y+8,166,168,16,'#2a1208');g.globalAlpha=1;R(24,y,170,166,16,'#d9a45f');R(34,y+10,150,146,10,'#a36a35');R(34,y+10,150,12,8,'rgba(60,25,10,.3)')}
 // açma tahtası
 g.globalAlpha=.35;R(222,236,326,344,22,'#2a1208');g.globalAlpha=1;R(214,226,330,346,22,'#e4bf88');g.strokeStyle='rgba(150,95,45,.25)';g.lineWidth=2;for(let i=0;i<8;i++){const y=250+i*42;g.beginPath();g.moveTo(224,y);g.bezierCurveTo(320,y+12*sr(),430,y-14*sr(),534,y+6);g.stroke()}
 R(214,226,330,8,6,'rgba(255,244,215,.6)');for(let i=0;i<60;i++){g.globalAlpha=.06+sr()*.1;E(380+(sr()-.5)*270,405+(sr()-.5)*270,10+sr()*36,7+sr()*22,'#fffaf0')}g.globalAlpha=1;
 // çöp
 g.globalAlpha=.35;E(634,582,60,14,'#2a1208');g.globalAlpha=1;g.beginPath();g.moveTo(578,494);g.lineTo(590,584);g.lineTo(676,584);g.lineTo(688,494);g.fillStyle='#4b6f72';g.fill();E(633,494,56,15,'#2b474b');E(633,490,56,14,'#6c9396');E(633,490,46,9,'#1b3235');Y('Çöp',633,545,24,'#e6f0e6');
 // zemin
 R(780,360,W+ex-780,H+ey-360,0,'#16363c');for(let y=372,r=0;y<H+ey;y+=74,r++)for(let x=780+(r%2?-60:0);x<W+ex;x+=120)R(Math.max(782,x+2),y+2,x<782?58-2:116,70,6,mix('#1c4249','#234d54',sr()));
 // fırın gövdesi
 const tx=780;R(tx,-ey,W+ex-tx,360+ey,0,'#7e3a26');for(let y=350-26,r=0;y>-ey-30;y-=26,r++)for(let x=tx+(r%2?-34:0);x<W+ex;x+=68){const l=Math.max(tx+3,x+2);R(l,y+2,x+66-l,22,4,mix(pick2(['#b4573a','#a94d33','#c0664a','#9c4530']),'#7e3a26',sr()*.3))}
 R(772,-ey,12,H+2*ey,0,'#4a2116');
 const q=g.createRadialGradient(1018,170,90,1018,200,330);q.addColorStop(0,'rgba(20,8,5,.85)');q.addColorStop(1,'rgba(20,8,5,0)');g.save();g.beginPath();g.rect(784,60,W+ex-784,292);g.clip();g.fillStyle=q;g.fillRect(700,0,700,400);g.restore();
 // kemer taşları
 for(let i=0;i<19;i++){const a=Math.PI+Math.PI*(i+.5)/19,x=1018+Math.cos(a)*246,y=336+Math.sin(a)*200;g.save();g.translate(x,y);g.rotate(Math.atan2(Math.sin(a)*246,Math.cos(a)*200)+Math.PI/2);R(-19,-19,38,40,5,mix('#d9b98c','#b98f62',sr()));R(-19,-19,38,7,4,'rgba(255,245,220,.35)');g.restore()}
 // fırın içi
 agiz();g.save();g.clip();R(780,100,480,260,0,'#1a0c0a');const z=g.createLinearGradient(0,225,0,350);z.addColorStop(0,'#3a1c14');z.addColorStop(1,'#8a4e31');g.beginPath();g.moveTo(838,232);g.lineTo(1198,232);g.lineTo(1262,352);g.lineTo(774,352);g.fillStyle=z;g.fill();
 g.strokeStyle='rgba(20,8,5,.5)';g.lineWidth=2.5;for(let i=0;i<=6;i++){g.beginPath();g.moveTo(838+60*i,232);g.lineTo(774+81.3*i,352);g.stroke()}for(const y of[256,290]){g.beginPath();g.moveTo(760,y);g.lineTo(1270,y);g.stroke()}g.restore();
 // eşik
 R(776,344,W+ex-776,26,0,'#c9a577');R(776,344,W+ex-776,8,0,'#ead0a3');R(776,366,W+ex-776,10,0,'#6b4630');g.globalAlpha=.4;R(780,376,W+ex-780,16,0,'#071a1d');g.globalAlpha=1;
 // ısı göstergesi yatağı
 R(868,88,300,32,16,'#3a1a12');R(874,94,288,20,10,'#efe0bd');R(874,94,106,20,10,'#7fb2b0');g.save();g.beginPath();g.roundRect(874,94,288,20,10);g.clip();R(982,94,94,20,0,'#e9a83a');R(1076,94,90,20,0,'#cf4632');g.restore();
 // kömür kovası
 g.globalAlpha=.4;E(1224,582,54,13,'#03100f');g.globalAlpha=1;g.beginPath();g.moveTo(1172,478);g.lineTo(1184,580);g.quadraticCurveTo(1222,590,1262,580);g.lineTo(1274,478);g.fillStyle='#8d9a94';g.fill();g.beginPath();g.moveTo(1240,478);g.lineTo(1238,584);g.lineTo(1262,580);g.lineTo(1274,478);g.fillStyle='#66736f';g.fill();E(1223,478,51,15,'#b7c2ba');E(1223,478,44,11,'#20191a');
 for(const[a,b,r]of[[1194,470,17],[1250,470,18],[1222,462,23],[1208,452,15],[1238,450,14]])komurC(a,b,r);Y('Kömür',1223,538,25,'#16282a')}
function komurC(x,y,r){g.beginPath();for(let i=0;i<7;i++){const a=i/7*T,q=r*(.82+.22*Math.sin(i*5.3+r));g.lineTo(x+Math.cos(a)*q,y+Math.sin(a)*q)}g.closePath();g.fillStyle='#2a2325';g.fill();g.beginPath();g.moveTo(x-r*.5,y-r*.3);g.lineTo(x,y-r*.7);g.lineTo(x+r*.35,y-r*.2);g.closePath();g.fillStyle='#564b4d';g.fill()}
function agiz(){g.beginPath();g.moveTo(796,346);g.lineTo(796,318);g.bezierCurveTo(800,100,1236,100,1240,318);g.lineTo(1240,346);g.closePath()}
function arkaDukkan(){
 cini(-ey,430);
 // vitrin
 R(206,74,836,330,14,'#5d3517');R(206,74,836,10,8,'#9a6230');bg.cam=[222,90,804,300];
 // kasa
 // askı panosu
 g.globalAlpha=.3;R(1078,108,196,304,16,'#04181b');g.globalAlpha=1;R(1070,96,196,304,16,'#b2382f');R(1080,106,176,284,10,'#c94b3d');Y('Askıda',1168,134,32,'#fff0c9');Y('ekmek',1168,164,32,'#fff0c9');
 for(let i=0;i<6;i++){const x=1112+(i%3)*56,y=212+(i/3|0)*94;R(x-3,y-12,6,16,3,'#f0d9a6');E(x,y+4,6,5,'#f0d9a6')}
 // sol: un çuvalları
 for(const[x,y,w,h]of[[34,300,128,140],[110,328,110,112]]){g.beginPath();g.moveTo(x+14,y);g.quadraticCurveTo(x-12,y+h*.6,x+4,y+h);g.lineTo(x+w-4,y+h);g.quadraticCurveTo(x+w+12,y+h*.6,x+w-14,y);g.closePath();g.fillStyle='#e8d6ae';g.fill();R(x+10,y-13,w-20,20,9,'#d2bb8b');g.globalAlpha=.25;R(x+w*.68,y+12,w*.2,h-18,20,'#8a6a3a');g.globalAlpha=1;Y('UN',x+w*.44,y+h*.55,38,'#a5452f')}
 }
function onTezgah(){ahsap(-ex,420,W+2*ex,H+ey-420,'#7b4526','#8c5230',4);R(-ex,412,W+2*ex,24,0,'#c98e50');R(-ex,412,W+2*ex,8,0,'#e9bd83');
 g.globalAlpha=.35;R(214,458,808,112,40,'#2a1208');g.globalAlpha=1;R(206,446,808,112,40,'#c48a4c');R(218,456,784,92,32,'#f2e3c2');for(let i=0;i<30;i++){R(206+26+i*25,450,12,6,3,'#8a5527');R(206+26+i*25,548,12,6,3,'#8a5527')}}
function arkalar(){bg={};kat('firin',arkaFirin);kat('dukkan',arkaDukkan);kat('tezgah',onTezgah)}
const serBg=n=>g.drawImage(bg[n],-ex,-ey,W+2*ex,H+2*ey);
