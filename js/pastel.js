// Taş Fırın • malzeme dokuları ve yeni tarifin çizimi.
function tonlama(x,y,w,h,renkler){
  const q=g.createLinearGradient(x,y,x+w,y+h);
  renkler.forEach((r,i)=>q.addColorStop(i/(renkler.length-1),r));return q;
}
function damar(x,y,w,h){
  g.save();g.beginPath();g.rect(x,y,w,h);g.clip();
  for(let i=0;i<Math.ceil(h/3);i++){
    const a=x+sr()*w,b=y+sr()*h,l=25+sr()*w*.38;
    const p=new Path2D();p.moveTo(a-l,b);
    p.bezierCurveTo(a-l*.35,b-4,a-l*.18,b+3,a,b);
    p.quadraticCurveTo(a+l*.21,b-2,a+l,b+sr()*2);
    cizgi(p,.5+sr(),i%2?'#8e493212':'#fff8eb38');
  }
  g.restore();
}
function firinKemeri(){
  const nokta=(a,h)=>[1018+(222+h)*Math.cos(a),318+(164+h)*Math.sin(a)];
  for(let i=0;i<19;i++){
    const a=Math.PI+i*Math.PI/19,b=a+Math.PI/19;
    const p=new Path2D();
    p.moveTo(...nokta(a,-2));p.ellipse(1018,318,220,162,0,a,b);
    p.lineTo(...nokta(b,32));p.ellipse(1018,318,254,196,0,b,a,true);p.closePath();
    boya(p,mix('#f5ddc5','#ffeede',sr()),{d:4,w:2,k:'#a56b58'});
    g.save();g.clip(p);
    const [x,y]=nokta((a+b)/2,15);
    leke(x,y,24,18,'#ae7664',.16);leke(x-4,y-6,18,16,'#fff8ef',.48);
    g.restore();
  }
  for(const x of [764,1240])boya(kutu(x,318,32,26,3),'#f5dfc9',{d:4,w:2});
}
// Taneler ürünün kendi resminde birikir. Her karede yalnızca yeni dökülenler çizilir.
const TANT=new WeakMap();
function tohumlar(u){
  const n=u.sus?.length;if(!n)return;
  // Taneler pişerken yavaşça kavrulur, yanınca kararır.
  const f=Math.round(cl((u.b-.55)*.62)*8)/8,k=7;let t=TANT.get(u);
  if(!t||t.f!==f||n<t.n||t.n&&u.sus[t.n-1]!==t.son){
    const c=t?.c||document.createElement('canvas');c.width=120*k;c.height=90*k;
    const q=c.getContext('2d');q.scale(k,k);q.translate(60,45);t={c,q,f,n:0};TANT.set(u,t);
  }
  if(t.n<n){const a=g,o=olc;g=t.q;olc=3;taneCiz(u.sus.slice(t.n),f);g=a;olc=o;t.n=n;t.son=u.sus[n-1]}
  g.drawImage(t.c,-60,-45,120,90);
}
// Susam damla biçiminde, çörekotu küçük ve köşeli. Boyları birbirinden biraz farklı, bazıları hamura yarı gömülü.
function taneCiz(liste,f){
  for(const z of liste){
    const v=Math.abs(Math.sin(z.d*37.7)),w=Math.abs(Math.sin(z.d*91.3)),C=Math.cos(z.d),Q=Math.sin(z.d),x=z.x,y=z.y-1;
    const a=z.siyah?.98+v*.26:1.18+v*.34,b=(z.siyah?.64:.7)*(.74+w*.34);
    const n=(p,q)=>[x+p*C-q*Q,y+p*Q+q*C],yol=(o,dx,dy)=>{
      const m=(p,q)=>{const r=n(p*o,q*o);return [r[0]+dx,r[1]+dy]};g.beginPath();g.moveTo(...m(a*1.12,0));
      if(z.siyah){for(const [p,q] of [[a*.45,b*.86],[-a*.5,b],[-a,b*.2],[-a*.62,-b*.9],[a*.4,-b]])g.lineTo(...m(p,q))}
      else{g.quadraticCurveTo(...m(a*.35,b*1.25),...m(-a*.45,b));g.quadraticCurveTo(...m(-a*1.35,0),...m(-a*.45,-b));g.quadraticCurveTo(...m(a*.35,-b*1.25),...m(a*1.12,0))}
      g.closePath()};
    g.globalAlpha=.5;yol(1.16,.14,.42);g.fillStyle=z.siyah?'#4b2c22':'#8f5227';g.fill();g.globalAlpha=1;
    const renk=z.siyah?mix('#2f2833','#4c4250',w):mix(mix(z.c,'#d99a4e',f*.8),'#5a3324',cl(f*2-1));
    yol(1,0,0);g.fillStyle=renk;g.fill();
    const [hx,hy]=n(-a*.2,0);E(hx-.12,hy-.16,a*.42,b*.3,z.siyah?'#8d8194':mix(renk,'#fffbe9',.62),z.d);
  }
}
// İz çevresindeki hamurun eğimini bir kez hesapla. Parmağın bastığı yer
// çöker, yanlar kabarır. Kesişimde iki gölgeyi üst üste boyama.
const kabartma=new WeakMap();
function pideKabartma(u){
  const once=kabartma.get(u);
  if(once&&once.son===u.iz.at(-1))return once.tuval;
  const k=3,w=96*k,h=66*k,r=10*k;
  const tuval=document.createElement('canvas');tuval.width=w;tuval.height=h;
  const ctx=tuval.getContext('2d'),boya=ctx.createImageData(w,h);
  const uzak=new Float32Array(w*h).fill(r*r);
  for(const yol of u.iz)for(let j=1;j<yol.length;j++){
    const a=yol[j-1],b=yol[j],x=a[0]*k+w/2,y=a[1]*k+h/2;
    const dx=(b[0]-a[0])*k,dy=(b[1]-a[1])*k,l=dx*dx+dy*dy||1;
    const i0=Math.max(0,Math.floor(x+Math.min(0,dx)-r)),i1=Math.min(w,x+Math.max(0,dx)+r);
    const j0=Math.max(0,Math.floor(y+Math.min(0,dy)-r)),j1=Math.min(h,y+Math.max(0,dy)+r);
    for(let v=j0;v<j1;v++)for(let f=i0;f<i1;f++){
      const X=f-x,Y=v-y,t=cl((X*dx+Y*dy)/l),i=v*w+f;
      uzak[i]=Math.min(uzak[i],(X-dx*t)**2+(Y-dy*t)**2);
    }
  }
  const yuk=new Float32Array(w*h);
  for(let i=0;i<yuk.length;i++)yuk[i]=1-Math.exp(-uzak[i]/(k*k*10.8));
  for(let i=w+1;i<yuk.length-w-1;i++){
    const t=yuk[i],egim=(yuk[i+w]-yuk[i-w])+.44*(yuk[i+1]-yuk[i-1]);
    const isik=egim*1.72-.62*(1-t)**1.45+.11*Math.sin(t*Math.PI);
    boya.data[i*4]=isik<0?135:255;boya.data[i*4+1]=isik<0?66:254;
    boya.data[i*4+2]=isik<0?36:228;boya.data[i*4+3]=Math.min(135,Math.abs(isik)*209);
  }
  ctx.putImageData(boya,0,0);kabartma.set(u,{son:u.iz.at(-1),tuval});
  return tuval;
}

// Tüm izler üç gölge katmanında birlikte çizilir, kesişimlerde kenar kapanmaz.
function oluklar(u,yol,renk,kenar){
  const canli=d?.ne==='tirnak'&&G.tez===u?d.yol:null;
  const detay=olc>1.4;
  if(detay&&u.iz.length){
    g.save();g.clip(yol);g.drawImage(pideKabartma(u),-48,-33,96,66);g.restore();
  }
  const izler=detay?(canli?[canli]:[]):u.iz;
  if(!izler.length)return;
  const p=new Path2D();
  for(const pts of izler){
    if(pts.length<2)continue;
    p.moveTo(...pts[0]);
    for(let j=1;j<pts.length-1;j++){
      const a=pts[j],b=pts[j+1];
      p.quadraticCurveTo(a[0],a[1],(a[0]+b[0])/2,(a[1]+b[1])/2);
    }
    p.lineTo(...pts[pts.length-1]);
  }
  g.save();g.clip(yol);
  g.lineJoin=g.lineCap='round';
  const kat=(dy,w,c)=>{g.save();g.translate(0,dy);g.strokeStyle=c;g.lineWidth=w;g.stroke(p);g.restore()};
  const isik=mix(renk,'#fff8df',cl(.77-u.b*.22,.1,.8));
  const golge=mix(kenar,'#833e2c',.16);
  if(detay){
    kat(.85,8.5,'#fff6d561');kat(-.58,7.1,'#b56e3e36');
    kat(-.8,5.5,'#91482340');kat(-.95,3.6,'#963f1a4d');
  }else{
  kat(1.55,6.2,isik);
  kat(-.55,5.85,mix(renk,kenar,.56));
  kat(-.6,3.9,golge);
  kat(.48,2.65,mix(renk,kenar,.45));
  }
  if(canli){
    const [x,y]=canli.at(-1);
    const bas=g.createRadialGradient(x,y,0,x,y,13);
    bas.addColorStop(0,'#84422870');bas.addColorStop(.55,'#a9683b37');
    bas.addColorStop(.83,'#fffcde9a');bas.addColorStop(1,'#fff9d900');
    E(x,y,13,13,bas);
  }
  g.restore();
}
function pide(u){
  const b=u.b,kenar=ramp(KK,b),renk=ramp(KS,b);
  g.save();
  const dis=elips(0,0,55,38),icYol=elips(0,-1,45,29.5);
  boya(dis,renk,{d:4,k:'#a46542',a:.27});
  g.fillStyle=tonlama(0,-38,0,78,['#fffdea80','#ffffff03','#81383238']);g.fill(dis);
  g.lineWidth=1.8;g.strokeStyle='#fff4d590';g.stroke(elips(0,-1,51,34.8));
  const q=g.createRadialGradient(-5,-10,4,0,0,46);
  q.addColorStop(0,mix(renk,'#fff8e2',cl(.38-b*.25)));
  q.addColorStop(.78,renk);q.addColorStop(1,mix(renk,kenar,.37));
  g.fillStyle=q;g.fill(icYol);
  g.save();g.globalAlpha=.14;g.fillStyle=doku('#fff7e4');g.fill(dis);g.restore();
  oluklar(u,icYol,renk,kenar);
  g.lineWidth=olc>1?1.36:2;g.strokeStyle=mix(renk,kenar,.68);g.stroke(icYol);
  g.lineWidth=.85;g.strokeStyle='#fff9e3bb';g.stroke(elips(0,-1,46.6,31));
  cizikler(u,kenar);if(u.yum?.length){yumurtaCiz(u,dis);kontur(dis)}
  tohumlar(u);g.restore();
}
// Tezgâh bir kez boyanır. Yalnızca seçim, ürün ve el hareketi her karede güncellenir.
function bez(x,y,w,h,r){
  const p=kutu(x,y,w,h,r);boya(p,'#fff6e4',{d:6,w:1.9});
  g.save();g.clip(p);for(const q of [10,17,w-20,w-13])R(x+q,y,3.5,h,0,'#a3cfca');g.restore();kontur(p,1.9);
}
// Defterde henüz açılmamış ürünün kilidi.
function kilit(x,y,o=1){
  g.save();g.translate(x,y);g.scale(o,o);olc=o;
  cizgi('M-10,-2L-10,-12Q-10,-23 0,-23Q10,-23 10,-12L10,-2',8);cizgi('M-10,-2L-10,-12Q-10,-23 0,-23Q10,-23 10,-12L10,-2',4,'#c3ccc8');
  boya(kutu(-17,-5,34,27,6),'#f6cf6a',{d:4,w:2.2});E(0,6,3.4,3.4,INK);R(-1.6,6,3.2,9,1.5,INK);g.restore();olc=1;
}
// Günü gelen ama alınmamış ürünün yeri: kesik çizgili boş yer, soluk resmi ve fiyat etiketi.
function bekleyenYer(b,tur){
  const {x,y,w,h}=b,X=x+w/2,p=kutu(x+3,y+3,w-6,h-6,14),k=KASALAR.includes(b);
  g.fillStyle='#fff3d24d';g.fill(p);g.setLineDash([9,8]);kontur(p,2.2,'#8a5243');g.setLineDash([]);
  g.save();g.beginPath();g.rect(x+6,y+6,w-12,h-38);g.clip();g.globalAlpha=.6;kalemCiz(satilan(tur),X,y+(h-30)/2+2,k?Math.min(.78,(h-40)/86):.6);g.restore();
  boya(kutu(X-41,y+h-35,82,29,9),'#f6cf6a',{g:0,w:2});Y(KALEM[satilan(tur)].bedel+' ₺',X,y+h-20,21,INK);
}
function tezgahCiz(){
  // açma tahtası
  const {sol:x,w,ust,h}=TH;
  R(x+4,ust+7,w,h,24,'#59372c33');
  const p=kutu(x,ust,w,h,24);
  boya(p,'#f9dfbd',{k:'#b2694c',d:8});
  g.save();g.clip(p);damar(x,ust,w,h);
  kontur(kutu(x+9,ust+9,w-18,h-18,17),1.5,'#d09a6a83');
  leke(TH.x,TH.y,w*.4,h*.4,'#fffdf5',.55);leke(TH.x-76,TH.y+14,w*.21,h*.28,'#fff9df',.4);
  for(let j=0;j<240;j++){const a=T*sr(),r=Math.sqrt(sr());E(TH.x+w*.4*r*Math.cos(a),TH.y+h*.38*r*Math.sin(a),.4+sr(),.4+sr(),'#fffdf692')}
  g.restore();
  // Kutusu olmayanın yeri düz tezgâhtır. Kutular açıldıkça gelir.
  KASALAR.imza=tezgahImza();
  for(const b of KASALAR.concat(ALETLER)){
    const t=b.tip||b.tur,yol=YENI.some(q=>q.tur===t);
    if(yeri(t)===1&&!yol)kutuCiz(b);else if(yeri(t)===2)bekleyenYer(b,t);
  }
}
const kutuCiz=b=>b.tip?kasaCiz(b):kapCiz(b);
// hamur kasası
function kasaCiz(a){
  const {x,y,w,h,tip}=a,X=x+w/2,ic=h-44,Y0=y+35+ic/2,o=Math.min(ic/84,(w-38)/112);
  R(x+4,y+6,w,h,15,'#643e3530');
  boya(kutu(x,y,w,h,15),'#cf9a73',{d:6});
  for(const s of [-1,1])boya(kutu(X+s*(w/2-5)-3,y+h/2-16,6,32,3),'#9a6048',{g:0,w:1.5});
  bez(x+10,y+10,w-20,h-20,9);
  // Her kasada tek örnek hamur durur.
  if(tip==='somun')urun(HAMUR,X,Y0,o*1.05,.92);
  else if(tip==='simit'){
    const l=Math.min(150,w-42),k=Math.min(32,ic*.56),n=Math.round((l-26)/21),a=(l-26)/n;
    R(X-l/2+2,Y0-k/2+5,l,k,k/2,'#4a1f352e');
    boya(kutu(X-l/2,Y0-k/2,l,k,k/2),'#faecd6',{d:5,k:'#ac7451',w:2.3});
    for(let q=0;q<n;q++)cizgi('M'+(X-l/2+13+a*(q+.5)-5)+','+(Y0+k*.26)+'q6,-3 9,'+(-k*.54),1.5,'#bc9071');
  }else if(tip==='acma')urun({tip:'acma',p:.5,b:0,sus:[]},X,Y0,Math.min((w-46)/112,ic/34),1);
  else if(tip==='pogaca')urun({tip:'pogaca',p:1,b:0,sus:[]},X,Y0,o*1.15,1);
  else urun(HAMPIDE,X,Y0,o*.98,1);
  etiket(AYAR.urun[tip].baslik,X,y+19);
}
// malzeme kabı
function kapCiz(b){
  const {x,y,w,h,tur}=b,X=x+w/2,siyah=tur==='corek';
  R(x+4,y+6,w,h,14,'#6f353226');
  boya(kutu(x,y,w,h,14),'#c5d2cf',{d:5});
  const ic=kutu(x+8,y+8,w-16,h-16,9);
  boya(ic,{susam:'#ebc887',corek:'#665763',yumurta:'#f6b93f',jilet:'#f4e6d2',peynir:'#d5e6e6',kiyma:'#e9c3ab'}[tur],{d:6,w:1.9});
  g.save();g.clip(ic);
  if(tur==='peynir'){
    sd=41;R(x+8,y+8,w-16,10,0,'#b9d0d0');
    for(let j=0;j<7;j++)for(let i=0;i<8;i++)peynirParca(x+10+i*(w-20)/7+(j%2?5:-2)+sr()*4,y+17+j*(h-46)/6+sr()*4,sr()*T,(i+j*3)%4,1.75+sr()*.4);
  }else if(tur==='kiyma'){
    sd=53;R(x+8,y+8,w-16,10,0,'#c98f78');
    for(let j=0;j<7;j++)for(let i=0;i<8;i++)kiymaParca(x+10+i*(w-20)/7+(j%2?5:-2)+sr()*4,y+16+j*(h-46)/6+sr()*4,sr()*T,(i*3+j)%6,1.7+sr()*.4);
  }else if(tur==='yumurta'){
    leke(x+w*.3,y+h*.3,w*.3,h*.16,'#ffe9a6',.5);leke(x+w*.75,y+h*.55,w*.3,h*.2,'#dd8a24',.35);
    for(const [a,b2,r] of [[.2,.28,.8],[.42,.52,1.1],[.72,.3,.9]])cizgi(`M${x+w*a},${y+h*b2}q${13*r},${-9*r} ${25*r},0t${21*r},${3*r}`,2.6,'#ffe08f');
    for(const [a,b2,r] of [[.17,.55,3.4],[.23,.5,2],[.86,.24,2.8],[.62,.62,2.2]])E(x+w*a,y+h*b2,r,r,'#fff0b8');
  }else if(tur!=='jilet'){
    sd=tur==='susam'?67:29;
    for(let i=0;i<w*h*.105;i++){
      const a=sr()*T,x1=x+7+sr()*(w-14),y1=y+7+sr()*(h-14),r=2.7+sr()*1.1,k=1.45+sr()*.45;
      E(x1+.4,y1+.7,r+.4,k+.4,siyah?'#231e28':'#b6804c',a);
      E(x1,y1,r,k,siyah?pick2(['#362f3a','#4b414e','#312c35']):pick2(['#ffe9b9','#fff1cd','#f5d8a5']),a);
      cizgi('M'+x1+','+y1+'l'+(Math.cos(a)*r*.76)+','+(Math.sin(a)*r*.76),.6,siyah?'#ffffff42':'#fffcdfb5');
    }
  }
  g.restore();kontur(ic,1.9);
  kagit(x+3,y+h-29,w-6,29,9,'#fff8ed');Y(b.ad,X,y+h-14.5,18,INK);
}
/* Yeni gelen kutu, oyuncu fırına ilk baktığında yukarıdan inip yerine oturur. Sonra arka plana katılır. */
const KONMA=.42;
function yeniKutular(){
  if(!YENI.length)return;
  if(az){YENI=[];delete bg.firin;serBg('firin');return}
  if(G.panel&&!YENI[0].c)return; // defter kapanınca iner
  const n=G.sn;let i=0,kalan=false;
  for(const q of YENI){
    const b=KASALAR.concat(ALETLER).find(k=>(k.tip||k.tur)===q.tur);if(!b)continue;
    if(!q.c){
      // Kutu bir kez kendi tuvaline çizilir, inerken her karede yeniden boyanmaz.
      const k=S*dpr,c=document.createElement('canvas'),o=g;c.width=Math.ceil((b.w+24)*k);c.height=Math.ceil((b.h+24)*k);
      g=c.getContext('2d');g.scale(k,k);g.translate(12-b.x,12-b.y);sd=7;olc=1;kutuCiz(b);aletUstu(b);g=o;q.c=c;q.t0=n+.28+i*.16;
    }
    i++;const t=cl((n-q.t0)/KONMA);if(t<1)kalan=true;if(!t)continue;
    if(t>=.6&&!q.indi){q.indi=1;Ses.cal('tahta',.08);Titre.cal('tahta');toz(b.x+b.w/2,b.y+b.h-8,7,'#fff6e0')}
    // İlk yarıda iner, sonra hafifçe esneyip durur.
    const a=cl(t/.6),e=t<.6?0:Math.sin((t-.6)/.4*Math.PI)*.045;
    g.save();g.globalAlpha=cl(a*2.2);g.translate(b.x+b.w/2,b.y+b.h-(1-a*a)*(b.tip?42:18));g.scale(1+e,1-e);
    g.drawImage(q.c,-b.w/2-12,-b.h-12,b.w+24,b.h+24);g.restore();
  }
  if(!kalan){YENI=[];delete bg.firin}
}
/* ---- eldeki aletler ---- */
function firca(x,y,a=.62,o=1){
  g.save();g.translate(x,y);g.rotate(a);g.scale(o,o);olc=o;
  boya(P2('M-5,-38C-7,-70 -9,-92 -5,-112Q0,-120 5,-112C9,-92 7,-70 5,-38Z'),'#e98568',{d:4,w:2.2});E(0,-108,2.3,2.3,INK);
  boya(P2('M-14,-22C-17,-8 -13,3 -7,5L-3,1L1,7L5,2L9,5C14,2 17,-8 14,-22Z'),'#f3dcb4',{d:4,w:2.1});
  cizgi('M-7,-19L-8,-4M-1,-19L-1,-2M6,-19L7,-4',1.2,'#b98a62');
  g.globalAlpha=.85;g.fillStyle='#f6b93f';g.fill(P2('M-14,-9C-14,1 -11,4 -7,5L-3,1L1,7L5,2L9,5C13,3 14,-3 14,-9Q0,-4 -14,-9Z'));g.globalAlpha=1;
  boya(kutu(-15,-40,30,20,4),'#c3ccc8',{d:4,w:2.2});g.restore();olc=1;
}
function jilet(x,y,a=-.7,o=1){
  g.save();g.translate(x,y);g.rotate(a);g.scale(o,o);olc=o;
  boya(P2('M-3,-2Q8,-12 34,-9L34,8L6,8Z'),'#dfe9e6',{d:3,w:2.1});boya(kutu(28,-10,70,19,8),'#d97869',{d:4,w:2.2});E(86,-.5,3,3,INK);g.restore();olc=1;
}
function kepce(x,y,tur){
  const siyah=tur==='corek';
  g.save();g.translate(x+6,y-44);g.rotate(-.35);
  boya(kutu(16,-6,62,12,6),'#dda878',{d:3,w:2.1});boya(elips(0,0,25,17),'#eec58c',{d:4,w:2.2});
  const p=elips(0,-2,18,11);g.fillStyle=siyah?'#4b414e':tur==='peynir'?'#efe6cf':tur==='kiyma'?'#a9583f':'#f1d59b';g.fill(p);kontur(p,1.6);
  if(tur==='peynir'||tur==='kiyma'){const parca=tur==='kiyma'?kiymaParca:peynirParca;for(const [a,b,v] of [[-9,-4,0],[8,-5,1],[0,-9,2],[-3,1,3],[9,2,0],[-11,2,1],[2,-3,2]])parca(a,b,v+a,v,1.7);g.restore();return}
  for(let i=0;i<46;i++){const a=i*2.4,r=Math.sqrt(i/46);E(Math.cos(a)*r*15.5,-2+Math.sin(a)*r*8.6,2,1.1,siyah?(i%2?'#2f2833':'#6b5e70'):(i%2?'#fff1cd':'#e2b56f'),a)}g.restore();
}
function eldeki(){
  if(d?.ne!=='alet'||Math.hypot(d.x-d.bx,d.y-d.by)<6&&d.kaptan)return;
  if(d.alet==='yumurta')firca(d.x,d.y);else if(d.alet==='jilet')jilet(d.x,d.y);else kepce(d.x,d.y,d.alet);
}
/* Sürülen yumurta kendi tuvalinde birikir: üst üste binen fırça izleri koyulaşmaz, eski izler yeniden çizilmez. */
const YUMT=new WeakMap();
function yumurtaTuval(u){
  const k=3;let t=YUMT.get(u);
  if(!t||u.yum.length<t.iz.length||t.iz.some((y,i)=>u.yum[i]!==y)){
    const c=document.createElement('canvas');c.width=120*k;c.height=90*k;const q=c.getContext('2d');q.scale(k,k);q.translate(60,45);q.lineCap=q.lineJoin='round';t={c,q,iz:[],n:[]};YUMT.set(u,t);
  }
  const q=t.q;
  u.yum.forEach((y,i)=>{
    let n=t.n[i]||0;if(n===y.length)return;
    for(let j=n;j<y.length;j++){
      const a=y[Math.max(0,j-1)],b=y[j],l=Math.hypot(b[0]-a[0],b[1]-a[1])||1,nx=-(b[1]-a[1])/l,ny=(b[0]-a[0])/l;
      const cek=(d,w,c)=>{q.strokeStyle=c;q.lineWidth=w;q.beginPath();q.moveTo(a[0]+nx*d,a[1]+ny*d);q.lineTo(b[0]+nx*d+.01,b[1]+ny*d);q.stroke()};
      cek(0,FIRCA*2,'#f5b43a');if(j)for(const [d,w,c] of [[-5.4,1.3,'#ffd77e'],[-2.6,.9,'#e0962a'],[.4,1.5,'#ffe09a'],[3.2,.9,'#e0962a'],[5.8,1.1,'#ffd77e']])cek(d,w,c);
    }
    t.iz[i]=y;t.n[i]=y.length;
  });
  return t.c;
}
const PARLAK={pogaca:'M-41,-16Q-28,-29 -5,-30.5M5,-30.6L12,-30',acma:'M-29,-18q3,-6 8,-9M-9,-31q5,-2 9,-1',pide:'M-40,-19Q-24,-32 -2,-34.5M8,-34.5L15,-33.6',somun:'M-42,-11Q-30,-20 -10,-21.5M0,-21.6L8,-21.4',simit:'M-28,-18Q-20,-29 -6,-32.5'};
function yumurtaCiz(u,yol,kural='nonzero'){
  if(!u.yum?.length)return;
  const c=yumurtaTuval(u),b=cl((u.b-.35)/.5),A=g.globalAlpha;
  g.save();g.clip(yol,kural);
  g.globalAlpha=A*.66*(1-b*.75);g.drawImage(c,-60,-45,120,90);
  if(b>0){g.globalCompositeOperation='multiply';g.globalAlpha=A*.62*b*cl(2.1-u.b);g.drawImage(c,-60,-45,120,90);g.globalCompositeOperation='source-over'}
  g.restore();
  if(u.yum.reduce((n,y)=>n+y.length,0)>18){g.save();g.globalAlpha=A*.75;g.strokeStyle='#fffbe6';g.lineCap='round';g.lineWidth=2.3;g.stroke(P2(PARLAK[u.tip]));g.restore()}
}
const HAMPIDE={tip:'pide',b:0,p:1,iz:ornekIzler(),sus:[]};
// Fırça ile jilet kabın kenarından taşar, kap etiketi üstlerinde kalır.
function aletUstu(b){
  if(b.tur==='yumurta')firca(b.x+b.w*.36,b.y+b.h*.52,1.2,.62);else if(b.tur==='jilet')jilet(b.x+b.w*.2,b.y+b.h*.44,-.22,.82);else return;
  const p=kutu(b.x+3,b.y+b.h-29,b.w-6,29,9);g.fillStyle='#fff8ed';g.fill(p);kontur(p);Y(b.ad,b.x+b.w/2,b.y+b.h-14.5,18,INK);
}
function malzeme(){
  const al=d?.ne==='alet'&&Math.hypot(d.x-d.bx,d.y-d.by)>=6?d.alet:null;
  for(const b of ALETLER)if(al!==b.tur&&acikMi(b.tur)&&!YENI.some(q=>q.tur===b.tur))aletUstu(b);
  const a=ALETLER.find(b=>b.tur===(al||G.alet));
  if(a){
    const p=kutu(a.x-3,a.y-3,a.w+6,a.h+6,17);
    kontur(p,6.5,'#fff6c6');kontur(p,3,'#33695f');
    const x=a.x+a.w-15,y=a.y+15;
    boya(elips(x,y,14,14),'#478e83',{d:2,w:1.8});
    cizgi('M'+(x-7)+','+y+'l5,5 9,-11',3.6,'#fffdf2');
  }
}
/* Tahtanın üstündeki yazı yalnızca öneridir; hiçbir adım zorunlu değil. */
function yonerge(u){
  if(!u)return 'Soldan hamur al';
  if(u.oto)return '';
  if(u.tip==='kir'&&u.p<1)return !peynirOlur(u)?'Kenarları ortada buluştur':u.pey.length>=6?'Yetince kenarından ortaya çek ya da Katla\'ya bas':'Kıymayı hamurun üstünde gezdir';
  if(u.p<1)return u.tip==='somun'?'Parmağınla sağa sola yuvarla':u.tip==='pogaca'?(!peynirOlur(u)?'Aşağı çek, peynirin üstüne katla':u.pey.length>=6?'Yetince üstten aşağı çek ya da Katla\'ya bas':(d?.alet||G.alet)==='peynir'?'Hamurun üstünde gezdir':'Peyniri kutudan hamura sürükle'):u.tip==='acma'?(u.p<BURMA?'Ucundan tut, yukarı aşağı burarak çevir':'Uçları çekip birleştir'):'Parmağını daire çizerek gezdir';
  if(u.bitti)return 'Hamuru tut, küreğe sürükle';
  const al=d?.ne==='alet'?d.alet:G.alet;
  if(al==='susam'||al==='corek')return 'Hamurun üstünde gezdir, serp';
  if(al==='yumurta')return 'Fırçayı hamurun üstünde gezdir';
  if(al==='jilet')return !cizilir(u)?'Buna çizik atılmaz':'Hamurun üstünden kaydır, çizik at';
  if(u.tip==='pide'&&!u.iz.length)return 'Parmağını çapraz kaydır, tırnak at';
  if(u.tip==='kir'&&!u.ciz.length)return 'Jileti üstünden kaydır, çizik at';
  if(u.tip==='somun'&&!u.ciz.length)return 'Jileti hamura sürükle, çizik at';
  if(u.tip==='simit'&&!u.sus.length&&acikMi('susam'))return 'Susamı hamura sürükle';
  if((u.tip==='acma'||katlanir(u))&&!u.yum.length&&acikMi('yumurta'))return 'Fırçayla yumurta sür';
  return 'İşin bitince Bitti\'ye bas';
}
function islemPaneli(u){
  const [gx,gy,gw,gh]=GERI,aktif=u?.gecmis.length,m=gx+gw/2;
  Y(yonerge(u),TH.x,TH.ust+28,24,u?INK:'#8a5a48');
  g.save();if(!aktif)g.globalAlpha=.55;
  else boya(kutu(gx,gy+5,gw,gh-5,16),'#c9a88c',{g:0});
  boya(kutu(gx,gy,gw,gh-5,16),'#fff6e7',{d:5,w:2.2});
  g.save();g.translate(gx+26,gy+gh/2-2);cizgi('M9,11C19,-2 5,-13 -9,-6M-1,-15L-11,-6L-1,3',3.4,'#754547');g.restore();
  Y('Geri al',gx+81,gy+gh/2-2,22,INK);g.restore();
  if(u&&u.p<1&&!katlanir(u))cubuk(TH.x-100,TH.ust+TH.h-30,200,14,u.p,'#6fb3a6');
  if(u&&u.p>=1&&d?.ne!=='mal'){
    const [x,y,w,h]=BITTI,X=x+w/2,Y0=y+h/2-2;
    boya(kutu(x,y+5,w,h-5,17),u.bitti?'#c9a88c':'#507f78',{g:0});
    boya(kutu(x,y,w,h-5,17),u.bitti?'#fff6e7':'#9bd4be',{d:5,w:2.4});
    if(u.bitti)Y('Düzenle',X,Y0,23,INK);
    else{cizgi(`M${X-44},${Y0}l7,8 12,-15`,4.6,'#2f6f66');Y('Bitti',X+14,Y0+1,27,INK)}
  }
  // Poğaçada peynir, kır pidesinde kıyma konunca aynı yerde Katla düğmesi çıkar.
  if(katlaVar(u)&&d?.ne!=='mal'&&d?.ne!=='sekil'){
    const [x,y,w,h]=BITTI,X=x+w/2,Y0=y+h/2-2;
    boya(kutu(x,y+5,w,h-5,17),'#b9574a',{g:0});boya(kutu(x,y,w,h-5,17),'#e98568',{d:5,w:2.4});
    cizgi(`M${X-49},${Y0+6}C${X-47},${Y0-12} ${X-29},${Y0-12} ${X-28},${Y0+4}M${X-35},${Y0-1}l7,7 7,-7`,4,'#fffaf0');Y('Katla',X+21,Y0+1,26,'#fffaf0');
  }
  // Bitti denince hamurdan küreğe doğru oklar akar.
  if(u?.bitti&&!d){const t=G.sn*2.6;for(let i=0;i<3;i++){g.save();g.globalAlpha=.3+.7*Math.max(0,Math.sin(t-i*.8));cizgi(`M${SAG-64+i*19},${TH.y-15}l12,15 -12,15`,7.5,INK);cizgi(`M${SAG-64+i*19},${TH.y-15}l12,15 -12,15`,4.4,'#f3a06f');g.restore()}}
}
// Küreğin çevresindeki parlama: hamurun bırakılacağı yer.
function hedefKurek(){
  if(G.kurek.t>.05||!(G.tez?.bitti&&!d||d?.ne==='mal'&&d.kay==='tez'))return;
  const p=kurekP(G.kurek),s=.5+.5*Math.sin(G.sn*5);g.save();g.translate(p.x,p.y);g.globalAlpha=.55+.4*s;kontur(KY,7+3*s,'#ffe08a');g.restore();
}
/* Siparişler sabit iki yuvada durur; müşteri gidince diğerleri yer değiştirmez. */
const BG=222,biletX=i=>416+i*(BG+10);
function bilet(m,i){
  const x=biletX(i),w=BG,oran=m.kal/m.sab;
  serit(x,w,m.fakir?'#ffe4d6':'#fffaf4');
  if(oran<.25)kontur(kutu(x,US,w,UH,14),4,'#d9604e');
  if(m.soru)Y('Soru soruyor',x+w/2,30,25,'#c9584a');
  else if(m.istek||m.fakir){
    urun(ornekUrun(m,m.s[0]),x+35,30,.42*URUN_OLCU[m.s[0]],1,false);
    const satir=m.fakir?['Askıdan']:m.istek.ad.split(' ');
    satir.forEach((s,j)=>Y(s,x+70,31-(satir.length-1)*9+j*18,satir.length>1?20:24,INK,'left'));
  }else m.s.forEach((t,j)=>urun(ORN[t],x+w/2+(j-(m.s.length-1)/2)*52,30,.42*URUN_OLCU[t],1,false));
  cubuk(x+14,53,w-28,7,oran);
}
function biletler(){
  for(let i=0;i<2;i++){
    const m=G.must.find(q=>q.yer===i&&!q.cik);
    if(m)bilet(m,i);
    else{g.setLineDash([9,8]);kontur(kutu(biletX(i)+1,US+1,BG-2,UH-2,13),1.6,'#d8ece670');g.setLineDash([])}
  }
}
