/* ---- sahneler ---- */
function cam(){const[x,y,w,h]=bg.cam,f=cl(G.t/AYAR.gunSuresi);g.save();g.beginPath();g.rect(x,y,w,h);g.clip();
 const a=ramp([[0,'#1d3a66'],[.22,'#6a6fa0'],[.4,'#f2a877'],[.7,'#9fd0d6'],[1,'#a9dce4']],f),b=ramp([[0,'#4a5a8c'],[.22,'#f0a07a'],[.4,'#ffdca3'],[.7,'#e6f2dc'],[1,'#f2f5dc']],f);const q=g.createLinearGradient(0,y,0,y+h);q.addColorStop(0,a);q.addColorStop(1,b);g.fillStyle=q;g.fillRect(x,y,w,h);
 const kr=1-cl(f/.45),ev=(X,w2,h2,r)=>{R(X,390-h2,w2,h2,0,mix(r,'#26305c',kr*.62));g.beginPath();g.moveTo(X-8,390-h2);g.lineTo(X+w2/2,390-h2-34);g.lineTo(X+w2+8,390-h2);g.fillStyle=mix('#a5452f','#26305c',kr*.6);g.fill();for(let i=0;i<w2/52-.6;i++)for(let j=0;j<h2/72-.5;j++)R(X+16+i*50,390-h2+18+j*68,24,34,4,(i*3+j*5+X)%4<2&&f<.4?'#ffd877':mix('#5c7f88','#202a50',kr*.6))};
 ev(222,120,150,'#e8c39a');ev(350,150,210,'#d98f6a');ev(508,108,130,'#e9d7a8');ev(626,170,190,'#b7c7a4');ev(806,110,226,'#e2a884');ev(926,120,160,'#e8d2ab');
 R(x,372,w,20,0,mix('#b9a58c','#3a3f63',kr*.6));
 // martı
 g.strokeStyle='#fffaf0';g.lineWidth=3;g.lineCap='round';for(let i=0;i<3;i++){const X=x+((G.sn*(16+i*5)+i*330)%(w+80))-40,Y0=y+36+i*18,k=Math.sin(G.sn*5+i)*5;g.beginPath();g.moveTo(X-12,Y0-k);g.quadraticCurveTo(X-5,Y0-5,X,Y0);g.quadraticCurveTo(X+5,Y0-5,X+12,Y0-k);g.stroke()}
 g.globalAlpha=.1;g.beginPath();g.moveTo(x+90,y);g.lineTo(x+190,y);g.lineTo(x+60,y+h);g.lineTo(x-40,y+h);g.fillStyle='#fff';g.fill();g.restore();
 R(x+w/3-5,y,10,h,0,'#5d3517');R(x+w*2/3-5,y,10,h,0,'#5d3517')}
function poset(x,y){g.beginPath();g.moveTo(x-19,y+14);g.lineTo(x-22,y+62);g.quadraticCurveTo(x,y+68,x+22,y+62);g.lineTo(x+19,y+14);g.closePath();g.fillStyle='#e9d1a0';g.fill();urun(ORN.somun,x,y+14,.33,1,false);R(x-20,y+22,40,40,4,'#dfc28c');g.strokeStyle='#8a5527';g.lineWidth=2.5;g.beginPath();g.moveTo(x-12,y+22);g.quadraticCurveTo(x,y-22,x+12,y+22);g.stroke()}
function sahneDukkan(){serBg('dukkan');cam();G.must.forEach(kisi);serBg('tezgah');
 for(let i=0;i<G.aski.length;i++)if(!(d&&d.ne==='mal'&&d.kay==='aski'&&i===G.aski.length-1))poset(1112+(i%3)*56,212+(i/3|0)*94);
 G.must.forEach(balon);
 G.raf.forEach((u,i)=>{if(!(d&&d.u===u))urun(u,sepetX(i),500,u.tip==='somun'?.72:.92)});
 if(!G.raf.length)Y('Sepet boş. Fırına geçip ekmek çıkar.',610,503,27,'#8a6238','center',600);
 else if(G.gun===1&&G.ozet.sat<2)ipucu('Sepetten ürünü müşteriye sürükle ya da üstüne dokun.',610,572)}
function ates(){const h=cl(G.isi/95,.08,1.1),n=G.sn;g.save();agiz();g.clip();
 const q=g.createRadialGradient(826,290,10,860,290,430);q.addColorStop(0,`rgba(255,150,50,${.75*h})`);q.addColorStop(.4,`rgba(226,84,24,${.42*h})`);q.addColorStop(1,'rgba(120,20,5,0)');g.fillStyle=q;g.fillRect(770,90,500,270);
 for(let i=0;i<7;i++)komurC(806+i*11,312-(i%3)*7,13);g.globalAlpha=h*.9;for(let i=0;i<6;i++)E(808+i*12,310-(i%2)*6,7,4.5,i%2?'#ff9b3a':'#ff6a22');g.globalAlpha=1;
 for(const[c,o]of[['#e2501c',1],['#ff9330',.68],['#ffe08a',.36]])for(let i=0;i<4;i++){const x=812+i*18,s=(62+30*Math.sin(n*5.3+i*2)+12*Math.sin(n*11+i))*h*o*(i===1||i===2?1.35:.95),w=15*o+5,e=Math.sin(n*4+i*1.7)*9*o;g.beginPath();g.moveTo(x-w,308);g.bezierCurveTo(x-w*1.2,308-s*.5,x+e-4,308-s*.6,x+e,308-s*1.15);g.bezierCurveTo(x+e+5,308-s*.55,x+w*1.2,308-s*.45,x+w,308);g.closePath();g.fillStyle=c;g.fill()}
 g.restore()}
function par(tur){for(const p of G.par){if(!tur.includes(p.tur))continue;g.globalAlpha=cl(p.o);if(p.tur==='toz'){g.globalAlpha*=.6;E(p.x,p.y,p.b,p.b*.8,p.r)}else if(p.tur==='duman'){g.globalAlpha*=.55;E(p.x,p.y,p.b,p.b*.9,p.r)}else if(p.tur==='susam')E(p.x,p.y,5,3,'#fbe9bd',p.x);else if(p.tur==='komur')komurC(p.x,p.y,22);else E(p.x,p.y,3,3,'#ffcf6b')}g.globalAlpha=1}
function ipucu(s,x,y){g.font='600 26px "Baloo 2",sans-serif';const w=g.measureText(s).width+44;R(x-w/2,y-21,w,42,21,'rgba(12,38,42,.88)');Y(s,x,y,26,'#fff3d6','center',600)}
function ok(x,y,yon=0){const s=Math.sin(G.sn*4)*8;g.save();g.translate(x,y);g.rotate(yon);g.translate(0,s);g.beginPath();g.moveTo(0,-34);g.lineTo(26,-4);g.lineTo(10,-4);g.lineTo(10,24);g.lineTo(-10,24);g.lineTo(-10,-4);g.lineTo(-26,-4);g.closePath();g.lineJoin='round';g.strokeStyle='#fff8e6';g.lineWidth=9;g.stroke();g.fillStyle='#d9632f';g.fill();g.restore()}
function sahneFirin(){serBg('firin');const k=G.kurek,u=G.tez,n=G.sn;
 // kasalardaki hamur
 for(let i=0;i<4;i++){const x=76+(i%2)*66,y=280+(i/2|0)*58;g.globalAlpha=.25;E(x+3,y+8,29,21,'#2a1208');g.globalAlpha=1;E(x,y+3,29,23,'#d9c295');E(x,y,28,22,'#f4e6c8');E(x-8,y-8,10,5,'#fffaf0')}
 g.lineCap='round';for(let i=0;i<4;i++){const y=446+i*29;g.strokeStyle='#cdb282';g.lineWidth=19;g.beginPath();g.moveTo(56,y+3);g.lineTo(162,y+3);g.stroke();g.strokeStyle='#f0deb8';g.lineWidth=17;g.beginPath();g.moveTo(56,y);g.lineTo(162,y);g.stroke();g.strokeStyle='rgba(170,130,70,.45)';g.lineWidth=2;for(let q=64;q<160;q+=15){g.beginPath();g.moveTo(q,y+6);g.lineTo(q+7,y-6);g.stroke()}}
 R(46,232,126,32,10,'#fff3d6');Y('Ekmek',109,248,25,'#6a321c');R(46,556,126,32,10,'#fff3d6');Y('Simit',109,572,25,'#6a321c');
 // susam kâsesi + jilet
 const sa=u&&u.as==='susam',ci=u&&u.as==='cizik';g.globalAlpha=.35;E(638,302,58,42,'#2a1208');g.globalAlpha=1;if(sa)E(633,292,66+Math.sin(n*5)*3,52+Math.sin(n*5)*3,'rgba(255,224,138,.5)');E(633,294,56,42,'#1f5f66');E(633,289,56,40,'#2f8f86');E(633,289,46,31,'#e9c987');sd=5;for(let i=0;i<46;i++){const a=sr()*T,r=Math.sqrt(sr());E(633+Math.cos(a)*r*42,289+Math.sin(a)*r*27,4.4,2.6,sr()<.6?'#fbe9bd':'#cf9f55',a*3)}Y('Susam',633,350,24,'#fff0d0');
 if(ci)R(572,378,122,80,22,'rgba(255,224,138,.45)');g.save();g.translate(633,412);g.rotate(-.35);R(-50,-8,68,16,8,'#5d3517');R(-50,-8,68,6,5,'#9a6230');g.beginPath();g.moveTo(16,-12);g.lineTo(54,-8);g.quadraticCurveTo(50,8,16,10);g.closePath();g.fillStyle='#dfe8e4';g.fill();g.restore();Y('Jilet',633,450,24,'#fff0d0');
 // raf
 for(let i=0;i<9;i++)if(G.raf[i])urun(G.raf[i],rafX(i),146,.68);
 if(!G.raf.length)Y('Pişen ürünler bu rafa',400,136,26,'rgba(255,243,214,.62)','center',600);
 // fırın
 ates();g.save();agiz();g.clip();G.goz.forEach((z,i)=>z.forEach(q=>urun(q,AYAR.goz[i].x,292+q.ly*.8*.62,.8,.8)));const is=g.createLinearGradient(0,110,0,235);is.addColorStop(0,'rgba(15,5,3,.75)');is.addColorStop(1,'rgba(15,5,3,0)');g.fillStyle=is;g.fillRect(780,100,480,140);par(['duman']);g.restore();
 // ısı ibresi
 const ix=cl(874+288*G.isi/112,880,1156);g.beginPath();g.moveTo(ix,122);g.lineTo(ix-11,84);g.lineTo(ix+11,84);g.closePath();g.fillStyle='#fff8e6';g.fill();g.strokeStyle='#3a1a12';g.lineWidth=3.5;g.lineJoin='round';g.stroke();
 if(d&&d.ne==='kurek'&&k.t>.25)AYAR.goz.forEach((z,i)=>{const s=Math.abs(z.x-k.x)<62;R(z.x-52,352,104,12,6,s?'#ffe08a':'rgba(60,30,15,.45)')});
 kurekCiz(k);
 // dökülen susam + tezgâhtaki iş
 for(const z of G.dok)E(z[0],z[1],4.4,2.5,'#f4dca6',z[2]);
 if(u){if(!(d&&d.ne==='mal'&&d.u===u))urun(u,TH.x,TH.y,TH.o);
  if(u.as==='sekil'&&u.tip==='simit'){g.save();g.translate(TH.x,TH.y);g.rotate(n*1.3);g.setLineDash([16,14]);g.strokeStyle='rgba(217,99,47,.75)';g.lineWidth=5;g.beginPath();g.arc(0,0,116,0,T*.82);g.stroke();g.setLineDash([]);g.rotate(T*.82);g.beginPath();g.moveTo(104,-3);g.lineTo(130,-3);g.lineTo(117,19);g.fillStyle='#d9632f';g.fill();g.restore()}
  if(u.as==='sekil'&&u.tip==='somun'){const s=Math.sin(n*4)*22;for(const q of[-1,1]){g.save();g.translate(TH.x+q*(112+Math.abs(s)*.4),TH.y+92);g.rotate(q*Math.PI/2);g.scale(.8,.8);g.beginPath();g.moveTo(0,-24);g.lineTo(22,4);g.lineTo(-22,4);g.closePath();g.fillStyle='#d9632f';g.fill();g.restore()}}
  if(ci){g.setLineDash([9,9]);g.strokeStyle='rgba(217,99,47,.8)';g.lineWidth=4;for(const x of[-25,0,25].slice(u.ciz.length)){g.beginPath();g.moveTo(TH.x+(x-6)*TH.o,TH.y+15*TH.o);g.lineTo(TH.x+(x+7)*TH.o,TH.y-15*TH.o);g.stroke()}g.setLineDash([]);
   if(d&&d.ne==='cizik'){g.strokeStyle='#7a3a1c';g.lineWidth=5;g.lineCap='round';g.beginPath();g.moveTo(d.bx,d.by);g.lineTo(d.x,d.y);g.stroke();g.save();g.translate(d.x,d.y);g.rotate(-.7);R(6,-7,66,14,7,'#5d3517');R(-12,-9,26,17,3,'#e8efec');g.restore()}}
  if(u.as==='sekil'){R(290,548,180,12,6,'rgba(120,70,30,.35)');R(290,548,Math.max(12,180*u.p),12,6,'#2f8f86')}
  if(sa){const c=u.kap.filter(v=>v>3).length/12;R(290,548,180,12,6,'rgba(120,70,30,.35)');R(290,548,Math.max(12,180*c),12,6,'#2f8f86')}}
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
function hap(x,w,c){R(x,12,w,56,28,'rgba(10,38,42,.9)');R(x,12,w,56,28);g.strokeStyle=c;g.lineWidth=3;g.stroke()}
function ust(){const dk=360+cl(G.t/AYAR.gunSuresi)*360|0;
 hap(20,150,'#e9a83a');g.save();g.translate(50,40);if(dk<400){E(0,0,14,14,'#f2e3c2');E(6,-4,12,12,'#0c2a2e')}else{for(let i=0;i<8;i++){g.rotate(T/8);R(-2.5,-19,5,8,2,'#ffcf6b')}E(0,0,10,10,'#ffcf6b')}g.restore();Y(String(dk/60|0).padStart(2,'0')+':'+String(dk%60-dk%5).padStart(2,'0'),116,40,29,'#fff3d6');
 hap(182,128,'#c94b3d');g.save();g.translate(214,42);g.beginPath();g.moveTo(0,13);g.bezierCurveTo(-28,-6,-11,-25,0,-10);g.bezierCurveTo(11,-25,28,-6,0,13);g.fillStyle='#e8604c';g.fill();g.restore();Y(Math.round(G.gonul)+'',266,40,29,'#fff3d6');
 hap(322,168,'#2f8f86');E(352,40,15,15,'#c9862a');E(351,39,12,12,'#ffcf6b');Y('₺',351,39,18,'#8a5527');Y(Math.round(G.para)+'',426,40,29,'#fff3d6');
 if(G.gor==='firin')G.must.filter(m=>!m.cik).forEach((m,i)=>{const x=504+i*162;golge('rgba(10,30,34,.35)',8,3);R(x,8,152,64,10,m.fakir?'#ffe3d2':'#fff8e6');gy();m.s.forEach((t,j)=>urun(ORN[t],x+32+j*43,34,t==='somun'?.34:.4,1,false));if(m.fakir)Y('askı',x+102,34,24,'#b2382f');const o=m.kal/m.sab;R(x+12,57,128,8,4,'#e6d7b5');R(x+12,57,Math.max(8,128*o),8,4,o>.5?'#2f8f86':o>.25?'#e09a2d':'#cf4632')});
 else Y(G.t>AYAR.gunSuresi?'Son müşteriler':G.gun+'. gün',560,40,29,'#fff3d6');
 sesDugme();
 const[x,y,w,h]=BT.gec,pi=G.goz.flat(),mx=Math.max(0,...pi.map(u=>u.b));R(x,y+6,w,h,22,'#8a3417');R(x,y,w,h-2,22,'#d9632f');R(x+8,y+5,w-16,9,5,'rgba(255,240,210,.28)');Y(G.gor==='firin'?'Dükkân':'Fırın',x+w/2+16,y+36,32,'#fff8e6');
 g.save();g.translate(x+35,y+36);if(G.gor==='firin')g.rotate(Math.PI);g.beginPath();g.moveTo(-13,-5);g.lineTo(0,9);g.lineTo(13,-5);g.strokeStyle='#fff8e6';g.lineWidth=7;g.lineCap=g.lineJoin='round';g.stroke();g.restore();
 if(G.gor==='dukkan'&&mx>=.9){const s=1+.08*Math.sin(G.sn*7);g.save();g.translate(x+w/2,y+h+26);g.scale(s,s);R(-92,-19,184,38,19,mx>1.32?'#a52a1c':'#ffcf6b');Y(mx>1.32?'Yanıyor!':'Pişti, çıkar',0,0,25,mx>1.32?'#fff':'#4a2412');g.restore()}}
function sesDugme(){const[x,y,w,h]=BT.ses;R(x,y,w,h-6,20,'rgba(10,38,42,.9)');g.save();g.translate(x+w/2-5,y+30);g.beginPath();g.moveTo(-14,-6);g.lineTo(-6,-6);g.lineTo(4,-15);g.lineTo(4,15);g.lineTo(-6,6);g.lineTo(-14,6);g.closePath();g.fillStyle='#fff3d6';g.fill();g.strokeStyle='#fff3d6';g.lineWidth=4;g.lineCap='round';if(Ses.acik){g.beginPath();g.arc(5,0,9,-.8,.8);g.stroke();g.beginPath();g.arc(5,0,16,-.8,.8);g.stroke()}else{g.beginPath();g.moveTo(11,-6);g.lineTo(21,6);g.moveTo(21,-6);g.lineTo(11,6);g.stroke()}g.restore()}
function dugme(s){const[x,y,w,h]=BT.ana;R(x,y+8,w,h,30,'#8a3417');R(x,y,w,h,30,'#d9632f');R(x+14,y+8,w-28,11,6,'rgba(255,240,210,.28)');Y(s,x+w/2,y+h/2,40,'#fff8e6')}
function giris(){serBg('firin');ates();urun(ORN.somun,908,262,.8,.8);urun(ORN.somun,908,300,.8,.8);urun(ORN.simit,1030,280,.8,.8);urun(ORN.somun,1150,285,.8,.8);kurekCiz({x:1030,t:0,u:[{...ORN.simit,ly:-42},{...ORN.simit,ly:42}]});
 g.fillStyle='rgba(9,36,41,.72)';g.fillRect(-ex,-ey,780+ex,H+2*ey);
 const n=BT.ana;n[0]=70;g.textAlign='left';Y('Taş Fırın',66,170,112,'#ffe9bd','left');Y('Hamuru yoğur, küreği sür, nar gibi çıkar.',72,262,32,'#fff3d6','left',600);Y(G.gun>1?G.gun+'. gün seni bekliyor':'Sabahın altısı, mahalle uyanıyor.',72,306,28,'#f2c98a','left',600);dugme('Dükkânı aç');sesDugme()}
function ozet(){serBg('dukkan');cam();serBg('tezgah');g.fillStyle='rgba(9,36,41,.6)';g.fillRect(-ex,-ey,W+2*ex,H+2*ey);const o=G.ozet;BT.ana[0]=490;golge('rgba(0,0,0,.4)',30,10);R(330,44,620,496,34,'#fff8e6');gy();Y((G.gun-1)+'. gün bitti',640,92,48,'#6a321c');
 [['Satılan',o.sat],['Askıya asılan',o.aski],['Kaçan müşteri',o.kayip],['Yanan',o.yanik],['Kazanç',o.kazanc+' ₺'],['Gider','-'+o.gider+' ₺']].forEach(([a,b],i)=>{const x=i%2?655:380,y=150+(i/2|0)*74;R(x,y,245,62,16,'#f2e3c2');Y(a,x+16,y+31,24,'#6a4a34','left',600);Y(b+'',x+231,y+31,28,'#a5452f','right')});dugme('Yeni gün');sesDugme()}
