/* Deneme tarifleri. Miktar bir kilit değil, yalnızca özel siparişlerde değerlendirilir. */
// Çizimle dokunma alanları aynı ölçüleri kullanır.
const KASALAR = ['somun','simit','pide'].map((tip,i)=>({tip,y:208+i*126,h:117}));
const KASELER = [{tur:'susam',ad:'Susam'},{tur:'corek',ad:'Çörekotu'}];
const TH={x:492,y:369,o:3.06}, RAF={}, JILET={}, GERI=[], ISLEM=[];
const COP=[781,466,102,124];
function yerlesim(){
  const bos=Math.min(170,ex*.88),sol=14-bos,gen=197+bos*.43;
  for(const a of KASALAR)Object.assign(a,{x:sol,w:gen});
  Object.assign(RAF,{x:sol,w:gen,y:85,h:107});
  const x=sol+gen+14,w=753-x;
  Object.assign(TH,{sol:x,w,x:x+w/2,y:369,o:3.06});
  const kap=(w-22)*.36;
  KASELER.forEach((b,i)=>Object.assign(b,{x:x+i*(kap+11),y:85,w:kap,h:107}));
  Object.assign(JILET,{x:x+2*(kap+11),y:85,w:w-2*(kap+11),h:107});
  GERI.splice(0,4,TH.x-215,505,146,60);
  ISLEM.splice(0,4,TH.x-56,505,271,60);
}
const tahtada=p=>ic(p,TH.sol,205,TH.w,373);
const calismaAlani=p=>ic(p,TH.sol,209,TH.w,296);
const kutuda=(p,b)=>ic(p,b.x,b.y,b.w,b.h);
const hamurKoord=p=>[(p.x-TH.x)/TH.o,(p.y-TH.y)/TH.o];

const ISTEKLER=[
  {tur:'corek',bol:false,ad:'Az çörekotlu'},
  {tur:'susam',bol:true,ad:'Bol susamlı'},
  {tur:'susam',bol:false,ad:'Az susamlı'},
  {tur:'corek',bol:true,ad:'Bol çörekotlu'},
  {tur:'sade',ad:'Sade'}
];
function siparisSec(askida){
  if(askida)return {s:['somun']};
  if(G.gel===1)return {s:['pide'],istek:ISTEKLER[0]};
  if(G.gel===2)return {s:['simit'],istek:ISTEKLER[1]};
  if(G.gel===3)return {s:['somun']};
  const tip=pick(['somun','simit','pide']);
  if(tip!=='somun'&&Math.random()<.68)
    return {s:[tip],istek:pick(tip==='simit'?[ISTEKLER[1],ISTEKLER[2],ISTEKLER[4]]:ISTEKLER)};
  const n=1+Number(Math.random()<.35+.08*G.gun)+Number(Math.random()<.1*(G.gun-1));
  return {s:[tip,...Array.from({length:n-1},()=>pick(['somun','simit','pide']))]};
}
function miktarPuani(istek,u){
  if(!istek)return 1;
  const {corek=0,susam=0}=u.adet||{};
  if(istek.tur==='sade')return Math.exp(-(corek+susam)/8);
  const n=istek.tur==='corek'?corek:susam;
  const diger=corek+susam-n;
  // Az için küçük bir tutam, bol için gittikçe azalan ek fayda.
  const q=istek.bol?1-Math.exp(-n/30):(1-Math.exp(-n/2))*Math.exp(-Math.max(0,n-14)/30);
  return q*(1-.42*diger/(diger+n+1));
}
function yeniHamur(tip){
  const pide=tip==='pide';
  return {tip,p:pide?1:0,as:pide?'tirnak':'sekil',b:0,f:rnd(99),el:1,ciz:[],sus:[],
    iz:[],gecmis:[],serpme:pide?'corek':'susam',adet:{susam:0,corek:0}};
}
// Her el hareketi kendi yolunu taşır. Fırındaki ve raftaki ürün aynı yolu çizer.
function parmakBas(u,p){
  d.ne='tirnak';d.yol=[hamurKoord(p)];d.basinc=false;
}
function parmakSur(u,p){
  const a=d.yol.at(-1),b=hamurKoord(p);
  const n=Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/2.5);
  if(!n||d.yol.length>400)return;
  for(let i=1;i<=n;i++){
    const x=lerp(a[0],b[0],i/n),y=lerp(a[1],b[1],i/n);
    if((x/45)**2+((y+1)/29.5)**2<=1){
      d.basinc=true;
      Ses.cal('hamur',.18);
    }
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

function hamurda(u,x,y){
  if(u.tip==='pide')return (x/55)**2+(y/38)**2<=1;
  const r=Math.hypot(x,y);
  return r>=20.5&&r<=39.5;
}

function taneBirak(u,x,y){
  const lx=(x-TH.x)/TH.o,ly=(y-TH.y)/TH.o;
  if(!d.kaydedildi){
    u.gecmis.push({sus:u.sus.slice(),adet:{...u.adet},dok:G.dok.slice()});
    if(u.gecmis.length>16)u.gecmis.shift();
    d.kaydedildi=true;
  }
  const siyah=u.serpme==='corek',aci=rnd(T);
  if(!az&&G.par.length<86)G.par.push({tur:'susam',x,y:y-40,hy:y,vy:145,o:1,siyah});
  if(hamurda(u,lx,ly)){
    u.adet[u.serpme]++;
    const tane={a:Math.atan2(ly,lx),r:Math.hypot(lx,ly),d:aci,c:pick(['#fff0cb','#f7d596','#ffe7b8']),siyah};
    // Çizim bütçesi sınırlı, sayım ve serpmeye devam etmek serbest.
    if(u.sus.length<240)u.sus.push(tane);
    else u.sus[(u.adet.susam+u.adet.corek-1)%240]=tane;
  }else if(Math.abs(x-TH.x)<202&&Math.abs(y-TH.y)<124){
    G.dok.push([x,y,aci,siyah]);if(G.dok.length>72)G.dok.shift();
  }
}
function serp(u,x,y){
  if(Math.abs(x-TH.x)>203||Math.abs(y-TH.y)>125)return;
  taneBirak(u,x,y);taneBirak(u,x+rnd(-14,14),y+rnd(-14,14));
  Ses.cal('susam',.065);
}
function islemeBasla(p,u){
  if(!u||!['tirnak','serp'].includes(u.as))return false;
  if(ic(p,...GERI)){d.ne='geri';return true}
  if(ic(p,...ISLEM)){d.ne='islem';return true}
  if(u.as==='serp'){
    const kase=KASELER.find(b=>kutuda(p,b));
    if(kase){u.serpme=kase.tur;d.ne='serp';d.artik=0;Ses.cal('tikla');return true}
  }
  if(calismaAlani(p)){
    d.ne=u.as;d.artik=0;
    if(u.as==='tirnak')parmakBas(u,p);else serp(u,p.x,p.y);
    return true;
  }
  return false;
}
function islemSur(d,u,p,m){
  if(!m)return;
  if(d.ne==='tirnak'){parmakSur(u,p);return}
  const ara=14;
  for(let a=ara-d.artik;a<=m;a+=ara){
    const x=lerp(d.x,p.x,a/m),y=lerp(d.y,p.y,a/m);
    serp(u,x,y);
  }
  d.artik=(d.artik+m)%ara;
}

function islemOnayla(u){
  if(u.as==='tirnak'){
    if(!u.iz.length){yaz('Çapraz kaydır',TH.x,360);return}
    u.as='serp';Ses.cal('tahta');
  }else if(u.as==='serp'){tasi(u,'tez',kuregeKoy);if(!G.tez)u.gecmis=[]}
}

function geriAl(u){
  if(u.as==='tirnak'){u.iz.pop();return}
  if(u.as!=='serp')return;
  const son=u.gecmis.pop();
  if(son){u.adet=son.adet;u.sus=son.sus;G.dok=son.dok;G.par=G.par.filter(p=>p.tur!=='susam')}
  else if(u.tip==='pide')u.as='tirnak';
}
