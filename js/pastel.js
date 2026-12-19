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
function tezgahCiz(){
  const {sol:x,w}=TH;
  R(x+3,214,w,370,25,'#59372c39');
  const p=kutu(x,206,w,371,25);
  boya(p,'#f9dfbd',{k:'#b2694c',d:8});
  g.save();g.clip(p);damar(x,211,w,362);
  kontur(kutu(x+9,215,w-18,352,19),1.5,'#d09a6a83');
  leke(TH.x,370,w*.4,127,'#fffdf5',.55);
  leke(TH.x-76,385,w*.21,95,'#fff9df',.4);
  for(let j=0;j<280;j++){
    const a=T*sr(),r=Math.sqrt(sr());
    E(TH.x+202*r*Math.cos(a),TH.y+118*r*Math.sin(a),.4+sr(),.4+sr(),'#fffdf692');
  }
  g.restore();
  const {x:rx,y:ry,w:rw,h:rh}=RAF;
  boya(kutu(rx,ry+4,rw,rh,19),'#bc855e',{d:6});
  boya(kutu(rx,ry,rw,rh,19),'#dfad82',{d:4});
  for(let a=rx+19;a<rx+rw-10;a+=13){
    cizgi('M'+a+',87q-4,4 0,8M'+a+',182q-4,4 0,8',1.6,'#9d6a4d');
  }
  boya(kutu(rx+9,ry+10,rw-18,rh-20,12),'#fff3da',{d:6,w:1.8});
  for(const a of [rx+20,rx+26,rx+rw-20,rx+rw-26])R(a,ry+11,3,rh-22,1,'#8fc6b7');
  for(const a of KASALAR){
    const {x,y,w,h,tip}=a,X=x+w/2,Y=y+h*.6;
    R(x+3,y+5,w,h,15,'#643e3535');
    boya(kutu(x,y,w,h,14),'#bf8863',{d:5});
    boya(kutu(x+7,y+7,w-14,h-14,10),'#fef3de',{d:6,w:1.9});
    for(const dx of [15,21,w-24,w-18])R(x+dx,y+9,3,h-18,0,'#9dcaca');
    if(tip==='somun'){
      for(const q of [-1,0,1])urun(HAMUR,X+q*w*.298,Y,w*.00328,.98);
    }else if(tip==='simit'){
      for(const off of [-15,15]){
        boya(kutu(x+31,Y+off-11,w-62,21,11),'#faecd6',{d:4,k:'#ac7451',w:2});
        for(let i=x+44;i<x+w-41;i+=19)cizgi('M'+i+','+(Y+off+6)+'q6,-3 7,-13',1.2,'#bc9071');
      }
    }else{
      const r=w*.326;
      yerGolge(X+3,Y+5,r,30);
      boya(elips(X,Y,r,31),'#fae9ce',{d:5,k:'#b97458'});
      g.save();g.translate(X,Y);g.scale(r/55,.77);g.clip(elips(0,0,45,29));
      for(const iz of ORN.pide.iz){
        g.beginPath();g.moveTo(...iz[0]);g.lineTo(...iz[1]);g.lineWidth=3.1;g.strokeStyle='#c68d66';g.stroke();
      }
      g.restore();kontur(elips(X,Y,r*.82,23),1.7,'#ce9167');
    }
    etiket({pide:'Pide',somun:'Ekmek',simit:'Simit'}[tip],X,y+18);
  }
  for(const b of [...KASELER,JILET]){
    const {x,y,w,h,tur}=b,X=x+w/2, siyah=tur==='corek';
    R(x+4,y+6,w,h,14,'#6f35322c');
    boya(kutu(x,y,w,h,14),tur?(siyah?'#cd9083':'#91bfb7'):'#b1c4c2',{d:5});
    const ic=kutu(x+9,y+9,w-18,h-21,9);
    boya(ic,tur?(siyah?'#665763':'#ebc887'):'#f4e6d2',{d:6,w:1.9});
    if(tur){
      g.save();g.clip(ic);sd=tur==='susam'?67:29;
      for(let i=0;i<w*4.6;i++){
        const a=sr()*T,x1=x+7+sr()*(w-14),y1=y+8+sr()*(h-16);
        const r=3.9+sr()*2.15,k=2+sr()*.72;
        E(x1+.5,y1+.8,r+.5,k+.5,siyah?'#231e28':'#b6804c',a);
        E(x1,y1,r,k,siyah?pick2(['#362f3a','#4b414e','#312c35']):pick2(['#ffe9b9','#fff1cd','#f5d8a5']),a);
        cizgi('M'+x1+','+y1+'l'+(Math.cos(a)*r*.76)+','+(Math.sin(a)*r*.76),.86,siyah?'#ffffff42':'#fffcdfb5');
      }
      g.restore();
    }else{
      g.save();g.translate(X,y+42);g.rotate(-.32);yerGolge(3,7,50,9);
      boya(P2('M14,-10L50,-8Q56,0 48,8L14,9Z'),'#d6e4e3',{d:3,w:2.1});
      boya(kutu(-52,-10,70,19,8),'#d97869',{d:4,w:2.2});E(-40,-.5,3,3,INK);g.restore();
    }
    const l=tur?(siyah?133:106):85;
    kagit(X-l/2,y+h-34,l,32,10,'#fff8ed');Y(b.ad||'Jilet',X,y+h-18,22,INK);
  }
}
function rafCiz(){
  const n=G.raf.length;
  if(!n){if(G.yazi.some(a=>a.x===RAF.x+RAF.w/2))return;Y('Pişenler',RAF.x+RAF.w/2,139,24,'#90614c');return}
  const satir=Math.ceil(n/3);
  G.raf.forEach((u,i)=>{
    const y=138+(Math.floor(i/3)-(satir-1)/2)*80/satir;
    const o=Math.min(.51,RAF.w/365);
    urun(u,rafX(i),y,o,Math.min(.98,75/(satir*o*80)));
  });
}
function malzeme(u){
  const a=u?.as==='serp'?KASELER.find(b=>b.tur===u.serpme):u?.as==='cizik'?JILET:null;
  if(a){
    const p=kutu(a.x-3,a.y-3,a.w+6,a.h+6,17);
    kontur(p,6,'#fff6c6');kontur(p,3,'#33695f');
    const x=a.x+a.w-16,y=a.y+17;
    boya(elips(x,y,14,14),'#478e83',{d:2,w:1.8});
    cizgi('M'+(x-7)+','+y+'l5,5 9,-11',3.6,'#fffdf2');
  }
}
function islemPaneli(u){
  const tirnak=u.as==='tirnak', miktar=u.adet.susam+u.adet.corek;
  const ikiYon=new Set(u.iz.map(z=>Math.sign((z.at(-1)[1]-z[0][1])*(z.at(-1)[0]-z[0][0])))).size>1;
  const metin=tirnak?(!u.iz.length?'Parmağını çapraz kaydır':ikiYon?'Tırnak at veya serpmeye geç':'Ters yönde çapraz kaydır'):
    miktar?KASELER.filter(b=>u.adet[b.tur]).map(b=>u.adet[b.tur]+' '+b.ad.toLocaleLowerCase('tr')).join(' · '):'Üstten seç, hamura serp';
  Y(metin,TH.x,235,24,INK);
  const [gx,gy,gw,gh]=GERI,[x,y,w,h]=ISLEM;
  const aktif=tirnak?u.iz.length:u.gecmis.length||u.tip==='pide';
  g.save();if(!aktif)g.globalAlpha=.46;
  boya(kutu(gx,gy,gw,gh-4,16),'#fff6e7',{d:5,w:2});
  cizgi('M'+(gx+34)+','+(gy+36)+'q10,-19 -18,-13m7,-8l-8,8 10,6',3,'#754547');
  Y(!tirnak&&!u.gecmis.length&&u.tip==='pide'?'Tırnak':'Geri al',gx+89,gy+27,23,INK);g.restore();
  boya(kutu(x,y+4,w,h-6,17),tirnak?'#bd835c':'#507f78',{g:0});
  boya(kutu(x,y,w,h-6,17),tirnak?'#ffe1ab':'#9bd4be',{d:5,w:2.25});
  Y(tirnak?'Serpmeye geç':miktar?'Küreğe al':'Sade bırak',x+w/2-12,y+26,27,INK);
  cizgi('M'+(x+w-35)+','+(y+18)+'l9,8 -9,8',3.5);
}
function bilet(m,x){
  kagit(x,6,152,64,12,m.fakir?'#ffe4d6':'#fffaf4');
  if(m.istek||m.fakir){
    urun(ORN[m.s[0]],x+27,29,.38,1,false);
    const satir=m.fakir?['Askıda']:m.istek.ad.split(' ');
    satir.forEach((s,i)=>Y(s,x+96,29-(satir.length-1)*10+i*20,19,INK));
  }else m.s.forEach((t,j)=>urun(ORN[t],x+30+j*45,30,t==='somun'?.35:.4,1,false));
  cubuk(x+12,53,128,10,m.kal/m.sab);
}
