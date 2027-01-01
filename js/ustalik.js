/* Tarifler. Miktar bir kilit değil, yalnızca özel siparişlerde değerlendirilir. */
// Çizimle dokunma alanları aynı ölçüleri kullanır.
const BANT={}; // hamur bandı (bant.js)
// Aletler sabit bir sıraya bağlı değil: hangisi alınırsa hamura o uygulanır.
// Açıldıkları sıradalar, yerlerini yerlesim() verir.
const ALETLER = [
  {tur:'jilet',ad:Dl('Jilet')},{tur:'susam',ad:Dl('Susam')},
  {tur:'corek',ad:Dl('Çörekotu')},{tur:'yumurta',ad:Dl('Yumurta')},
  {tur:'peynir',ad:Dl('Peynir')},{tur:'kiyma',ad:Dl('Kıyma')},
  {tur:'tahin',ad:Dl('Tahin')}
];
const TH={x:492,y:369,o:3.06}, RAF={}, GERI=[], BITTI=[], COP=[], KOVA=[];
// Fırın kendi ölçüsünde çizilir, sonra küçültülüp sağa yaslanır. fx ve fy oradaki bir noktayı ekrana çevirir.
const OS=.92, OX=106, fx=x=>OX+x*OS, fy=y=>FY+11+y*OS;
const UST=88, ARA=12, KX=fx(1018), SAG=786; // üst şeridin altı, boşluk, küreğin yeri, tezgâhın sağ kenarı
const GX=i=>fx(AYAR.goz[i].x), yakinGoz=x=>[0,1,2].reduce((a,i)=>Math.abs(GX(i)-x)<Math.abs(GX(a)-x)?i:a,0);
// Üstte malzeme kutuları, altında geniş tahta, en altta hamur bandı, sağda fırın. Pişen doğrudan dükkândaki sepetine gider, yazısı RAF'ın yerinde çıkar.
const KUTU_YAN=3; // ortadaki kutunun bir yanına sığan kutu sayısı
function yerlesim(){
  const bos=Math.max(0,Math.min(170,ex*.88)),sol=14-bos,adali=ADA.sol!==0&&ADA.sol>sol,sh=84+DY*.18,bh=98+DY*.13;
  // Bant ekranın sol ucundan gelir, adanın altından geçip tahtanın sağ ucunda biter. Altında telefonun ana ekran çizgisine yer kalır.
  Object.assign(BANT,{x:-ex,y:H-9-bh,w:SAG+ex,h:bh});
  const x=adali?ADA.sol:sol,w=SAG-x,ust=UST+sh+10,h=BANT.y-8-ust;
  // İlk kutu tahtanın ortasındadır, yenisi bir sağa bir sola eklenir: sıra iki yana uzar, duran kutunun yeri değişmez.
  // Sol uçta adanın üstü de boş, sıra uzarsa oraya geçer.
  const kap=Math.min(112,(w/2-KUTU_YAN*ARA)/(KUTU_YAN+.5)),orta=x+(w-kap)/2;
  ALETLER.forEach((b,i)=>Object.assign(b,{x:orta+(i%2?1:-1)*Math.ceil(i/2)*(kap+ARA),y:UST,w:kap,h:sh}));
  Object.assign(RAF,{x:SAG-2*kap-ARA,w:2*kap+ARA,y:UST,h:sh});
  Object.assign(TH,{sol:x,w,ust,h,x:x+w/2,y:ust+34+(h-44)/2,o:Math.min((h-46)/84,(w-60)/116,3.7+DY*.003)});
  GERI.splice(0,4,x+14,ust+h-74,130,62);
  BITTI.splice(0,4,x+w-136,ust+h-74,122,62);
  COP.splice(0,4,806,H-160,122,152);
  const yh=Math.min(210,H-34-fy(372)-40);KOVA.splice(0,4,1142,H-34-yh,124,yh+6);
}
const tahtada=p=>ic(p,TH.sol,TH.ust,TH.w,TH.h);
const kutuda=(p,b)=>ic(p,b.x,b.y,b.w,b.h);
const hamurKoord=p=>[(p.x-TH.x)/TH.o,(p.y-TH.y)/TH.o];

const ISTEKLER=[
  {tur:'corek',bol:false,ad:Dl('Az çörekotlu')},
  {tur:'susam',bol:true,ad:Dl('Bol susamlı')},
  {tur:'susam',bol:false,ad:Dl('Az susamlı')},
  {tur:'corek',bol:true,ad:Dl('Bol çörekotlu')},
  {tur:'sade',ad:Dl('Sade')},
  {tur:'yumurta',ad:Dl('Bol yumurtalı')},
  {tur:'peynir',bol:false,ad:Dl('Az peynirli')},
  {tur:'peynir',bol:true,ad:Dl('Bol peynirli')},
  {tur:'dilim',ad:Dl('Dilimli')},
  {tur:'tahin',bol:false,ad:Dl('Az tahinli')},
  {tur:'tahin',bol:true,ad:Dl('Bol tahinli')}
];
function siparisSec(askida){
  if(askida)return {s:['somun']};
  const acik=aciklar(),istekler=t=>({somun:[1,2],simit:[1,2,4],pide:[0,1,2,3,4,5],acma:[0,2,4,5],pogaca:[0,2,3,4,5,6,6,7,7],kir:[0,3,4,5,8,8,8,8],catal:[0,1,2,3,3,4,5],tahinli:[1,2,4,9,9,10,10]})[t].map(i=>ISTEKLER[i]).filter(q=>q.tur==='dilim'||acikMi(q.tur==='sade'?'susam':q.tur));
  // Yeni açılanı hemen bir müşteri ister.
  const yeni=G.yeniSor.shift();
  if(yeni)return AYAR.urun[yeni]?{s:[yeni],tanit:1}:{s:[pick(yeni==='corek'?acik.filter(t=>t==='pide'||t==='acma'||t==='pogaca'||t==='kir'||t==='catal').concat('somun'):['somun'])],istek:ISTEKLER[yeni==='corek'?0:2],tanit:1};
  if(G.gel===1)return {s:['somun'],tanit:1};
  const tip=olayUrun(acik),l=istekler(tip);
  if(l.length&&Math.random()<(tip==='somun'?.3:.62))return {s:[tip],istek:pick(l)};
  const n=1+Number(Math.random()<.3+.06*Math.min(G.gun,6))+Number(Math.random()<.07*Math.min(G.gun-1,6));
  return {s:[tip,...Array.from({length:Math.min(n,3)-1},()=>pick(acik))]};
}
// Hamurun bir ucundan öbürüne bir kez geçince düşen miktar. Ürünün biçimine göre değişir.
const GECIS={simit:20,acma:32,pide:58,somun:62,pogaca:52,kir:46,catal:40,tahinli:54},gecis=(u,n)=>n/(GECIS[u.tip]*TH.o/3.7);
// Peynir hamura parça parça konur, bir geçişte düşen sayı ekrana göre değişmez.
const PEY_GECIS=16,peynirGecis=u=>u.pey.length/PEY_GECIS;
// Az için iki geçişe kadar, bol için bir geçişten fazlası iyidir. n: düşen miktar, k: kaç geçiş ettiği.
const olcuPuani=(bol,n,k)=>bol?cl((k-.25)/1.1):(1-Math.exp(-n/2))*Math.exp(-Math.max(0,k-1.25));
// Beğenmeyen müşteri neyin eksik ya da fazla olduğunu söyler.
function sikayet(m,u){
  const istek=m.istek,M=METIN_SOZ;
  if(istek.tur==='sade')return sozSec(m,M.sade);
  if(istek.tur==='dilim')return sozSec(m,M.dilimsiz);
  if(istek.tur==='yumurta')return sozSec(m,yumurtaOrani(u)?M.yumurtaAz:M.yumurtaYok);
  const pey=ICTE.includes(istek.tur),tah=istek.tur==='tahin',n=pey?u.pey.length:u.adet?.[istek.tur]||0,k=pey?peynirGecis(u):gecis(u,n),ad=pey?'peynir':istek.tur==='corek'?Dl('çörekotu'):'susam';
  if(pey&&!n)return sozSec(m,tah?M.tahinsiz:M.peynirsiz);
  if(n<1.5)return sozSec(m,M.hicYok,'',ad);
  if(pey)return sozSec(m,tah?istek.bol?M.tahinAz:M.tahinCok:istek.bol?M.peynirAz:M.peynirCok);
  if(istek.bol&&k<1)return sozSec(m,M.az);
  if(!istek.bol&&k>1.5)return sozSec(m,M.cok);
  return sozSec(m,M.baska,istek.ad);
}
function miktarPuani(istek,u){
  if(!istek)return 1;
  if(istek.tur==='dilim')return dilimli(u)?1:.3*(u.dil?.length||0);
  if(istek.tur==='yumurta')return cl(yumurtaOrani(u)/.7);
  if(ICTE.includes(istek.tur))return IC[u.tip]===istek.tur?olcuPuani(istek.bol,u.pey.length,peynirGecis(u)):0;
  const {corek=0,susam=0}=u.adet||{};
  if(istek.tur==='sade')return Math.exp(-(corek+susam)/8);
  const n=istek.tur==='corek'?corek:susam;
  const diger=corek+susam-n;
  const q=olcuPuani(istek.bol,n,gecis(u,n));
  return q*(1-.42*diger/(diger+n+1));
}
function yeniHamur(tip){
  return {tip,p:tip==='pide'?1:0,b:0,f:rnd(99),el:1,ciz:[],sus:[],iz:[],yum:[],pey:[],gecmis:[],adet:{susam:0,corek:0},harc:0,mal:{}};
}
// Her el hareketinden önce alınan görüntü. Geri al ve yarım kalan hareketler bunu kullanır.
const goruntu=u=>({tip:u.tip,ciz:u.ciz.slice(),sus:u.sus.slice(),iz:u.iz.slice(),yum:u.yum.map(y=>y.slice()),pey:u.pey.slice(),adet:{...u.adet},harc:u.harc,mal:{...u.mal},dok:G.dok.slice()});
function goruntuKoy(u,s){
  // Geri alınan malzemenin parası da geri gelir.
  const fark=u.harc-s.harc;G.para=Math.max(0,G.para+fark);if(G.ozet)G.ozet.gider=Math.max(0,G.ozet.gider-fark);u.harc=s.harc;
  // Kıyması geri alınan hamur yeniden pide olur.
  if(s.tip&&s.tip!==u.tip){u.tip=s.tip;u.p=s.tip==='pide'?1:0}
  Object.assign(u,{ciz:s.ciz.slice(),sus:s.sus.slice(),iz:s.iz.slice(),yum:s.yum.map(y=>y.slice()),pey:s.pey.slice(),adet:{...s.adet},mal:{...s.mal}});
  G.dok=s.dok.slice();G.par=G.par.filter(p=>p.tur!=='susam');
}
const imza=u=>[u.ciz.length,u.iz.length,u.yum.reduce((n,y)=>n+y.length,0),u.pey.length,u.adet.susam,u.adet.corek].join();
// Geri alınan iş katlamaysa hamur yeniden açılır, içi yerinde durur.
function geriAl(u){u.bitti=false;const s=u.gecmis.pop();if(!s)return;goruntuKoy(u,s);if(s.kat)hamurAc(u)}

/* ---- hamurun sınırları ---- */
const halka=u=>u.tip==='simit'||u.tip==='acma';
const cizilir=u=>u.tip==='somun'||u.tip==='pide'||u.tip==='kir'&&u.p>=1; // jilet atılan ürünler
const olcu=u=>u.tip==='pide'?[55,38]:u.tip==='somun'?[lerp(40,58,u.p),lerp(36,27,u.p)]:u.tip==='pogaca'?[52,lerp(44,32,u.p)]:u.tip==='kir'?[lerp(55,50,u.p),lerp(38,15.5,u.p)]:u.tip==='catal'?(u.p<CATAL_FITIL?[lerp(42,59,u.p/CATAL_FITIL),lerp(18,9,u.p/CATAL_FITIL)]:[54,21]):u.tip==='tahinli'?(u.p<1?[lerp(55,44,u.p),lerp(32,38,u.p)]:[41,41]):[41,41];
function hamurda(u,x,y){
  if(halka(u)){const r=Math.hypot(x,y);return u.p>=1&&r>=(u.tip==='acma'?11:19.5)&&r<=40}
  if(u.tip==='pogaca')return u.p>=1&&(x/50)**2+((y+13)/(y<-13?22:42))**2<=1;
  if(u.tip==='kir'&&u.p>=1)return Math.abs(y)<kirYari(x)-1;
  if(u.tip==='catal')return u.p>=1&&catalda(x,y);
  if(u.tip==='tahinli')return u.p>=1&&Math.hypot(x,y)<39.5;
  const [a,b]=olcu(u);return (x/a)**2+(y/b)**2<=1;
}
// Tutmak için simidin ortası da sayılır.
function hamuruTuttu(u,x,y){const [a,b]=olcu(u);return (x/(a+5))**2+(y/(b+5))**2<=1}
const pideIci=(x,y)=>(x/45)**2+((y+1)/29.5)**2<=1;

/* ---- yumurta ---- */
const FIRCA=8.5;
function yumurtaOrani(u){
  if(!u.yum?.length)return 0;
  let n=0,t=0;
  for(let x=-54;x<=54;x+=7)for(let y=-38;y<=38;y+=7){
    if(!hamurda(u,x,y))continue;t++;
    if(u.yum.some(q=>q.some((b,i)=>{const a=q[i-1]||b,X=b[0]-a[0],Y0=b[1]-a[1],k=cl(((x-a[0])*X+(y-a[1])*Y0)/(X*X+Y0*Y0||1));return Math.hypot(x-a[0]-k*X,y-a[1]-k*Y0)<FIRCA})))n++;
  }
  return t?n/t:0;
}

/* ---- parmak: pideye tırnak ---- */
function parmakBas(u,p){d.ne='tirnak';d.yol=[hamurKoord(p)];d.basinc=false}
function parmakSur(u,p){
  const a=d.yol.at(-1),b=hamurKoord(p);
  const n=Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/2.5);
  if(!n||d.yol.length>400)return;
  for(let i=1;i<=n;i++){
    const x=lerp(a[0],b[0],i/n),y=lerp(a[1],b[1],i/n);
    if(pideIci(x,y)){d.basinc=true;Ses.cal('hamur',.18)}
    d.yol.push([x,y]);
  }
}
function iziBitir(u,k){
  if(!k.basinc)return;
  const ic=k.yol.filter(([x,y])=>(x/45)**2+((y+1)/29.5)**2<=1);
  if(ic.length<2)return;
  const [x0,y0]=ic[0],[x1,y1]=ic.at(-1),dx=x1-x0,dy=y1-y0;
  if(Math.hypot(dx,dy)<10||Math.abs(dx)<5||Math.abs(dy)<4)return;
  // Parmağın yönünü ve konumunu koruyup ufak titremeleri yumuşat.
  const iz=ic.filter((_,i)=>i%2===0||i===ic.length-1).map(([x,y])=>{
    const t=cl(((x-x0)*dx+(y-y0)*dy)/(dx*dx+dy*dy));
    return [lerp(x,x0+t*dx,.52),lerp(y,y0+t*dy,.52)];
  });
  u.iz.push(iz);
}
function ornekIzler(){
  const izler=[];
  for(const yon of [-1,1])for(const y of [-21,0,21])
    izler.push([[-50,y-yon*30],[50,y+yon*30]]);
  return izler;
}

/* ---- malzeme ücreti: döktükçe ve sürdükçe azar azar düşer, para bitince iş durmaz ---- */
function harca(u,n,tur){
  if(bedavaMi(tur))return; // çiftlikten gelen malzeme
  // Bir üründe tutar enCok'a varınca fazlası para düşürmez.
  if(u){const m=u.mal||(u.mal={});n=Math.min(n,Math.max(0,AYAR.alet[tur].enCok-(m[tur]||0)));m[tur]=(m[tur]||0)+n}
  const a=Math.min(n,G.para);if(!a)return;G.para-=a;G.ozet.gider+=a;G.harcaSn=.25;
  if(u)u.harc+=a;if(d)d.harc=(d.harc||0)+a;
}
const tl=n=>(Math.round(n*10)/10).toLocaleString(EN_MI?'en-US':'tr-TR',{maximumFractionDigits:1});

/* ---- serpme: taneler parmağın altına tek tek, dağınık düşer ---- */
const TANE=6,PAY=.36; // her adımda düşen tane ve bir tanenin sipariş ölçüsündeki payı
function taneBirak(u,x,y,tur){
  const [lx,ly]=hamurKoord({x,y}),siyah=tur==='corek',d=rnd(T);
  if(!az&&G.par.length<110&&Math.random()<.5)G.par.push({tur:'susam',x,y:y-40,hy:y,vy:145,o:1,siyah});
  if(u&&hamurda(u,lx,ly)){
    u.adet[tur]+=PAY;
    u.sus.push({x:lx,y:ly,d,c:pick(TANE_RENK),siyah}); // hiçbiri silinmez, birikenler tek resimde tutulur
  }else if(G.dok.length<420&&Math.random()<.6)G.dok.push([x,y,d,siyah]);
}
// Aynı noktaya yığılmasın diye tane önce boş bir yer arar.
function bosMu(u,x,y){
  const [lx,ly]=hamurKoord({x,y});
  if(!u||!hamurda(u,lx,ly))return true;
  for(const z of u.sus){const X=z.x-lx,Y0=z.y-ly;if(X*X+Y0*Y0<3.6)return false}
  return true;
}
function serp(u,x,y,tur){
  if(!ic({x,y},TH.sol+16,TH.ust+16,TH.w-32,TH.h-32))return;
  harca(u,AYAR.alet[tur].gider,tur);
  for(let i=0;i<TANE;i++){
    let X,Y0,bos=false;
    for(let k=0;k<4&&!bos;k++){
      const a=rnd(T),r=TH.o*(Math.random()<.7?6.5:12)*Math.sqrt(-Math.log(1-Math.random()*.96));
      X=x+Math.cos(a)*r;Y0=y+Math.sin(a)*r*.85;bos=bosMu(u,X,Y0);
    }
    if((bos||Math.random()<.25)&&ic({x:X,y:Y0},TH.sol+14,TH.ust+14,TH.w-28,TH.h-28))taneBirak(u,X,Y0,tur);
  }
  Ses.cal('susam',.065);Titre.cal(tur);
}

/* ---- iç malzeme: poğaçaya peynir, kır pidesine kıyma, tahinli çöreğe tahin. Hamur katlanmadan önce üstüne konur, u.pey içinde durur ---- */
const PEY_TAM=10,PEY_COK=64,PEY_ARA=5,KATLA=.25; // iyi bir poğaçaya yeten parça, en fazla parça, iki parça arasındaki yol, bırakınca kendiliğinden kapanacağı yer
const IC={pogaca:'peynir',kir:'kiyma',tahinli:'tahin'},ICTE=['peynir','tahin'],IC_AD={peynir:EN_MI?'cheese':'peynir',kiyma:Dl('kıyma'),tahin:EN_MI?'tahini':'tahin'},IC_YER={peynir:Dl('Peynir poğaçaya konur'),kiyma:Dl('Kıyma pide hamuruna konur'),tahin:Dl('Tahin tahinli çöreğe sürülür')},katlanir=u=>!!IC[u?.tip];
const peynirOlur=u=>katlanir(u)&&u.p<KATLA&&!u.oto;
function peynirSerp(u,x,y){
  if(u.pey.length>=PEY_COK){if(!d.dedi){d.dedi=1;yaz(Dl`Bu kadar ${IC_AD[IC[u.tip]]} yeter`,TH.x,TH.y);Ses.cal('olmadi')}return}
  const [mx,my]=hamurKoord({x,y});let X,Y0;
  // Önce boş yer aranır. Yer kalmadıysa parça ötekilerin üstüne biner, el boşa gitmez.
  for(let k=0;k<12;k++){
    const a=rnd(T),r=rnd(k<4?9:15);X=mx+Math.cos(a)*r;Y0=my+Math.sin(a)*r;
    // Kenarda boşluk kalır ki katlayınca kapansın.
    if(u.tip==='tahinli'){X=cl(X,-46,46);Y0=cl(Y0,-23,23)}else{
    const u1=u.tip==='kir'?Math.hypot(X/45,Y0/21):Math.hypot(X/41,Y0/27);if(u1>1){X/=u1;Y0/=u1}}
    if(!u.pey.some(q=>(q[0]-X)**2+(q[1]-Y0)**2<(k<4?26:k<9?12:4)))break;
  }
  u.pey.push([X,Y0,rnd(T),rnd(4)|0]);
  harca(u,AYAR.alet[IC[u.tip]].gider,IC[u.tip]);const s=u.tip==='tahinli'?'firca':'susam';Ses.cal(s,.09);Titre.cal(s);
}

/* ---- poğaçanın ve kır pidesinin katlanması: elle çekilir ya da Katla'ya basılır, Geri al yeniden açar ---- */
const katlaVar=u=>peynirOlur(u)&&u.pey.length>0;
// Peynir seçiliyken bile hamurun üst kenarından aşağı çekmek katlamaya başlar. Kır pidesi alt kenarından da çekilir.
const ustKenar=(u,p)=>katlaVar(u)&&u.tip!=='tahinli'&&(p.y<TH.y-TH.o*26||u.tip==='kir'&&p.y>TH.y+TH.o*26);
function hamurKatla(u){u.oto=1;Ses.cal('hamur')}
function hamurAc(u){u.oto=-1;u.p=Math.min(u.p,.999);Ses.cal('hamur')}
function katlandi(u){
  u.p=1;u.oto=0;u.gecmis.push({...goruntu(u),kat:1});if(G.alet===IC[u.tip])G.alet=null;
  if(u.tip==='kir')kirKapandi(u);
  Ses.cal('tahta');toz(TH.x,TH.y+20,14,'#fff6e0');
}
function otoBitir(u){if(u.oto>0)katlandi(u);else{u.p=0;u.oto=0}}
// Yarıda bırakılan katlama kendi tamamlanır ya da geri açılır, ikisinin arasında kalmaz.
function katlaAdim(dt){
  const u=G.tez;if(!katlanir(u)||u.p<=0&&!u.oto||u.p>=1||d?.ne==='sekil')return;
  if(!u.oto)u.oto=u.p>=KATLA?1:-1;
  u.p=cl(u.p+u.oto*dt*3);if(az||u.p<=0||u.p>=1)otoBitir(u);
}

/* ---- aletler: kaptan sürükle ya da dokunup seç, hamurun üstünde gezdir ---- */
function aletSur(u,p,m){
  const tur=d.alet;
  if(tur==='susam'||tur==='corek'){
    // Kaptan gelen tutam hamura varınca dökülmeye başlar.
    if(d.kaptan&&!d.vardi){if(u&&!hamuruTuttu(u,...hamurKoord(p)))return;d.vardi=true}
    const ara=14;
    for(let a=ara-d.artik;a<=m;a+=ara)serp(u,lerp(d.x,p.x,a/m),lerp(d.y,p.y,a/m),tur);
    d.artik=(d.artik+m)%ara;return;
  }
  if(!u)return;
  const q=hamurKoord(p),ustte=hamuruTuttu(u,...q);
  if(tur==='peynir'||tur==='kiyma'||tur==='tahin'){
    if(!ustte)return;
    // Kıyma konan pide hamuru kır pidesi olur.
    if(tur==='kiyma'&&u.tip==='pide'){u.tip='kir';u.p=0;u.oto=0;u.bitti=false}
    if(IC[u.tip]!==tur){if(!d.dedi){d.dedi=1;yaz(IC_YER[tur],TH.x,TH.y);Ses.cal('olmadi')}return}
    if(u.oto||d.actim&&!peynirOlur(u))return;
    if(!peynirOlur(u)){
      // Üstüne henüz bir şey konmamış çiğ hamur peynir ya da kıyma gelince kendiliğinden açılır.
      if(u.b<.1&&!u.ciz.length&&!u.sus.length&&!u.yum.length){d.actim=1;u.bitti=false;u.gecmis=u.gecmis.filter(s=>!s.kat);hamurAc(u);return}
      if(!d.dedi){d.dedi=1;yaz(AYAR.alet[tur].baslik+(u.gecmis.some(s=>s.kat)?Dl(' için Geri al\'a bas, açılsın'):Dl(' katlamadan önce konur')),TH.x,TH.y);Ses.cal('olmadi')}return}
    const ara=PEY_ARA*TH.o;if(!d.koydu){d.koydu=1;d.artik=0;peynirSerp(u,p.x,p.y)}
    let a=ara-d.artik;for(;a<=m;a+=ara){const X=lerp(d.x,p.x,a/m),Y0=lerp(d.y,p.y,a/m);if(hamuruTuttu(u,...hamurKoord({x:X,y:Y0})))peynirSerp(u,X,Y0)}
    d.artik=m-(a-ara);return;
  }
  if(tur==='yumurta'){
    if(!ustte){d.surus=null;return}
    if(!d.surus){d.surus=[q];u.yum.push(d.surus)}
    const s=d.surus.at(-1),yol=Math.hypot(q[0]-s[0],q[1]-s[1]);if(yol>1.6){d.surus.push(q);harca(u,yol*AYAR.alet.yumurta.gider,tur);Ses.cal('firca',.16)}
  }else{
    if(ustte&&m>1&&cizilir(u))Titre.cal('kesik');
    if(ustte&&!d.kes)d.kes=[p.x,p.y];
    else if(!ustte&&d.kes){cizikAt(...d.kes,p.x,p.y);d.kes=null}
  }
}
function aletBirak(u,k){if(k.kes&&u)cizikAt(...k.kes,k.x,k.y)}

/* Hareketin izini geçmişe yazar. Değişiklik yoksa hiçbir şey eklemez. */
function hareketBitti(u,k){
  if(!u||!k.once||imza(u)===k.imza)return;
  u.gecmis.push(k.once);if(u.gecmis.length>24)u.gecmis.shift();
}

/* Küreğe giderken işçilik puanı. Eksik işlem yasak değil, yalnızca değeri düşürür. */
function ustalikPuani(u){
  if(u.tip==='kir')return (u.p>=1?1:.6)*(.6+.4*cl(u.pey.length/PEY_TAM))*(u.p>=1?[.88,.95][u.ciz.length]||1:1);
  if(!cizilir(u))return (u.p>=1?1:.45+.4*u.p)*(katlanir(u)?.55+.45*cl(u.pey.length/PEY_TAM):1);
  if(u.tip==='pide'){
    const yon=new Set(u.iz.map(z=>Math.sign((z.at(-1)[1]-z[0][1])*(z.at(-1)[0]-z[0][0])))).size;
    return u.iz.length?(yon>1?(u.iz.length>3?1:.92):.8):.65;
  }
  const n=u.ciz.length,sekil=.7+.3*u.p;
  if(n<3)return sekil*[.72,.8,.88][n];
  const o=u.ciz.map(c=>(c[0]+c[2])/2).sort((a,b)=>a-b),f=o.slice(1).map((x,i)=>x-o[i]);
  const ac=u.ciz.map(c=>{const q=Math.atan2(c[3]-c[1],c[2]-c[0]);return q<0?q+Math.PI:q}),ay=Math.max(...ac)-Math.min(...ac);
  return sekil*cl(1.08-(Math.max(...f)-Math.min(...f))/40*.5-Math.min(ay,Math.PI-ay)*.45,.55,1);
}
