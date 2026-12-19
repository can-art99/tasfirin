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
function pide(u){
  const b=u.b,kenar=ramp(KK,b),renk=ramp(KS,b),haz=u.as==='tirnak';
  g.save();
  const f=u.salla||0;
  g.scale(1+f*.02,1-f*.04);
  const dis=elips(0,0,55,38),icYol=elips(0,-1,45,29.5);
  boya(dis,renk,{d:5,k:'#9e4c38',a:.34});
  g.fillStyle=tonlama(0,-38,0,78,['#fffdeb8c','#ffffff03','#81383232']);g.fill(dis);
  g.fillStyle=mix(renk,kenar,.23);g.fill(icYol);
  kontur(icYol,olc>1?3:1.35,kenar);
  g.save();g.clip(icYol);
  g.fillStyle=tonlama(0,-30,0,60,['#9c492328','#fff1ce65','#fff9e236']);g.fill(icYol);
  g.fillStyle=doku('#fff8dc');g.globalAlpha=.19;g.fill(icYol);g.restore();
  if(haz&&olc>1){
    g.save();g.clip(icYol);
    for(const yon of [-1,1])for(const yy of [-19,0,19])
      cizgi('M-50,'+(yy-yon*32.5)+'l100,'+(yon*65),2,'#a45e4c58');
    g.restore();
  }
  for(let i=0;i<DESEN.length;i++){
    const {x,y,yon}=DESEN[i],a=yon*.58;
    if(u.iz.has(i)){
      E(x,y+1.45,4.5,2.85,b<.6?'#fff3da':'#ffe0a0',a);
      E(x,y,4.42,2.58,kenar,a);
      E(x,y+.36,3.43,1.72,renk,a);
    }else if(haz&&olc>1)E(x,y,1.42,1.42,'#ba5947aa');
  }
  for(let i=0;i<36;i++){
    const a=i*T/36;
    E(50*Math.cos(a),33*Math.sin(a)-.55,2.5,1.22,'#fff1d371',a+Math.PI/2);
  }
  tohumlar(u);g.restore();
}
function kasalar(){
  for(const {tip,y,h} of KASALAR){
    const a=y+h*.61;
    if(tip==='somun'){
      for(let i=0;i<3;i++)urun(HAMUR,63+i*46,a,.54,.98);
    }else if(tip==='simit'){
      for(const off of [-11,11]){
        boya(kutu(54,a+off-8,110,16,8),'#faecd6',{d:3,k:'#b5744a',w:2});
        for(let x=65;x<159;x+=15)cizgi('M'+x+','+(a+off+5)+'q5,-3 6,-10',1.3,'#bc9071');
      }
    }else{
      yerGolge(112,a+4,55,25);
      boya(elips(109,a,55,24),'#fae9ce',{d:5,k:'#b97458'});
      kontur(elips(109,a-1,44,17),1.6,'#c18a68');
      for(let j=-1;j<=1;j++)for(const i of [-1,1])
        cizgi('M'+(109+j*19-i*15)+','+(a-11)+'l'+(30*i)+',22',2.4,'#c99a75');
    }
    etiket({pide:'Pide',somun:'Ekmek',simit:'Simit'}[tip],109,y+16);
  }
}
function malzeme(u){
  const sec=u?.as==='serp',ci=u?.as==='cizik';
  for(const {tur,x,y,ad} of KASELER){
    const aktif=sec&&u.serpme===tur, siyah=tur==='corek';
    if(aktif){
      const p=kutu(x-52,y-46,104,113,24);
      g.fillStyle='#fff3ca';g.fill(p);kontur(p,3,'#427e79');
    }
    yerGolge(x+4,y+10,48,32);
    boya(elips(x,y+5,44,33),siyah?'#99685f':'#548986',{g:0});
    boya(elips(x,y,44,33),siyah?'#e39a83':'#90c6c2',{d:5});
    boya(elips(x,y,36,25),siyah?'#85706b':'#f0cd9f',{d:5,w:1.7});
    sd=9;
    for(let i=0;i<89;i++){
      const a=sr()*T,r=Math.sqrt(sr()),X=x+Math.cos(a)*r*32,B=y+Math.sin(a)*r*22;
      E(X+.5,B+.8,4.45,2.65,siyah?'#1c1721':'#bd8658',a*3);
      E(X,B,3.8,2.3,siyah?pick2(['#352d38','#564857','#423843']):pick2(['#ffe8ba','#fff1cd','#f7d49c']),a*3);
    }
    Y(ad,x,y+48,siyah?21:23,INK);
  }
  if(sec&&(u.gecmis.length||u.tip==='pide')){
    const p=kutu(580,375,149,54,17);
    boya(p,'#fff6e7',{d:5,w:2});
    cizgi('M613,410Q623,391 595,397M602,389L594,397L604,402',3,'#754547');
    Y(u.gecmis.length?'Geri al':'Tırnak',669,402,23,INK);return;
  }
  if(ci)R(589,358,128,100,22,'#fff1c4');
  g.save();g.translate(653,393);g.rotate(-.35);yerGolge(4,9,54,8);
  boya(P2('M14,-10L50,-8Q56,0 48,8L14,9Z'),'#e6eeea',{d:3,w:2.1});
  boya(kutu(-52,-9,70,17,8),'#d97869',{d:4,w:2.2});E(-40,-.5,3,3,INK);g.restore();Y('Jilet',653,438,24,INK);
}
function islemPaneli(u){
  const tirnak=u.as==='tirnak';
  const [x,y,w,h]=ISLEM;
  const metin=tirnak?'Noktaları takip et':u.adet.susam+u.adet.corek?
    KASELER.filter(b=>u.adet[b.tur]).map(b=>u.adet[b.tur]+' '+b.ad.toLocaleLowerCase('tr')).join(' · '):'Kâse seç, hamura serp';
  Y(metin,380,263,metin.length>24?19:23,INK);
  const p=kutu(x,y,w,h-6,17);
  boya(kutu(x,y+4,w,h-6,17),'#507f78',{g:0});
  boya(p,tirnak?'#ffe1ab':'#9bd4be',{d:5,w:2.25});
  const label=tirnak?'Serpmeye geç':u.adet.susam+u.adet.corek?'Küreğe al':'Sade bırak';
  Y(label,366,y+26,27,INK);
  cizgi('M475,518l9,8 -9,8',3.5);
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
