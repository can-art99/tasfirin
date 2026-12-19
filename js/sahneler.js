/* ---- sahneler ---- */
function cam(){const[x,y,w,h]=bg.cam,f=cl(G.t/AYAR.gunSuresi);g.save();g.beginPath();g.rect(x,y,w,h);g.clip();
 const a=ramp([[0,'#7f8fbd'],[.22,'#b9a9c9'],[.4,'#f8cdb0'],[.7,'#c4e4e4'],[1,'#cdeaea']],f),b=ramp([[0,'#b3b6d6'],[.22,'#f3c3b4'],[.4,'#fdeac6'],[.7,'#eef6e6'],[1,'#f4f7e6']],f);const q=g.createLinearGradient(0,y,0,y+h);q.addColorStop(0,a);q.addColorStop(1,b);g.fillStyle=q;g.fillRect(x,y,w,h);
 const kr=1-cl(f/.45),gc=c=>mix(c,'#7d82b0',kr*.5),sl='#93707c',T0=398;
 g.fillStyle='#fffdf5';g.globalAlpha=.6;for(let i=0;i<3;i++){const X=x+((G.sn*4+i*310)%(w+200))-100,Y0=y+40+i*24;g.beginPath();g.ellipse(X,Y0,46,11,0,0,T);g.ellipse(X-14,Y0-9,22,12,0,0,T);g.ellipse(X+14,Y0-7,18,10,0,0,T);g.fill()}g.globalAlpha=1;
 const ev=(X,w2,h2,r,c=0)=>{const t=T0-h2;let p=kutu(X,t,w2,h2,0);g.fillStyle=gc(r);g.fill(p);kontur(p,1.7,sl);p=P2(`M${X-9},${t}L${X+w2*.2},${t-28}L${X+w2*.8},${t-28}L${X+w2+9},${t}Z`);g.fillStyle=gc('#e39a80');g.fill(p);kontur(p,1.7,sl);for(let i=0;i<6;i++)cizgi(`M${X+w2*(.14+i*.145)},${t-3}l${(i<3?1:-1)*3},-20`,.9,'#b9766c');
  const n=Math.max(1,w2/52|0),b2=w2/n;for(let i=0;i<n;i++)for(let j=0;j<(h2-64)/62;j++){const wx=X+b2*i+b2/2-12,wy=t+18+j*62,yn=(i*3+j*5+X)%4<2&&f<.4;p=kutu(wx,wy,24,34,c?12:2);g.fillStyle=yn?'#ffe29a':gc('#cfe3e2');g.fill(p);kontur(p,1.4,sl);cizgi(`M${wx+12},${wy}l0,34M${wx},${wy+17}l24,0`,1,sl);cizgi(`M${wx-4},${wy+36}l32,0`,2,sl)}
  const ay=T0-44;p=P2(`M${X+8},${ay}L${X+w2-8},${ay}L${X+w2-2},${ay+16}L${X+2},${ay+16}Z`);g.fillStyle=gc(c?'#8fc0bb':'#f0bd6a');g.fill(p);g.save();g.clip(p);g.fillStyle='rgba(255,250,240,.75)';for(let i=0;i<w2/18;i+=2)g.fillRect(X+i*18,ay,9,16);g.restore();kontur(p,1.4,sl);p=kutu(X+w2*.36,ay+18,w2*.28,28,0);g.fillStyle=gc('#b98a78');g.fill(p);kontur(p,1.4,sl)};
 ev(216,118,170,'#f6dcc0',1);ev(340,150,236,'#f2bfa6');ev(500,112,150,'#f8ebc8',1);ev(620,160,214,'#cfdcc0');ev(788,118,246,'#f5cdb8',1);ev(914,124,180,'#f3e2c6');
 R(x,T0,w,40,0,gc('#e6d9c8'));cizgi(`M${x},${T0}L${x+w},${T0}`,1.7,sl);
 for(let i=0;i<3;i++){const X=x+((G.sn*(14+i*5)+i*330)%(w+80))-40,Y0=y+60+i*16,k=Math.sin(G.sn*5+i)*5;cizgi(`M${X-12},${Y0-k}Q${X-5},${Y0-5} ${X},${Y0}Q${X+5},${Y0-5} ${X+12},${Y0-k}`,2,'#7a6a78')}
 g.fillStyle='rgba(255,252,242,.2)';g.fillRect(x,y,w,h);g.globalAlpha=.22;g.fillStyle='#fff';for(const[q,e]of[[110,70],[210,24],[640,90]])g.fill(P2(`M${x+q},${y}L${x+q+e},${y}L${x+q+e-130},${y+h}L${x+q-130},${y+h}Z`));g.globalAlpha=1;g.restore();
 kontur(kutu(x,y,w,h,0),2);for(const i of[1,2])boya(kutu(x+w*i/3-7,y-1,14,h+2,0),'#d29a6c',{d:4})}
function poset(x,y){cizgi(`M${x-12},${y+22}Q${x},${y-24} ${x+12},${y+22}`,2.4,'#9a6048');urun(ORN.somun,x,y+15,.33,1,false);boya(P2(`M${x-20},${y+20}L${x-22},${y+62}Q${x},${y+68} ${x+22},${y+62}L${x+20},${y+20}L${x+12},${y+24}L${x+4},${y+20}L${x-4},${y+24}L${x-12},${y+20}Z`),'#f8e6c2',{d:4,w:2})}
function sahneDukkan(){serBg('dukkan');cam();G.must.forEach(kisi);serBg('tezgah');
 for(let i=0;i<G.aski.length;i++)if(!(d&&d.ne==='mal'&&d.kay==='aski'&&i===G.aski.length-1))poset(1112+(i%3)*56,212+(i/3|0)*94);
 G.must.forEach(balon);
 G.raf.forEach((u,i)=>{if(!(d&&d.u===u))urun(u,sepetX(i),500,u.tip==='somun'?.72:.92)});
 if(!G.raf.length)Y('Sepet boş. Fırına geçip ekmek çıkar.',610,503,27,'#9a6048','center',600);
 else if(G.gun===1&&G.ozet.sat<2)ipucu('Sepetten ürünü müşteriye sürükle ya da üstüne dokun.',610,572)}
function ates(){const h=cl(G.isi/95,.1,1.1),n=G.sn;g.save();agiz();
 g.globalAlpha=h;const q=g.createRadialGradient(830,290,10,850,290,400);q.addColorStop(0,'rgba(255,190,110,.75)');q.addColorStop(.45,'rgba(246,140,90,.32)');q.addColorStop(1,'rgba(246,140,90,0)');g.fillStyle=q;g.fillRect(770,90,500,270);g.globalAlpha=1;
 for(const[o,c]of[[1,'#ee7f52'],[.66,'#f9b04f'],[.36,'#ffe59a']]){const p=new Path2D();p.moveTo(800,312);for(let i=0;i<4;i++){const x=808+i*19,s=(64+22*Math.sin(n*5.3+i*2)+9*Math.sin(n*11+i))*h*o*(i===1||i===2?1.3:.85),e=Math.sin(n*4+i*1.7)*8*o;p.bezierCurveTo(x-10,312-s*.4,x-4+e,312-s*.7,x+e+2,312-s);p.bezierCurveTo(x+e+4,312-s*.62,x+12,312-s*.5,x+14,312-s*.22*(i<3?1:0))}p.quadraticCurveTo(840,322,800,312);p.closePath();g.fillStyle=c;g.fill(p);if(o===1)kontur(p,2,'#a8453f');else kontur(p,1,'#e8904a')}
 for(let i=0;i<7;i++)komurC(804+i*12,318-(i%3)*5,12);g.globalAlpha=h*.9;for(let i=0;i<6;i++)E(808+i*12,313-(i%2)*4,5,3,i%2?'#ffc46b':'#ff9a5a');g.globalAlpha=1;g.restore()}
function par(tur){for(const p of G.par){if(!tur.includes(p.tur))continue;g.globalAlpha=cl(p.o);if(p.tur==='toz'){g.globalAlpha*=.6;E(p.x,p.y,p.b,p.b*.8,p.r)}else if(p.tur==='duman'){g.globalAlpha*=.55;E(p.x,p.y,p.b,p.b*.9,p.r)}else if(p.tur==='susam')E(p.x,p.y,5,3,'#fbe9bd',p.x);else if(p.tur==='komur')komurC(p.x,p.y,22);else E(p.x,p.y,3,3,'#ffcf6b')}g.globalAlpha=1}
function ipucu(s,x,y){g.font='600 25px "Baloo 2",sans-serif';const w=g.measureText(s).width+40;kagit(x-w/2,y-20,w,40,14,'#ffe9a8');Y(s,x,y,25,INK,'center',600)}
function ok(x,y,yon=0){g.save();g.translate(x,y);g.rotate(yon);g.translate(0,Math.sin(G.sn*4)*8);const p=P2('M0,-34L25,-5L11,-5L11,24L-11,24L-11,-5L-25,-5Z');boya(p,'#ee8a66',{d:4});g.restore()}
const HAMUR={tip:'somun',p:0,b:0,f:2,ciz:[]};
function etiket(s,x,y){kagit(x-56,y-16,112,32,8);Y(s,x,y,24,INK)}
function sahneFirin(){serBg('firin');const k=G.kurek,u=G.tez,n=G.sn;
 // kasalardaki hamur
 for(let i=0;i<4;i++)urun(HAMUR,78+(i%2)*62,284+(i/2|0)*54,.66,.95);
 for(let i=0;i<4;i++){const y=444+i*27;g.globalAlpha=.18;R(60,y-3,102,16,8,'#4a1f35');g.globalAlpha=1;boya(kutu(57,y-9,104,17,8.5),'#faecd2',{d:3,k:'#b5744a',w:2});for(let q=70;q<156;q+=15)cizgi(`M${q},${y+5}q4,-3 6,-11`,1.2,'#b98a6a')}
 etiket('Ekmek',109,246);etiket('Simit',109,562);
 const sa=u&&u.as==='susam',ci=u&&u.as==='cizik';if(sa)E(633,290,68+Math.sin(n*5)*3,54+Math.sin(n*5)*3,'rgba(255,226,140,.75)');yerGolge(639,300,58,42);boya(elips(633,294,56,42),'#5f9a99',{g:0});boya(elips(633,288,56,40),'#8fcac0',{d:5});boya(elips(633,288,45,30),'#f3d9a4',{d:5,w:1.7});sd=5;for(let i=0;i<44;i++){const a=sr()*T,r=Math.sqrt(sr()),x=633+Math.cos(a)*r*39,y=288+Math.sin(a)*r*24;E(x+.4,y+.9,4.3,2.8,'#b98a55',a*3);E(x,y,3.7,2.1,'#fff0cd',a*3)}Y('Susam',633,350,24,INK);
 if(ci)R(572,376,122,84,22,'rgba(255,226,140,.7)');g.save();g.translate(633,412);g.rotate(-.35);yerGolge(4,9,54,8);boya(P2('M14,-10L50,-8Q56,0 48,8L14,9Z'),'#e6eeea',{d:3,w:2.1});boya(kutu(-52,-9,70,17,8),'#c9685a',{d:4,w:2.2});E(-40,-.5,3,3,INK);g.restore();Y('Jilet',633,452,24,INK);
 // raf
 for(let i=0;i<9;i++)if(G.raf[i])urun(G.raf[i],rafX(i),146,.68);
 if(!G.raf.length){kagit(278,118,244,38,9);Y('Pişen ürünler bu rafa',400,137,24,INK,'center',600)};
 // fırın
 ates();g.save();agiz();G.goz.forEach((z,i)=>z.forEach(q=>urun(q,AYAR.goz[i].x,292+q.ly*.8*.62,.8,.8)));g.globalAlpha=1;par(['duman']);g.restore();
 // ısı ibresi
 const ix=cl(874+288*G.isi/112,880,1156);boya(P2(`M${ix},120L${ix-11},88Q${ix},80 ${ix+11},88Z`),'#fffaf0',{g:0});
 if(d&&d.ne==='kurek'&&k.t>.25)AYAR.goz.forEach((z,i)=>{const s=Math.abs(z.x-k.x)<62;cubuk(z.x-50,355,100,12,s?1:0,'#f6c765')});
 kurekCiz(k);
 // dökülen susam + tezgâhtaki iş
 for(const z of G.dok){E(z[0]+.5,z[1]+1,4.3,2.8,'#b98a55',z[2]);E(z[0],z[1],3.7,2.1,'#fff0cd',z[2])};
 if(u){if(!(d&&d.ne==='mal'&&d.u===u))urun(u,TH.x,TH.y,TH.o);
  if(u.as==='sekil'&&u.tip==='simit'){g.save();g.translate(TH.x,TH.y);g.rotate(n*1.3);g.setLineDash([16,14]);g.strokeStyle='rgba(222,110,80,.9)';g.lineWidth=5;g.beginPath();g.arc(0,0,116,0,T*.82);g.stroke();g.setLineDash([]);g.rotate(T*.82);g.beginPath();g.moveTo(104,-3);g.lineTo(130,-3);g.lineTo(117,19);g.fillStyle='#e07a58';g.fill();g.restore()}
  if(u.as==='sekil'&&u.tip==='somun'){const s=Math.sin(n*4)*22;for(const q of[-1,1]){g.save();g.translate(TH.x+q*(112+Math.abs(s)*.4),TH.y+92);g.rotate(q*Math.PI/2);g.scale(.8,.8);g.beginPath();g.moveTo(0,-24);g.lineTo(22,4);g.lineTo(-22,4);g.closePath();g.fillStyle='#e07a58';g.fill();g.restore()}}
  if(ci){g.setLineDash([9,9]);g.strokeStyle='rgba(222,110,80,.95)';g.lineWidth=4;for(const x of[-25,0,25].slice(u.ciz.length)){g.beginPath();g.moveTo(TH.x+(x-6)*TH.o,TH.y+15*TH.o);g.lineTo(TH.x+(x+7)*TH.o,TH.y-15*TH.o);g.stroke()}g.setLineDash([]);
   if(d&&d.ne==='cizik'){g.strokeStyle='#7a3a1c';g.lineWidth=5;g.lineCap='round';g.beginPath();g.moveTo(d.bx,d.by);g.lineTo(d.x,d.y);g.stroke();g.save();g.translate(d.x,d.y);g.rotate(-.7);boya(kutu(-14,-8,30,16,3),'#e6eeea',{d:3,w:2});boya(kutu(8,-8,66,16,8),'#c9685a',{d:4,w:2.2});g.restore()}}
  if(u.as==='sekil'){cubuk(290,546,180,14,u.p,'#6fb3a6')}
  if(sa){const c=u.kap.filter(v=>v>3).length/12;cubuk(290,546,180,14,c,'#6fb3a6')}}
 par(['toz','susam','kiv','komur']);
 if(d&&d.ne==='hamur')d.tip==='somun'?urun({tip:'somun',p:0,b:0,ciz:[],f:1},d.x,d.y,1.3):urun({tip:'simit',p:0,b:0,sus:[]},d.x,d.y,1.3);
 if(d&&d.ne==='komur')komurC(d.x,d.y,24);
 // ipuçları
 if(G.gun===1&&!d){const ic2=G.goz.flat(),piş=ic2.some(q=>q.b>=.92);
  if(u){const s={sekil:u.tip==='somun'?'Parmağınla sağa sola yuvarla':'Parmağını daire çizerek gezdir',cizik:'Üç çizik at',susam:'Parmağını gezdir, susam serp',hazir:'Küreğe sürükle ya da dokun'}[u.as];ipucu(s,380,246)}
  else if(k.u.some(q=>q.b>=.7))ipucu('Pişene dokun, rafa gitsin',960,566);
  else if(k.u.length){ok(1055,420);ipucu('Küreği yukarı, fırına sür',960,566)}
  else if(piş){ok(960,420);ipucu('Altın rengi oldu! Boş küreği sür, al',980,566)}
  else if(G.isi<40)ipucu('Ateş düştü, kömür at',1090,410);
  else if(!ic2.length&&!G.raf.length)ipucu('Kasadan hamur al',290,246);
  else if(G.raf.length)ipucu('Dükkâna geç, müşteriye ver',960,392)}
 }
function hap(x,w){kagit(x,12,w,54,16)}
function ust(){const dk=360+cl(G.t/AYAR.gunSuresi)*360|0;
 hap(20,150);g.save();g.translate(50,39);if(dk<400){const p=P2('M4,-15A15,15 0 1 0 14,8A13,13 0 0 1 4,-15Z');boya(p,'#f6cf6a',{g:0,w:2})}else{for(let i=0;i<8;i++){g.rotate(T/8);cizgi('M0,-14l0,-5',3.4,'#eaa53f')}boya(elips(0,0,10,10),'#f9d36b',{g:0,w:2})}g.restore();Y(String(dk/60|0).padStart(2,'0')+':'+String(dk%60-dk%5).padStart(2,'0'),118,39,28,INK);
 hap(182,128);g.save();g.translate(215,41);boya(P2('M0,14C-28,-5 -12,-25 0,-10C12,-25 28,-5 0,14Z'),'#e9705c',{d:3,w:2.2});g.restore();Y(Math.round(G.gonul)+'',266,39,28,INK);
 hap(322,168);boya(elips(353,39,15,15),'#f9d36b',{d:3,w:2.2});Y('₺',353,39,18,'#9a5a30');Y(Math.round(G.para)+'',426,39,28,INK);
 if(G.gor==='firin')G.must.filter(m=>!m.cik).forEach((m,i)=>{const x=504+i*162;kagit(x,6,152,64,9,m.fakir?'#ffe4d6':'#fffaf0');m.s.forEach((t,j)=>urun(ORN[t],x+32+j*43,31,t==='somun'?.36:.42,1,false));if(m.fakir)Y('askı',x+102,32,24,'#c9584a');cubuk(x+12,53,128,10,m.kal/m.sab)});
 else{const t=G.t>AYAR.gunSuresi?'Son müşteriler':G.gun+'. gün';hap(502,t.length>8?196:110);Y(t,502+(t.length>8?98:55),39,27,INK)}
 sesDugme();
 const[x,y,w,h]=BT.gec,pi=G.goz.flat(),mx=Math.max(0,...pi.map(u=>u.b));dugmeCiz(x,y+2,w,h-8);Y(G.gor==='firin'?'Dükkân':'Fırın',x+w/2+18,y+34,31,'#fffaf0');
 g.save();g.translate(x+33,y+34);if(G.gor==='firin')g.rotate(Math.PI);cizgi('M-12,-5L0,8L12,-5',10,INK);cizgi('M-12,-5L0,8L12,-5',5.5,'#fffaf0');g.restore();
 if(G.gor==='dukkan'&&mx>=.9){const s=1+.06*Math.sin(G.sn*7);g.save();g.translate(884,39);g.scale(s,s);kagit(-92,-19,184,38,14,mx>1.32?'#d9604e':'#ffe08a');Y(mx>1.32?'Yanıyor!':'Pişti, çıkar',0,0,25,mx>1.32?'#fff':INK);g.restore()}}
function sesDugme(){const[x,y,w,h]=BT.ses;kagit(x,y,w,h-8,16);g.save();g.translate(x+w/2-5,y+29);boya(P2('M-14,-6L-6,-6L4,-15L4,15L-6,6L-14,6Z'),'#8fc0bb',{g:0,w:2});if(Ses.acik){g.beginPath();g.arc(5,0,9,-.8,.8);g.strokeStyle=INK;g.lineWidth=3;g.stroke();g.beginPath();g.arc(5,0,16,-.8,.8);g.stroke()}else cizgi('M11,-6L21,6M21,-6L11,6',3);g.restore()}
function dugmeCiz(x,y,w,h){g.globalAlpha=.16;R(x+3,y+9,w,h,18,'#4a1f35');g.globalAlpha=1;const a=kutu(x,y+6,w,h,18),b=kutu(x,y,w,h,18);g.fillStyle='#b9574a';g.fill(a);kontur(a);boya(b,'#e98568',{d:5,i:.5})}
function dugme(s){const[x,y,w,h]=BT.ana;dugmeCiz(x,y,w,h-6);Y(s,x+w/2,y+h/2-2,40,'#fffaf0')}
const TABELA=P2('M66,104Q330,98 596,105Q604,108 603,118L600,226Q600,236 590,236Q330,241 72,235Q62,234 62,224L58,114Q58,105 66,104Z');
function baslik(s){for(const x of[130,530])cizgi(`M${x},${-ey}L${x},104`,5,'#9a6048');g.save();g.translate(4,8);g.globalAlpha=.15;g.fillStyle='#4a1f35';g.fill(TABELA);g.restore();boya(TABELA,'#5f9f9c',{d:10,k:'#1f4a5a',a:.2,i:.25});cizgi('M78,119Q330,113 584,120L582,221Q330,226 79,220Z',2,'#f3e6cf');Y(s,330,172,100,INK);Y(s,330,167,100,'#fff1d2')}
function giris(){serBg('firin');ates();urun(ORN.somun,908,262,.8,.8);urun(ORN.somun,908,300,.8,.8);urun(ORN.simit,1030,280,.8,.8);urun(ORN.somun,1150,285,.8,.8);kurekCiz({x:1030,t:0,u:[{...ORN.simit,ly:-42},{...ORN.simit,ly:42}]});
 g.fillStyle='rgba(255,246,228,.9)';g.fillRect(-ex,-ey,771+ex,H+2*ey);
 const n=BT.ana;n[0]=70;g.textAlign='left';baslik('Taş Fırın');Y('Hamuru yoğur, küreği sür, nar gibi çıkar.',66,282,32,INK,'left',600);Y(G.gun>1?G.gun+'. gün seni bekliyor':'Sabahın altısı, mahalle uyanıyor.',66,324,28,'#b9664e','left',600);dugme('Dükkânı aç');sesDugme()}
function ozet(){serBg('dukkan');cam();serBg('tezgah');g.fillStyle='rgba(70,41,47,.45)';g.fillRect(-ex,-ey,W+2*ex,H+2*ey);const o=G.ozet;BT.ana[0]=490;kagit(330,44,620,496,26);Y((G.gun-1)+'. gün bitti',640,92,48,INK);
 [['Satılan',o.sat],['Askıya asılan',o.aski],['Kaçan müşteri',o.kayip],['Yanan',o.yanik],['Kazanç',o.kazanc+' ₺'],['Gider','-'+o.gider+' ₺']].forEach(([a,b],i)=>{const x=i%2?655:380,y=150+(i/2|0)*74;{const p=kutu(x,y,245,60,12);g.fillStyle='#fbeccb';g.fill(p);kontur(p,1.8)};Y(a,x+16,y+31,24,INK,'left',600);Y(b+'',x+231,y+31,28,'#c9584a','right')});dugme('Yeni gün');sesDugme()}
