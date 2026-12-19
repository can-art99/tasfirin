/* Deneme tarifleri. Miktar bir kilit değil, yalnızca özel siparişlerde değerlendirilir. */
const KASALAR = [
  {tip:'somun',y:225,h:108}, {tip:'simit',y:343,h:108}, {tip:'pide',y:461,h:111}
];
const KASELER = [
  {tur:'susam', ad:'Susam', x:605, y:277},
  {tur:'corek', ad:'Çörekotu', x:714, y:277}
];
const GERI=[578,369,153,66];
const ISLEM=[241,499,278,60];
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
    iz:new Set(),gecmis:[],serpme:pide?'corek':'susam',adet:{susam:0,corek:0}};
}
// Pidenin çapraz izleri. Aynı izi tekrar geçmek çukuru derinleştirmez.
const DESEN=[];
for(const yon of [-1,1]) for(const sira of [-19,0,19]){
  for(let j=-7;j<=7;j++){
    const x=j*6.2,y=yon*x*.65+sira;
    if((x/44)**2+(y/29)**2<1)DESEN.push({x,y,yon});
  }
}
function hamurda(u,x,y){
  if(u.tip==='pide')return (x/55)**2+(y/38)**2<=1;
  const r=Math.hypot(x,y);
  return r>=20.5&&r<=39.5;
}
function tirnakAt(u,x,y){
  const lx=(x-TH.x)/TH.o,ly=(y-TH.y)/TH.o;
  const once=u.iz.size;
  DESEN.forEach((q,i)=>{if(Math.hypot(lx-q.x,ly-q.y)<7.3)u.iz.add(i)});
  if(u.iz.size>once){u.salla=.6;Ses.cal('hamur',.1)}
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
  }else if(Math.abs(x-TH.x)<151&&Math.abs(y-TH.y)<96){
    G.dok.push([x,y,aci,siyah]);if(G.dok.length>72)G.dok.shift();
  }
}
function serp(u,x,y){
  if(Math.abs(x-TH.x)>163||Math.abs(y-TH.y)>108)return;
  taneBirak(u,x,y);taneBirak(u,x+rnd(-14,14),y+rnd(-14,14));
  Ses.cal('susam',.065);
}
function islemeBasla(p,u){
  if(!u||!['tirnak','serp'].includes(u.as))return false;
  if(u.as==='serp'&&ic(p,...GERI)){d.ne='geri';return true}
  if(ic(p,...ISLEM)){d.ne='islem';return true}
  if(u.as==='serp'){
    const kase=KASELER.find(b=>ic(p,b.x-53,b.y-50,106,115));
    if(kase){u.serpme=kase.tur;d.ne='serp';d.artik=0;Ses.cal('tikla');return true}
  }
  if(ic(p,216,285,326,213)){
    d.ne=u.as;d.artik=0;
    if(u.as==='tirnak')tirnakAt(u,p.x,p.y);else serp(u,p.x,p.y);
    return true;
  }
  return false;
}
function islemSur(d,u,p,m){
  if(!m)return;
  const ara=d.ne==='tirnak'?6:12;
  for(let a=ara-d.artik;a<=m;a+=ara){
    const x=lerp(d.x,p.x,a/m),y=lerp(d.y,p.y,a/m);
    if(d.ne==='tirnak')tirnakAt(u,x,y);else serp(u,x,y);
  }
  d.artik=(d.artik+m)%ara;
}

function islemOnayla(u){
  if(u.as==='tirnak'){
    if(!u.iz.size){yaz('İzlere bastır',TH.x,357);return}
    u.as='serp';Ses.cal('tahta');
  }else if(u.as==='serp'){tasi(u,'tez',kuregeKoy);if(!G.tez)u.gecmis=[]}
}

function geriAl(u){
  if(u.as!=='serp')return;
  const son=u.gecmis.pop();
  if(son){u.adet=son.adet;u.sus=son.sus;G.dok=son.dok;G.par=G.par.filter(p=>p.tur!=='susam')}
  else if(u.tip==='pide')u.as='tirnak';
}
