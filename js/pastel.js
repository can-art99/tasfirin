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
function tohumlar(u){
  const f=cl((u.b-1.25)*1.6);
  for(const z of u.sus){
    const x=Math.cos(z.a)*z.r,y=Math.sin(z.a)*z.r-1;
    const a=z.siyah?1.96:2.18,b=z.siyah?1.24:1.34;
    E(x+.25,y+.6,a+.38,b+.34,z.siyah?'#5a4136':'#ac6d40',z.d);
    E(x,y,a,b,z.siyah?'#362d3c':f?mix(z.c,'#7d4d38',f):z.c,z.d);
    if(olc>1)E(x-.35,y-.4,a*.55,.32,z.siyah?'#897985':'#fff6db',z.d);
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
  tohumlar(u);g.restore();
}
// Tezgâh bir kez boyanır. Yalnızca seçim, ürün ve el hareketi her karede güncellenir.
function bez(x,y,w,h,r){
  const p=kutu(x,y,w,h,r);boya(p,'#fff6e4',{d:6,w:1.9});
  g.save();g.clip(p);for(const q of [10,17,w-20,w-13])R(x+q,y,3.5,h,0,'#a3cfca');g.restore();kontur(p,1.9);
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
  // hamur kasaları
  for(const a of KASALAR){
    const {x,y,w,h,tip}=a,X=x+w/2,Y0=y+43+(h-55)/2,o=Math.min((h-58)/100,(w-48)/128);
    R(x+4,y+6,w,h,15,'#643e3530');
    boya(kutu(x,y,w,h,15),'#cf9a73',{d:6});
    for(const s of [-1,1])boya(kutu(X+s*(w/2-5)-3,y+h/2-16,6,32,3),'#9a6048',{g:0,w:1.5});
    bez(x+10,y+10,w-20,h-20,9);
    if(tip==='somun')for(const [i,j] of [[-1,-.5],[1,-.5],[-1,.5],[1,.5]])urun(HAMUR,X+i*w*.19,Y0+j*Math.min(h-58,o*112)*.49,o*.6,.92);
    else if(tip==='simit')for(const i of [-1,0,1]){
      const y1=Y0+i*(h-58)*.31,l=w-62,k=(h-58)*.245;
      R(X-l/2+2,y1-k/2+4,l,k,k/2,'#4a1f352e');
      boya(kutu(X-l/2,y1-k/2,l,k,k/2),'#faecd6',{d:4,k:'#ac7451',w:2.1});
      for(let q=X-l/2+14;q<X+l/2-10;q+=18)cizgi('M'+q+','+(y1+k*.28)+'q5,-3 7,'+(-k*.6),1.2,'#bc9071');
    }else urun(HAMPIDE,X,Y0,o*1.08,.98);
    etiket({pide:'Pide',somun:'Ekmek',simit:'Simit'}[tip],X,y+23);
  }
  // malzeme kapları
  for(const b of [...KASELER,JILET]){
    const {x,y,w,h,tur}=b,X=x+w/2,siyah=tur==='corek';
    R(x+4,y+6,w,h,14,'#6f353226');
    boya(kutu(x,y,w,h,14),'#c5d2cf',{d:5});
    const ic=kutu(x+8,y+8,w-16,h-16,9);
    boya(ic,tur?(siyah?'#665763':'#ebc887'):'#f4e6d2',{d:6,w:1.9});
    if(tur){
      g.save();g.clip(ic);sd=tur==='susam'?67:29;
      for(let i=0;i<w*h*.045;i++){
        const a=sr()*T,x1=x+7+sr()*(w-14),y1=y+7+sr()*(h-14),r=3.9+sr()*2.15,k=2+sr()*.72;
        E(x1+.5,y1+.8,r+.5,k+.5,siyah?'#231e28':'#b6804c',a);
        E(x1,y1,r,k,siyah?pick2(['#362f3a','#4b414e','#312c35']):pick2(['#ffe9b9','#fff1cd','#f5d8a5']),a);
        cizgi('M'+x1+','+y1+'l'+(Math.cos(a)*r*.76)+','+(Math.sin(a)*r*.76),.86,siyah?'#ffffff42':'#fffcdfb5');
      }
      g.restore();kontur(ic,1.9);
    }else{
      g.save();g.translate(X+1,y+(h-24)/2+3);g.rotate(-.42);g.scale(.78,.78);olc=.78;yerGolge(3,7,50,9);
      boya(P2('M14,-10L50,-8Q56,0 48,8L14,9Z'),'#d6e4e3',{d:3,w:2.1});
      boya(kutu(-52,-10,70,19,8),'#d97869',{d:4,w:2.2});E(-40,-.5,3,3,INK);g.restore();olc=1;
    }
    kagit(x+5,y+h-30,w-10,30,9,'#fff8ed');Y(b.ad||'Jilet',X,y+h-15,20,INK);
  }
  // pişenler sepeti
  const {x:rx,y:ry,w:rw,h:rh}=RAF;
  R(rx+4,ry+6,rw,rh,20,'#6f353226');
  boya(kutu(rx,ry,rw,rh,20),'#dfad82',{d:5});
  for(let a=rx+20;a<rx+rw-14;a+=13)cizgi(`M${a},${ry+2}q-4,4 0,8M${a},${ry+rh-10}q-4,4 0,8`,1.6,'#9d6a4d');
  bez(rx+10,ry+11,rw-20,rh-22,12);
}
const HAMPIDE={tip:'pide',b:0,p:1,iz:ornekIzler(),sus:[]};
function rafCiz(){
  const n=G.raf.length,X=RAF.x+RAF.w/2,Y0=RAF.y+RAF.h/2;
  if(!n){if(!G.yazi.some(a=>a.x===X))Y('Pişenler',X,Y0,24,'#a0705a');return}
  const satir=Math.ceil(n/3),o=Math.min(.56,(RAF.w-30)/345);
  G.raf.forEach((u,i)=>urun(u,rafX(i),Y0+(Math.floor(i/3)-(satir-1)/2)*(RAF.h-34)/satir,o,Math.min(.98,(RAF.h-16)/(satir*o*80))));
}
function malzeme(u){
  const a=u?.as==='serp'?KASELER.find(b=>b.tur===u.serpme):u?.as==='cizik'?JILET:null;
  if(a){
    const p=kutu(a.x-3,a.y-3,a.w+6,a.h+6,17);
    kontur(p,6.5,'#fff6c6');kontur(p,3,'#33695f');
    const x=a.x+a.w-15,y=a.y+15;
    boya(elips(x,y,14,14),'#478e83',{d:2,w:1.8});
    cizgi('M'+(x-7)+','+y+'l5,5 9,-11',3.6,'#fffdf2');
  }
}
/* Tezgâhın her adımında aynı yer: üstte ne yapılacağı, altta geri al ve sonraki adım. */
function yonerge(u){
  const miktar=u.adet.susam+u.adet.corek;
  if(u.as==='sekil')return u.tip==='somun'?'Parmağınla sağa sola yuvarla':'Parmağını daire çizerek gezdir';
  if(u.as==='cizik')return 'Hamura üç çizik at';
  if(u.as==='hazir')return 'Hazır, küreğe al';
  if(u.as==='tirnak'){
    const iki=new Set(u.iz.map(z=>Math.sign((z.at(-1)[1]-z[0][1])*(z.at(-1)[0]-z[0][0])))).size>1;
    return !u.iz.length?'Parmağını çapraz kaydır':iki?'Tırnak at veya serpmeye geç':'Şimdi ters yönde kaydır';
  }
  return miktar?KASELER.filter(b=>u.adet[b.tur]).map(b=>u.adet[b.tur]+' '+b.ad.toLocaleLowerCase('tr')).join(' · '):'Üstten seç, hamura serp';
}
function islemPaneli(u){
  const [gx,gy,gw,gh]=GERI,[x,y,w,h]=ISLEM,m=y+(h-6)/2;
  if(u)Y(yonerge(u),TH.x,TH.ust+30,24,INK);
  const tirnak=u?.as==='tirnak',miktar=u?u.adet.susam+u.adet.corek:0;
  const aktif=u&&(tirnak?u.iz.length:u.as==='serp'?u.gecmis.length||u.tip==='pide':u.tip==='somun'&&u.ciz.length);
  g.save();if(!aktif)g.globalAlpha=.55;
  if(aktif)boya(kutu(gx,gy+5,gw,gh-6,16),'#c9a88c',{g:0});
  boya(kutu(gx,gy,gw,gh-6,16),'#fff6e7',{d:5,w:2.2});
  cizgi('M'+(gx+32)+','+(gy+37)+'q10,-19 -18,-13m7,-8l-8,8 10,6',3,'#754547');
  Y(u?.as==='serp'&&!u.gecmis.length&&u.tip==='pide'?'Tırnak':'Geri al',gx+90,gy+29,23,INK);g.restore();
  if(u&&(tirnak||u.as==='serp'||u.as==='hazir')){
    boya(kutu(x,y+5,w,h-6,17),tirnak?'#bd835c':'#507f78',{g:0});
    boya(kutu(x,y,w,h-6,17),tirnak?'#ffe1ab':'#9bd4be',{d:5,w:2.4});
    Y(tirnak?'Serpmeye geç':u.as==='serp'&&!miktar?'Sade bırak':'Küreğe al',x+w/2-12,m+1,28,INK);
    cizgi('M'+(x+w-38)+','+(m-8)+'l9,8 -9,8',3.6);
    return;
  }
  // Henüz basılacak bir şey yokken aynı yer ilerlemeyi gösterir.
  g.save();g.globalAlpha=.62;R(x,y,w,h-6,17,'#fff3dc');g.restore();kontur(kutu(x,y,w,h-6,17),1.8,'#b98a6c');
  if(!u)Y('Soldan hamur seç',x+w/2,m,25,'#8a5a48');
  else if(u.as==='sekil')cubuk(x+26,m-8,w-52,16,u.p,'#6fb3a6');
  else for(let i=0;i<3;i++){const X=x+w/2+(i-1)*62,v=i<u.ciz.length;boya(elips(X,m,17,17),v?'#6fb3a6':'#fff8ea',{g:0,w:2});if(v)cizgi(`M${X-7},${m}l5,6 9,-12`,3.4,'#fffdf2')}
}
/* Siparişler sabit üç yuvada durur; müşteri gidince diğerleri yer değiştirmez. */
const biletX=i=>430+i*182;
function bilet(m,i){
  const x=biletX(i),w=172,oran=m.kal/m.sab;
  kagit(x,9,w,60,11,m.fakir?'#ffe4d6':'#fffaf4');
  if(oran<.25)kontur(kutu(x,9,w,60,11),4,'#d9604e');
  if(m.istek||m.fakir){
    urun(ORN[m.s[0]],x+33,31,.44,1,false);
    const satir=m.fakir?['Askıdan']:m.istek.ad.split(' ');
    satir.forEach((s,j)=>Y(s,x+64,32-(satir.length-1)*10+j*20,satir.length>1?20:22,INK,'left'));
  }else m.s.forEach((t,j)=>urun(ORN[t],x+w/2+(j-(m.s.length-1)/2)*52,31,t==='somun'?.4:.44,1,false));
  cubuk(x+12,56,w-24,9,oran);
}
function biletler(){
  for(let i=0;i<3;i++){
    const m=G.must.find(q=>q.yer===i&&!q.cik);
    if(m)bilet(m,i);
    else{g.setLineDash([9,8]);kontur(kutu(biletX(i),11,172,56,11),1.6,'#d8ece6a0');g.setLineDash([])}
  }
}
