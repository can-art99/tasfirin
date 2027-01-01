/* ============ KIR PİDESİ: çizimi, katlanması ve tezgâhta dilimlenmesi ============
   Pide hamuruna kıyma konunca olur. İki uzun kenar ortada buluşur, üstüne çizik atılır.
   "Dilimli" isteyen müşteri varken tezgâhtaki kır pidesine dokununca kesme tahtası açılır, iki kez kesilir. */
const KIR_B=50,KIR_H=15.2,KIR_KAT=17.5; // yarı boyu, yarı eni, katlama çizgisinin ortadan uzaklığı
const KRS=[[0,'#fbeed8'],[.45,'#fae4bd'],[.75,'#f7d59a'],[1,'#f3c176'],[1.3,'#c98345'],[1.6,'#84492f'],[1.9,'#483031']];
const kirYari=(x,b=KIR_B)=>{const t=Math.min(1,Math.abs(x)/b);return KIR_H*Math.pow(1-Math.pow(t,2.5),.58)};
// Kenarların buluştuğu dikiş, uçtan uca hafif dalgalı
const kirDikis=x=>(-1.6+1.7*Math.sin(x*.1+.7)+.7*Math.sin(x*.27))*cl((KIR_B-Math.abs(x))/9);

/* ---- kıyma ---- */
const KIYMA=[P2('M-1.9,-.5C-1.8,-1.8 -.3,-1.9 .4,-1.5C1.6,-1.7 2.2,-.4 1.8,.6C1.5,1.8 .1,1.9 -.6,1.5C-1.7,1.5 -2.2,.5 -1.9,-.5Z'),P2('M-2.1,-.2C-2,-1.4 -.9,-1.5 0,-1.2C1.2,-1.6 2.4,-.8 2.1,.3C1.9,1.3 .7,1.3 0,1.2C-1.1,1.5 -2.2,.8 -2.1,-.2Z')];
const KIYMA_YER=[[-2.7,-1.3],[1,-2.5],[3,.5],[-.6,.5],[-2.4,2.5],[1.4,2.9]];
// Bir tutam kavrulmuş kıyma: ufak taneler, aralarında maydanoz ve domates
function kiymaParca(x,y,a,v,o=1,b=0){
 const pis=cl(b*.8);g.save();g.translate(x,y);g.rotate(a);g.scale(o,o);
 E(.6,.9,4.6,4.1,'#7a352a30');
 KIYMA_YER.forEach(([X,Y0],i)=>{const c=mix(['#a65f49','#8f4c39','#b87258'][(i+v)%3],'#6f3a26',pis),p=KIYMA[(i+v)%2];g.save();g.translate(X*.82+Math.sin(a*7+i*5)*.9,Y0*.82+Math.cos(a*9+i*3)*.9);g.rotate(a*3+i*1.7);g.scale(1.12,1.12);
  g.fillStyle=c;g.fill(p);g.strokeStyle=mix(c,'#4f241d',.5);g.lineWidth=.5;g.stroke(p);E(-.5,-.5,.7,.42,mix(c,'#ffd9b8',.4),.4);g.restore()});
 if(v%2)E(.4,-.7,1.15,.6,mix('#6f9f4c','#5b6a35',pis),.7);else E(1.2,1.2,1.1,.8,mix('#e2583f','#b04a30',pis),.3);
 g.restore();
}
function ornekKiyma(){const l=[];for(let i=0;i<38;i++){const a=i*2.4,r=Math.sqrt((i+.5)/38);l.push([Math.cos(a)*r*43,Math.sin(a)*r*20,a,i%4])}return l}

/* ---- hamurun üç hali ---- */
function kir(u){
 if(u.p<=0){pide(u);for(const q of u.pey)kiymaParca(...q,1,u.b);return}
 u.p<1?kirKatlanan(u):kirKapali(u);
}
const ORNEK_X=Array.from({length:41},(_,i)=>-Math.cos(Math.PI*i/40)); // uçlarda sık, ortada seyrek
const egri=(p,l,ilk)=>l.forEach(([x,y],i)=>i||!ilk?p.lineTo(x,y):p.moveTo(x,y));
// Kenarlar önce dikilir, sonra ortaya devrilir. Boyu da biraz kısalır.
function kirKatlanan(u){
 const c=ramp(KRS,u.b),k=ramp(KK,u.b),f=Math.cos(Math.PI*u.p),B=lerp(55,KIR_B,u.p),o={d:5,k,a:.24,i:.5};
 const en=t=>38*Math.sqrt(1-t*t),kat=t=>lerp(Math.min(KIR_KAT,en(t)),kirYari(t*KIR_B),u.p),kn=t=>Math.max(0,en(t)-KIR_KAT);
 const ucu=(t,s)=>f>=0?s*(kat(t)+kn(t)*f):s*kat(t)+(lerp(s*(kat(t)-kn(t)),kirDikis(t*KIR_B)-s*1.2,u.p)-s*kat(t))*-f;
 const X=ORNEK_X.map(t=>t*B),ters=l=>l.slice().reverse(),cizgisi=h=>ORNEK_X.map((t,i)=>[X[i],h(t)]);
 const ust=cizgisi(t=>-kat(t)),alt=cizgisi(t=>kat(t)),kanat=s=>cizgisi(t=>ucu(t,s)),cok=(a,b)=>{const p=new Path2D();egri(p,a,1);egri(p,ters(b));p.closePath();return p};
 const ic=()=>{for(const q of u.pey){if(Math.abs(q[1])>KIR_KAT&&f<=0)continue;kiymaParca(q[0]*B/55,Math.abs(q[1])>KIR_KAT?Math.sign(q[1])*(KIR_KAT+(Math.abs(q[1])-KIR_KAT)*f):q[1]*lerp(1,.9,u.p),q[2],q[3],1,u.b)}};
 if(f>0){
  boya(cok(kanat(-1),kanat(1)),c,o);
  for(const l of [ust,alt]){const p=new Path2D();egri(p,l,1);cizgi(p,1.2,mix(c,k,.45))}
  ic();return;
 }
 const orta=cok(ust,alt);boya(orta,mix(c,k,.08),o);g.save();g.clip(orta);ic();g.restore();kontur(orta);
 boya(cok(alt,kanat(1)),c,o);boya(cok(ust,kanat(-1)),c,o);
}
// Kapanınca eskiden üstünde olanlar içeride kalır.
function kirKapandi(u){u.ciz=[];u.iz=[];u.sus=[];u.yum=[];u.adet={susam:0,corek:0}}

/* Kesitler: [[x,eğim],...] kesim yerleri. Her parçanın sol ucu dışa, sağ ucu kesit yüzüne bakar. */
const dilimli=u=>(u.dil?.length||0)>=2;
const kesimX=([x,e],y)=>x+e*y;
function kirParca(a,b){
 const p=new Path2D(),n=16,x0=a?a[0]:-KIR_B,x1=b?b[0]:KIR_B,ustte=[],altta=[];
 for(let i=0;i<=n;i++){
  const t=a||b?i/n:.5-.5*Math.cos(Math.PI*i/n),X=lerp(x0,x1,a&&b?t:a?Math.sin(t*Math.PI/2):1-Math.cos(t*Math.PI/2)),h=kirYari(X);
  // Eğik kesimde üst ve alt kenar farklı yerde biter.
  const kay=y=>(a?a[1]*y*(1-t):0)+(b?b[1]*y*t:0);
  ustte.push([X+kay(-h),-kirYari(X+kay(-h))]);altta.push([X+kay(h),kirYari(X+kay(h))]);
 }
 egri(p,ustte,1);
 if(b){const [x,y]=altta[n];p.quadraticCurveTo(b[0]+9,0,x,y)}
 egri(p,altta.slice().reverse());
 if(a)p.quadraticCurveTo(a[0]-9,0,...ustte[0]);
 p.closePath();return p;
}
const KIR_YOL=(()=>{const p=new Path2D(),l=[];for(let i=0;i<=40;i++){const x=-Math.cos(Math.PI*i/40)*KIR_B;l.push(x)}egri(p,l.map(x=>[x,-kirYari(x)]),1);egri(p,l.slice().reverse().map(x=>[x,kirYari(x)]));p.closePath();return p})();
const KIR_DIKIS=(()=>{const p=new Path2D();for(let x=-46;x<=46;x+=2)p[x>-46?'lineTo':'moveTo'](x,kirDikis(x));return p})();
// Dikişin altında kalan kenar, üstteki kenarın gölgesi buraya düşer
const KIR_ALT=(()=>{const p=new Path2D();p.moveTo(-60,40);p.lineTo(-60,0);for(let x=-50;x<=50;x+=2)p.lineTo(x,kirDikis(x));p.lineTo(60,0);p.lineTo(60,40);p.closePath();return p})();
const KIR_KIZARIK=[[-31,-5,15,6,.85],[-5,-6.5,17,6.5,.95],[22,-5,16,6,.9],[42,-1,8,6,.9],[-43,0,8,6,.9],[-19,7.5,15,5.5,.7],[13,8.5,17,5.5,.8],[34,5.5,10,5,.6]];
function kirUstu(u,c,k){
 const pis=cl((u.b-.55)/.5),A=g.globalAlpha;
 g.fillStyle=tonlama(0,-18,0,36,['#fffbe88c','#fffbed08','#aa422130']);g.fill(KIR_YOL);
 g.save();g.clip(KIR_ALT);g.lineJoin=g.lineCap='round';
 g.strokeStyle=mix(c,k,.5);g.globalAlpha=A*.32;g.lineWidth=9;g.stroke(KIR_DIKIS);g.globalAlpha=A*.45;g.lineWidth=4.6;g.stroke(KIR_DIKIS);g.restore();
 // Pişince kabaran yerler kızarır: dikişin sırtı ve yanlar.
 if(pis){const s=mix(c,mix('#c0621f',k,cl(u.b-1)),.8);
  for(const [x,y,a,b,w] of KIR_KIZARIK){g.save();g.translate(x,y);g.scale(a,b);const q=g.createRadialGradient(0,0,0,0,0,1);q.addColorStop(0,s);q.addColorStop(.45,s+'b0');q.addColorStop(1,s+'00');g.globalAlpha=A*w*.8*pis;g.fillStyle=q;g.fillRect(-1,-1,2,2);g.restore()}
  for(const [x,y,r] of [[-24,-9,1.3],[3,-10.5,1],[14,-5,1.5],[30,-8,1],[-9,11,1.1],[22,10.5,1.3],[-35,5,.9]])E(x,y,r*1.4,r,mix(c,k,.4+.35*pis))}
 cizgi(KIR_DIKIS,1.9,mix(c,k,.78));
 g.save();g.translate(0,-2.1);g.globalAlpha=A*.62;g.lineWidth=1.7;g.lineCap='round';g.strokeStyle='#fff6da';g.stroke(KIR_DIKIS);g.restore();
 // uçlarda parmakla bastırılmış kıvrımlar
 for(const s of [-1,1])cizgi(`M${s*47},-1Q${s*42},-5 ${s*37},-6.5M${s*47},1.5Q${s*42},5.5 ${s*38},7`,1.1,mix(c,k,.5));
 yumurtaCiz(u,KIR_YOL);kirCizik(u,k);tohumlar(u);
}
// Çizikten içindeki kıyma görünür.
function kirCizik(u,k){
 cizikler(u,k);
 for(const z of u.ciz){const L=Math.hypot(z[2]-z[0],z[3]-z[1])/2-2.4,w=lerp(.8,3,cl(u.b/.8));if(L<3)continue;
  g.save();g.translate((z[0]+z[2])/2,(z[1]+z[3])/2);g.rotate(Math.atan2(z[3]-z[1],z[2]-z[0]));g.fillStyle=mix(mix('#a84f39','#7a3b28',cl(u.b*.8)),'#35211f',cl(u.b*2-2.6));g.fill(P2(`M${-L},0Q0,${-w*1.4} ${L},0Q0,${w*1.4} ${-L},0Z`));
  for(let i=-1;i<2;i++)E(i*L*.42,-.2,1.1,.55*Math.min(1,w),mix(mix('#cf7a58','#a86040',cl(u.b*.8)),'#4a2d28',cl(u.b*2-2.6)));g.restore()}
}
function kirKapali(u){
 const c=ramp(KRS,u.b),k=ramp(KK,u.b),o={d:5,k,a:lerp(.2,.36,cl(u.b)),i:.55},kes=(u.dil||[]).slice().sort((a,b)=>a[0]-b[0]);
 if(!kes.length){boya(KIR_YOL,c,o);g.save();g.clip(KIR_YOL);kirUstu(u,c,k);g.restore();kontur(KIR_YOL);return}
 // Son kesilen dilim yavaşça ayrılır.
 const son=KES?.u===u&&!az?cl((G.sn-KES.sn)/.16):1,ara=q=>KIR_ACIK*(q===u.dil.at(-1)?son:1),top=kes.reduce((n,q)=>n+ara(q),0);
 let kay=-top/2;
 for(let i=0;i<=kes.length;i++){
  const a=kes[i-1],b=kes[i],p=kirParca(a,b);if(a)kay+=ara(a);
  g.save();g.translate(kay,0);
  boya(p,c,o);g.save();g.clip(p);kirUstu(u,c,k);g.restore();kontur(p);
  if(b)kirKesiti(b,u,c,k);
  g.restore();
 }
}
// Dilimin kesik yüzü: ince beyaz hamur, içinde kıyma
function kirKesiti([x,e],u,c,k){
 const h=kirYari(x),a=Math.atan(-e),boy=h*Math.hypot(1,e);
 g.save();g.translate(x,0);g.rotate(a);
 const p=P2(`M0,${-boy}Q9.6,0 0,${boy}Q-9,0 0,${-boy}Z`);g.fillStyle=mix('#fff3d6',c,.18);g.fill(p);
 g.save();g.clip(p);g.fillStyle=mix('#8f4631','#6f3726',cl(u.b*.6));g.fill(elips(.2,.5,3.1,boy*.7));
 for(let i=0;i<7;i++){const y=(i-3)*boy*.19+.6;E((i%2?1.2:-1),y,1.45,1.15,i%3?'#b7684a':'#cf8460',i)}
 E(.7,-boy*.3,1,.75,'#6f9a4a');E(-.8,boy*.2,1,.75,'#6f9a4a');E(.4,boy*.44,1,.8,'#dc5a3e');g.restore();
 kontur(p,1.7);g.restore();
}
PARLAK.kir='M-37,-7Q-26,-11.6 -9,-12.7M-1,-12.9L7,-12.7';
Object.assign(ORN,{kir:{tip:'kir',p:1,b:1,f:3,pey:ornekKiyma(),yum:[],sus:[],ciz:[[-25,-9,-18,9],[-3.5,-10.5,3.5,10.5],[18,-9,25,9]]}});
const ORNEK_DILIM={...ORN.kir,ciz:[],dil:[[-16,.12],[16,.12]]};
const ornekUrun=(m,t)=>t==='kir'&&m.istek?.tur==='dilim'?ORNEK_DILIM:ORN[t];

/* ---- dükkânda dilimleme ---- */
let KES=null; // {u, t0 açılış, sn son kesim, bit kapanacağı an}
const KIR_ACIK=9; // iki dilim arasındaki açıklık
const KES_O=3.3,KES_ARA=11; // tahtadaki büyüklük, iki kesim arasında kalması gereken en az yer
const kesilir=u=>u.tip==='kir'&&u.p>=1&&!yanik(u)&&!dilimli(u);
// Dilimli bekleyen müşteri, tezgâhta hazır dilimlenmişlerden çoksa
const dilimGerek=()=>Math.max(0,G.must.filter(m=>!m.cik&&!m.soru&&m.gir>=.8&&m.istek?.tur==='dilim'&&m.s.length).length-G.raf.filter(u=>u.tip==='kir'&&dilimli(u)).length);
const uyum=(m,u)=>miktarPuani(m.istek,u)+(u.dil?.length&&m.istek?.tur==='dilim'?.5:0);
const KY0=()=>[612,sepetY()+6];
const kesKoord=p=>{const [x,y]=KY0();return [(p.x-x)/KES_O,(p.y-y)/KES_O]};
function kesAc(u){KES={u,t0:G.sn,sn:-9,bit:0};Ses.cal('tahta')}
function kesKapat(){if(KES)SEPX.delete(KES.u);KES=null}
// Tahtanın çevresinde de başlanabilir. Uzağa dokunmak ürünü yerine koyar.
function kesBas(p){
 if(!KES)return false;
 if(KES.bit)return true;
 const [x,y]=KY0();if(Math.abs(p.x-x)<240&&Math.abs(p.y-y)<150){d.ne='dilim';d.a=kesKoord(p);return true}
 kesKapat();return false;
}
function kesSur(p){
 if(!KES||KES.bit||!d.a)return;
 const q=kesKoord(p),a=d.a,Y1=q[1]-a[1];
 // Parmak geri dönerse kesim yeni yönden başlar.
 if(!d.yon&&Math.abs(Y1)>3)d.yon=Math.sign(Y1);
 if(d.yon&&d.son&&(q[1]-d.son[1])*d.yon<-3){d.a=d.son;d.yon=-d.yon;d.son=q;return}
 if(!d.son||(q[1]-d.son[1])*d.yon>0)d.son=q;
 if(Math.abs(Y1)<20||q[1]*d.yon<8)return;
 const e=cl((q[0]-a[0])/Y1,-.55,.55),X=a[0]-a[1]*(q[0]-a[0])/Y1;
 d.a=q;d.yon=0;d.son=null;
 const u=KES.u,l=u.dil||(u.dil=[]);
 if(Math.abs(X)>KIR_B+4)return;
 // İlk kesimden sonra dilimler iki yana açılmıştır, parmağın değdiği yer ona göre bulunur.
 const x=cl(X-l.reduce((n,z)=>n+Math.sign(X-z[0])*KIR_ACIK/2,0),-37,37);
 if(l.some(z=>Math.abs(z[0]-x)<KES_ARA)){yaz(Dl('Biraz öteden kes'),KY0()[0],KY0()[1]-96);Ses.cal('olmadi');return}
 l.push([x,e]);ETIKET.delete(u);KES.sn=G.sn;Ses.cal('cizik');Titre.cal('cizik');
 if(l.length>=2){KES.bit=G.sn+.7;say('dilim');Ses.cal('hazir',.5)}
}
function kesCiz(){
 if(!KES)return;
 if(KES.bit&&G.sn>=KES.bit||!G.raf.includes(KES.u)){kesKapat();return}
 const u=KES.u,[x,y]=KY0(),t=az?1:cl((G.sn-KES.t0)/.16),o=lerp(.82,1,t*(2-t)),n=u.dil?.length||0;
 g.save();g.globalAlpha=t;g.fillStyle='rgba(74,38,40,.3)';g.fillRect(-ex,402+SY,W+2*ex,H+ey-402-SY);
 g.translate(x,y);g.scale(o,o);
 // sapı solda, ahşap kesme tahtası
 R(-206,-66,424,150,26,'rgba(60,28,30,.28)');
 const p=P2('M-184,-76L190,-76Q212,-76 212,-54L212,54Q212,76 190,76L-184,76Q-206,76 -206,54L-206,24L-252,18Q-266,14 -266,0Q-266,-14 -252,-18L-206,-24L-206,-54Q-206,-76 -184,-76Z');
 boya(p,'#d9a06c',{d:9,k:'#8f4a2c',a:.22});g.save();g.clip(p);for(let i=0;i<9;i++)cizgi(`M-204,${-62+i*15.5}q${90+i*9},${i%2?7:-6} 210,0t206,${i%3-1}`,1.2,'#b9794a99');g.restore();
 boya(elips(-246,0,7,7),'#8d5a40',{g:0,w:2});
 urun(u,0,0,KES_O);
 // Kesilecek yerler yalnız öneridir, başka yerden de kesilir.
 if(!KES.bit){g.save();g.setLineDash([9,8]);g.globalAlpha=t*(.8+.2*Math.sin(G.sn*5));let kal=2-n;for(const X of [-16,16]){if(!kal||(u.dil||[]).some(z=>Math.abs(z[0]-X)<16))continue;kal--;const x1=(X+(u.dil||[]).reduce((s,z)=>s+Math.sign(X-z[0])*KIR_ACIK/2,0))*KES_O;cizgi(`M${x1},-66L${x1},66`,4,'#fffaf0');cizgi(`M${x1},-66L${x1},66`,2.2,'#c9584a')}g.restore()}
 g.restore();
 if(!KES.bit&&t===1)ipucu(n?Dl('Bir kez daha kes'):Dl('Parmağınla iki kez kes'),x,y-104);
 // Parmağın ucundaki bıçak
 if(d?.ne==='dilim')bicak(d.x,d.y);
}
function bicak(x,y){
 g.save();g.translate(x,y);g.rotate(-1.05);olc=1;
 boya(P2('M-4,2Q18,-20 86,-15L86,7L10,8Z'),'#e3ecea',{d:4,w:2.2});cizgi('M8,4L82,3',1.2,'#a9b9b9');
 boya(kutu(84,-17,66,22,9),'#8d5a40',{d:4,w:2.2});E(102,-6,2.6,2.6,'#e9bd5a');E(130,-6,2.6,2.6,'#e9bd5a');g.restore();
}
// Dilimli bekleyen varken bütün duran kır pidesinin üstünde çıkan küçük çağrı
function dilimRozet(x,y,o){
 const s=az?1:1+.04*Math.sin(G.sn*5);g.save();g.translate(x,y);g.scale(o*s,o*s);olc=o;
 boya(kutu(-58,-17,116,34,12),'#9bd4be',{d:3,w:2.2});g.save();g.translate(-47,7);g.rotate(-.5);g.scale(.26,.26);olc=o*.6;boya(P2('M-4,2Q18,-20 66,-15L66,7L10,8Z'),'#fffdf5',{g:0,w:1.8});boya(kutu(64,-17,42,24,8),'#8d5a40',{g:0,w:1.8});g.restore();olc=o;
 Y(Dl('Dilimle'),17,1,20,INK);g.restore();olc=1;
}
