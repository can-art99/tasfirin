/* ============ ÇİZİM: fırça ve kontur ============ */
const INK='#503038',LW=2.5;let olc=1; // olc: o an çizilen nesnenin ölçeği, kontur hep aynı incelikte kalsın diye
const R=(x,y,w,h,r,c)=>{g.beginPath();g.roundRect(x,y,w,h,r);if(c){g.fillStyle=c;g.fill()}};
const E=(x,y,a,b,c,q=0)=>{g.beginPath();g.ellipse(x,y,Math.max(.1,a),Math.max(.1,b),q,0,T);if(c){g.fillStyle=c;g.fill()}};
// Safari ve Chrome yazının 'orta'sını farklı hesaplıyor. Büyük harf yüksekliğinin yarısı ikisinde de aynı yeri verir.
const BUYUK=.312;
const Y=(s,x,y,b,c,al='center',w=800)=>{g.font=w+' '+b+'px "Baloo 2",sans-serif';g.textAlign=al;g.textBaseline='alphabetic';g.fillStyle=c;g.fillText(s,x,y+b*BUYUK)};
function sar(s,b,gen){g.font='600 '+b+'px "Baloo 2",sans-serif';const o=[];let l='';for(const k of s.split(' ')){if(l&&g.measureText(l+' '+k).width>gen){o.push(l);l=k}else l=l?l+' '+k:k}o.push(l);return o}
const P2=s=>new Path2D(s);
const elips=(x,y,a,b,q=0)=>{const p=new Path2D();p.ellipse(x,y,a,b,q,0,T);return p};
const kutu=(x,y,w,h,r)=>{const p=new Path2D();p.roundRect(x,y,w,h,r);return p};
// elle çizilmiş gibi hafif eğri kutu
function kd(x,y,w,h,r=8,j=1.3){const n=()=>(sr()-.5)*2*j,p=new Path2D(),a=[x+n(),y+n()],b=[x+w+n(),y+n()],c=[x+w+n(),y+h+n()],e=[x+n(),y+h+n()];r=Math.min(r,w/2,h/2);
 p.moveTo(a[0]+r,a[1]);p.quadraticCurveTo(x+w/2,y+n()*1.4,b[0]-r,b[1]);p.quadraticCurveTo(b[0],b[1],b[0],b[1]+r);p.quadraticCurveTo(x+w+n()*1.4,y+h/2,c[0],c[1]-r);p.quadraticCurveTo(c[0],c[1],c[0]-r,c[1]);p.quadraticCurveTo(x+w/2,y+h+n()*1.4,e[0]+r,e[1]);p.quadraticCurveTo(e[0],e[1],e[0],e[1]-r);p.quadraticCurveTo(x+n()*1.4,y+h/2,a[0],a[1]+r);p.quadraticCurveTo(a[0],a[1],a[0]+r,a[1]);p.closePath();return p}
// kuru fırça dokusu: renk başına bir kez üretilen, döşenebilir noktalı desen
const DOKU={};
function doku(c){
 // Pişme sırasında her renk için ayrı doku saklama.
 if(/^#[a-f0-9]{6}$/i.test(c))c=c.replace(/[a-f0-9]{2}/gi,h=>Math.min(255,Math.round(parseInt(h,16)/32)*32).toString(16).padStart(2,'0'));
 if(DOKU[c])return DOKU[c];const N=192,k=document.createElement('canvas');k.width=k.height=N;const q=k.getContext('2d'),im=q.createImageData(N,N),cc=CANLI(c),[r,gg,b]=[1,3,5].map(i=>parseInt(cc.slice(i,i+2),16)),w=T/N;let s=11;const u=()=>(s=(s*16807)%2147483647)/2147483647;
 const çiz=[];for(let i=0;i<N;i++){çiz[i]=[];let v=0;for(let x=0;x<N;x++){if(x%5===0)v=u();çiz[i][x]=v}}
 for(let y=0;y<N;y++)for(let x=0;x<N;x++){const l=.5+.2*Math.sin(x*w*2+Math.sin(y*w*3)*1.6)+.2*Math.sin(y*w*4+Math.sin(x*w*3)*1.3)+.1*Math.sin((x+y)*w*7),d=çiz[y>>1][x]*.55+u()*.45;const i=(y*N+x)*4;im.data[i]=r;im.data[i+1]=gg;im.data[i+2]=b;im.data[i+3]=d<l*.82?cl((l*.82-d)*5)*255:0}
 q.putImageData(im,0,0);const p=g0.createPattern(k,'repeat');p.setTransform(new DOMMatrix().scale(.42));return DOKU[c]=p}
const kontur=(p,w=LW,c=INK)=>{g.strokeStyle=c;g.lineJoin=g.lineCap='round';g.lineWidth=w/olc;g.stroke(p);g.save();g.translate(.45/olc,.35/olc);g.lineWidth=w*.6/olc;g.stroke(p);g.restore()};
/* düz renk + yumuşak gölge + kuru fırça + ince kontur.  o: d gölge kalınlığı, k gölge rengi, g:0 gölgesiz, c:0 kontursuz, w kontur, i ışık */
function boya(p,c,o={}){g.fillStyle=c;g.fill(p);
 if(o.g!==0){const d=(o.d||7),k=o.k||'#7a3550',q=new Path2D(),A=g.globalAlpha;q.rect(-3000,-3000,6000,6000);q.addPath(p);g.save();g.clip(p);
  g.save();g.translate(-d,-d*.75);g.globalAlpha=A*(o.a||.15);g.fillStyle=k;g.fill(q,'evenodd');g.restore();
  g.save();g.translate(-d*2.1,-d*1.6);g.globalAlpha=A*(o.a||.15)*.95;g.fillStyle=doku(k);g.fill(q,'evenodd');g.restore();
  if(o.i!==0){
  g.save();g.translate(d*.42,d*.43);g.globalAlpha=A*(o.i||.4)*.58;g.fillStyle='#fff9e9';g.fill(q,'evenodd');g.restore();g.save();g.translate(d*1.1,d*.9);g.globalAlpha=A*(o.i||.4);g.fillStyle=doku('#fffaf0');g.fill(q,'evenodd');g.restore()}
  g.restore()}
 if(o.c!==0)kontur(p,o.w||LW,o.r||INK)}
const cizgi=(d,w=1.7,c=INK)=>{g.strokeStyle=c;g.lineCap=g.lineJoin='round';g.lineWidth=w/olc;g.stroke(typeof d==='string'?P2(d):d)};
const yerGolge=(x,y,a,b)=>{const A=g.globalAlpha;g.globalAlpha=A*.2;E(x,y,a,b,'#4a1f35');g.globalAlpha=A};

/* ---- ürünler (birim: kürek üstü boy) ---- */
const KS=[[0,'#fbefd9'],[.45,'#f9e3b8'],[.75,'#f4c883'],[1,'#e9a354'],[1.3,'#c9783a'],[1.6,'#85492f'],[1.9,'#4a3230']];
const KK=[[0,'#c99a78'],[.75,'#c0733a'],[1,'#a9542b'],[1.3,'#7e3826'],[1.6,'#4c2420'],[1.9,'#241517']];
const SS=[[0,'#f8e8cb'],[.45,'#f4d5a2'],[.75,'#e5a765'],[1,'#cd7c43'],[1.3,'#a55a32'],[1.6,'#6b3a2b'],[1.9,'#40292a']];
function somunYol(p){const a=lerp(40,58,p),b=lerp(36,27,p),e=lerp(.56,.96,p),f=lerp(.56,.5,p),y=new Path2D();y.moveTo(-a,1);y.bezierCurveTo(-a-1,-b*e,-a*f,-b*1.04,-2,-b*1.02);y.bezierCurveTo(a*f,-b,a+1,-b*e*.95,a,0);y.bezierCurveTo(a,b*e,a*f,b*1.03,2,b*1.03);y.bezierCurveTo(-a*f,b*1.02,-a,b*e,-a,1);y.closePath();return y}
function cizikler(u,k){
 for(const z of u.ciz||[]){const L=Math.hypot(z[2]-z[0],z[3]-z[1])/2+1,w=lerp(1.5,5.4,cl(u.b/.8));g.save();g.translate((z[0]+z[2])/2,(z[1]+z[3])/2);g.rotate(Math.atan2(z[3]-z[1],z[2]-z[0]));
  const q=P2(`M${-L},0Q0,${-w*1.5} ${L},0Q0,${w*1.5} ${-L},0Z`);g.fillStyle=ramp([[0,'#e3c39a'],[.5,'#fdeec9'],[1,'#f9d795'],[1.4,'#cf9152'],[1.8,'#4a3230']],u.b);g.fill(q);cizgi(`M${-L},0Q0,${-w*1.5} ${L},0`,1.8,mix(INK,k,.35));cizgi(`M${-L*.7},${w*.55}Q0,${w*1.25} ${L*.75},${w*.5}`,1,k);g.restore()}}
function somun(u){const c=ramp(KS,u.b),k=ramp(KK,u.b),s=(u.salla||0)*.035*Math.sin(G.sn*28);g.save();g.scale(1+s,1-s);
 const y=somunYol(u.p);boya(y,c,{d:5.5,k,a:lerp(.2,.42,cl(u.b)),i:.55});
 g.save();g.clip(y);g.fillStyle=tonlama(0,-28,0,56,['#fff9de9f','#fffbed08','#aa42212a']);g.fill(y);
 for(let i=0;i<15;i++)E(Math.sin(i*43)*42,Math.cos(i*39)*16,.5+i%3*.4,.6,'#fff1cf72');g.restore();
 cizikler(u,k);
 if(u.yum?.length){yumurtaCiz(u,y);kontur(y)}if(u.sus?.length)tohumlar(u);
 if(u.b<.6){g.globalAlpha*=1-u.b/.6;for(let i=0;i<8;i++)E(Math.sin(i*2.4+u.f)*lerp(24,42,u.p),Math.cos(i*3.1+u.f)*17,1.5,1,'#d9b995');}
 g.restore()}
function simit(u){const c=ramp(SS,u.b),k=ramp(KK,u.b),R0=29.5,n=48,L=T*R0*lerp(.6,1,u.p),th=Math.max(.02,T*u.p),r=L/th,P=[];
 for(let i=0;i<=n;i++){const a=-th/2+th*i/n;P.push([Math.sin(a)*r,-Math.cos(a)*r+r])}
 const my=u.p>=1?R0:P.reduce((s,q)=>s+q[1],0)/(n+1);P.forEach(q=>q[1]-=my);
 const w=lerp(17,19.5,cl(u.b*1.3))*lerp(1.12,1,u.p),yol=(dy,cc,kal,al=1)=>{g.beginPath();P.forEach((q,i)=>i?g.lineTo(q[0],q[1]+dy):g.moveTo(q[0],q[1]+dy));if(u.p>=1)g.closePath();g.strokeStyle=cc;g.lineWidth=kal;const A=g.globalAlpha;g.globalAlpha=A*al;g.stroke();g.globalAlpha=A};
 g.lineCap=g.lineJoin='round';yol(0,INK,w+LW*2/olc);yol(0,mix(c,k,.42),w);yol(-1.7,c,w-3.6);yol(0,doku(k),w,.3);yol(-3.2,doku('#fffaf0'),w*.4,.5);
 g.strokeStyle=mix(INK,k,.35);g.lineWidth=1.5/olc;for(let i=1;i<n;i+=3){const q=P[i],z=P[i+1],a=Math.atan2(z[1]-q[1],z[0]-q[0])+.8;g.beginPath();g.moveTo(q[0]-Math.cos(a)*w*.4,q[1]-Math.sin(a)*w*.4);g.quadraticCurveTo(q[0]+2,q[1]-1.4,q[0]+Math.cos(a)*w*.36,q[1]+Math.sin(a)*w*.36);g.stroke()}
 const hk=new Path2D();hk.arc(0,0,R0+w/2,0,T);hk.moveTo(R0-w/2,0);hk.arc(0,0,R0-w/2,0,T);if(u.p>=1)yumurtaCiz(u,hk,'evenodd');
 tohumlar(u)}
/* Açma: önce düz fitil burulur (p<BURMA), sonra uçları kıvrılıp birleşir. Boğumlar hamurla birlikte döner. */
const BURMA=.55;
const AS=[[0,'#fbeacb'],[.45,'#f8dba6'],[.75,'#f0bd74'],[1,'#dd9447'],[1.3,'#b56a35'],[1.6,'#74402c'],[1.9,'#40292a']];
function acma(u){
 const c=ramp(AS,u.b),k=ramp(KK,u.b),bur=cl(u.p/BURMA),kiv=cl((u.p-BURMA)/(1-BURMA)),n=13,R0=25.5;
 const th=Math.max(.06,T*kiv),L=lerp(100,T*R0,kiv),r=L/th,kal=lerp(12,14.8,kiv),nok=t=>{const a=-th/2+th*t;return [Math.sin(a)*r,-Math.cos(a)*r+r,a]};
 let Q=[],P=[];for(let i=0;i<=36;i++)Q.push(nok(i/36));for(let i=0;i<n;i++)P.push(nok((i+.5)/n));
 const my=u.p>=1?R0:Q.reduce((s,q)=>s+q[1],0)/37;Q.forEach(q=>q[1]-=my);P.forEach(q=>q[1]-=my);
 const don=bur*.8,w=L/n*.5+lerp(0,3.4,bur),uz=P.map(([x,y,a])=>elips(x,y,kal*lerp(.8,1.05,bur),w,a+Math.PI/2-don)),b1=mix(c,k,.4),ci=mix(INK,k,.35);
 const yol=(en,renk,dy=0)=>{g.beginPath();Q.forEach((q,i)=>i?g.lineTo(q[0],q[1]+dy):g.moveTo(q[0],q[1]+dy));if(u.p>=1)g.closePath();g.strokeStyle=renk;g.lineWidth=en;g.stroke()};
 g.lineCap=g.lineJoin='round';const en=kal*2*lerp(1,.8,bur);
 yol(en+LW*2/olc,INK);g.strokeStyle=INK;g.lineWidth=LW*2/olc;if(bur>.05)for(const p of uz)g.stroke(p);
 yol(en,b1);yol(en-4,c,-1.8);yol(en*.35,doku('#fffaf0'),-en*.18);
 // boğumlar: her biri alttakinin üstüne eğik biner
 if(bur>.05){const A=g.globalAlpha;g.globalAlpha=A*cl(bur*1.5);uz.forEach((p,i)=>{const [x,y,a]=P[i],q=a+Math.PI/2-don;
  g.fillStyle=b1;g.fill(p);g.save();g.clip(p);g.fillStyle=c;g.fill(elips(x-1.1,y-1.9,kal,w*.9,q));
  g.globalAlpha*=.6;g.fillStyle=doku(mix(c,'#fff6dc',.6));g.fill(elips(x-1.4,y-2.8,kal*.72,w*.42,q));g.restore();
  g.strokeStyle=ci;g.lineWidth=1.5/olc;g.stroke(p)});g.globalAlpha=A}
 // Yumurta boğumların gerçek biçimine kırpılır, dışarı ve ortadaki deliğe taşmaz.
 if(u.p>=1&&u.yum?.length){const h=new Path2D();h.arc(0,0,R0+en/2,0,T);h.closePath();h.moveTo(R0-en/2,0);h.arc(0,0,R0-en/2,T,0,true);h.closePath();uz.forEach(p=>h.addPath(p));yumurtaCiz(u,h)}
 tohumlar(u);
}
/* Poğaça: peynirli hamur yukarıdan aşağı katlanır, yarım ay olur. Alt kenarı çatalla bastırılmış gibi kıvrımlı. */
const HILAL=P2('M-51,-12C-51,-27 -27,-36 0,-36C27,-36 51,-27 51,-12C53,10 28,30 0,30C-28,30 -53,10 -51,-12Z');
// Ufalanmış beyaz peynir parçası
const PEYNIR=[P2('M-3.4,-1.6L-.6,-3L3.2,-1.8L3.5,1.3L.4,2.9L-3,1.7Z'),P2('M-3,-2.4L2.2,-2.7L3.6,.4L1.6,2.7L-2.7,2.3L-3.7,.2Z'),P2('M-2.7,-2.5L1,-2.8L3.2,-.6L2.8,2.4L-1.4,2.8L-3.4,.6Z')];
function peynirParca(x,y,a,v,o=1){
 g.save();g.translate(x,y);g.rotate(a);g.scale(o*(.78+v*.12),o*(.78+v*.12));const p=PEYNIR[v%3];g.lineJoin='round';
 g.save();g.translate(.4,.9);g.fillStyle='#a8743a40';g.fill(p);g.restore();g.fillStyle=v%2?'#fffef8':'#fbf6e6';g.fill(p);g.strokeStyle='#9a7d62';g.lineWidth=.75;g.stroke(p);g.strokeStyle='#ded3b8';g.lineWidth=.7;g.beginPath();g.moveTo(-1.4,.9);g.lineTo(1.5,.4);g.stroke();g.restore();
}
function ornekPeynir(){const l=[];for(let i=0;i<26;i++){const a=i*2.4,r=Math.sqrt((i+.5)/26);l.push([Math.cos(a)*r*36,Math.sin(a)*r*22,a,i%4])}return l}
function pogaca(u){
 const c=ramp(AS,u.b),k=ramp(KK,u.b),o={d:5,k,a:lerp(.2,.4,cl(u.b)),i:.55};
 if(u.p<1){
  const y0=lerp(0,-14,u.p),f=Math.cos(Math.PI*u.p),B=lerp(36,43,u.p),yay=s=>`C50,${y0+s*28} 28,${y0+s*B} 0,${y0+s*B}C-28,${y0+s*B} -50,${y0+s*28} -50,${y0}`;
  // Üst yarıdaki parçalar kapakla birlikte devrilir, kapak dönünce altında kalır.
  const peynir=()=>{for(const q of u.pey||[]){if(q[1]<0&&f<=0)continue;peynirParca(q[0],y0+(q[1]<0?q[1]*f:q[1]),q[2],q[3])}};
  if(f>0){boya(P2(`M50,${y0}${yay(1)}C-50,${y0-f*28} -28,${y0-f*B} 0,${y0-f*B}C28,${y0-f*B} 50,${y0-f*28} 50,${y0}Z`),c,o);cizgi(`M-44,${y0}Q0,${y0+3} 44,${y0}`,1.1,mix(c,k,.45));peynir()}
  else{boya(P2(`M50,${y0}${yay(1)}Z`),c,o);peynir();boya(P2(`M50,${y0}${yay(-f)}Q0,${y0+44*f} 50,${y0}Z`),c,o)}
  return;
 }
 boya(HILAL,c,o);
 g.save();g.clip(HILAL);g.fillStyle=tonlama(0,-36,0,66,['#fff9de90','#fffbed08','#aa42212a']);g.fill(HILAL);
 for(let i=0;i<=14;i++){const a=Math.PI*(.04+.92*i/14),C=Math.cos(a),Q=Math.sin(a);cizgi(`M${C*50},${-13+Q*43}L${C*42},${-13+Q*34.5}`,1.7,mix(c,k,.6))}
 cizgi('M-41,-10C-36,9 -20,20 0,20C20,20 36,9 41,-10',1.2,mix(c,k,.4));g.restore();
 yumurtaCiz(u,HILAL);kontur(HILAL);tohumlar(u);
}
const CIZ={somun,simit,acma,pogaca,pide:u=>pide(u),kir:u=>kir(u)};
function urun(u,x,y,o=1,b=1,gl=true){const e=olc;g.save();g.translate(x,y);g.scale(o,o*b);olc=o;if(gl){const A=g.globalAlpha;g.globalAlpha=A*.2;if(u.tip==='somun')E(3,8,lerp(40,57,u.p),lerp(36,25,u.p),'#4a1f35');else if(u.tip==='pide')E(3,7,55,37,'#4a1f35');else if(u.tip==='kir')E(3,lerp(7,5,u.p),lerp(55,50,u.p),lerp(37,15,u.p),'#4a1f35');else if(u.tip==='pogaca')E(3,lerp(7,u.p<1?13:5,u.p),lerp(48,51,u.p),lerp(37,u.p<1?25:32,u.p),'#4a1f35');else if(u.tip==='catal'||u.tip==='tahinli')corekGolge(u);else if(u.p>=1){g.beginPath();g.arc(3,6,u.tip==='acma'?25:29.5,0,T);g.strokeStyle='#4a1f35';g.lineWidth=u.tip==='acma'?30:20;g.stroke()}g.globalAlpha=A}
 CIZ[u.tip](u);g.restore();olc=e}
// Örnek ürünlerdeki taneler: halkaya ya da pidenin içine, birbirine değmeden dağıtılır.
function ornekTane(n,ic,renk){const l=[];for(let i=0;i<n*9&&l.length<n;i++){const x=sr()*84-42,y=sr()*84-42;if(ic(x,y)&&!l.some(z=>(z.x-x)**2+(z.y-y)**2<3.2))l.push({x,y,d:sr()*T,siyah:renk(i),c:TANE_RENK[sr()*4|0]})}return l}
const ORN={pide:{tip:'pide',b:1,p:1,iz:ornekIzler(),sus:ornekTane(70,(x,y)=>(x/38)**2+(y/24)**2<1,i=>i%3>0)},somun:{tip:'somun',p:1,b:1.02,f:1,ciz:[[-30,12,-18,-13],[-5,14,7,-14],[20,12,32,-12]]},simit:{tip:'simit',p:1,b:1,kap:[],sus:ornekTane(210,(x,y)=>{const r=Math.hypot(x,y);return r>21.5&&r<38},()=>false)},acma:{tip:'acma',p:1,b:.98,yum:[],sus:ornekTane(34,(x,y)=>{const r=Math.hypot(x,y);return r>17&&r<35},()=>true)},pogaca:{tip:'pogaca',p:1,b:1,yum:[],sus:ornekTane(46,(x,y)=>(x/30)**2+((y+8)/17)**2<1,()=>true)}};
const KY=P2('M-64,-90Q0,-97 65,-90Q75,-88 75,-74L73,56Q69,88 17,99L-17,99Q-69,88 -73,56L-75,-74Q-75,-88 -64,-90Z');
function kurekDuz(){boya(KY,'#edc098',{d:8,k:'#a0522d',a:.2});cizgi('M-46,-82C-41,-30 -52,20 -44,66M-16,-86C-11,-30 -20,24 -15,82M17,-86C23,-34 12,20 19,80M47,-82C51,-30 41,20 45,64',1.1,'#bc835a95');cizgi('M-30,-34q6,-8 12,0M30,24q5,-7 11,0',1.2,'#a8703f');}
function kurekCiz(k){const p=kurekP(k),o=p.o,b=p.b;g.save();g.translate(p.x,p.y);olc=o;
 g.globalAlpha=.2;R(-68*o+7,-86*o*b+12,140*o,176*o*b,30,'#1e2a3a');g.globalAlpha=1;
 olc=1;boya(kutu(-13,88*o*b-10,26,430,7),KUREK_SAP[secili('kurek')]||'#c98d5c',{d:5});olc=o;
 g.save();g.scale(o,o*b);(KUREK[secili('kurek')]||kurekDuz)();g.restore();
 for(const u of k.u)if(!(d&&d.ne==='mal'&&d.u===u))urun(u,0,u.ly*o*b,o*pisenOlcu(u),lerp(1,.82,k.t));g.restore();olc=1}

/* ---- kişiler ---- */
const KISI={teyze:{t:'#f3c3a4',u:'#b58bb0',w:47,c:-95,j:45},amca:{t:'#e6b08c',u:'#93a884',w:41,c:-85,j:29},ogrenci:{t:'#f7cfae',u:'#ee9f6e',w:45,c:-94,j:13},kurye:{t:'#d9a27a',u:'#7f9fc0',w:45,c:-89,j:41},esnaf:{t:'#ecb894',u:'#dfe3cc',w:47,c:-92,j:40},hemsire:{t:'#c68e69',u:'#8fcac0',w:43,c:-95,j:19},dede:{t:'#efc1a0',u:'#b59f8a',w:42,c:-92,j:32},cocuk:{t:'#f5c8a4',u:'#fbf0dc',w:45,c:-104,j:36},
 balikci:{t:'#dfa07c',u:'#f2c552',w:47,c:-88,j:50},ogretmen:{t:'#f5cbb0',u:'#7f9d8c',w:41,c:-98,j:24},muzisyen:{t:'#b67d5a',u:'#5f7298',w:41,c:-86,j:23},nine:{t:'#f3cbb2',u:'#b9737f',w:43,c:-98,j:42},
 bakkal:{t:'#e9b28c',u:'#7b8fa0',w:48,c:-87,j:47},kasap:{t:'#d99a74',u:'#f4efe4',w:48,c:-85,j:50},manav:{t:'#e8b48e',u:'#e7d6b8',w:45,c:-93,j:17},
 muhtar:{t:'#e6b08c',u:'#4f6078',w:46,c:-92,j:37},yazar:{t:'#f2c8aa',u:'#b7a3c4',w:41,c:-98,j:24}};
// yüz, boyun ve kulak renkleri daha az canlanır
CANLI.ten(Object.values(KISI).flatMap(k=>[k.t,...[.08,.22].map(q=>mix(k.t,'#c4695a',q))]));
const kafa=(w,c,j,u=-214)=>P2(`M${-w},-164C${-w*1.03},${u} ${w*1.03},${u} ${w},-164C${w*1.05},${-164+(c+164)*.55} ${j},${c} 0,${c}C${-j},${c} ${-w*1.05},${-164+(c+164)*.55} ${-w},-164Z`);
const GOVDE=P2('M-98,40C-101,-46 -88,-74 -46,-88C-30,-94 -22,-98 -20,-104L20,-104C22,-98 30,-94 46,-88C88,-74 101,-46 98,40Z');
/* Yüze kişilik veren ayrıntılar. Olmayanlar ortak yüzü kullanır.
   goz: gul (gülen kısık), kisik (bir gözü kısık), iri (gözlük ardında), uykulu. burun: çizim yolu. agiz: genis, yan. kas: kalınlık. ek: ben, çil, iz. */
const YUZ={
 amca:{goz:'torba',burun:'M-3,-155C5,-153 5,-144 11,-136C17,-126 9,-120 0,-120C-10,-120 -16,-127 -11,-136C-6,-143 -8,-152 -3,-155Z',dolu:1,kas:6,my:-102},
 nine:{goz:'gul',burun:'M-5,-140C-9,-132 -5,-126 1,-127C8,-127 9,-134 5,-140',agiz:'tekdis',kas:2.8,my:-112,ek:t=>{for(const s of[-1,1]){g.save();g.globalAlpha*=.3;E(s*28,-128,9,7,'#ee8a72');g.restore();kontur(elips(s*17.5,-144,11.5,9.5),2,'#a8703a')}cizgi('M-6,-145q6,-3 12,0',2,'#a8703a')}},
 hemsire:{goz:'kirpik',burun:'M-6,-133Q0,-127 6,-133',agiz:'genis',kas:3.6,my:-111,ek:t=>{for(const s of[-1,1]){cizgi(`M${s*23},-117q${s*3},4 0,8`,1.5,mix(t,'#6a2f28',.5));boya(elips(s*44,-126,3.6,3.6),'#f0bd55',{g:0,w:1.5})}}},
 kurye:{goz:'parlak',burun:'M-5,-148C-12,-138 -11,-128 1,-127C12,-127 14,-136 7,-141',agiz:'arali',kas:5.4,my:-109,ek2:hal=>{g.save();g.translate(0,-142);g.rotate(-.12);boya(kutu(-12,-4,24,8,3.5),'#f3dcb8',{g:0,w:1.7});for(const x of[-2.500,2.500])E(x,0,1,1,'#b98a5c');g.restore();if(hal==='sakin')cizgi('M24,-167.5l1.5,5',2.4,KISI.kurye.t)}},
 muzisyen:{goz:'keyif',burun:'M-2,-152C-8,-140 -11,-131 -1,-129Q7,-128 9,-134',agiz:'yan',kas:4,my:-113,ek:t=>{boya(P2('M-8,-98Q0,-102 8,-98Q7,-88 0,-85Q-7,-88 -8,-98Z'),'#3f3136',{g:0,w:1.6})}},
 kasap:{goz:'torba',burun:'M0,-152C7,-148 15,-139 13,-131C10,-124 -10,-124 -13,-131C-15,-139 -7,-148 0,-152Z',dolu:1,kas:7,my:-101,ek:(t,hal)=>{if(hal==='sakin')cizgi('M-11,-167q11,4 22,0',5.6,'#3c2a2a');for(let i=-3;i<4;i++)for(const y of[-95,-90])E(i*9+(y+95),y,.9,.9,'#7a4a3a')}},
 bakkal:{goz:'torba',kalkik:1,burun:'M0,-147C9,-146 14,-139 12,-132C9,-124 -9,-124 -12,-132C-14,-139 -9,-146 0,-147Z',dolu:1,agiz:'yan',kas:5.4,my:-101,ek:t=>cizgi('M-21,-90Q0,-80 21,-90',1.7,mix(t,'#8a3f30',.45))},
 manav:{goz:'parlak',burun:'M1,-146Q9,-135 2,-132Q-3,-131 -5,-135',agiz:'arali',kas:4,my:-112,ek:t=>{for(const[x,y]of[[-28,-135],[-22,-130],[-31,-128],[-16,-133],[28,-135],[22,-130],[31,-128],[16,-133]])E(x,y,1.6,1.4,'#c06a44')}},
 teyze:{goz:'gul',burun:'M-3,-151C-10,-141 -12,-131 -3,-129Q4,-128 8,-133',agiz:'genis',kas:3.2,ek:t=>{E(24,-114,1.9,1.9,'#8a4a3a');for(const s of[-1,1]){g.save();g.globalAlpha*=.34;E(s*29,-130,10,8,'#ee8a72');g.restore()}}},
 balikci:{goz:'kisik',burun:'M-5,-157C4,-155 2,-146 10,-141C18,-135 12,-125 1,-126C-11,-126 -14,-135 -8,-141C-5,-146 -8,-151 -5,-157Z',dolu:1,agiz:'yan',kas:6.4,ek:t=>cizgi('M27,-140l7,8M35,-140l-7,7',1.7,mix(t,'#8a3f30',.55))},
 emekli:{goz:'iri',burun:'M0,-153C5,-146 11,-136 8,-130C5,-125 -5,-125 -8,-130C-11,-136 -5,-146 0,-153Z',dolu:1,kas:6.2,kasC:'#d9d3c8',ek:t=>cizgi('M-15,-187q15,-6 30,0M-11,-179q11,-5 22,0',1.5,mix(t,'#a8573f',.35))},
 ogrenci:{goz:'uykulu',burun:'M1,-148Q8,-137 2,-134Q-2,-133 -4,-136',agiz:'yan',kas:3.6,ek:t=>{for(const[x,y]of[[-27,-134],[-21,-130],[-29,-127],[26,-134],[20,-130],[28,-127]])E(x,y,1.5,1.3,'#c98560')}}};
let kisiBuf={};
function kisiGovde(tip){if(kisiBuf[tip])return kisiBuf[tip];const k=KISI[tip],c=document.createElement('canvas'),o=g,oo=olc,q=S*dpr;c.width=260*q;c.height=310*q;g=c.getContext('2d');g.scale(q,q);g.translate(130,262);olc=1;const t=k.t,b=(p,c2,x)=>boya(P2(p),c2,x),kb=kafa(k.w,k.c,k.j,k.ust),kc=KISI_CIZ[tip];kc?.arka?.(b,t);
 if(tip==='hemsire')b('M-50,-118C-84,-120 -84,-160 -68,-172C-74,-204 -44,-222 -26,-216C-12,-230 18,-230 30,-216C52,-222 76,-200 68,-172C84,-160 84,-122 52,-118Z','#5b3a38',{i:.15});
 if(tip==='ogrenci'){cizgi('M-13,-226l-14,-7M-18,-216l-13,0M12,-229l11,-8',2.4,'#5b342b');g.save();g.translate(0,-22);g.scale(.96,.84);b('M-18,-208C-36,-220 -30,-240 -14,-242C-8,-254 14,-254 20,-242C36,-236 34,-216 18,-208Z','#7c4b3c',{d:4,i:.2});cizgi('M-12,-226C-4,-238 12,-238 18,-228M-4,-218q8,-7 15,-2',1.4,'#553029');g.save();g.translate(4,-228);g.rotate(1.02);boya(kutu(-3.4,-34,6.8,62,2),'#f6cf6a',{g:0,w:1.9});boya(P2('M-3.4,28L3.4,28L0,37Z'),'#e3c9a0',{g:0,w:1.5});R(-3.4,-34,6.8,8,0,'#e0705c');g.restore();g.restore();b('M-50,-160C-62,-228 62,-228 52,-158C56,-130 52,-112 44,-104L-44,-104C-54,-114 -56,-132 -50,-160Z','#7c4b3c',{i:.2})}
 if(tip==='teyze')b('M-54,-96C-66,-150 -60,-222 0,-222C60,-222 66,-150 54,-96C40,-70 -40,-70 -54,-96Z','#e0a93f',{g:0});
 if(tip==='ogretmen'){b('M-17,-204C-32,-232 -14,-246 1,-245C18,-246 32,-230 17,-204Z','#a3674a',{d:4,i:.2});b('M-47,-150C-58,-228 58,-228 47,-150C50,-128 44,-112 36,-108L-36,-108C-44,-112 -50,-128 -47,-150Z','#a3674a',{i:.2})}
 if(tip==='muzisyen'){g.save();g.translate(62,-92);g.rotate(.42);b('M-7,-118L7,-118L6,60L-6,60Z','#8a5a3c',{d:3});b('M-11,-146L11,-146L9,-116L-9,-116Z','#6f4530',{d:3});for(const s of[-1,1])for(const y of[-140,-128])boya(elips(s*14,y,4,3.4),'#f3e2c0',{g:0,w:1.5});for(let y=-104;y<40;y+=15)cizgi(`M-6,${y}L6,${y}`,1.2,'#e8cf9f');g.restore()}
 if(tip==='nine')b('M-50,-132C-74,-140 -74,-176 -54,-184C-52,-214 -24,-226 0,-222C24,-226 52,-214 54,-184C74,-176 74,-140 50,-132Z','#f1ece4',{i:.2});
 if(tip==='yazar')b('M-49,-168C-56,-224 56,-224 49,-168C58,-140 56,-118 48,-106C38,-100 -38,-100 -48,-106C-56,-118 -58,-140 -49,-168Z','#4a3438',{i:.15});
 boya(GOVDE,k.u,{d:10});cizgi('M-66,40C-68,10 -66,-14 -60,-30M66,40C68,10 66,-14 60,-30',1.9);
 b('M-19,-112L-21,-92C-12,-78 12,-78 21,-92L19,-112Z',mix(t,'#c4695a',.22),{g:0});
 if(tip==='teyze'){b('M-24,-92L0,-46L24,-92C12,-82 -12,-82 -24,-92Z','#fff1dc',{g:0});cizgi('M0,-46L0,40',1.9);for(const y of[-24,4])boya(elips(8,y,4,4),'#fff1dc',{g:0,w:1.6})}
 if(tip==='amca'){b('M-30,-94L-38,-84L-6,-34L0,40L4,40L6,-34L38,-84L30,-94L0,-72Z','#fff5e4',{d:4});b('M-22,-96L0,-72L-18,-54L-34,-86Z','#fff5e4',{g:0});b('M22,-96L0,-72L18,-54L34,-86Z','#fff5e4',{g:0});for(const y of[-14,12])boya(elips(-12,y,3.6,3.6),'#6f5a48',{g:0,w:1.4})}
 if(tip==='ogrenci'){b('M-46,-90C-44,-66 -20,-54 0,-54C20,-54 44,-66 46,-90C30,-98 24,-96 20,-100C14,-86 -14,-86 -20,-100C-24,-96 -30,-98 -46,-90Z','#e28c5c',{d:4});cizgi('M-12,-56L-14,-22M12,-56L13,-26',2.4,'#fff5e4');b('M-72,-80C-64,-84 -58,-86 -54,-86L-58,40L-78,40Z','#4f8c8c',{d:4});b('M72,-80C64,-84 58,-86 54,-86L58,40L78,40Z','#4f8c8c',{d:4})}
 if(tip==='kurye'){b('M-30,-98C-34,-76 -14,-66 0,-66C14,-66 34,-76 30,-98L20,-94C12,-82 -12,-82 -20,-94Z','#6685a8',{d:4});cizgi('M0,-66L0,40',2);b('M-97,-18L97,-18L98,-2L-98,-2Z','#f6cf6a',{g:0,w:1.7});b('M-98,6L98,6L98,13L-98,13Z','#fff5e4',{g:0,w:1.5})}
 if(tip==='esnaf'){for(const x of[-74,-60,60,74])cizgi(`M${x},${-72+Math.abs(x)*.1}L${x},40`,1.2,'#a8b59c');b('M-44,-90L-32,-92L-28,-48L28,-48L32,-92L44,-90L50,40L-50,40Z','#c9685a',{d:8});b('M-24,-20L24,-20L22,12L-22,12Z','#c9685a',{g:0,w:1.7})}
 if(tip==='hemsire'){b('M-28,-96L0,-50L28,-96L16,-98L0,-72L-16,-98Z','#7ab8ae',{g:0});b('M30,-44L62,-44L62,-6L30,-6Z','#fffaf0',{d:3,w:1.8});E(46,-32,5.5,6,'#d9a07a');R(37,-20,19,3,1,'#7ab8ae');R(37,-14,13,3,1,'#c8d8d0')}
 if(tip==='balikci'){b('M-34,-98C-42,-74 -20,-62 0,-62C20,-62 42,-74 34,-98C20,-86 -20,-86 -34,-98Z','#4d6f8c',{d:4});b('M-46,-88L-34,-92L0,-50L34,-92L46,-88L18,-30L0,-46L-18,-30Z','#e3ac3c',{d:4});cizgi('M0,-46L0,40',2.1);for(const y of[-26,2,30]){cizgi(`M-13,${y}L13,${y}`,5.4);cizgi(`M-13,${y}L13,${y}`,2.6,'#fff1cf')}}
 if(tip==='ogretmen'){b('M-28,-96L0,-58L28,-96L18,-99L0,-78L-18,-99Z','#fff5e4',{g:0});b('M-44,-90L-30,-95L-2,-20L-4,40L-40,40C-40,0 -48,-50 -44,-90Z','#6c8a7a',{d:4});b('M44,-90L30,-95L2,-20L4,40L40,40C40,0 48,-50 44,-90Z','#6c8a7a',{d:4});cizgi('M-24,-95C-26,-74 -20,-62 -12,-58M24,-95C26,-74 20,-62 12,-58',1.7,'#8a5a3c');for(const s of[-1,1])boya(elips(s*11,-53,9.5,8),'#e9f3f0',{g:0,w:2});g.save();g.translate(-56,-28);g.rotate(-.1);b('M-26,-34L22,-34L22,34L-26,34Z','#d9705c',{d:5});R(-17,-24,30,13,2,'#fff5e4');cizgi('M-12,-18l20,0',1.6);g.restore()}
 if(tip==='muzisyen'){b('M-22,-98C-20,-80 20,-80 22,-98L34,-92C26,-66 -26,-66 -34,-92Z','#fff5e4',{g:0});b('M-52,-86L-38,-92L-6,40L-40,40C-40,0 -56,-40 -52,-86Z','#4b5c80',{d:4});b('M52,-86L38,-92L6,40L40,40C40,0 56,-40 52,-86Z','#4b5c80',{d:4});cizgi('M40,-92L-46,30',9);cizgi('M40,-92L-46,30',5.4,'#c9785a');}
 if(tip==='nine'){b('M-50,-88C-30,-70 -10,-52 0,-30C10,-52 30,-70 50,-88C84,-74 100,-46 98,4C60,-2 24,0 0,28C-24,0 -60,-2 -98,4C-100,-46 -84,-74 -50,-88Z','#efe3d3',{d:6});g.save();g.globalAlpha=.8;for(let i=-4;i<5;i++)cizgi(`M${i*21-8},-58l8,8 8,-8M${i*21-8},-34l8,8 8,-8`,1.5,'#c9a99a');g.restore();for(let i=-4;i<5;i++)if(i)cizgi(`M${i*21},${Math.abs(i)<2?16:4}l0,11`,2.4,'#d9c4ae');boya(elips(0,-26,7,7),'#e9b65a',{g:0,w:2})}
 if(tip==='muhtar'){b('M-26,-97L0,-44L26,-97L16,-99L0,-80L-16,-99Z','#fffaf0',{g:0});b('M-7,-78L7,-78L11,-30L0,-18L-11,-30Z','#c9584a',{d:3,w:2});b('M-46,-88L-28,-95L-2,-16L-5,40L-40,40C-42,0 -50,-50 -46,-88Z','#5f728c',{d:5});b('M46,-88L28,-95L2,-16L5,40L40,40C42,0 50,-50 46,-88Z','#5f728c',{d:5});cizgi('M-28,-95L-34,-58L-22,-54L-3,-16M28,-95L34,-58L22,-54L3,-16',1.9);boya(elips(-46,-40,9,9),'#f6cf6a',{g:0,w:2});E(-46,-40,4,4,'#c9584a')}
 if(tip==='yazar'){b('M-32,-100C-40,-80 -20,-68 0,-68C20,-68 40,-80 32,-100C18,-90 -18,-90 -32,-100Z','#e0a53f',{d:4});b('M10,-72L30,-78L34,-24L16,-20Z','#e0a53f',{d:3,w:2});cizgi('M17,-28l1,9M24,-30l1,9M31,-31l1,9',1.6);g.save();g.translate(-54,-22);g.rotate(-.12);b('M-26,-34L22,-34L22,34L-26,34Z','#fffaf0',{d:4});R(-26,-34,48,9,0,'#5f9f8c');for(let i=0;i<4;i++)cizgi(`M-18,${-14+i*11}l${i%2?24:32},0`,1.7,'#b7a99a');g.restore();g.save();g.translate(-26,-44);g.rotate(.6);boya(kutu(-3.5,-26,7,40,2),'#d9705c',{g:0,w:1.7});boya(P2('M-3.5,14L3.5,14L0,23Z'),'#e3c9a0',{g:0,w:1.4});g.restore()}
 if(tip==='bakkal'){b('M-30,-96L0,-62L30,-96L18,-99L0,-78L-18,-99Z','#cfdbe4',{g:0});b('M-42,-84L-24,-92L0,-52L24,-92L42,-84L46,40L-46,40Z','#efe4c8',{d:6});cizgi('M0,-52L0,40',1.6,'#c9b48e');b('M10,-34L34,-34L33,-8L11,-8Z','#e6d6b2',{g:0,w:1.6});cizgi('M16,-44L18,-30',3.6,'#3f6aa8');cizgi('M24,-46L25,-30',3.6,'#d9604e')}
 if(tip==='kasap'){b('M-30,-98C-36,-80 -18,-70 0,-70C18,-70 36,-80 30,-98C18,-88 -18,-88 -30,-98Z','#f4efe4',{d:4});b('M-38,-62L38,-62L44,40L-44,40Z','#f6f2ea',{d:6});g.save();g.clip(P2('M-38,-62L38,-62L44,40L-44,40Z'));for(let x=-44;x<50;x+=16)R(x,-62,7,104,0,'#d9604e99');g.restore();cizgi('M-38,-62L38,-62L44,40L-44,40Z',2);cizgi('M-38,-62L-58,-90M38,-62L58,-90',2.2,'#8a6a5c');b('M-30,-30L30,-30L28,-6L-28,-6Z','#f6f2ea',{g:0,w:1.7})}
 if(tip==='manav'){b('M-24,-96L0,-64L24,-96L14,-99L0,-80L-14,-99Z','#f8f0de',{g:0});b('M-36,-70L36,-70L42,40L-42,40Z','#7fae6a',{d:6});cizgi('M-36,-70L-50,-92M36,-70L50,-92',2.2,'#5f8a52');b('M-26,-28L26,-28L24,2L-24,2Z','#8fbf7a',{g:0,w:1.7});g.save();g.translate(14,-34);g.rotate(.35);b('M-5,0L5,0L0,30Z','#ee8a3f',{g:0,w:1.6});for(const r of[-.5,0,.5])boya(elips(Math.sin(r)*7,-6,3,8,r),'#74a973',{g:0,w:1.2});g.restore()}
 if(tip==='dede'){b('M-34,-96C-40,-70 -20,-60 0,-60C20,-60 40,-70 34,-96C20,-84 -20,-84 -34,-96Z','#5f9a99',{d:5});b('M10,-64L34,-70L38,-6L16,-4Z','#5f9a99',{d:4});cizgi('M16,-14L38,-16M20,-4L20,4M28,-5L29,3M36,-6L37,2',1.6)}
 if(tip==='cocuk'){g.save();g.clip(GOVDE);for(let i=0;i<5;i++)R(-110,-70+i*26,220,12,0,'#7fb3c9');g.restore();cizgi(GOVDE,LW)}
 kc?.ust(b,t);
 // kulak, baş
 if(tip!=='teyze')for(const s of[-1,1]){boya(elips(s*(k.w+1),-146,9.5,13.5,s*.15),mix(t,'#c4695a',.08),{g:0});cizgi(`M${s*(k.w+3)},-152q${s*4},6 ${-s*1},11`,1.5)}
 boya(kb,t,{d:6,k:'#b0503f',a:.17,i:.3});
 g.save();g.clip(kb);g.globalAlpha=.55;g.fillStyle=doku('#e8806a');for(const s of[-1,1]){g.beginPath();g.ellipse(s*k.w*.64,-129,13,9,0,0,T);g.fill()}g.restore();
 // saç, başlık, sakal
 kc?.sac(b,t);
 if(tip==='teyze'){b('M-46,-142C-50,-196 -26,-198 0,-198C26,-198 50,-196 46,-142C58,-118 50,-92 34,-84C22,-92 34,-104 40,-118C48,-168 30,-186 0,-186C-30,-186 -48,-168 -40,-118C-34,-104 -22,-92 -34,-84C-50,-92 -58,-118 -46,-142Z','#f0bd55',{g:0});b('M-53,-150C-62,-232 62,-232 53,-150C46,-186 28,-194 0,-194C-28,-194 -46,-186 -53,-150Z','#f0bd55',{d:5});b('M-34,-92C-20,-98 -8,-92 0,-84C8,-92 20,-98 34,-92C40,-78 22,-70 8,-76L16,-52L2,-58L-12,-50L-8,-76C-22,-70 -40,-78 -34,-92Z','#f0bd55',{d:3});
  for(const[x,y]of[[-30,-203],[2,-209],[33,-201],[-50,-172],[50,-170]]){for(let i=0;i<5;i++)E(x+Math.cos(i*T/5)*4.2,y+Math.sin(i*T/5)*4.2,3.1,3.1,'#c9584a');E(x,y,2.6,2.6,'#fff5e4')}}
 if(tip==='amca'){b('M-44,-182L-34,-182L-35,-146L-44,-150Z','#a7a096',{g:0});b('M44,-182L34,-182L35,-146L44,-150Z','#a7a096',{g:0});b('M-52,-182C-66,-216 -30,-232 4,-230C44,-230 62,-206 52,-182C20,-192 -20,-192 -52,-182Z','#9a8470',{d:6});b('M-60,-178C-40,-198 22,-198 44,-182C24,-176 -30,-170 -60,-178Z','#7f6b5a',{d:3});for(let i=0;i<4;i++)cizgi(`M${-32+i*22},-226l-5,32`,1,'#7f6b5a');b('M0,-121C-10,-129 -27,-125 -35,-98C-25,-104 -10,-108 0,-112C10,-108 25,-104 35,-98C27,-125 10,-129 0,-121Z','#b9b2a8',{d:3,w:2})}
 if(tip==='ogrenci'){b('M-47,-150C-54,-214 52,-216 47,-152C42,-172 34,-182 22,-188C8,-174 -22,-168 -38,-172C-42,-166 -45,-160 -47,-150Z','#8d5846',{d:5,i:.25});cizgi('M-4,-200C-14,-188 -24,-182 -36,-180',1.4)}
 if(tip==='kurye'){b('M-51,-160C-60,-238 60,-238 51,-160C38,-176 -38,-176 -51,-160Z','#f6cf6a',{d:7});b('M-9,-218L9,-218L11,-171L-11,-171Z','#fff5e4',{g:0,w:1.9});cizgi('M-48,-162C-46,-120 -30,-96 -8,-92M48,-162C46,-120 30,-96 8,-92',2.4,'#5c4a50');g.save();g.globalAlpha=.4;g.fillStyle=doku('#6b4a44');g.beginPath();g.ellipse(0,-104,26,13,0,0,T);g.clip(kb);g.fill();g.restore()}
 if(tip==='hemsire'){b('M-47,-152C-54,-190 -38,-206 -22,-202C-10,-214 12,-214 22,-202C40,-206 54,-188 47,-152C44,-170 34,-178 24,-176C14,-184 2,-182 -6,-177C-18,-182 -32,-178 -36,-170C-42,-166 -45,-160 -47,-152Z','#6b4642',{d:4,i:.15});for(const[x,y]of[[-60,-160],[-58,-136],[60,-158],[58,-134],[-30,-212],[4,-218],[34,-210]])cizgi(`M${x-6},${y}q6,-8 11,0q-1,8 -8,6`,1.4,'#3a2226')}
 if(tip==='esnaf'){b('M-48,-158C-42,-146 -38,-138 -30,-130C-18,-136 18,-136 30,-130C38,-138 42,-146 48,-158C54,-112 34,-78 0,-78C-34,-78 -54,-112 -48,-158Z','#7a4c3e',{d:6,i:.2});for(let i=-2;i<3;i++)cizgi(`M${i*12},-98q${i*1.5},7 ${i},12`,1.4,'#553029');cizgi('M-23,-187q8,-5 16,-6',1.8,'#fff5e4')}
 if(tip==='dede'){b('M-46,-176C-52,-232 52,-232 46,-176Z','#a3606a',{d:6});boya(kutu(-50,-190,100,20,9),'#b9747c',{d:4});for(let i=0;i<8;i++)cizgi(`M${-40+i*11.5},-186l0,12`,1.3,'#8a4a56');b('M-43,-150C-36,-134 -24,-128 -14,-130C-6,-134 6,-134 14,-130C24,-128 36,-134 43,-150C50,-104 30,-70 0,-66C-30,-70 -50,-104 -43,-150Z','#f4eee2',{d:6});cizgi('M-18,-92q2,9 8,14M18,-92q-2,9 -8,14M0,-96l0,14',1.3,'#b9ab9c')}
 if(tip==='balikci'){b('M-48,-150C-44,-138 -36,-130 -27,-125C-14,-130 16,-130 29,-125C37,-130 44,-138 48,-150C53,-118 52,-90 38,-78C22,-70 -22,-70 -38,-78C-52,-90 -53,-118 -48,-150Z','#a98462',{d:6,i:.25});for(let i=-2;i<3;i++)cizgi(`M${i*12},-94q${i*1.5},8 ${i},13`,1.4,'#8f6a4a');b('M-50,-178C-54,-236 54,-236 50,-178Z','#4d6f8c',{d:6});b('M-54,-192C-30,-199 30,-199 54,-192L53,-172C30,-180 -30,-180 -53,-172Z','#5f84a3',{d:4});for(let i=-4;i<5;i++)cizgi(`M${i*11.5},-193l0,14`,1.4,'#3d5b75')}
 if(tip==='ogretmen'){b('M-43,-150C-50,-212 50,-212 43,-150C40,-176 28,-186 8,-190C-6,-176 -30,-172 -37,-168C-41,-162 -42,-156 -43,-150Z','#b87656',{d:5,i:.25});cizgi('M8,-190C-2,-200 -16,-202 -26,-198',1.4,'#7d4a36');for(const s of[-1,1])boya(elips(s*42,-126,3.4,4.4),'#e9b65a',{g:0,w:1.5})}
 if(tip==='muzisyen'){b('M-46,-156C-58,-176 -52,-200 -38,-202C-34,-222 -12,-226 -2,-218C10,-230 32,-222 36,-206C52,-204 58,-178 46,-156C44,-170 38,-176 30,-174C22,-182 12,-176 4,-180C-6,-174 -14,-182 -22,-175C-34,-180 -42,-170 -46,-156Z','#3f3136',{d:5,i:.18});for(const[x,y]of[[-34,-192],[-12,-206],[12,-208],[34,-194],[0,-190]])cizgi(`M${x-6},${y}q6,-9 12,0`,1.5,'#6b555a');cizgi('M-50,-150C-58,-236 58,-236 50,-150',9.5);cizgi('M-50,-150C-58,-236 58,-236 50,-150',5.4,'#e98568');for(const s of[-1,1]){boya(kutu(s*50-10,-166,20,38,9),'#fff5e4',{d:3,w:2.2});boya(kutu(s*56-5,-160,10,26,5),'#e98568',{g:0,w:1.8})}g.save();g.globalAlpha=.45;g.fillStyle=doku('#3f3136');g.beginPath();g.ellipse(0,-101,11,7,0,0,T);g.fill();g.restore()}
 if(tip==='nine'){b('M-46,-152C-56,-214 56,-214 46,-152C42,-172 24,-186 0,-188C-24,-186 -42,-172 -46,-152Z','#fffaf2',{d:5,i:.2});cizgi('M0,-198L0,-188M-10,-197C-24,-192 -36,-182 -41,-168M10,-197C24,-192 36,-182 41,-168',1.5,'#cdbfb0');for(const[x,y]of[[-60,-164],[60,-164],[-57,-146],[57,-146]])cizgi(`M${x-6},${y}q6,-8 11,0q-1,8 -8,6`,1.4,'#cdbfb0');g.save();g.globalAlpha=.75;for(const s of[-1,1]){cizgi(`M${s*31},-148l${s*7},-4M${s*31},-143l${s*7},2`,1.2,'#c98f78');cizgi(`M${s*17},-124q${s*6},5 ${s*4},11`,1.2,'#c98f78')}g.restore()}
 if(tip==='muhtar'){for(const sx of[-1,1])b(`M${sx*47},-150C${sx*52},-170 ${sx*50},-184 ${sx*44},-190L${sx*36},-182C${sx*38},-168 ${sx*38},-158 ${sx*38},-142Z`,'#a9a39b',{d:3,w:2});b('M0,-122C-9,-132 -24,-129 -34,-115C-22,-112 -8,-113 0,-118C8,-113 22,-112 34,-115C24,-129 9,-132 0,-122Z','#8c857c',{d:3,w:2});b('M-50,-182C-56,-216 -20,-226 6,-224C38,-222 56,-206 52,-184C30,-192 -26,-192 -50,-182Z','#7c6a5a',{d:6});b('M-54,-181C-34,-193 34,-193 56,-182C50,-172 24,-178 0,-178C-24,-178 -46,-171 -54,-181Z','#67574a',{d:3,w:2.2});cizgi('M-20,-221C-26,-210 -28,-200 -28,-191M14,-223C20,-212 22,-202 22,-191',1.4,'#54463b')}
 if(tip==='yazar'){b('M-45,-146C-52,-192 -30,-202 -4,-200C28,-200 52,-190 45,-146C42,-166 36,-172 30,-172L-30,-172C-37,-172 -42,-164 -45,-146Z','#5a4046',{d:4,i:.18});cizgi('M-16,-196l-3,22M2,-198l0,24M18,-196l3,22',1.4,'#7a5a60');b('M-46,-190C-56,-222 -8,-238 28,-226C58,-216 58,-194 44,-188C18,-198 -20,-198 -46,-190Z','#5f9f8c',{d:6});cizgi('M8,-230l3,-9',3.4)}
 if(tip==='bakkal'){for(const sx of[-1,1])b(`M${sx*49},-152C${sx*52},-176 ${sx*40},-188 ${sx*26},-188C${sx*34},-176 ${sx*38},-160 ${sx*36},-138Z`,'#b7b0a6',{d:3});for(let i=-1;i<2;i++)cizgi(`M${i*9-4},-196q6,-6 12,-3`,1.4,'#8c857c');b('M0,-122C-7,-130 -19,-127 -23,-113C-15,-108 -6,-108 0,-111C6,-108 15,-108 23,-113C19,-127 7,-130 0,-122Z','#8c857c',{d:3,w:2});g.save();g.translate(50,-158);g.rotate(.5);boya(kutu(-3,-24,6,40,2),'#f6cf6a',{g:0,w:1.6});boya(P2('M-3,16L3,16L0,24Z'),'#e3c9a0',{g:0,w:1.4});g.restore()}
 if(tip==='kasap'){b('M-48,-158C-46,-182 -26,-194 0,-194C26,-194 46,-182 48,-158C40,-172 20,-178 0,-178C-20,-178 -40,-172 -48,-158Z','#3c2a2a',{d:4,i:.15});b('M-44,-176C-44,-210 44,-210 44,-176C30,-184 -30,-184 -44,-176Z','#fbf8f2',{d:4});b('M0,-121C-9,-130 -24,-126 -31,-117C-37,-111 -43,-116 -40,-123C-49,-114 -44,-102 -31,-104C-18,-105 -8,-108 0,-112C8,-108 18,-105 31,-104C44,-102 49,-114 40,-123C43,-116 37,-111 31,-117C24,-126 9,-130 0,-121Z','#3c2a2a',{d:3,w:2})}
 if(tip==='manav'){b('M-46,-148C-62,-170 -52,-204 -30,-206C-22,-224 22,-224 30,-206C52,-204 62,-170 46,-148C44,-164 36,-172 28,-170C18,-180 -18,-180 -28,-170C-36,-172 -44,-164 -46,-148Z','#a5532f',{d:5,i:.2});for(const[x,y]of[[-56,-150],[56,-150],[-52,-132],[52,-132]])cizgi(`M${x-5},${y}q5,-8 10,0q-1,8 -7,6`,1.5,'#7a3a22');b('M-46,-178C-40,-210 40,-210 46,-178C26,-186 -26,-186 -46,-178Z','#5f9f6a',{d:4});for(const[x,y]of[[-24,-194],[0,-200],[24,-194],[-36,-184],[36,-184]])E(x,y,2.6,2.6,'#fffaf0');b('M38,-184C54,-190 62,-178 56,-168C50,-176 44,-178 38,-176Z','#5f9f6a',{g:0,w:1.8})}
 if(tip==='cocuk'){b('M-49,-150C-64,-206 -40,-226 -18,-218C-10,-232 8,-230 12,-220C34,-230 62,-208 49,-152C44,-166 38,-172 32,-180C26,-170 18,-168 10,-180C4,-168 -8,-166 -14,-180C-20,-168 -32,-168 -36,-176C-42,-168 -46,-162 -49,-150Z','#8a5b43',{d:5,i:.25})}
 g=o;olc=oo;return kisiBuf[tip]=c}
/* Yüzün halleri: sakin, sevinçli, sabırsız (süre azalınca), kızgın (yanlış ya da bozuk ürün, uzun bekleyiş). Askıdan isteyenler kızmaz, üzülür. */
const KAS={muhtar:'#8c857c',yazar:'#4a3438',bakkal:'#8c857c',kasap:'#3c2a2a',manav:'#7a3a22',amca:'#8c857c',dede:'#d8d0c2',teyze:'#7a5244',cocuk:'#6f4534',balikci:'#a67c58',ogretmen:'#8a5540',muzisyen:'#33262b',nine:'#cfc4b6'};
const BURUN={muhtar:[11,9],yazar:[6,6],bakkal:[11,10],kasap:[11,9],amca:[12,11],dede:[10,9],esnaf:[10,8],kurye:[8,9],teyze:[7.5,6.5],balikci:[11,9],nine:[8,7.5],muzisyen:[8,7]};
function kisiHal(m){const o=m.kal/m.sab;return m.ruh>0?'sevinc':m.ruh<0||o<.15?(m.fakir?'uzgun':'kizgin'):o<.4?'sabirsiz':'sakin'}
function kisi(m){const k=KISI[m.tip],cz=m.tip==='cocuk',hal=kisiHal(m),x0=(m.px??XM(m))+(1-m.gir)*-160+(m.cik>.8?(m.cik-.8)*45:0),n=G.sn+m.f;
 const sev=hal==='sevinc'&&!az?Math.abs(Math.sin(n*7))*-7:0,x=x0+(hal==='sabirsiz'&&!az?Math.sin(n*3.2)*3.5:0);
 const y=(m.py??417+SY)+(cz?36:0)+Math.sin(n*1.7)*2+(m.cik>.45||m.gir<1?Math.abs(Math.sin(n*9))*-7:sev);
 g.save();g.globalAlpha=cl(m.gir*2)*cl((1.3-m.cik)*3);g.translate(x,y);const o=m.po||(cz?.78:.88);g.scale(o,o);g.drawImage(kisiGovde(m.tip),-130,-262,260,310);olc=1;
 const yz=YUZ[m.tip]||{},kp=(n%4.2)<.13,eb=k.w*.4,ks=yz.kasC||KAS[m.tip]||'#4d2f2c',kal=yz.kas||/esnaf|amca|dede|balikci|bakkal|kasap|muhtar|dolmuscu|emekli/.test(m.tip)&&4.6||3.4,kiz=hal==='kizgin',sab=hal==='sabirsiz',sv=hal==='sevinc',uzg=hal==='uzgun';
 if(sv||kiz){g.save();g.globalAlpha*=kiz?.5:.42;for(const s of[-1,1])E(s*k.w*.62,-130,11,7,kiz?'#e2604c':'#f08a78');g.restore()}
 yz.ek?.(k.t,hal);
 for(const s of[-1,1]){
  if(sv&&yz.goz!=='iri')cizgi(`M${s*eb-7},-147q7,-10 14,0`,3.1);
  else if(kp)cizgi(`M${s*eb-6},-150l12,0`,2.9);
  else if(yz.goz==='gul'&&!kiz&&!uzg&&!sab)cizgi(`M${s*eb-7},-148q7,-7 14,0`,3);
  else if(yz.goz==='keyif'&&!kiz&&!uzg&&!sab)cizgi(`M${s*eb-8},-151q8,7 16,0M${s*eb-7.500},-150l-2,3M${s*eb+7.500},-150l2,3`,2.8);
  else if(yz.goz==='parlak'){const X=s*eb;E(X,-150,5.6,kiz?5.2:7,INK);E(X+1.800,-153,2,2.3,'#fff');E(X-1.8,-147,1,1.1,'#fff');if(sab)cizgi(`M${X-8},-156.500l16,0`,2.4)}
  else if(yz.goz==='kirpik'){const X=s*eb;E(X,-150,4.6,kiz?4.8:5.8,INK);E(X+1.5,-152.5,1.5,1.8,'#fff');cizgi(`M${X-s*6},-154Q${X},-160 ${X+s*8},-154l${s*4},-4M${X+s*6},-156l${s*3},-5`,2.2)}
  else if(yz.goz==='torba'){const X=s*eb;E(X,-150,4.2,kiz?4.2:5.2,INK);E(X+1.3,-152,1.3,1.6,'#fff');cizgi(`M${X-8},-156Q${X},-160 ${X+8},-155`,2.3);cizgi(`M${X-7},-141q7,5 14,0`,1.6,mix(k.t,'#8a3f30',.42))}
  else if(yz.goz==='kisik'&&s<0)cizgi(`M${s*eb-8},-150q8,-3 16,1M${s*eb-10},-146l-5,2M${s*eb-10},-150l-5,-1`,2.6);
  else if(yz.goz==='iri'||yz.goz==='uykulu'){const u=yz.goz==='uykulu',X=s*eb,ry=u?8.6:9.5,bak=sab?3:1.4;
   if(u){boya(elips(X,-149,8.4,ry),'#fffaf0',{g:0,w:2})}E(X+bak,-148,u?4.2:3.8,u?4.6:4.2,INK);E(X+bak+1.3,-150,1.3,1.5,'#fff');
   if(u){g.save();g.clip(elips(X,-149,8.4,ry));R(X-10,-162,20,kiz?10:13,0,mix(k.t,'#c4695a',.16));g.restore();cizgi(`M${X-8.6},${kiz?-152:-149.500}l17,0`,2.5);kontur(elips(X,-149,8.4,ry),1.8);cizgi(`M${X-6},-137q6,3.500 12,0`,1.5,mix(k.t,'#a8573f',.4))}}
  else{const b=sab?3:0;E(s*eb,-151,3.9,kiz?4.3:5.2,INK);E(s*eb+1.3+b*.4,-153,1.3,1.6,'#fff');if(sab)cizgi(`M${s*eb-7},-156.5l14,0`,2.4)}
  // kaş: sevinçte yukarı, sabırsızlıkta biri kalkık, kızgınlıkta ortada çatık
  const d0=s*(eb+10),i0=s*(eb-9);
  if(sv)cizgi(`M${d0},-169Q${s*eb},-178 ${i0},-172`,kal,ks);
  else if(kiz)cizgi(`M${d0},-172Q${s*eb},-168 ${i0},-159`,kal+.6,ks);
  else if(uzg)cizgi(`M${d0},-162Q${s*eb},-169 ${i0},-175`,kal,ks);
  else if(sab)s<0?cizgi(`M${d0},-172Q${s*eb},-180 ${i0},-173`,kal,ks):cizgi(`M${d0},-166Q${s*eb},-167 ${i0},-163`,kal,ks);
  else if(yz.kalkik&&s>0)cizgi(`M${d0},-172Q${s*eb},-183 ${s*(eb-8)},-175`,kal,ks);
  else cizgi(`M${d0},-165Q${s*eb},-172 ${s*(eb-8)},-167`,kal,ks)}
 if(kiz)cizgi('M-3,-163l0,6M3,-163l0,6',1.5,mix(k.t,'#8a3f30',.6));
 if(m.tip==='yazar'){for(const s of[-1,1])kontur(elips(s*eb,-151,13.5,13),2.2,'#3f3a48');cizgi('M-4,-153q4,-3 8,0',2.2,'#3f3a48')}
 if(m.tip==='emekli'){for(const s of[-1,1]){kontur(elips(s*eb,-149,12.5,12.5),2.4,'#6b4a34')}cizgi('M-3.500,-151q3.500,-3 7,0',2.2,'#6b4a34')}
 if(yz.burun)yz.dolu?boya(P2(yz.burun),mix(k.t,'#d8705c',.3),{g:0,w:2}):cizgi(yz.burun,2.5);
 else{const bn=BURUN[m.tip]||[5.5,5.5];g.fillStyle=mix(k.t,'#d8705c',.28);g.beginPath();g.ellipse(0,-137,bn[0],bn[1],0,0,T);g.fill();g.beginPath();g.ellipse(0,-137,bn[0],bn[1],0,-.25,Math.PI+.25);g.strokeStyle=INK;g.lineWidth=2;g.stroke()}
 const my=yz.my??(yz.agiz==='genis'?-113:m.tip==='balikci'?-108:m.tip==='emekli'?-104:/amca|bakkal|dolmuscu/.test(m.tip)?-108:/esnaf|dede|balikci|kasap|muhtar|mudavim|emekli/.test(m.tip)?-114:-117);
 yz.ek2?.(hal);
 if(sv){const q=P2(`M-14,${my-5}Q0,${my-1} 14,${my-5}Q10,${my+12} 0,${my+12}Q-10,${my+12} -14,${my-5}Z`);boya(q,'#a8453f',{g:0,w:2.2});g.save();g.clip(q);R(-12,my-6,24,6.5,0,'#fffaf0');E(0,my+12,7,5,'#e88a7c');g.restore();kontur(q,2.2)}
 else if(uzg)cizgi(`M-8,${my+4}Q0,${my-4} 8,${my+4}`,2.5);
 else if(kiz)cizgi(`M-11,${my+6}Q0,${my-8} 11,${my+6}`,2.8);
 else if(sab)cizgi(`M-9,${my+2}q4.5,-4 9,0t9,-1`,2.6);
 else if(yz.agiz==='genis'){const q=P2(`M-15,${my-4}Q0,${my+1} 15,${my-4}Q9,${my+8} 0,${my+8}Q-9,${my+8} -15,${my-4}Z`);boya(q,'#a8453f',{g:0,w:2.2});g.save();g.clip(q);R(-16,my-6,32,7.5,0,'#fffaf0');g.restore();kontur(q,2.2)}
 else if(yz.agiz==='arali'||yz.agiz==='tekdis'){const td=yz.agiz==='tekdis',q=P2(`M-13,${my-4}Q0,${my+2} 13,${my-4}Q9,${my+8} 0,${my+8}Q-9,${my+8} -13,${my-4}Z`);boya(q,'#a8453f',{g:0,w:2.2});g.save();g.clip(q);if(td)R(2,my-4,6,8,1.5,'#fffaf0');else{R(-14,my-7,12.500,10,1,'#fffaf0');R(1.5,my-7,12.500,10,1,'#fffaf0')}g.restore();kontur(q,2.2)}
 else if(yz.agiz==='yan')cizgi(`M-9,${my}Q3,${my+7} 12,${my-4}`,2.6);
 else cizgi(`M-9,${my-2}Q0,${my+7} 9,${my-2}`,2.5);
 if(sab){const t=(n*.7)%1,sx=k.w+13;g.save();g.globalAlpha*=cl((1-t)*3);boya(P2(`M${sx},${-196+t*16}q8,11 0,16q-8,-5 0,-16Z`),'#a9d6e4',{g:0,w:1.8});g.restore()}
 if(kiz&&!az)for(const s of[-1,1]){const t=(n*.9+(s+1)*.2)%1;g.save();g.globalAlpha*=(1-t)*.85;for(const[a,b,c]of[[0,0,7],[8,-5,6],[7,5,5]])E(s*(k.w+16+t*20+a),-186-t*14+b,c*(.6+t*.6),c*(.6+t*.6),'#fff6ea');g.restore()}
 g.restore()}
function kagit(x,y,w,h,r,c='#fffaf0'){g.globalAlpha=.16;R(x+3,y+5,w,h,r,'#4a1f35');g.globalAlpha=1;const p=kutu(x,y,w,h,r);g.fillStyle=c;g.fill(p);kontur(p)}
// Söz harf harf açılır. Satırların yeri baştan bellidir, yazı kaymaz.
const HARF_HIZ=38;
const harfSay=m=>az||m.yz===undefined?1e9:Math.max(0,(G.sn-m.yz)*HARF_HIZ|0);
function yazan(l,m,x,yer,b){
 let n=harfSay(m);
 l.forEach((s,i)=>{if(n<=0)return;if(n>=s.length)Y(s,x,yer(i),b,INK,'center',600);else{g.font='600 '+b+'px "Baloo 2",sans-serif';Y(s.slice(0,n),x-g.measureText(s).width/2,yer(i),b,INK,'left',600)}n-=s.length})}
function balon(m){
 if(m.gir<.87||m.cik>.95)return;
 const kon=!!m.konusma&&!m.cik,x=XM(m),w=kon?390:266,a=x-w/2,b=x+w/2,y=94+Math.round(SY*.72);
 let size=24,l=sar(m.soz,size,kon?360:240);
 while(l.length>(kon?3:2)&&size>18)l=sar(m.soz,--size,kon?360:240);
 const e=kon?y+54+l.length*28:m.cik?y+66:y+104, h=e-y;
 const p=P2(`M${a+16},${y}H${b-16}q16,0 16,16V${e-16}q0,16 -16,16H${x+12}l-12,12 -12,-12H${a+16}q-16,0 -16,-16V${y+16}q0,-16 16,-16Z`);
 g.save();g.translate(2,5);g.fillStyle='#48233329';g.fill(p);g.restore();
 g.fillStyle='#fffaf4';g.fill(p);kontur(p);
 const dy=Math.min(26,50/Math.max(1,l.length-1));
 if(kon){yazan(l,m,x,i=>y+28+i*27,size);g.save();g.globalAlpha=.55+.45*Math.sin(G.sn*4);Y(METIN.dokun+' ▸',b-18,e-16,19,'#9a6048','right',700);g.restore();return}
 yazan(l,m,x,i=>y+33+(i-(l.length-1)/2)*dy,size);
 if(!m.cik){
   m.s.forEach((t,i)=>m.gizli?soruKutu(a+38,e-23,.86):urun(ornekUrun(m,t),a+36+i*49,e-23,.4*URUN_OLCU[t],1,false));
   const bx=a+23+m.s.length*49;
   cubuk(bx,e-28,b-19-bx,13,m.kal/m.sab)
 }
}
function cubuk(x,y,w,h,o,c){const p=kutu(x,y,w,h,h/2);g.fillStyle='#ecdcc4';g.fill(p);g.save();g.clip(p);g.fillStyle=c||(o>.5?'#6fb3a6':o>.25?'#f0b350':'#d9604e');g.fillRect(x,y,w*cl(o),h);g.fillStyle='rgba(255,255,255,.3)';g.fillRect(x,y+1,w*cl(o),h*.3);g.restore();kontur(p,1.8)}
