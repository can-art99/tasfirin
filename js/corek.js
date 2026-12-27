/* ============ ÇATAL VE TAHİNLİ ÇÖREK ============
   Çatal: hamur fitil yapılır, ucu öbür ucun yanına getirilir. Tahinli çörek: açık hamura tahin sürülür, rulo olur, sarmal sarılır.
   Sürülen tahin de peynir ile kıyma gibi u.pey içinde durur. */

/* ---- ortak: kalın fitil. P noktalar, w kalınlık ---- */
const fitilYol=(P,a=0,b=P.length-1,dy=0)=>{const p=new Path2D();for(let i=a;i<=b;i++)p[i>a?'lineTo':'moveTo'](P[i][0],P[i][1]+dy);return p};
function fitilRenk(P,w,c,k,a,b){
 const cek=(dy,kal,renk,al=1)=>{const A=g.globalAlpha;g.globalAlpha=A*al;g.strokeStyle=renk;g.lineWidth=kal;g.stroke(fitilYol(P,a,b,dy));g.globalAlpha=A};
 cek(0,w,mix(c,k,.42));cek(-w*.09,w*.8,c);cek(0,w,doku(k),.26);cek(-w*.17,w*.36,doku('#fffaf0'),.55);
}
function fitilKontur(P,w,a,b){g.strokeStyle=INK;g.lineWidth=w+LW*2/olc;g.stroke(fitilYol(P,a,b))}
const ortala=P=>{let a=1e9,b=-1e9,c=1e9,e=-1e9;for(const [x,y] of P){a=Math.min(a,x);b=Math.max(b,x);c=Math.min(c,y);e=Math.max(e,y)}return P.map(([x,y])=>[x-(a+b)/2,y-(c+e)/2])};

/* ---- çatal ---- */
const CATAL_FITIL=.45,CATAL_W=14.5,CATAL_R=13; // fitil olunca kıvrılma başlar, fitilin kalınlığı, dönüşün yarıçapı
// q: 0 düz fitil, 1 uçları birleşmiş çatal. Sol uç yerinde durur, sağ uç dönüp yanına gelir.
function catalNokta(q){
 const boy=lerp(116,176,q),yay=Math.PI*CATAL_R*lerp(1.5,1,q),don=Math.PI*Math.min(1,q/.72),n=56,h=boy/n,P=[[0,0]];
 for(let i=0,x=0,y=0;i<n;i++){const s=(i+.5)*h-(boy-yay)/2,a=-don*cl(s/yay);x+=Math.cos(a)*h;y+=Math.sin(a)*h;P.push([x,y])}
 const O=ortala(P),kis=cl((q-.6)/.4);if(!kis)return O;
 // Uçlar sıkılıp birleşir, en uçları yine iki yana açılır.
 const sol=Math.min(O[0][0],O[n][0]);
 return O.map(([x,y])=>{const t=x-sol,f=t<15?lerp(.92,.44,Math.sin(cl(t/15)*Math.PI/2)):lerp(.44,1,(1-Math.cos(cl((t-15)/34)*Math.PI))/2);return [x,y*lerp(1,f,kis)]});
}
const CATAL_P=catalNokta(1);
const CATAL_YOL=(()=>{const p=new Path2D();for(const [x,y] of CATAL_P){p.moveTo(x+CATAL_W/2,y);p.arc(x,y,CATAL_W/2,0,T)}return p})();
const catalda=(x,y)=>CATAL_P.some(([a,b])=>(a-x)**2+(b-y)**2<(CATAL_W/2-.3)**2);
function catal(u){
 const c=ramp(AS,u.b),k=ramp(KK,u.b);g.lineJoin='round';
 if(u.p<CATAL_FITIL){
  const q=u.p/CATAL_FITIL,b=lerp(25,51,q),w=lerp(34,CATAL_W,q),P=[[-b,0],[0,lerp(0,-.6,q)],[b,0]];g.lineCap='round';fitilKontur(P,w);fitilRenk(P,w,c,k);
  if(q<.9)for(const s of[-1,1])cizgi(`M${s*b*.5},${-w*.22}q${s*6},${w*.18} ${s*2},${w*.4}`,1.1,mix(c,k,.5));
  return;
 }
 const q=(u.p-CATAL_FITIL)/(1-CATAL_FITIL),P=q>=1?CATAL_P:catalNokta(q),n=P.length-1,m=n>>1,w=CATAL_W;
 // Üstteki kol alttakinin üstüne biner, dönüşte ikisi tek parça görünür.
 g.lineCap='round';fitilKontur(P,w,0,m);fitilRenk(P,w,c,k,0,m);fitilKontur(P,w,m,n);fitilRenk(P,w,c,k,m,n);
 g.lineCap='butt';fitilRenk(P,w,c,k,m-9,m+9);g.lineCap='round';
 if(q<1)return;
 const [x,y]=P[0],ci=mix(INK,k,.35);cizgi(`M${x+9},1.4q6,1.6 12,.2`,1.5,ci);cizgi(`M${x+12},-5q3,2.6 2,6`,1.2,mix(c,k,.7));
 yumurtaCiz(u,CATAL_YOL);tohumlar(u);
}

/* ---- tahinli çörek ---- */
const RULO=.34,SAR_W=12.4,SAR_D=13.1,SAR_R0=3.2,SAR_T=T*2.72; // rulo olunca sarma başlar, fitilin eni, turların arası, ilk yarıçap, toplam dönüş
const TAHIN='#c79c68',TAHIN_K='#80522f';
function sarmalNokta(q,kay=0,son=0){
 const th=SAR_T*Math.pow(q,.8)-son,n=Math.max(2,Math.ceil(th/.13)),P=[];if(th<=0)return P;
 for(let i=0;i<=n;i++){const a=th*i/n,r=SAR_R0+SAR_D*a/T+kay-(son?0:7.4*cl((q-.7)/.3)*Math.pow(cl((a-th+1.5)/1.5),1.6));P.push([Math.cos(a)*r,Math.sin(a)*r])}
 return P;
}
// Sarılmayan ucu düz durur, sarıldıkça kısalır. Hep yatay kalsın diye bütünü döner.
function sarmal(q){
 const P=sarmalNokta(q),th=SAR_T*Math.pow(q,.8),a=th+Math.PI/2-.12,C=Math.cos(-a),Q=Math.sin(-a),don=([x,y])=>[x*C-y*Q,x*Q+y*C],R1=P.map(don),[x,y]=R1.at(-1),L=(1-q)*106;
 if(L>1)for(let i=1;i<=8;i++)R1.push([x+L*i/8,y]);
 const O=ortala(R1),dx=O[0][0]-R1[0][0],dy=O[0][1]-R1[0][1];
 return {P:O,dik:sarmalNokta(q,SAR_D/2,T).map(don).map(([x,y])=>[x+dx,y+dy]),n:P.length};
}
const SARMAL=sarmal(1);
// Yumurta sarmalın kendi kenarında biter, dışına taşmaz.
const SAR_YOL=(()=>{const p=elips(0,0,31,31);for(const [x,y] of SARMAL.P){p.moveTo(x+SAR_W/2,y);p.arc(x,y,SAR_W/2,0,T)}return p})();
// Sürülen tahin tek bir leke gibi birleşir: önce koyu kenarı, sonra kendisi, en üstte kaşığın izi.
function tahinLeke(l){
 const cek=(e,c,dy=0)=>{g.fillStyle=c;g.beginPath();for(const [x,y,a,v] of l){const r=7.4+v*.8+e;g.moveTo(x+r*Math.cos(a*.2),y+dy);g.ellipse(x,y+dy,r,r*.74,a*.2,0,T)}g.fill()};
 cek(1.1,TAHIN_K+'c0',.5);cek(0,TAHIN);
 l.forEach(([x,y,a,v],i)=>{if(i%2)cizgi(`M${x-8},${y-1+v*.5}q8,-3 16,-.6`,1.6,i%4>1?'#ecd0a0':'#a87a48')});
}
function ornekTahin(){const l=[];for(let i=0;i<22;i++)l.push([(i%8-3.5)*12.4+(i/8|0)*2,((i/8|0)-1)*14.5,i*2.4,i%4]);return l}
function tahinli(u){
 const c=ramp(AS,u.b),k=ramp(KK,u.b),o={d:5,k,a:.24,i:.5},t=u.pey?.length||0,dolu=cl(t/PEY_TAM);
 if(u.p<RULO){
  const q=u.p/RULO,yc=lerp(-31,24,q),r=lerp(0,SAR_W/2+1,Math.sqrt(q)),kay=-lerp(0,24,q);g.save();g.translate(0,kay);
  const p=kutu(-54,yc,108,31-yc,Math.min(11,(31-yc)/2));boya(p,c,o);
  g.save();g.clip(p);if(!q&&!t)for(let i=0;i<9;i++)E(Math.sin(i*43)*42,Math.cos(i*31)*20,1.3,.8,'#d9b995');if(t)tahinLeke(u.pey);g.restore();kontur(p);
  if(q){const s=kutu(-55,yc-r,110,r*2,r);boya(s,c,o);if(t)cizgi(`M-48,${yc+r*.3}q48,2 96,0`,1.6,TAHIN_K)}
  g.restore();return;
 }
 const q=(u.p-RULO)/(1-RULO),z=q>=1?SARMAL:sarmal(Math.max(.02,q)),{P,dik}=z,w=SAR_W;g.lineCap=g.lineJoin='round';
 fitilKontur(P,w);fitilRenk(P,w,c,k);
 const koyu=mix(TAHIN_K,'#2a1a18',cl(u.b*1.1-1.2)),acik=mix(TAHIN,mix(TAHIN_K,'#33201c',cl(u.b-1.1)),cl(u.b*.45)),A=g.globalAlpha;
 // Katların arasından tahin görünür: fitilin sırtı boyunca kesik ince çizgiler. Az sürülmüşse incelir, hiç yoksa hamurun kıvrımı kalır.
 const renk=t?koyu:mix(c,k,.6);
 for(let i=5,j=0;i<P.length-9;i+=j%3?9:7,j++){const a=P[i],m=P[i+3],b=P[i+6],kc=(j%2?.17:-.2)*w,y=Math.atan2(b[1]-a[1],b[0]-a[0])+Math.PI/2,X=Math.cos(y)*kc,Y0=Math.sin(y)*kc;
  g.globalAlpha=A*(t?.8:.7);cizgi(`M${a[0]+X*.3},${a[1]+Y0*.3}Q${m[0]*1.02+X},${m[1]*1.02+Y0} ${b[0]+X*1.5},${b[1]+Y0*1.5}`,t?lerp(.5,1.5,dolu)*Math.max(1,olc*.55)+.4:1.1,j%2||!t?renk:acik)}
 g.globalAlpha=A;
 if(dik.length>2){const d1=fitilYol(dik);cizgi(d1,1.5+(t?2.6*dolu*olc:0),t?koyu:mix(INK,k,.35));if(t){g.save();g.setLineDash([7,5]);cizgi(d1,1.1*olc*dolu,acik);g.restore()}}
 if(u.p<1)return;
 yumurtaCiz(u,SAR_YOL);tohumlar(u);
}
Object.assign(CIZ,{catal,tahinli});
Object.assign(PARLAK,{catal:'M-22,-17.5Q-8,-19 10,-18.6M17,-18.4L23,-17.6',tahinli:'M-27,-21Q-18,-32 -4,-34.6'});
Object.assign(ORN,{
 catal:{tip:'catal',p:1,b:1,yum:[],sus:ornekTane(30,(x,y)=>catalda(x*1.0,y)&&Math.abs(x)<40,()=>true)},
 tahinli:{tip:'tahinli',p:1,b:1,yum:[],pey:ornekTahin(),sus:ornekTane(44,(x,y)=>Math.hypot(x,y)<32,()=>false)}});
// Ürünün yere düşen gölgesi
function corekGolge(u){
 g.lineCap=g.lineJoin='round';const cek=(P,w)=>{g.save();g.translate(3,5);g.strokeStyle='#4a1f35';g.lineWidth=w;g.stroke(fitilYol(P));g.restore()};
 if(u.tip==='catal'&&u.p>=CATAL_FITIL)cek(u.p>=1?CATAL_P:catalNokta((u.p-CATAL_FITIL)/(1-CATAL_FITIL)),CATAL_W);
 else if(u.tip==='tahinli'&&u.p>=RULO&&u.p<1)cek(sarmal(Math.max(.02,(u.p-RULO)/(1-RULO))).P,SAR_W);
 else if(u.tip==='tahinli'&&u.p<1)R(-51,-lerp(26,2,u.p/RULO),108,lerp(62,12,u.p/RULO),10,'#4a1f35');
 else{const [a,b]=olcu(u);E(3,6,a,b*.94,'#4a1f35')}
}
// Kutudaki tahin: durgun yüzünde kaşığın döndürdüğü iz
function tahinKutu(x,y,w,h){
 leke(x+w*.3,y+h*.28,w*.32,h*.16,'#e6c08a',.55);leke(x+w*.75,y+h*.5,w*.3,h*.2,'#8a5530',.4);
 const X=x+w*.5,Y0=y+h*.36,p=new Path2D();for(let i=0;i<=46;i++){const a=i*.27,r=2+i*.62*w/112;p[i?'lineTo':'moveTo'](X+Math.cos(a)*r*1.25,Y0+Math.sin(a)*r*.62)}
 cizgi(p,4.4,'#94602f');g.save();g.translate(-.8,-1.4);cizgi(p,2,'#edcb96');g.restore();
 for(const [a,b,r] of [[.14,.5,2.6],[.88,.2,3],[.84,.62,2]])E(x+w*a,y+h*b,r*1.3,r,'#f2d9ab');
}
