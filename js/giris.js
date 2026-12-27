/* ============ AÇILIŞ: yükleme ekranı ve dükkânın sokaktan görünüşü ============ */
// Sabit kısımlar bir kez çizilir. Ateş, buhar, vapur, kedi gibi hareketliler üstüne gelir.
function kemerTas(cx,cy,rx,ry,kal,n){
  const u=(a,h)=>[cx+(rx+h)*Math.cos(a),cy+(ry+h)*Math.sin(a)];
  for(let i=0;i<n;i++){
    const a=Math.PI+i*Math.PI/n,b=a+Math.PI/n,p=new Path2D();
    p.moveTo(...u(a,-2));p.ellipse(cx,cy,rx-2,ry-2,0,a,b);p.lineTo(...u(b,kal));p.ellipse(cx,cy,rx+kal,ry+kal,0,b,a,true);p.closePath();
    boya(p,mix('#f5ddc5','#ffeede',sr()),{d:5,k:'#a56b58'});
    const [x,y]=u((a+b)/2,kal/2);g.save();g.clip(p);leke(x+4,y+6,kal*.7,kal*.4,'#ae7664',.2);g.restore();
  }
}
function alevler(x,y,w,h,n=4){
  const t=G.sn;
  for(const[o,c]of[[1,'#ee7f52'],[.68,'#f9b04f'],[.38,'#ffe59a']]){
    const p=new Path2D(),a=w/n;p.moveTo(x-w/2,y);
    for(let i=0;i<n;i++){
      const X=x-w/2+a*(i+.5),s=h*o*(.78+.2*Math.sin(t*5+i*2)+.08*Math.sin(t*11+i))*(i===0||i===n-1?.68:1),e=Math.sin(t*4+i*1.7)*a*.2;
      p.bezierCurveTo(X-a*.55,y-s*.4,X-a*.2+e,y-s*.7,X+e,y-s);p.bezierCurveTo(X+a*.2+e,y-s*.62,X+a*.5,y-s*.5,X+a*.5,y-(i<n-1?s*.2:0));
    }
    p.quadraticCurveTo(x,y+h*.12,x-w/2,y);p.closePath();g.fillStyle=c;g.fill(p);kontur(p,o===1?2.2:1,o===1?'#a8453f':'#e8904a');
  }
}
function buhar(x,y,o=1){for(const v of[-1,1]){const t=G.sn*1.6+v;g.save();g.translate(x+v*7*o+Math.sin(t)*3,y);g.globalAlpha=.6;cizgi(`M0,0q${9*o},${-10*o} 0,${-21*o}t0,${-21*o}`,3.2,'#fffaf0');g.restore()}}
function cay(x,y,s=1){
  g.save();g.translate(x,y);g.scale(s,s);olc=s;
  yerGolge(6,6,62,15);
  boya(elips(0,0,56,15),'#fffaf0',{d:4});for(let i=0;i<16;i++){const a=i/16*T;E(Math.cos(a)*47,Math.sin(a)*11.5,3.4,2,i%2?'#d9604e':'#5f9f9c')}
  kontur(elips(0,-1,32,8),1.4,'#c9ad92');
  const b=P2('M-23,-92C-22,-70 -13,-62 -14,-50C-15,-36 -25,-28 -21,-10Q-18,0 0,0Q18,0 21,-10C25,-28 15,-36 14,-50C13,-62 22,-70 23,-92Z');
  g.save();g.globalAlpha=.55;g.fillStyle='#fffaf2';g.fill(b);g.restore();
  g.save();g.clip(b);R(-30,-78,60,80,0,'#c8553a');R(-30,-78,60,5,0,'#e98a5c');leke(10,-20,16,34,'#7a2430',.35);R(-14,-70,4,22,2,'rgba(255,240,220,.6)');R(-17,-30,4,17,2,'rgba(255,240,220,.6)');g.restore();
  kontur(b);kontur(elips(0,-92,23,5.5),2);cizgi('M26,-4L62,-16',3.4,'#8d9a98');boya(elips(66,-17,9,5,-.3),'#dfe6e2',{g:0,w:1.8});
  boya(P2('M-44,-12l13,-4l8,7l-2,9l-14,2l-7,-6Z'),'#fffdf6',{d:3,w:1.8});g.restore();olc=1;
}
// Önden görünen hasır sepet. ic: üstüne dizilecekler
function sepet(x,y,w,h,ust,havada){
  if(!havada)yerGolge(x+6,y+3,w*.54,13);
  boya(elips(x,y-h,w/2,h*.2),'#9a6048',{g:0});ust();
  const p=P2(`M${x-w/2},${y-h}Q${x},${y-h*.74} ${x+w/2},${y-h}L${x+w*.41},${y-6}Q${x},${y+7} ${x-w*.41},${y-6}Z`);
  boya(p,'#dfad82',{d:9});g.save();g.clip(p);
  for(let r=0;r<h/15;r++)for(let i=-9;i<10;i++){const X=x+i*w/15+(r%2)*w/30,Y0=y-h*.8+r*15+(1-(i/8)**2)*h*.17;cizgi(`M${X-w/34},${Y0}q${w/34},7 ${w/17},0`,1.6,'#a06a4c')}
  g.restore();kontur(p);cizgi(`M${x-w/2},${y-h}Q${x},${y-h*.74} ${x+w/2},${y-h}`,8,INK);cizgi(`M${x-w/2},${y-h}Q${x},${y-h*.74} ${x+w/2},${y-h}`,4,'#efc79c');
}
function kavanoz(x,y,w,h,renk,ad){
  yerGolge(x+w/2+4,y,w*.55,6);const p=P2(`M${x+8},${y-h}L${x+w-8},${y-h}Q${x+w},${y-h+6} ${x+w},${y-h+18}L${x+w},${y-10}Q${x+w},${y} ${x+w-10},${y}L${x+10},${y}Q${x},${y} ${x},${y-10}L${x},${y-h+18}Q${x},${y-h+6} ${x+8},${y-h}Z`);
  g.fillStyle='#eef6f0';g.fill(p);g.save();g.clip(p);R(x,y-h*.68,w,h,0,renk);leke(x+w*.6,y-h*.2,w*.5,h*.4,'#4a2a38',.22);R(x+8,y-h+20,5,h*.6,3,'rgba(255,255,255,.65)');g.restore();kontur(p);
  boya(kutu(x+3,y-h-13,w-6,16,5),'#d97869',{d:4});if(ad){boya(kutu(x+7,y-h*.46,w-14,25,4),'#fff8ea',{g:0,w:1.6});Y(ad,x+w/2,y-h*.46+13,17,INK)}
}
function arkaYukleme(){
  const m=H*.63; // masanın arka kenarı
  tugla(-ex,-ey,742,m+12);cini(-ey,m+12,742);
  boya(kd(732,-ey-8,20,m+ey+14,3),'#b27350',{d:5});
  // fırın
  const cx=352,cy=m+2,rx=246,ry=H*.43;leke(cx,cy-ry*.85,330,ry*.5,'#5d3540',.36);
  kemerTas(cx,cy,rx,ry,46,17);
  const a=new Path2D();a.ellipse(cx,cy,rx,ry,0,Math.PI,T);a.closePath();g.save();g.clip(a);
  R(cx-rx,cy-ry,rx*2,ry+4,0,tonlama(0,cy-ry,0,ry,['#3f2636','#74424a','#b4654f']));leke(cx,cy-ry*.6,rx,ry*.3,'#2a1a28',.35);
  const z=P2(`M${cx-rx*.74},${cy-ry*.3}L${cx+rx*.74},${cy-ry*.3}L${cx+rx*1.1},${cy+6}L${cx-rx*1.1},${cy+6}Z`);g.fillStyle=tonlama(0,cy-ry*.3,0,ry*.3,['#b4654f','#f0a884']);g.fill(z);kontur(z,1.8);
  for(let i=-3;i<4;i++)cizgi(`M${cx+i*rx*.21},${cy-ry*.3}L${cx+i*rx*.31},${cy+6}`,1.2,'#8f4f48');cizgi(`M0,${cy-ry*.17}L700,${cy-ry*.17}`,1.2,'#8f4f48');
  for(const[x,y]of[[-30,-.2],[62,-.21],[148,-.19],[10,-.07],[112,-.07]])urun(ORN.somun,cx+x,cy+ry*y,.78,.8);
  g.restore();kontur(a);
  // raflar
  const raf=y=>{R(790,y+14,470+ex,12,0,'rgba(60,40,70,.15)');for(const x of[850,1190])boya(P2(`M${x-9},${y+12}L${x+9},${y+12}L${x+2},${y+36}L${x-3},${y+36}Z`),'#b27350',{g:0});boya(kd(782,y-4,W+ex-770,18,4),'#dda878',{d:5})};
  const y1=H*.27,y2=H*.5;raf(y1);raf(y2);
  for(const[x,r,b]of[[846,.05,1],[952,-.04,1.14]]){g.save();g.translate(x,y1-27);g.rotate(r);urun({...ORN.somun,b},0,0,.92,.86);g.restore()}
  kavanoz(1018,y1-4,70,88,'#ebc887','Susam');kavanoz(1096,y1-4,70,88,'#51454f','Çörek');kavanoz(1174,y1-4,66,74,'#f6e7c8','Un');
  for(let i=0;i<5;i++)urun(ORN.simit,858,y2-18-i*15,1.05,.5);for(let i=0;i<3;i++)urun({...ORN.simit,b:1.12},964,y2-18-i*15,1.05,.5);
  for(const[x,b]of[[1080,1],[1192,1.14]])urun({...ORN.pide,b},x,y2-38,.98,.9);
  // ipe asılı siparişler
  cizgi(`M752,${H*.055}Q1000,${H*.1} ${W+ex},${H*.045}`,2,'#9a6048');
  for(const[x,r]of[[808,-.05],[890,.04]]){g.save();g.translate(x,H*.072);g.rotate(r);kagit(-27,0,54,52,4);for(let i=0;i<3;i++)cizgi(`M-16,${19+i*11}l${i===2?18:32},0`,3,'#c9ad92');boya(kutu(-5,-9,10,22,3),'#dda878',{g:0,w:1.7});g.restore()}
  // masa
  boya(P2(`M${-ex-20},${m}L${W+ex+20},${m}L${W+ex+20},${H+ey+20}L${-ex-20},${H+ey+20}Z`),'#e3b291',{d:8});
  g.save();g.beginPath();g.rect(-ex,m,W+2*ex,H);g.clip();damar(-ex,m,W+2*ex,H-m+ey);for(let i=-9;i<10;i++)cizgi(`M${640+i*95},${m}L${640+i*190},${H+ey}`,1.8,'#a56d55');leke(300,H-60,300,70,'#fffdf5',.6);leke(950,m+40,260,30,'#9a6048',.18);g.restore();
  boya(P2(`M${-ex-20},${m-5}L${W+ex+20},${m-5}L${W+ex+20},${m+9}L${-ex-20},${m+9}Z`),'#f3cfa9',{g:0});
  // kürek fırından çıkıyor
  g.save();g.translate(505,H*.795);g.scale(1,.74);g.rotate(-.98);g.scale(1.62,1.62);olc=1.45;
  g.globalAlpha=.2;g.save();g.translate(-6,12);g.fillStyle='#4a1f35';g.fill(KY);R(-13,88,26,700,7,'#4a1f35');g.restore();g.globalAlpha=1;
  boya(kutu(-13,88,26,700,7),'#c98d5c',{d:5});boya(KY,'#eec58c',{d:8,k:'#a0522d',a:.2});cizgi('M-46,-82C-41,-30 -52,20 -44,66M-16,-86C-11,-30 -20,24 -15,82M17,-86C23,-34 12,20 19,80M47,-82C51,-30 41,20 45,64',1.1,'#c08a58');
  g.restore();olc=1;
  for(const[u,x,y,o]of[['pide',437,H*.735,1.42],['simit',566,H*.83,1.36]]){g.save();g.globalAlpha=.22;E(x+7,y+15,58*o,30*o,'#4a1f35');g.restore();urun(ORN[u],x,y,o,.74,false)}
  // ön plan
  for(const[x,y,o]of[[92,H-92,1.12],[196,H-58,1.2],[60,H-28,1.1]])urun(HAMUR,x,y,o,.82);
  sepet(1052,H-16,322,H*.2,()=>{const t=H-16-H*.2;for(let i=0;i<4;i++)urun(ORN.simit,978,t-2-i*20,1.5,.5);for(const[x,y,r]of[[1120,-34,-1.15],[1168,-26,-.9],[1084,-20,-1.35]]){g.save();g.translate(x,t+y);g.rotate(r);urun(ORN.somun,0,0,1.3,1,false);g.restore()}});
  cay(816,H-38,1.18);
  // fırından gelen sıcak ışık
  const q=g.createRadialGradient(cx,cy-40,40,cx,cy-40,820);q.addColorStop(0,'rgba(255,196,120,.34)');q.addColorStop(.5,'rgba(255,170,110,.12)');q.addColorStop(1,'rgba(80,40,80,.16)');g.fillStyle=q;g.fillRect(-ex,-ey,W+2*ex,H+2*ey);
}
const YUK={a:0,hedef:0,t:0,bitti:false};
const YUK_SOZ=['Ateş yakılıyor','Hamur kabarıyor','Simitler susama bulanıyor','Tezgâh siliniyor','Kepenk açılıyor'];
function yukleme(){
  const z=1.035+.02*Math.sin(G.sn*.35),K=Math.sin(G.sn*.28)*9;
  g.save();g.translate(W/2+K,H/2);g.scale(z,z);g.translate(-W/2,-H/2);serBg('yukleme');
  const m=H*.63;g.save();const a=new Path2D();a.ellipse(352,m+2,246,H*.43,0,Math.PI,T);g.clip(a);alevler(188,m-H*.075,118,H*.21);odunAtesi(190,m-H*.055,1.15,1,4);g.restore();
  buhar(816,H-158,1.1);buhar(440,H*.735-58,1.2);g.restore();
  const w=470,x=262,y=H-78;kagit(x,y,w,60,18);Y(YUK_SOZ[Math.min(YUK_SOZ.length-1,YUK.a*YUK_SOZ.length|0)],x+26,y+20,23,INK,'left',600);Y('%'+Math.round(YUK.a*100),x+w-26,y+20,23,'#b9664e','right');cubuk(x+24,y+36,w-48,13,YUK.a,'#e98568');
}

/* ---- sokak ---- */
// Sokak biraz uzaktan görünür. Sahne büyük bir alana çizilir, sonra ekrana küçültülür.
const UZAK=.86;
function genis(f){
  const e=[H,ex,ey];g.save();g.translate(W/2*(1-UZAK),0);g.scale(UZAK,UZAK);
  H=e[0]/UZAK;ex=((W+2*e[1])/UZAK-W)/2;ey=e[2]/UZAK;try{f()}finally{[H,ex,ey]=e;g.restore()}
}
const yerS=()=>H-150;
function pencere(x,y,w,h,r='#cfe3e2',saksi=true){
  for(const s of[-1,1])boya(kd(x+w/2+s*(w/2+13)-11,y-2,22,h+4,2,.8),'#6fa9a3',{d:4,w:2});
  boya(kd(x-5,y-5,w+10,h+10,3,.8),'#fff6e4',{g:0,w:2});const p=kutu(x,y,w,h,2);g.fillStyle=r;g.fill(p);g.save();g.clip(p);g.fillStyle=tonlama(0,y,0,14,['rgba(60,40,60,.28)','rgba(60,40,60,0)']);g.fillRect(x,y,w,14);g.globalAlpha=.8;for(const s of[0,1])g.fill(P2(s?`M${x+w},${y}L${x+w},${y+h}Q${x+w*.72},${y+h*.5} ${x+w*.62},${y}Z`:`M${x},${y}L${x},${y+h}Q${x+w*.28},${y+h*.5} ${x+w*.38},${y}Z`));g.fillStyle='#fffaf0';g.globalAlpha=.75;for(const s of[0,1])g.fill(P2(s?`M${x+w},${y}L${x+w},${y+h}Q${x+w*.72},${y+h*.5} ${x+w*.62},${y}Z`:`M${x},${y}L${x},${y+h}Q${x+w*.28},${y+h*.5} ${x+w*.38},${y}Z`));g.restore();kontur(p,2);cizgi(`M${x+w/2},${y}l0,${h}M${x},${y+h*.42}l${w},0`,1.8);
  if(saksi){for(let i=0;i<6;i++){const X=x+4+i*(w-8)/5;E(X,y+h-4-(i%2)*5,10,9,'#7fae86');}for(let i=0;i<7;i++)E(x+2+i*(w-4)/6,y+h-7-(i%3)*5,4.4,4.4,i%2?'#e98568':'#f6cf6a');boya(kd(x-8,y+h,w+16,17,3,.8),'#d97869',{d:4,w:2})}
}
function arkaSokak(){genis(sokakCiz)}
function sokakCiz(){
  const y0=yerS(),hz=y0-118;
  g.fillStyle=tonlama(0,-ey,0,hz+ey,['#f6c3a8','#fbdcb8','#fdf0d4']);g.fillRect(-ex,-ey,W+2*ex,hz+2*ey);
  // güneş, bulutlar
  E(1010,hz-74,104,104,'#fff3cf66');E(1010,hz-74,62,62,'#fff0bd');leke(1010,hz-50,60,40,'#f9b878',.35);
  for(const[x,y,o]of[[900,hz-250,1],[1150,hz-310,1.25],[1080,hz-170,.75]]){g.save();g.translate(x,y);g.scale(o,o);olc=o;const p=P2('M-70,12C-84,-6 -58,-20 -46,-14C-40,-38 -8,-40 2,-22C18,-36 44,-26 42,-8C66,-12 74,8 58,12Z');g.fillStyle='#fffaf0';g.fill(p);g.save();g.clip(p);leke(0,10,70,12,'#f0b8a0',.5);g.restore();kontur(p,1.5,'#c98f86');g.restore();olc=1}
  // en uzakta pus içinde tepeler ve kubbeli silüet
  g.save();g.globalAlpha=1;g.fillStyle='#efcfc0';g.fill(P2(`M780,${hz+2}L780,${hz-60}C860,${hz-96} 930,${hz-70} 990,${hz-84}C1060,${hz-104} 1130,${hz-74} 1200,${hz-90}C${W+ex-40},${hz-104} ${W+ex},${hz-80} ${W+ex+20},${hz-76}L${W+ex+20},${hz+2}Z`));
  for(const[x,r]of[[900,22],[1070,30],[1192,18]]){E(x,hz-62,r,r*.8,'#d9aaa3');R(x-r,hz-62,r*2,40,0,'#d9aaa3');for(const s of[-1,1]){R(x+s*(r+16)-2,hz-104,4,60,2,'#d9aaa3');E(x+s*(r+16),hz-106,3,5,'#d9aaa3')}}
  g.fillStyle='#e2b9ae';g.fill(P2(`M780,${hz+2}L780,${hz-34}C840,${hz-52} 900,${hz-40} 960,${hz-46}C1040,${hz-58} 1110,${hz-36} 1180,${hz-48}C${W+ex-30},${hz-58} ${W+ex},${hz-40} ${W+ex+20},${hz-38}L${W+ex+20},${hz+2}Z`));g.restore();

  // karşı kıyı
  g.save();for(let i=0,x=800;x<W+ex+40;i++){const w=34+sr()*26,h=26+sr()*46;const p=kutu(x,hz-h,w,h+6,0);g.fillStyle=mix(pick2(['#e6b9a4','#eccdb0','#cbb9b4','#dcc3a6']),'#d9b7b4',.35);g.fill(p);kontur(p,1.2,'#a98088');const c=P2(`M${x-3},${hz-h}L${x+w/2},${hz-h-12}L${x+w+3},${hz-h}Z`);g.fillStyle='#c98878';g.fill(c);kontur(c,1.2,'#a98088');for(let j=0;j<w/15-1;j++)for(let k=0;k<(h-14)/16;k++)R(x+7+j*14,hz-h+8+k*16,5,7,0,'#fff0c9');x+=w-1}
  const kx=884;boya(kutu(kx-21,hz-132,42,136,0),'#e9d5b8',{d:7,w:1.8,r:'#8f6a70'});boya(kutu(kx-27,hz-142,54,12,2),'#d8bd9c',{g:0,w:1.8,r:'#8f6a70'});boya(P2(`M${kx-22},${hz-142}L${kx},${hz-196}L${kx+22},${hz-142}Z`),'#8fa9ad',{d:5,w:1.8,r:'#8f6a70'});for(let i=0;i<3;i++)for(const s of[-9,9])R(kx+s-3,hz-116+i*34,6,12,3,'#8f6a70');g.restore();
  // deniz
  R(800,hz,W+ex-780,y0-hz,0,tonlama(0,hz,0,y0-hz,['#f3d9b8','#a9d3ca','#7fb9b6']));
  // kıyı yansıması ve güneşin suda parıltısı
  g.save();g.globalAlpha=.25;for(let x=800;x<W+ex;x+=46)R(x+sr()*10,hz+2,20+sr()*16,3,1,'#b98a88');g.restore();
  for(let i=0;i<9;i++){const y=hz+10+i*(y0-hz-24)/9,w=40-i*2.4+sr()*18;g.globalAlpha=.75-i*.05;R(1010-w/2+(sr()-.5)*14,y,w,3,2,'#fff6d6');g.globalAlpha=1}for(let i=0;i<34;i++){const x=810+sr()*(W+ex-830),y=hz+8+sr()*(y0-hz-14),l=10+sr()*30;cizgi(`M${x},${y}q${l/4},-3 ${l/2},0t${l/2},0`,1.5,i%3?'#e9f6ee':'#5f9a9c')}leke(1010,hz+40,40,40,'#fff6d6',.7);
  // uzakta iki kayık
  for(const[x,y,o]of[[930,hz+26,.55],[1170,hz+52,.75]]){g.save();g.translate(x,y);g.scale(o,o);boya(P2('M-30,0L30,0L22,12L-22,12Z'),'#c9584a',{g:0,w:1.8});cizgi('M-30,0L30,0',2,'#fff6e4');cizgi('M0,0L0,-44',2.2,'#6b4c50');boya(P2('M2,-42L26,-6L2,-6Z'),'#fffaf0',{g:0,w:1.6});g.globalAlpha=.3;R(-24,14,48,3,1,'#5f9a9c');g.restore()}
  // martılar
  for(const[x,y,o]of[[870,hz-200,1],[960,hz-236,.8],[1240,hz-180,.9]])cizgi(`M${x-12*o},${y}q${6*o},-7 ${12*o},0q${6*o},-7 ${12*o},0`,2,'#7a5a66');
  // kaldırım
  R(-ex,y0,W+2*ex,H+ey-y0,0,'#e6cdb6');for(let y=y0+2,r=0;y<H+ey;y+=27,r++)for(let x=-ex-60+(r%2)*34;x<W+ex;x+=68){const p=kd(x+1,y+1,66,25,8,1.6);g.fillStyle=mix('#dfc2aa','#efdcc6',sr());g.fill(p);kontur(p,1.2,'#b59080')}
  boya(kd(-ex-6,y0-4,W+2*ex+12,12,2,.8),'#f0dcc8',{g:0,w:1.6});leke(400,y0+24,430,22,'#7a4a50',.28);
  // rıhtım korkuluğu ve fener
  boya(kd(822,y0-9,W+ex-800,15,3),'#f0dcc2',{d:4});for(let x=850;x<W+ex;x+=62){boya(kutu(x,y0-48,9,40,3),'#5f9f9c',{g:0,w:2})}boya(kutu(824,y0-56,W+ex-800,9,4),'#5f9f9c',{g:0,w:2});
  const fx=1336;boya(kutu(fx-5,y0-250,10,256,3),'#4b6f78',{d:3});boya(kutu(fx-13,y0-12,26,18,4),'#4b6f78',{d:3});boya(P2(`M${fx-17},${y0-250}L${fx+17},${y0-250}L${fx+12},${y0-292}L${fx-12},${y0-292}Z`),'#ffe9ad',{d:4});boya(P2(`M${fx-18},${y0-292}L${fx},${y0-312}L${fx+18},${y0-292}Z`),'#4b6f78',{d:3});
  // yan bina
  const yb=kutu(-ex-10,-ey-10,104+ex,y0+ey+12,0);boya(yb,'#e8a48e',{d:8});g.save();g.clip(yb);leke(20,y0-80,90,60,'#a8483f',.25);leke(40,y0-320,70,110,'#fff0dc',.3);g.restore();for(let y=y0-290;y>-ey-150;y-=170)pencere(14-ex*.2,y,44,82);
  boya(kd(8,y0-112,62,114,4),'#8a6a5c',{d:6});boya(kd(16,y0-102,46,46,3),'#b98a70',{g:0,w:1.8});E(58,y0-46,3.4,3.4,'#f6cf6a');
  // dükkân binası
  const bx=96,bw=716,by=y0-372;boya(kutu(bx,-ey-10,bw,y0+ey+12,0),'#f8e2c4',{d:12});g.save();g.beginPath();g.rect(bx,-ey,bw,y0+ey);g.clip();leke(bx+200,by-60,220,60,'#fffaf0',.5);leke(bx+640,by-40,90,160,'#d9a583',.35);leke(bx+80,y0-30,130,30,'#c98f70',.3);for(let y=by-40;y>-ey-200;y-=46){g.globalAlpha=.16;cizgi(`M${bx},${y}L${bx+bw},${y}`,1.4,'#b98a6a');g.globalAlpha=1}leke(bx+60,by-20,70,90,'#c99a7a',.3);leke(bx+bw-70,by-200,60,120,'#c99a7a',.25);cizgi(`M${bx+150},${by-210}l14,22 -6,18 12,26`,1.3,'#b98a6a90');for(const[x,y]of[[408,by-166],[232,by-290]])for(let i=0;i<3;i++){const p=kd(x+(i%2)*14,y+i*13,30,12,2,.8);g.fillStyle='#dc8979';g.fill(p);kontur(p,1.2,'#a3594c')}g.restore();
  for(let y=by-148;y>-ey-140;y-=176)for(const x of[140,296,546,702])pencere(x,y,66,98,'#cfe3e2',y>by-160);
  boya(kd(bx-8,by-12,bw+16,16,3),'#e9c49e',{d:4});g.fillStyle=tonlama(0,by+4,0,26,['rgba(90,50,50,.28)','rgba(90,50,50,0)']);g.fillRect(bx,by+4,bw,26);
  // yağmur borusu
  boya(kutu(bx+bw-22,-ey-10,12,y0+ey+6,5),'#c9a27c',{d:3,w:1.8});for(let y=by-300;y<y0;y+=170)boya(kutu(bx+bw-26,y,20,8,3),'#b98a6a',{g:0,w:1.5});
  // cephe
  const cy=y0-186;boya(kutu(bx+24,by+8,bw-48,y0-by-8,4),'#4f8c8c',{d:8,k:'#1f4a5a'});
  // sol vitrin: raf dolusu ekmek
  const vit=(x,w)=>{const p=kutu(x,cy+12,w,132,4);boya(kutu(x-9,cy+3,w+18,150,5),'#d29a6c',{d:5});g.fillStyle=tonlama(0,cy,0,140,['#ffe9bb','#ffd391']);g.fill(p);return p};
  let p=vit(150,318);g.save();g.clip(p);g.fillStyle=tonlama(0,cy+12,0,132,['rgba(150,80,40,.28)','rgba(150,80,40,0)']);g.fillRect(150,cy+12,318,60);for(const x of[150,468])R(x-(x>300?14:0),cy+12,14,132,0,'rgba(120,60,40,.18)');leke(309,cy+30,150,30,'#e9a05a',.35);R(150,cy+76,318,8,0,'#b27350');R(150,cy+139,318,8,0,'#b27350');cizgi(`M150,${cy+76}l318,0M150,${cy+139}l318,0`,2);
  for(let i=0;i<4;i++)urun({...ORN.somun,b:1+(i%2)*.12},190+i*79,cy+60,.64,.86);for(const i of[0,1,2])for(let j=0;j<4;j++)urun({...ORN.simit,b:1+(i%2)*.1},184+i*62,cy+128-j*10,.74,.46);for(const i of[0,1])urun(ORN.pide,372+i*62,cy+114,.6,.82);
  g.globalAlpha=.28;g.fillStyle='#fff';g.fill(P2(`M190,${cy+10}l56,0l-80,140l-56,0ZM270,${cy+10}l18,0l-80,140l-18,0Z`));g.globalAlpha=1;g.restore();kontur(p);
  // taş kaide
  for(let x=bx+24,i=0;x<bx+bw-24;i++){const w=48+(i*37%3)*12;boya(kd(x+1,y0-22,Math.min(w,bx+bw-24-x)-2,22,3,.8),mix('#d9c2a8','#e8d6bf',(i*0.37)%1),{d:3,w:1.5});x+=w}
  // kapı
  boya(kutu(492,cy+2,122,186,4),'#d29a6c',{d:5});R(496,cy+6,114,10,0,'rgba(70,30,30,.25)');boya(kutu(503,cy+12,100,176,3),'#e98568',{d:7});p=kutu(516,cy+26,74,92,4);g.fillStyle=tonlama(0,cy,0,130,['#ffe9bb','#ffc987']);g.fill(p);g.save();g.clip(p);g.globalAlpha=.3;g.fillStyle='#fff';g.fill(P2(`M540,${cy+20}l26,0l-50,110l-26,0Z`));g.restore();kontur(p);boya(kutu(518,cy+130,70,44,4),'#d9745c',{g:0,w:2});boya(elips(594,cy+108,5,5),'#f6cf6a',{g:0,w:2});
  cizgi(`M535,${cy+50}L553,${cy+34}L571,${cy+50}`,1.8);boya(kutu(526,cy+50,54,28,5),'#fff8ea',{d:3,w:2});Y('Açık',553,cy+65,21,'#4f8c8c');
  // sağ pencere: içerideki fırın
  p=vit(638,132);g.save();g.clip(p);g.fillStyle='#d98b74';g.fillRect(638,cy,132,160);kemerTas(704,cy+144,46,66,13,11);const a=new Path2D();a.ellipse(704,cy+144,46,66,0,Math.PI,T);a.closePath();g.fillStyle='#6b3a44';g.fill(a);kontur(a,2);g.restore();kontur(p);
  // tabela ve tente
  // ışık zinciri: binadan fenere
  for(const [x0,y1,x2,y2,s] of [[bx+bw-6,by+34,1336,y0-304,64],[bx+bw-6,by-70,W+ex+30,by-120,70]]){const q=t=>[lerp(x0,x2,t),lerp(y1,y2,t)+4*t*(1-t)*s];cizgi(`M${x0},${y1}Q${(x0+x2)/2},${(y1+y2)/2+s*2} ${x2},${y2}`,2,'#5d4450');for(let i=1;i<12;i++){const [X,Yy]=q(i/12);E(X,Yy+9,13,13,'#fff0b04d');R(X-2.5,Yy-1,5,5,1,'#5d4450');boya(elips(X,Yy+9,5,6),i%3?'#ffe9ad':'#f6a77f',{g:0,w:1.6})}}
  // sarmaşık
  for(let i=0;i<70;i++){const t=sr(),y=lerp(y0-30,by-96,t),x=bx+bw-6-sr()*(16+20*Math.sin(t*9)**2);boya(elips(x,y,7+sr()*3,5+sr()*2,sr()*3),pick2(['#7fae86','#8fbd8f','#6b9c7c']),{g:0,w:1.3,r:'#3f6655'})}
  // büyük tabela
  const yt=by-16,yd=by+124,tab=(a)=>P2(`M${150+a},${yd-a}L${150+a},${yt+34+a*.6}Q${152+a},${yt+16+a} ${174+a},${yt+11+a}Q454,${yt-50+a*1.1} ${734-a},${yt+11+a}Q${756-a},${yt+16+a} ${758-a},${yt+34+a*.6}L${758-a},${yd-a}Z`);
  g.save();g.translate(5,9);g.globalAlpha=.18;g.fillStyle='#2a2035';g.fill(tab(0));g.restore();boya(tab(0),'#b27350',{d:6});boya(tab(11),'#3f7f80',{d:10,k:'#16384a',a:.24,i:.22});cizgi(tab(19),2,'#f3e6cf');
  {const ym=(yt+yd)/2-15,b=92;g.font='800 '+b+'px "Baloo 2",sans-serif';g.textAlign='center';g.textBaseline='alphabetic';g.lineJoin='round';const yy=ym+b*BUYUK;g.strokeStyle=INK;g.lineWidth=14;g.strokeText('Taş Fırın',454,yy+5);g.strokeText('Taş Fırın',454,yy);g.fillStyle='#d9694f';g.fillText('Taş Fırın',454,yy+6);g.fillStyle='#fff1d2';g.fillText('Taş Fırın',454,yy)}
  // arma: ekmek ve başaklar
  {const ya=yt-32;for(const s of[-1,1]){g.save();g.translate(454+s*40,ya+14);g.scale(s,1);g.rotate(1.02);for(let i=0;i<5;i++){g.save();g.translate(0,-i*12);g.rotate(.55);boya(elips(9,0,10,4.6),'#f0bd55',{g:0,w:1.7});g.rotate(-1.1);boya(elips(-9,0,10,4.6),'#f0bd55',{g:0,w:1.7});g.restore()}boya(elips(0,-62,4.6,9),'#f0bd55',{g:0,w:1.7});g.restore()}
  boya(elips(454,ya,45,42),'#b27350',{d:4});boya(elips(454,ya,37,34),'#fff1d6',{d:5,w:2});urun(ORN.somun,454,ya+1,.5,1,false)}
  const t0=by+130,t1=cy+14,n=14,b1=(bw-20)/n;R(bx+16,t1+6,bw-32,16,0,'rgba(40,30,60,.2)');for(let i=0;i<n;i++){const u=x=>454+(x-454)*.955,x=bx+10+i*b1,q=P2(`M${u(x)},${t0}L${u(x+b1)},${t0}L${x+b1},${t1-8}Q${x+b1},${t1+14} ${x+b1/2},${t1+14}Q${x},${t1+14} ${x},${t1-8}Z`);boya(q,i%2?'#fff6e4':'#5f9f9c',{d:5,w:2.1})}
  cizgi(`M${bx+10},${t1-8}L${bx+bw-10},${t1-8}`,1.4,'#46292f66');
  g.fillStyle=tonlama(0,t1+12,0,60,['rgba(60,30,50,.22)','rgba(60,30,50,0)']);g.fillRect(bx+24,t1+12,bw-48,30);
  // kapı önü
  boya(kd(478,y0-5,150,17,4),'#f0dcc2',{d:4});
  // kaldırım taşı ve yol
  R(-ex,y0+72,W+2*ex,H+ey-y0,0,'#a3949a');for(let i=0;i<26;i++)leke(lerp(-ex,W+ex,sr()),y0+92+sr()*52,40+sr()*60,5,'#857880',.35);boya(kd(-ex-8,y0+64,W+2*ex+16,13,3,.8),'#ead8c4',{d:3,w:2});for(let x=-ex;x<W+ex;x+=96)cizgi(`M${x},${y0+65}l0,11`,1.5,'#a98a80');
  // kapının iki yanında saksılar ve ayaklı yazı tahtası
  for(const[x,o]of[[474,1],[632,.9]]){g.save();g.translate(x,y0+12);g.scale(o,o);yerGolge(3,2,26,6);for(const[a,b,q]of[[-14,-52,0],[13,-54,1],[0,-68,0],[-20,-36,1],[20,-37,0],[0,-46,1],[-8,-80,1],[9,-82,0]])boya(elips(a,b,12,14,a*.03),q?'#7fae86':'#6b9c7c',{d:3,w:1.8});for(const[a,b]of[[-12,-58],[10,-64],[0,-48],[17,-44],[-3,-82]])boya(elips(a,b,4.4,4.4),'#f3a489',{g:0,w:1.3});boya(P2('M-20,-30L20,-30L15,0L-15,0Z'),'#5f9f9c',{d:5,w:2.2});boya(kutu(-23,-36,46,10,3),'#74b0aa',{g:0,w:2});g.restore()}
  g.save();g.translate(694,y0+26);yerGolge(4,2,40,7);cizgi('M-28,0L-20,-72M28,0L20,-72',7);cizgi('M-28,0L-20,-72M28,0L20,-72',3.4,'#c98d5c');boya(P2('M-30,-10L-23,-80L23,-80L30,-10Z'),'#b27350',{d:4,w:2.2});boya(P2('M-23,-17L-17,-73L17,-73L23,-17Z'),'#3d5c5b',{g:0,w:1.8});Y('Taze',0,-58,16,'#fff4dc');Y('simit',0,-42,16,'#ffe08a');kontur(elips(0,-27,7,6),3,'#f0bd55');g.restore();
}
function masaDis(){
  const y0=yerS();
  // çay masası
  yerGolge(212,y0+64,78,10);cizgi(`M180,${y0+60}L206,${y0+12}M240,${y0+60}L214,${y0+12}`,6);cizgi(`M180,${y0+60}L206,${y0+12}M240,${y0+60}L214,${y0+12}`,2.6,'#c98d5c');boya(elips(210,y0+10,62,13),'#e98568',{d:4});boya(elips(210,y0+7,62,13),'#f3a489',{g:0});cay(190,y0+6,.42);cay(238,y0+8,.42);
  for(const x of[112,312]){yerGolge(x,y0+68,32,7);cizgi(`M${x-17},${y0+64}L${x-13},${y0+34}M${x+17},${y0+64}L${x+13},${y0+34}`,6.4);cizgi(`M${x-17},${y0+64}L${x-13},${y0+34}M${x+17},${y0+64}L${x+13},${y0+34}`,3,'#dda878');boya(kutu(x-25,y0+24,50,13,6),'#f0bd55',{d:3})}
}
function kedi(x,y,o=1,c=KEDI_RENK){
  const t=G.sn,e=olc;g.save();g.translate(x,y);g.scale(o,o);if(o!==1)olc=o;yerGolge(4,2,36,7);
  const k=Math.sin(t*1.8)*9,q=`M24,-8C50,-6 56,${-28+k} 46,${-40+k}`;cizgi(q,13,INK);cizgi(q,8.6,c.g);
  boya(P2('M-20,0C-28,-30 -18,-54 0,-56C20,-54 32,-28 28,0Z'),c.g,{d:6});boya(P2('M-11,0C-14,-20 -8,-34 0,-35C8,-33 13,-18 11,0Z'),c.k,{g:0,c:0});
  for(const s of[-1,1])boya(elips(s*9,-2,8,5),c.k,{g:0,w:2});cizgi('M24,-34l-11,3M27,-24l-11,2',3,c.c);
  if(c.tas)kediTasma(c);g.translate(0,-62);g.rotate(Math.sin(t*.7)*.06);boya(P2('M-24,-4C-26,-14 -25,-28 -21,-32L-10,-21C-4,-23 4,-23 10,-21L21,-32C25,-28 26,-14 24,-4C23,12 12,17 0,17C-12,17 -23,12 -24,-4Z'),c.g,{d:5});
  E(0,6,11,8,c.k);cizgi('M-5,-21l1,8M0,-22l0,9M5,-21l-1,8',3,c.c);const kp=t%3.7<.16;for(const s of[-1,1])kp?cizgi(`M${s*10-4},-4q4,3 8,0`,2.2):(c.goz?kediGoz(c.goz,s):E(s*10,-4,2.8,3.9,INK));E(0,2,2.8,2,'#d9604e');cizgi('M0,4q-4,5 -7,1M0,4q4,5 7,1',1.7);cizgi('M-15,3l-15,-2M-15,7l-14,3M15,3l15,-2M15,7l14,3',1.2);g.restore();olc=e;
}
function vapur(x,y){g.save();g.translate(x,y+Math.sin(G.sn*1.2)*1.5);const w=1.8;boya(kutu(-18,-52,12,22,1),'#f0bd55',{g:0,w});R(-18,-46,12,5,0,'#d9604e');boya(kutu(-40,-32,74,14,2),'#fffaf0',{d:3,w});boya(kutu(-54,-20,104,13,2),'#fffaf0',{d:3,w});for(let i=0;i<8;i++)R(-48+i*12,-16,7,5,1,'#7fa9b0');for(let i=0;i<5;i++)R(-34+i*13,-28,7,5,1,'#7fa9b0');boya(P2('M-66,-8L62,-8L50,6L-56,6Z'),'#5f7f9c',{d:3,w});cizgi('M-66,-8L62,-8',2.4,'#d9604e');cizgi('M-74,8q10,-4 20,0t20,0t20,0t20,0t20,0t20,0t20,0',1.8,'#fffaf0');g.restore();g.save();for(let i=0;i<4;i++){const a=(G.sn*.35+i/4)%1;g.globalAlpha=.6*(1-a);E(x-14-a*34,y-58-a*34,5+a*12,4+a*9,'#fffaf0')}g.restore()}
const anaYazi=()=>G.an?'Devam et':'Dükkânı aç';
function giris(){
  serBg('sokak');genis(sokakCanli);
  // Düğme gökyüzünde durur, önünden geçenleri kapatmaz.
  const bx=916,bw=292,bh=80,by=218+DY*.55;BT.ana.splice(0,4,bx,by,bw,bh);
  kagit(bx+16,by-44,bw-32,62,13,'#fff6e4');sigdir(G.an?G.gun+'. gün  ·  '+saatYaz(G.an.t)+'  ·  '+Math.floor(G.para)+' ₺':G.gun>1?G.gun+'. gün  ·  '+Math.floor(G.para)+' ₺':'İlk gün',bx+bw/2,by-23,24,bw-56,INK,'center');
  dugme(anaYazi(),36);ustDugmeler(1118,true);
}
function sokakCanli(){
  const y0=yerS(),n=G.sn,cy=y0-186,yol=W+ex-700;
  g.save();g.beginPath();g.rect(814,-ey,W+ex,H);g.clip();vapur(W+ex+70-(n*13+230)%(yol+90),y0-74);
  for(let i=0;i<4;i++){const x=830+((n*(15+i*4)+i*140)%(W+ex-810)),y=y0-330+i*26+Math.sin(n+i)*8,k=Math.sin(n*5+i*2)*6;cizgi(`M${x-15},${y-k}Q${x-6},${y-6} ${x},${y}Q${x+6},${y-6} ${x+15},${y-k}`,2.4,'#7a5a66')}g.restore();
  g.save();g.beginPath();g.ellipse(704,cy+144,46,66,0,Math.PI,T);g.clip();alevler(704,cy+143,66,48,3);g.restore();
  // Üst kattaki pencereden iple sarkıtılmış ekmek sepeti, hafifçe sallanır.
  {const ax=772,ay=y0-372-44,L=cy+96-ay,o=.82;g.save();g.translate(ax,ay);g.rotate(az?0:Math.sin(n*1.1)*.035);
   cizgi(`M0,0L0,${L-46}`,5.2);cizgi(`M0,0L0,${L-46}`,2.6,'#c9a06a');
   for(const s of[-1,1]){cizgi(`M0,${L-46}L${s*50*o},${L-56*o+2}`,4.6);cizgi(`M0,${L-46}L${s*50*o},${L-56*o+2}`,2.2,'#c9a06a')}
   g.translate(0,L);g.scale(o,o);olc=o;
   sepet(0,0,124,56,()=>{for(let i=0;i<4;i++)urun(ORN.simit,-22,-56-i*9,.7,.48);for(const[x,r]of[[14,-1.3],[34,-1.05]]){g.save();g.translate(x,-72);g.rotate(r);urun(ORN.somun,0,0,.66,1,false);g.restore()}},true);
   g.restore();olc=1}
  // Üst katta sepeti sarkıtan nine
  {const wy=y0-372-148;g.save();g.beginPath();g.rect(702,wy,66,84);g.clip();kisi({tip:'nine',px:737,py:wy+96,po:.37,sab:1,kal:1,gir:1,cik:0,ruh:0,f:1});g.restore()}
  gecenler(false);masaDis();buhar(190,y0-40,.5);buhar(238,y0-38,.5);kedi(800,y0+34,.62);gecenler(true);
}

/* ---- sokaktan geçenler: yalnız görüntü. Herkes kendi hızında gelir, çoğu zaman bir iki kişi görünür. ---- */
const GECEN=[
 {t:'teyze',v:62,yol:2300,off:500,y:30,o:.98},{t:'cocuk',v:104,yol:3100,off:1300,y:40,o:.8,ters:1},{t:'simitci',v:54,yol:3500,off:2500,y:34,o:1,ters:1},{t:'amca',v:50,yol:3900,off:3300,y:26,o:.98},
 {t:'bisiklet',v:150,yol:4300,off:800,on:1,y:100,o:1.12},{t:'dolmus',v:270,yol:9200,off:8000,on:1,y:134,o:1.9,ters:1}];
function gecenler(on){
 const y0=yerS();
 for(const k of GECEN){if(!!k.on!==on)continue;
  const u=(G.sn*k.v+k.off)%k.yol-260-ex;if(u>W+ex+260)continue;
  const x=k.ters?W-u:u;g.save();g.translate(x,y0+k.y);g.scale(k.ters?-k.o:k.o,k.o);olc=k.o;
  k.t==='dolmus'?dolmus(k):k.t==='bisiklet'?bisiklet(k):yaya(k.t,G.sn*(k.v/11));g.restore();olc=1}
}
const uzuv=(p,w,c)=>{cizgi(p,w+4.4);cizgi(p,w,c)};
const YAYA={teyze:{u:'#b9737f',p:'#6b4c5c',t:'#f0c4a4',b:148},cocuk:{u:'#f6cf6a',p:'#4d6f8c',t:'#f5c8a4',b:148},simitci:{u:'#fbf0dc',p:'#5b4a52',t:'#dfa07c',b:148},amca:{u:'#7f9d8c',p:'#6b5a50',t:'#e9b28c',b:148}};
CANLI.ten(Object.values(YAYA).map(k=>k.t));
function yaya(tip,f){
 const k=YAYA[tip],s=az?0:Math.sin(f)*17,b=az?0:Math.abs(Math.cos(f))*3;yerGolge(0,2,28,6);
 const ayak=(q,c)=>{uzuv(`M${q*.12},-64Q${q*.7+3},-34 ${q},-5`,11,c);boya(elips(q+5,-4,10,5.5),'#5a3a36',{g:0,w:2})};
 ayak(-s,mix(k.p,'#2c1f28',.18));ayak(s,k.p);g.translate(0,-b);
 // arka kol
 uzuv(`M-2,-112Q${-6+s*.5},-92 ${2+s*.9},-74`,9.5,mix(k.u,'#3a2530',.16));
 const uzun=tip==='teyze';boya(P2(uzun?'M-19,-46C-23,-84 -19,-122 1,-123C19,-122 24,-84 23,-46Q2,-40 -19,-46Z':'M-18,-60C-21,-92 -17,-122 1,-123C18,-122 21,-92 19,-60Q0,-55 -18,-60Z'),k.u,{d:5,w:2.3});
 if(tip==='simitci'){boya(P2('M4,-108L18,-104L20,-58L2,-56Z'),'#e98568',{g:0,w:1.7})}
 if(tip==='amca')cizgi('M8,-121L11,-59',1.6);
 if(tip==='cocuk')boya(kutu(-32,-116,17,40,7),'#d9604e',{d:3,w:2.1});
 // baş
 boya(P2('M-5,-128L8,-128L9,-117L-5,-117Z'),k.t,{g:0,w:2});boya(elips(3,-143,17.5,19),k.t,{d:4,w:2.3});boya(P2('M19,-147Q27,-142 20,-137Z'),k.t,{g:0,w:2});R(16,-146,5,8,0,k.t);
 E(12,-147,2.2,3,INK);cizgi('M11,-133q5,2 7,-2',1.8);E(9,-138,4,2.6,'#e98a7480');
 if(tip==='teyze'){boya(P2('M10,-161C-6,-170 -20,-158 -19,-140C-18,-124 -8,-118 0,-122C-3,-134 -2,-150 10,-161Z'),'#5f9f8c',{d:4,w:2.2});uzuv(`M3,-112Q${10-s*.4},-94 ${8-s*.7},-76`,9.5,k.u);g.save();g.translate(8-s*.7,-72);boya(P2('M-13,0L13,0L16,32Q0,38 -16,32Z'),'#f0bd55',{d:4,w:2});cizgi('M-8,0Q0,-12 8,0',2);cizgi('M-9,8l18,20M9,8l-18,20',1.2,'#a87a35');g.restore();return}
 if(tip==='cocuk'){boya(P2('M20,-152C22,-172 -14,-174 -16,-148C-10,-146 -4,-150 0,-154C8,-150 14,-150 20,-152Z'),'#7a4a36',{d:3,w:2.2})}
 if(tip==='amca'){boya(P2('M-15,-150C-18,-172 18,-174 20,-152Z'),'#7c6a5a',{d:4,w:2.2});cizgi('M12,-152L31,-150',5.5);cizgi('M13,-152L30,-150',2.6,'#67574a');cizgi('M10,-137q6,-4 11,1',4.6,'#b7b0a6');}
 if(tip==='simitci'){boya(P2('M-15,-150C-17,-166 18,-168 20,-152Z'),'#fbf8f2',{d:3,w:2.1});
  // başının üstünde simit tablası
  boya(elips(3,-168,46,7),'#b27350',{g:0,w:2.1});for(const[x,y]of[[-24,-172],[4,-173],[31,-172],[-10,-181],[18,-181],[4,-190]])urun(ORN.simit,x,y,.3,.5,false);uzuv('M4,-112Q26,-122 30,-160',9,k.u);boya(elips(31,-162,5.4,5.4),k.t,{g:0,w:2});return}
 uzuv(`M3,-112Q${10-s*.4},-94 ${8-s*.8},-76`,9.5,k.u);boya(elips(9-s*.8,-73,5.4,5.4),k.t,{g:0,w:2});
 if(tip==='amca'){g.save();g.translate(12-s*.8,-68);g.rotate(.2);urun(ORN.somun,0,10,.36,1,false);g.restore()}
}
function teker(x,y,r,a,kalin){boya(elips(x,y,r,r),kalin?'#4b434c':'#0000',{g:0,w:kalin?2.2:5});if(kalin)boya(elips(x,y,r*.5,r*.5),'#dfe6e2',{g:0,w:2});else kontur(elips(x,y,r,r),2,'#8d8790');g.save();g.translate(x,y);g.rotate(a);for(let i=0;i<4;i++){g.rotate(Math.PI/4);cizgi(`M${-r*(kalin?.4:.92)},0L${r*(kalin?.4:.92)},0`,kalin?1.6:1.1,'#7d7680')}g.restore()}
function bisiklet(k){
 const a=G.sn*k.v/27,p=az?0:a*.55;yerGolge(0,0,72,6);teker(-44,-27,26,a);teker(46,-27,26,a);
 const cad='M-44,-27L-16,-64L30,-68L2,-27ZM-16,-64L2,-27M30,-68L46,-27M30,-68L27,-82L38,-84M-16,-64L-20,-76';cizgi(cad,7);cizgi(cad,3.4,'#5f9f9c');cizgi('M-29,-77L-10,-77',7.5);
 for(const s of[0,1]){const c=Math.cos(p+s*Math.PI)*11,q=Math.sin(p+s*Math.PI)*11;uzuv(`M-18,-82Q${14+c*.4},${-72+q*.4} ${2+c},${-27+q}`,10,s?'#4d6f8c':'#41607a');boya(elips(6+c,-23+q,9,4.6),'#5a3a36',{g:0,w:1.9})}
 boya(P2('M-29,-80C-33,-104 -20,-128 0,-130C10,-126 6,-102 -6,-80Z'),'#e98568',{d:5,w:2.3});uzuv('M-1,-120Q18,-108 32,-86',9,'#e98568');
 boya(elips(7,-147,16.5,18),'#e9b28c',{d:4,w:2.3});boya(P2('M22,-150Q30,-145 23,-141Z'),'#e9b28c',{g:0,w:2});E(15,-150,2.1,2.8,INK);cizgi('M14,-138q5,2 7,-2',1.8);boya(P2('M-9,-152C-10,-172 22,-174 24,-154Z'),'#f6cf6a',{d:4,w:2.2});
 // önde ekmek sepeti
 for(const[x,r]of[[48,-1.2],[60,-1.4],[70,-1.15]]){g.save();g.translate(x,-98);g.rotate(r);urun(ORN.somun,0,0,.36,1,false);g.restore()}
 boya(P2('M38,-92L80,-92L75,-62L43,-62Z'),'#dba673',{d:4,w:2.2});cizgi('M41,-82L78,-82M42,-72L77,-72',1.5,'#a86f48');
}
function dolmus(k){
 const a=G.sn*k.v/19,z=az?0:Math.sin(G.sn*14)*.8;yerGolge(0,0,128,7);g.save();g.translate(0,z);
 boya(P2('M-122,-18L-122,-74Q-122,-104 -96,-106L52,-106Q74,-106 84,-88L98,-62L116,-56Q124,-52 124,-40L124,-18Z'),'#f2c04c',{d:9,w:2.6});
 R(-120,-52,242,9,0,'#fff6e4');cizgi('M-121,-52L104,-52M-121,-43L122,-43',1.6);
 for(const[x,w]of[[-108,42],[-60,42],[-12,42]])boya(kutu(x,-96,w,36,6),'#cfe3e2',{d:4,w:2.1});boya(P2('M38,-96L56,-96Q64,-95 70,-84L82,-61L38,-61Z'),'#cfe3e2',{d:4,w:2.1});
 // içeridekiler
 for(const[x,c,h]of[[-88,'#e9b28c','#7a4a36'],[-38,'#f0c4a4','#5f9f8c'],[9,'#d9a07a','#3f3136'],[54,'#e6b08c','#7c6a5a']]){g.save();g.beginPath();g.rect(x-20,-95,40,34);g.clip();E(x,-68,9.5,11,INK);E(x,-68,8,9.6,c);E(x,-75,9,5.5,h);E(x+2,-68.5,.95,1.35,INK);E(x+6,-68.5,.85,1.35,INK);cizgi(`M${x+2},-64.4q2,1.3 4,0`,1.5);g.restore()}
 cizgi('M34,-100L34,-20',1.6);cizgi('M42,-36l12,0',3.2);boya(elips(118,-38,6,7),'#fff0bd',{g:0,w:2});boya(kutu(-124,-26,250,9,4),'#dfe6e2',{g:0,w:2});boya(kutu(-14,-119,56,14,4),'#fff6e4',{g:0,w:2});
 g.save();g.translate(14,-112);if(k.ters)g.scale(-1,1);Y('DOLMUŞ',0,0,11.5,INK);g.restore();g.restore();
 for(const x of[-74,78]){g.fillStyle='#5a4650';g.beginPath();g.arc(x,-20,25,Math.PI,T);g.fill();teker(x,-19,19,a,1)}
}
