/* ---- sahneler ---- */
function cam(){const[x,y,w,h]=CAM(),f=cl(G.t/AYAR.gunSuresi);g.save();g.beginPath();g.rect(x,y,w,h);g.clip();
 const a=ramp([[0,'#7f8fbd'],[.22,'#b9a9c9'],[.4,'#f8cdb0'],[.7,'#c4e4e4'],[1,'#cdeaea']],f),b=ramp([[0,'#b3b6d6'],[.22,'#f3c3b4'],[.4,'#fdeac6'],[.7,'#eef6e6'],[1,'#f4f7e6']],f);const q=g.createLinearGradient(0,y,0,y+h);q.addColorStop(0,a);q.addColorStop(1,b);g.fillStyle=q;g.fillRect(x,y,w,h);
 const kr=1-cl(f/.45),gc=c=>mix(c,'#7d82b0',kr*.5),sl='#93707c',T0=372+SY,kesik=havaTur()==='elektrik';
 g.fillStyle='#fffdf5';g.globalAlpha=.6;for(let i=0;i<3;i++){const X=x+((G.sn*4+i*310)%(w+200))-100,Y0=y+40+i*24;g.beginPath();g.ellipse(X,Y0,46,11,0,0,T);g.ellipse(X-14,Y0-9,22,12,0,0,T);g.ellipse(X+14,Y0-7,18,10,0,0,T);g.fill()}g.globalAlpha=1;
 const ev=(X,w2,h2,r,c=0)=>{const t=T0-h2;let p=kutu(X,t,w2,h2,0);g.fillStyle=gc(r);g.fill(p);kontur(p,1.7,sl);p=P2(`M${X-9},${t}L${X+w2*.2},${t-28}L${X+w2*.8},${t-28}L${X+w2+9},${t}Z`);g.fillStyle=gc('#e39a80');g.fill(p);kontur(p,1.7,sl);for(let i=0;i<6;i++)cizgi(`M${X+w2*(.14+i*.145)},${t-3}l${(i<3?1:-1)*3},-20`,.9,'#b9766c');
  const n=Math.max(1,w2/52|0),b2=w2/n;for(let i=0;i<n;i++)for(let j=0;j<(h2-64)/62;j++){const wx=X+b2*i+b2/2-12,wy=t+18+j*62,yn=(i*3+j*5+X)%4<2&&f<.4&&!kesik;p=kutu(wx,wy,24,34,c?12:2);g.fillStyle=yn?'#ffe29a':gc(kesik?'#8f97ad':'#cfe3e2');g.fill(p);kontur(p,1.4,sl);cizgi(`M${wx+12},${wy}l0,34M${wx},${wy+17}l24,0`,1,sl);cizgi(`M${wx-4},${wy+36}l32,0`,2,sl)}
  const ay=T0-44;p=P2(`M${X+8},${ay}L${X+w2-8},${ay}L${X+w2-2},${ay+16}L${X+2},${ay+16}Z`);g.fillStyle=gc(c?'#8fc0bb':'#f0bd6a');g.fill(p);g.save();g.clip(p);g.fillStyle='rgba(255,250,240,.75)';for(let i=0;i<w2/18;i+=2)g.fillRect(X+i*18,ay,9,16);g.restore();kontur(p,1.4,sl);p=kutu(X+w2*.36,ay+18,w2*.28,28,0);g.fillStyle=gc('#b98a78');g.fill(p);kontur(p,1.4,sl)};
 ev(150,60,140,'#cfdcc0');ev(216,118,170,'#f6dcc0',1);ev(340,150,236,'#f2bfa6');ev(500,112,150,'#f8ebc8',1);ev(620,160,214,'#cfdcc0');ev(788,118,246,'#f5cdb8',1);ev(914,124,180,'#f3e2c6');
 R(x,T0,w,40,0,gc('#e6d9c8'));cizgi(`M${x},${T0}L${x+w},${T0}`,1.7,sl);
 for(let i=0;i<3;i++){const X=x+((G.sn*(14+i*5)+i*330)%(w+80))-40,Y0=y+60+SY*.3+i*16,k=Math.sin(G.sn*5+i)*5;cizgi(`M${X-12},${Y0-k}Q${X-5},${Y0-5} ${X},${Y0}Q${X+5},${Y0-5} ${X+12},${Y0-k}`,2,'#7a6a78')}
 if(havaTur()==='yagmur')yagmurCiz(x,y,w,h);
 g.fillStyle='rgba(255,250,247,.32)';if(havaTur()!=='yagmur')g.fillRect(x,y,w,h);g.globalAlpha=.22;g.fillStyle='#fff';for(const[q,e]of[[110,70],[210,24],[640,90]])g.fill(P2(`M${x+q},${y}L${x+q+e},${y}L${x+q+e-130},${y+h}L${x+q-130},${y+h}Z`));g.globalAlpha=1;g.restore();
 kontur(kutu(x,y,w,h,0),2);for(const i of[1,2])boya(kutu(x+w*i/3-7,y-1,14,h+2,0),'#d29a6c',{d:4})}
function poset(x,y){cizgi(`M${x-12},${y+22}Q${x},${y-24} ${x+12},${y+22}`,2.4,'#9a6048');urun(ORN.somun,x,y+15,.33,1,false);boya(P2(`M${x-20},${y+20}L${x-22},${y+62}Q${x},${y+68} ${x+22},${y+62}L${x+20},${y+20}L${x+12},${y+24}L${x+4},${y+20}L${x-4},${y+24}L${x-12},${y+20}Z`),'#f8e6c2',{d:4,w:2})}
/* Fırından çıkan her ürün tezgâha kendi sepetinde düşer, müşteriye de sepetiyle verilir. */
// Ürünlerin birbirine göre boyu: pide en büyük, simit ile açma eşit, poğaça en küçük, kır pidesi ince ve pideden kısa. Sepette, balonda ve bilette aynıdır.
const URUN_OLCU={somun:.92,pide:1.02,simit:1.05,acma:1.05,pogaca:.76,kir:.98,catal:.94,tahinli:1.02},pisenOlcu=u=>u.tip==='pogaca'?.8:u.tip==='kir'?.94:1,SEPX=new WeakMap();
// Sepetler ortada dizilir, çoğaldıkça küçülür ki dokuzu da sığsın.
// Altıya kadar tek sıra. Daha fazlası iki sıraya geçer: arkada azı, önde çoğu durur, etiketler açıkta kalır.
function sepetYer(i){
 const n=G.raf.length,B=sepetY();if(n<7)return [612+(i-(n-1)/2)*(136+(n<6?14:6)),136,B];
 const ark=n>>1,on=i>=ark,m=on?n-ark:ark,k=on?i-ark:i;return [612+(k-(m-1)/2)*150,106,B+(on?36:-42)];
}
function sepetTuttu(p,i){const [x,w,y]=sepetYer(i),tek=w>110;return Math.abs(p.x-x)<w/2+(tek?5:20)&&p.y>y-(tek?66:38)&&p.y<y+(tek?84:42)}
function urunSepeti(u,x,y,o,golge=true){
 if(SEPET[secili('sepet')])return sepetTipi(u,x,y,o,golge);
 g.save();g.translate(x,y);g.scale(o,o);const e=olc;olc=o;
 if(golge)yerGolge(5,52,66,10);
 boya(elips(0,2,66,17),'#b97f55',{g:0,w:2.3});boya(P2('M-59,1Q-42,-15 0,-14Q42,-15 59,1Q34,24 0,24Q-34,24 -59,1Z'),'#fff8ea',{d:4,w:1.8});
 g.restore();olc=e;urun(u,x,y-9*o,o*URUN_OLCU[u.tip],1,false);
 g.save();g.translate(x,y);g.scale(o,o);olc=o;
 const p=P2('M-66,2Q0,44 66,2L56,45Q0,64 -56,45Z');boya(p,'#dba673',{d:7,w:2.3});
 g.save();g.clip(p);for(let j=0;j<4;j++)for(let i=0;i<11;i++)cizgi(`M${-68+i*13+(j%2)*6.5},${10+j*12+Math.sin((i+.5)/11*Math.PI)*17}q6.5,5 11,0`,1.5,'#a86f48');g.restore();
 cizgi('M-66,2Q0,44 66,2',8.5);cizgi('M-66,2Q0,44 66,2',4.6,'#e9bd8c');g.restore();olc=e;
}
// Sepetin etiketi ürünün üstündekini müşterinin söylediği gibi yazar: Az susamlı, Bol çörekotlu, Sade...
// Ölçü miktarPuani ile aynıdır. Azı da bolu da kabul edilecek kadarı yalnız "Susamlı" yazar.
const ETIKET=new WeakMap();
function sepetYazi(u){
 let l=ETIKET.get(u);if(l)return l;l=[];if(yanik(u)){ETIKET.set(u,l=[Dl('Yanık')]);return l}
 for(const[t,ad]of[['susam',Dl('susamlı')],['corek',Dl('çörekotlu')]]){const n=u.adet?.[t]||0;if(n<1.5)continue;const k=gecis(u,n);l.push(k<.82?EN_MI?'Light '+ad:'Az '+ad:k>1.9?Dl`Bol ${ad}`:ad[0].toLocaleUpperCase(DIL)+ad.slice(1))}
 const y=yumurtaOrani(u);if(y>.02)l.push(y<.37?Dl('Az yumurtalı'):Dl('Bol yumurtalı'));
 if(!l.length&&u.tip!=='somun'&&acikMi('susam'))l.push(Dl('Sade'));
 if(ICTE.includes(IC[u.tip])){const k=peynirGecis(u),t=IC[u.tip]==='tahin'?'tahin':'peynir';l.unshift(EN_MI?enIc(t,k):!k?t[0].toLocaleUpperCase(DIL)+t.slice(1)+'siz':k<.82?Dl`Az ${t}li`:k>1.9?Dl`Bol ${t}li`:t[0].toLocaleUpperCase(DIL)+t.slice(1)+'li')}
 if(dilimli(u))l.unshift(Dl('Dilimli'));
 ETIKET.set(u,l);return l;
}
function sepetEtiket(u,w,o){
 const l=sepetYazi(u);if(!l.length)return;const p=o>.9?17.5:16.5,h=l.length*(p+1)+7,y=Math.min(41*o,58*o-h/2+6);
 g.font=`700 ${p}px "Baloo 2",sans-serif`;const e=Math.min(w-4,Math.max(...l.map(s=>g.measureText(s).width))+18);
 if(yanik(u)){const w2=e+24;boya(kutu(-w2/2,y-h/2-2,w2,h+4,9),'#ffd9cc',{g:0,w:1.9});copSimge(-w2/2+17,y,.9);Y(l[0],13,y+1,p,'#a8382c');return}
 boya(kutu(-e/2,y-h/2,e,h,7),'#fffaf0',{g:0,w:1.8});l.forEach((s,i)=>sigdir(s,0,y+(i-(l.length-1)/2)*(p+1)+1,p,e-9,INK,'center'));
}
function sepetler(){
 const n=G.sn;let rozet=KES?0:dilimGerek();
 G.raf.forEach((u,i)=>{
  const [hx,hw,hy]=sepetYer(i);let q=SEPX.get(u);
  // İlk görünüşte yukarıdan düşer, yanındaki alınınca yerine kayar.
  if(!q)SEPX.set(u,q={x:hx,y:hy,w:hw,sn:n,t0:n+.12+Math.min(i,5)*.09});
  const e=az?1:1-Math.exp(-cl(n-q.sn,0,.1)*14);q.x=lerp(q.x,hx,e);q.y=lerp(q.y,hy,e);q.w=lerp(q.w,hw,e);q.sn=n;const w=q.w;
  if(d&&d.u===u||KES?.u===u)return;
  const t=az?1:cl((n-q.t0)/.26);if(!t&&n<q.t0)return;
  if(t>=1&&!q.indi){q.indi=1;if(!az)Ses.cal('tahta',.08)}
  const s=t<1?0:Math.max(0,1-(n-q.t0-.26)/.16)*(az?0:1);
  g.save();g.translate(q.x,q.y+52*w/136);g.scale(1+s*.05,1-s*.07);g.translate(0,-52*w/136-(1-t*t)*150);urunSepeti(u,0,0,w/136,t>=1);if(t>=1&&yanik(u))isDumani(w/136,i);sepetEtiket(u,w,w/136);g.restore();if(t>=1&&rozet>0&&kesilir(u)&&rozet--)dilimRozet(q.x,q.y-50*w/136,w/136);
 });
}
// Verilen sepet müşteriye doğru gider.
let ucan=[];
function sepetGitti(u,x,y,m){if(!az)ucan.push({u,x,y,X:XM(m),Y:352+SY,t0:G.sn})}
function sepetUcan(){
 ucan=ucan.filter(q=>G.sn>=q.t0&&G.sn-q.t0<(q.cop?COP_SN:.34));
 for(const q of ucan){if(q.cop)continue;const t=(G.sn-q.t0)/.34,e=t*(2-t);if(q.aski){poset(lerp(q.x,q.X,e),lerp(q.y,q.Y,e)-Math.sin(t*Math.PI)*46);continue}g.save();g.globalAlpha=cl((1-t)*3);urunSepeti(q.u,lerp(q.x,q.X,e),lerp(q.y,q.Y,e)-Math.sin(t*Math.PI)*26,lerp(.95,.62,e),false);g.restore()}
}
/* ---- tezgâhtaki yanıklar: dokununca çöp kutusu aşağıdan çıkar, ürün içine düşer ---- */
const COP_SN=.52,CD={x:1003,o:.84,y:0,k:0,sn:0,kal:0};
const copUst=()=>H-6-100*CD.o; // kutu tam çıkınca ağzının yeri
const copte=p=>Math.abs(p.x-CD.x)<80&&p.y>copUst()-70;
function copeUcur(u,x,y){Ses.cal('firca');CD.kal=G.sn+(az?.5:COP_SN+.42);if(az)Ses.cal('tahta');else ucan.push({cop:1,u,x,y,t0:G.sn,yon:Math.sign(CD.x-x)||1})}
function copSimge(x,y,o=1){g.save();g.translate(x,y);g.scale(o,o);cizgi('M-6.5,-3.5L-5,7.5L5,7.5L6.5,-3.5',2,'#a8382c');cizgi('M-8.5,-4.5L8.5,-4.5M-2.5,-7.5L2.5,-7.5M-2,-.5l.5,5M2,-.5l-.5,5',2,'#a8382c');g.restore()}
function isDumani(o,i){
 const n=az?0:G.sn;g.save();for(const v of[-1,0,1]){const a=((n*.35+i*.37+(v+1)*.33)%1);g.globalAlpha=.42*(az?1:Math.sin(a*Math.PI));cizgi(`M${v*19*o},${(-40-a*20)*o}q${7*o},${-7*o} 0,${-14*o}t0,${-12*o}`,3.2,'#6b5a5c')}g.restore()}
function dukkanCop(){
 const dt=cl(G.sn-CD.sn,0,.1);CD.sn=G.sn;
 const el=d?.ne==='mal'&&d.kay==='raf'&&koyu(d.u)&&Math.hypot(d.x-d.bx,d.y-d.by)>14,gelen=ucan.filter(q=>q.cop),var1=el||gelen.length||G.sn<CD.kal;
 CD.y=az?+!!var1:cl(CD.y+(var1?dt*6:-dt*5));
 const ac=gelen.length||el&&copte(d)?1:0;CD.k=az?ac:lerp(CD.k,ac,1-Math.exp(-dt*22));
 if(!CD.y)return;
 const b=H-6+(1-CD.y*(2-CD.y))*150,o=CD.o,t=b-100*o,ic1=f=>{g.save();g.translate(CD.x,b);g.scale(o,o);olc=o;f();g.restore();olc=1};
 ic1(()=>{const q=elips(0,-100,42,8);g.fillStyle='#4a3a42';g.fill(q);kontur(q,2);if(CD.k>.05)copKapagi(0,-100,CD.k)});
 // Ürün yay çizip kutunun ağzından girer, gövdenin arkasında kaybolur.
 for(const q of gelen){const s=cl((G.sn-q.t0)/COP_SN),x=lerp(q.x,CD.x,s),y=lerp(q.y,t+34,s)-Math.sin(s*Math.PI)*Math.max(90,120-(q.y-t)*.3),c=lerp(1,.5,s)*URUN_OLCU[q.u.tip];
  g.save();g.translate(x,y);g.rotate(q.yon*s*2.2);urun(q.u,0,0,c,1,false);g.restore();
  if(s>.9&&!q.indi){q.indi=1;Ses.cal('tahta');Titre.cal('tahta')}}
 ic1(()=>{copGovde(0,0);if(CD.k<=.05)copKapagi(0,-100,CD.k)});
}
function yanikIpucu(){if(!G.top.cop&&G.raf.some(yanik)&&!d)ipucu(Dl('Yanık satılmaz. Dokun, çöpe gitsin.'),612,sepetY()-(G.raf.length<7?72:112))}
function sahneDukkan(){serBg('dukkan');cam();hediyeler(false);G.must.forEach(kisi);serBg('tezgah');dukkanKedi();kasaTutar();bahsisKavanozu(...KAV(),G.ozet.bahsis);hediyeler(true);const A=askiY(),B=sepetY();
 g.save();askiYerine();for(let i=0;i<G.aski.length-ucan.filter(q=>q.aski&&G.sn-q.t0<.34).length;i++)if(!(d&&d.ne==='mal'&&d.kay==='aski'&&i===G.aski.length-1))askiPoset(i);g.restore();
 G.must.forEach(balon);G.must.forEach(soruDugme);
 for(const p of G.par)if(p.tur==='bozuk'&&p.t>0)boya(elips(p.x,p.y,10,10),'#f9d36b',{g:0,w:2});
 sepetler();sepetUcan();dukkanCop();sadakaIpucu();yanikIpucu();
 if(!G.raf.length)Y(Dl('Tezgâh boş. Fırına geçip siparişi hazırla.'),610,B+24,26,'#8a5243','center',600);
 else if(G.gun===1&&G.ozet.sat<2)ipucu(Dl('Sepeti müşteriye sürükle veya dokun.'),610,B-66);
 kesCiz();martiCiz()}
function ates(){const h=cl(G.isi/95,.1,1.1),n=G.sn;g.save();agiz();
 g.globalAlpha=h*.85;const q=g.createRadialGradient(830,290,10,850,290,400);q.addColorStop(0,'rgba(255,190,110,.75)');q.addColorStop(.45,'rgba(246,140,90,.32)');q.addColorStop(1,'rgba(246,140,90,0)');g.fillStyle=q;g.fillRect(770,90,500,270);g.globalAlpha=1;
 for(const[o,c]of[[1,'#ee7f52'],[.66,'#f9b04f'],[.36,'#ffe59a']]){const p=new Path2D();p.moveTo(800,312);for(let i=0;i<4;i++){const x=808+i*19,s=(64+22*Math.sin(n*5.3+i*2)+9*Math.sin(n*11+i))*h*o*(i===1||i===2?1.3:.85),e=Math.sin(n*4+i*1.7)*8*o;p.bezierCurveTo(x-10,312-s*.4,x-4+e,312-s*.7,x+e+2,312-s);p.bezierCurveTo(x+e+4,312-s*.62,x+12,312-s*.5,x+14,312-s*.22*(i<3?1:0))}p.quadraticCurveTo(840,322,800,312);p.closePath();g.fillStyle=c;g.fill(p);if(o===1)kontur(p,2,'#a8453f');else kontur(p,1,'#e8904a')}
 odunAtesi(826,319,.7,h,cl(Math.ceil(G.yakit/28),1,4));g.restore()}
function par(tur){for(const p of G.par){if(!tur.includes(p.tur))continue;g.globalAlpha=cl(p.o);if(p.tur==='toz'){g.globalAlpha*=.6;E(p.x,p.y,p.b,p.b*.8,p.r)}else if(p.tur==='duman'){g.globalAlpha*=.55;E(p.x,p.y,p.b,p.b*.9,p.r)}else if(p.tur==='susam')E(p.x,p.y,p.siyah?2.9:3.4,p.siyah?1.9:2,p.siyah?'#362e39':'#fbe9bd',p.x);else if(p.tur==='odun')odunC(p.x,p.y,1,-.3+p.t*5);else E(p.x,p.y,3,3,'#ffcf6b')}g.globalAlpha=1}
function ipucu(s,x,y){g.font='600 25px "Baloo 2",sans-serif';const w=g.measureText(s).width+40;kagit(x-w/2,y-20,w,40,14,'#ffe9a8');Y(s,x,y,25,INK,'center',600)}
function ok(x,y,yon=0){g.save();g.translate(x,y);g.rotate(yon);g.translate(0,Math.sin(G.sn*4)*8);const p=P2('M0,-34L25,-5L11,-5L11,24L-11,24L-11,-5L-25,-5Z');boya(p,'#ee8a66',{d:4});g.restore()}
const HAMUR={tip:'somun',p:0,b:0,f:2,ciz:[]};
function sahneFirin(){serBg('firin');const k=G.kurek,u=G.tez,n=G.sn;
 bantCiz();malzeme();yeniKutular();
 // fırın
 g.save();g.translate(OX,FY+11);g.scale(OS,OS);ates();g.save();agiz();G.goz.forEach((z,i)=>z.forEach(q=>urun(q,AYAR.goz[i].x,292+q.ly*.8*.66,.8*pisenOlcu(q),.68)));g.globalAlpha=1;par(['duman']);g.restore();
 const ix=cl(880+282*G.isi/112,886,1156);boya(P2(`M${ix},120L${ix-11},88Q${ix},80 ${ix+11},88Z`),'#fffaf0',{g:0});
 if(d&&d.ne==='kurek'&&k.t>.2)AYAR.goz.forEach(z=>kagit(z.x-52,349,104,18,9,z===AYAR.goz[yakinGoz(k.x)]?'#ffd873':'#f3e6cf'));
 // Dolu gözün altında pişme göstergesi: açık, altın, yanık
 else G.goz.forEach((z,i)=>{if(!z.length)return;const x=AYAR.goz[i].x-52,v=cl(Math.max(...z.map(u=>u.b))/1.75),p=kutu(x,351,104,15,7.5);R(x-5,346,114,25,0,'#f3e6cf');g.save();g.clip(p);R(x,351,54,15,0,'#f6e7c6');R(x+53,351,26,15,0,'#f0b350');R(x+78,351,30,15,0,'#c9584a');g.restore();kontur(p,1.8);boya(P2(`M${x+v*104},368L${x+v*104-8},346Q${x+v*104},341 ${x+v*104+8},346Z`),'#fffaf0',{g:0,w:2})});
 if(!az)G.goz.forEach((z,i)=>{
   if(!z.some(u=>u.b>=.9&&u.b<=1.32))return;
   g.save();g.translate(AYAR.goz[i].x,236);g.globalAlpha=.8;
   for(const v of [-1,0,1]){
     const x=v*14+3*Math.sin(n*4+v),y=Math.sin(n*3+v)*4;
     cizgi(`M${x},${y}q8,-8 0,-16t0,-15`,2.8,'#fff6de');
   }g.restore();
 });
 g.restore();
 copKutusu();hedefKurek();kurekCiz(k);
 // dökülen susam + tezgâhtaki iş
 islemPaneli(u);
 for(const z of G.dok){const a=z[3]?3:3.7,b=z[3]?2.1:2;E(z[0]+.5,z[1]+1.1,a+.4,b+.4,'#b98a5599',z[2]);E(z[0],z[1],a,b,z[3]?'#3a313d':'#fbe6bb',z[2])};
 if(u){if(!(d&&d.ne==='mal'&&d.u===u)){const z=u.bitti?1+Math.sin(n*3)*5:0;if(z){g.save();g.globalAlpha=.5;E(TH.x,TH.y+4,olcu(u)[0]*TH.o+12,olcu(u)[1]*TH.o+8,'#fff3c4');g.restore()}urun(u,TH.x,TH.y-z,TH.o*(u.bitti?.94:1))}
  if(!d&&(u.tip==='simit'?u.p<1:u.tip==='tahinli'&&katlaVar(u)&&u.pey.length>=6&&!G.alet)){const r=Math.min(TH.o*46,(TH.h-44)/2-6);g.save();g.translate(TH.x,TH.y);g.rotate(n*1.3);g.setLineDash([16,14]);g.strokeStyle='rgba(222,110,80,.9)';g.lineWidth=5;g.beginPath();g.arc(0,0,r,0,T*.82);g.stroke();g.setLineDash([]);g.rotate(T*.82);g.beginPath();g.moveTo(r-13,-3);g.lineTo(r+13,-3);g.lineTo(r,19);g.fillStyle='#e07a58';g.fill();g.restore()}
  if(!d&&katlaVar(u)&&u.tip!=='tahinli'&&u.pey.length>=6){ok(TH.x,Math.max(TH.y-TH.o*35,TH.ust+72),Math.PI);if(u.tip==='kir')ok(TH.x,TH.y+TH.o*35)}
  if(u.p<1&&!d&&u.tip==='somun'){const s=Math.abs(Math.sin(n*4)*9);for(const q of[-1,1]){g.save();g.translate(TH.x+q*(TH.w*.4+s),TH.y);g.rotate(q*Math.PI/2);g.scale(.8,.8);boya(P2('M0,-24L22,4L-22,4Z'),'#ee8a66',{g:0});g.restore()}}
  if(u.p<1&&!d&&u.tip==='catal'){const s=Math.abs(Math.sin(n*4)*9);if(u.p<CATAL_FITIL)for(const q of[-1,1]){g.save();g.translate(TH.x+q*(TH.o*(u.p<.2?46:66)+s),TH.y);g.rotate(q*Math.PI/2);g.scale(.8,.8);boya(P2('M0,-24L22,4L-22,4Z'),'#ee8a66',{g:0});g.restore()}else ok(TH.x+TH.o*34,TH.y-TH.o*30,-Math.PI/2)}
  // Açma: önce uçlar ters yönde burulur, sonra aşağıda buluşur.
  if(u.p<1&&!d&&u.tip==='acma'){const s=Math.sin(n*3.4)*9;for(const q of[-1,1]){const bur=u.p<BURMA;g.save();g.translate(TH.x+q*(TH.o*(bur?66:60)),TH.y+(bur?0:TH.o*17));g.rotate(bur?(q>0?0:Math.PI):-q*Math.PI*.62);g.translate(0,bur?s:-Math.abs(s));g.scale(.85,.85);boya(P2('M0,-34L22,-8L9,-8L9,20L-9,20L-9,-8L-22,-8Z'),'#ee8a66',{g:0});g.restore()}}
  if(d?.ne==='alet'&&d.kes)cizgi(`M${d.kes[0]},${d.kes[1]}L${d.x},${d.y}`,5,'#7a3a1c');}
 par(['toz','susam','kiv','odun']);
 eldeki();
 if(d&&d.ne==='hamur')hamurOrnek(d.tip,d.x,d.y-6,142,96);
 if(d&&d.ne==='odun')odunC(d.x,d.y,1.15,-.35);
 // fırın ipuçları eşiğin üstünde durur, küreği kapatmaz
 if(G.gun===1&&!d){const ic2=G.goz.flat(),pis=ic2.some(q=>q.b>=.9),E0=fy(150),O=fy(372)+78;
  if(k.u.some(q=>q.b>=.7))ipucu(Dl('Pişene dokun, dükkâna gitsin'),KX,E0);
  else if(k.u.length){ok(KX+92,O);ipucu(Dl('Küreği yukarı, fırına sür'),KX,E0)}
  else if(pis){ok(KX+92,O);ipucu(Dl('Boş küreği sür, pişeni al'),KX,E0)}
  else if(G.isi<40)ipucu(Dl('Ateş düştü, odun at'),KX,E0);
  else if(!u&&G.raf.length&&!ic2.length)ipucu(Dl('Dükkâna geç, müşteriye ver'),TH.x,TH.y)}
 }
const saatYaz=t=>{const dk=360+cl(t/AYAR.gunSuresi)*720|0;return String(dk/60|0).padStart(2,'0')+':'+String(dk%60-dk%5).padStart(2,'0')};
// Üst şeritteki her şey aynı çizgide ve aynı boyda durur.
const US=10,UH=54;
const serit=(x,w,c='#fffaf0')=>{const p=kutu(x,US,w,UH,14);R(x+1,US+4,w,UH,14,'rgba(30,60,62,.28)');g.fillStyle=c;g.fill(p);kontur(p,2.2)};
function ust(){const dk=360+cl(G.t/AYAR.gunSuresi)*720|0,o=US+UH/2+1;
 serit(14,390);BT.gonul.splice(0,4,146,4,102,66);
 g.save();g.translate(42,o);if(dk<400){boya(P2('M4,-15A15,15 0 1 0 14,8A13,13 0 0 1 4,-15Z'),'#f6cf6a',{g:0,w:2})}else{for(let i=0;i<8;i++){g.rotate(T/8);cizgi('M0,-14l0,-4',3,'#eaa53f')}boya(elips(0,0,9.5,9.5),'#f9d36b',{g:0,w:2})}g.restore();Y(saatYaz(G.t),102,o,27,INK);
 g.save();g.translate(174,o+2);g.scale(.92,.92);boya(P2('M0,14C-28,-5 -12,-25 0,-10C12,-25 28,-5 0,14Z'),'#e9705c',{d:3,w:2.2});g.restore();Y(Math.round(G.gonul)+'',216,o,27,INK);
 boya(elips(280,o,14,14),'#f9d36b',{d:3,w:2.2});Y('₺',280,o,17,'#9a5a30');sigdir(G.para<1000?tl(G.para):Math.floor(G.para)+'',345,o,27,84,G.harcaSn?'#c9584a':INK,'center');
 const pi=G.goz.flat(),mx=Math.max(0,...pi.map(u=>u.b));
 if(G.gor==='firin')biletler();
 else{const mv=muhtarVar();if(mv)muhtarKutu(o);else sigdir(gunYazi(),424,o,28,mx>=.9?236:440,'#fff6e4','left');
  // Muhtarın kutucuğu varken uyarı biraz daralır ve sağa yanaşır.
  if(mx>=.9){const s=1+.04*Math.sin(G.sn*7),w=mv?160:192;g.save();g.translate(mv?810:776,o);g.scale(s,s);boya(kutu(-w/2,-20,w,40,13),mx>1.32?'#d9604e':'#ffe08a',{g:0,w:2.2});Y(mx>1.32?Dl('Yanıyor!'):yukVar('can')&&mx>=CAN_ESIK?Dl('Yanacak!'):Dl('Pişti, çıkar'),0,0,mv?24:25,mx>1.32?'#fff':INK);g.restore()}}
 ustDugmeler(902,false);
 const[x,,w]=BT.gec,X=x+w/2;serit(x,w,'#e98568');Y(G.gor==='firin'?Dl('Dükkân'):Dl('Fırın'),X+15,o,29,'#fffaf0');
 g.save();g.translate(x+34,o);if(G.gor==='firin')g.rotate(Math.PI);cizgi('M-10,-4L0,6L10,-4',4.6,'#fffaf0');g.restore()}
// Defter ve durdur (oyun dışında ayarlar) düğmeleri
function ustDugmeler(x0,disari){
 BT.defter.splice(0,4,x0,8,66,66);BT.dur.splice(0,4,x0+(disari?78:74),8,66,66);if(!disari)return seritDugme();
 BT.mag.splice(0,4,934,8,172,66);{const[x,y,w,h]=BT.mag;kagit(x,y,w,h-8,16,'#fff3cf');g.save();g.translate(x+34,y+29);magazaIkon();g.restore();Y(Dl('Mağaza'),x+106,y+30,25,INK);if(magazaYeni())nokta(x+w-4,y+6)}
 {const[x,y,w,h]=BT.defter,n=hazirSayi();kagit(x,y,w,h-8,16);g.save();g.translate(x+w/2,y+29);defterIkon();g.restore();if(n){boya(elips(x+w-5,y+7,13,13),'#d9604e',{g:0,w:2});Y(n+'',x+w-5,y+7,18,'#fffaf0')}}
 {const[x,y,w,h]=BT.dur;kagit(x,y,w,h-8,16);g.save();g.translate(x+w/2,y+29);if(disari)disliIkon();else for(const s of[-1,1])boya(kutu(s*8-5,-14,10,28,3),'#8fc0bb',{g:0,w:2.1});g.restore()}}
function seritDugme(){
 const o=US+UH/2,n=hazirSayi(),[a]=BT.defter,[b]=BT.dur;
 serit(a,62);g.save();g.translate(a+32,o);g.scale(.92,.92);defterIkon();g.restore();if(n){boya(elips(a+58,US+3,12,12),'#d9604e',{g:0,w:2});Y(n+'',a+58,US+3,17,'#fffaf0')}
 serit(b,62);for(const s of[-1,1])boya(kutu(b+31+s*7-4.5,o-13,9,26,3),'#8fc0bb',{g:0,w:2})}
function defterIkon(){boya(kutu(-17,-18,34,37,5),'#e98568',{d:3,w:2.2});R(-11,-12,22,11,2,'#fff6e4');kontur(kutu(-11,-12,22,11,2),1.5);cizgi('M-17,9L17,9',1.6);cizgi('M-21,-9l8,0M-21,2l8,0M-21,13l8,0',2.6)}
function disliIkon(o=1){const p=new Path2D(),n=8;for(let i=0;i<n*4;i++){const a=(i-.5)/(n*4)*T,r=(i%4<2?17:12.5)*o,f=i?'lineTo':'moveTo';p[f](Math.cos(a)*r,Math.sin(a)*r)}p.closePath();boya(p,'#8fc0bb',{g:0,w:2.1});boya(elips(0,0,5.4*o,5.4*o),'#fffaf0',{g:0,w:2})}
function dugmeCiz(x,y,w,h){g.globalAlpha=.16;R(x+3,y+9,w,h,18,'#4a1f35');g.globalAlpha=1;const a=kutu(x,y+6,w,h,18),b=kutu(x,y,w,h,18);g.fillStyle='#b9574a';g.fill(a);kontur(a);boya(b,'#e98568',{d:5,i:.5})}
function dugme(s,b=40){const[x,y,w,h]=BT.ana;dugmeCiz(x,y,w,h-6);Y(s,x+w/2,y+h/2-2,b,'#fffaf0')}
