/* ============ HAMUR BANDI: hamurlar tezgâhın altındaki bantta soldan sağa döner, oyuncu istediğini alıp tahtaya koyar ============
   Yerler "göz" ile ölçülür: bir göz iki hamurun arasıdır, 0 ekranın sol kenarıdır.
   Hız ayarlar.js içindeki AYAR.bant.gecis değeridir. */
Object.assign(BANT,{oge:[],faz:0,sira:0,ust:0,son:{},yeni:[],sn:0,degis:0});
const AGZ=30,RAY=9; // sağdaki ahşap ağzın eni, bandın üstündeki ve altındaki rayın boyu
const gozBoy=()=>126+DY*.08,gozSayi=()=>(BANT.w-AGZ)/gozBoy(),gozX=y=>BANT.x+y*gozBoy();
const bantta=p=>ic(p,BANT.x-20,BANT.y-4,BANT.w+20,BANT.h+30);
// Kır pidesi gibi başka hamurdan yapılan ürün bantta ayrıca geçmez, siparişi o hamuru getirir.
const HAMURLAR=Object.keys(AYAR.urun).filter(t=>!AYAR.urun[t].gerek),hamuru=t=>AYAR.urun[t].gerek||t;
// İki hamurun arasına basılırsa yakın olan alınır.
const bantTut=p=>bantta(p)?BANT.oge.find(o=>Math.abs(gozX(o.y)-p.x)<=gozBoy()/2):null;

/* Bekleyen müşterilerin istediği ama daha başlanmamış ürünlerin hamurları, en az vakti kalan önde. */
function eksikler(){
  const el=[G.tez,...G.kurek.u,...G.goz.flat(),...G.raf].filter(u=>u&&!yanik(u)),l=[];
  for(const m of G.must.filter(m=>!m.cik&&!(m.fakir&&G.aski.length)).sort((a,b)=>a.kal-b.kal))for(const t of m.s){
    // Tahtadaki işlenmemiş pide hamuru kır pidesi de olabilir. Dilimleme sonradan yapılır, burada aranmaz.
    const i=el.findIndex(u=>u===G.tez?u.tip===t||u.tip===hamuru(t)&&!u.gecmis.length:u.tip===t&&(m.istek?.tur==='dilim'||miktarPuani(m.istek,u)>=.52));
    if(i<0)l.push(hamuru(t));else el.splice(i,1);
  }
  return l;
}
/* Banda sıradaki hamur. Önce bekleyen siparişin bantta görünmeyen hamuru gelir, o yoksa hepsi sırayla döner. */
function bantSec(){
  const l=eksikler(),n=gozSayi(),var1=BANT.oge.filter(o=>o.y<n*.7&&o!==d?.oge).map(o=>o.tip),sec=t=>{BANT.son[t]=++BANT.sira;return {tip:t}};
  if(BANT.yeni.length)return {...sec(BANT.yeni.shift()),yeni:1};
  // Üst üste en çok iki kez, yoksa bantta seçecek bir şey kalmaz ve öteki hamurlar hiç geçmez.
  if(BANT.ust<2)for(const t of l){const i=var1.indexOf(t);if(i<0){BANT.ust++;return sec(t)}var1.splice(i,1)}
  BANT.ust=0;
  // Günü gelen ama alınmamış ürün fiyat etiketiyle arada bir geçer, bantta aynı anda bir tane olur.
  const bekler=BANT.oge.some(o=>!acikMi(o.tip)),puan=t=>(BANT.sira+1-(BANT.son[t]??-3))*(l.includes(t)?1.7:1)*(acikMi(t)?1:.5)+rnd(.9);
  return sec(HAMURLAR.filter(t=>yeri(t)===1||yeri(t)===2&&!bekler).map(t=>[puan(t),t]).sort((a,b)=>b[0]-a[0])[0][1]);
}
// Yeni açılan ürün hemen bantta görünür.
function bantaYeni(t){const o=G.ekran==='oyun'&&BANT.oge.find(o=>o.tip===t);if(o)o.yeni=1;else BANT.yeni.push(t)}
function bantKur(){
  Object.assign(BANT,{oge:[],faz:.5,sira:0,ust:0,son:{},degis:0});
  if(az)return azDoldur();
  for(let y=0;y<gozSayi()+.5;y++)BANT.oge.push({...bantSec(),y});
}
// Parmak bandın üstündeyken bant bekler, böylece yanlış hamura basmak zorlaşır.
function bantAdim(dt){
  if(d?.ne==='hamur'&&bantta(d))return;
  BANT.sn+=dt;if(az)return azDoldur(dt);
  const v=dt/AYAR.bant.gecis;BANT.faz+=v;for(const o of BANT.oge)o.y+=v;
  // Alınmayan hamur sağdaki ağza girer, sonra yeniden döner. Parası yalnız tahtaya konunca düşer.
  const n=gozSayi()+.5;BANT.oge=BANT.oge.filter(o=>o.y<n);
  if(BANT.faz>=1){BANT.faz-=1;BANT.oge.unshift({...bantSec(),y:BANT.faz-.5})}
}
/* Az hareket ayarında bant durur: alınan yer dolar, bekleyen siparişin hamuru hemen gelir, ötekiler arada bir değişir. */
function azDoldur(dt=0){
  if(d?.ne==='hamur')return;
  const N=Math.floor(gozSayi()),bas=(gozSayi()-N)/2+.5,l=eksikler(),koy=i=>{const s=bantSec();BANT.oge.push({...s,y:bas+i,i,sn:BANT.sn})};
  BANT.oge=BANT.oge.filter(o=>o.i<N);
  for(let i=0;i<N;i++)if(!BANT.oge.some(o=>o.i===i))koy(i);
  const eksik=l.some(t=>!BANT.oge.some(o=>o.tip===t));BANT.degis+=dt;
  if(!eksik&&BANT.degis<AYAR.bant.gecis*1.5)return;
  const o=BANT.oge.filter(o=>!l.includes(o.tip)).sort((a,b)=>a.sn-b.sn)[0];BANT.degis=0;
  if(o){BANT.oge.splice(BANT.oge.indexOf(o),1);koy(o.i)}
}

/* ---- çizim ---- */
// Hamurun bantta ve parmağın altında duran çiğ hali. w ve h sığacağı yer.
function hamurOrnek(tip,X,Y0,w,h){
  const o=Math.min(h/84,w/112);
  if(tip==='somun')urun(HAMUR,X,Y0,o*1.05,.92);
  else if(tip==='simit'){
    const l=Math.min(150,w),k=Math.min(32,h*.5),n=Math.round((l-26)/21),a=(l-26)/n;
    R(X-l/2+2,Y0-k/2+5,l,k,k/2,'#4a1f352e');
    boya(kutu(X-l/2,Y0-k/2,l,k,k/2),'#faecd6',{d:5,k:'#ac7451',w:2.3});
    for(let q=0;q<n;q++)cizgi('M'+(X-l/2+13+a*(q+.5)-5)+','+(Y0+k*.26)+'q6,-3 9,'+(-k*.54),1.5,'#bc9071');
  }else if(tip==='acma')urun({tip:'acma',p:.5,b:0,sus:[]},X,Y0,Math.min(w/112,h/34),1);
  else if(tip==='pogaca')urun({tip:'pogaca',p:1,b:0,sus:[]},X,Y0,o*1.12,1);
  else if(tip==='catal')urun({tip:'catal',p:1,b:0,sus:[]},X,Y0,Math.min(w/112,h/50),1);
  else if(tip==='tahinli')urun({tip:'tahinli',p:1,b:0,sus:[],pey:[]},X,Y0,Math.min(h/86,w/100),1);
  else urun(HAMPIDE,X,Y0,o,1);
}
// Bandın duran parçaları tezgâhla birlikte bir kez boyanır. Sol ucu ekranın dışına taşar.
function bantGovde(){
  const {x,y,w,h}=BANT,a=x-30,e=w+30;
  R(a,y+7,e+3,h,12,'#59372c33');boya(kutu(a,y,e,h,12),'#cf9a73',{d:6});
  const p=kutu(a,y+RAY,e-14,h-2*RAY,3);boya(p,'#fff6e4',{d:6,w:1.9});
  g.save();g.clip(p);for(let i=0;i<w*h*.0022;i++)E(x+sr()*w,y+RAY+sr()*(h-2*RAY),.5+sr(),.5+sr()*.6,'#e6cfa9');g.restore();
}
// Bandın sağ ucu: alınmayan hamurlar bu ağızdan içeri girer.
function bantAgiz(){
  const {x,y,w,h}=BANT,X=x+w-AGZ,n=5,a=(h-2*RAY)/n;
  for(let i=0;i<n;i++)boya(P2(`M${X+4},${y+RAY+i*a}l-8,0q-9,${a/2} 0,${a}l8,0Z`),i%2?'#fff6e4':'#a3cfca',{g:0,w:1.6});
  boya(kutu(X,y-4,AGZ+2,h+8,11),'#c98d5c',{d:5});cizgi(`M${X+AGZ/2+1},${y+12}l0,${h-24}`,1.2,'#8e5a3c');
}
// Her hamur etiketiyle bir kez kendi tuvaline çizilir, bant dönerken yalnız yeri değişir.
let bantResim={},bantOlcu='';
function bantTuval(ad,w,h,ciz1){
  const k=S*dpr,im=[k,BANT.x,BANT.w,H].join();if(im!==bantOlcu){bantResim={};bantOlcu=im}
  if(bantResim[ad])return bantResim[ad];
  const c=document.createElement('canvas'),o=g,e=olc;c.width=Math.ceil(w*k);c.height=Math.ceil(h*k);g=c.getContext('2d');g.scale(k,k);olc=1;ciz1();g=o;olc=e;return bantResim[ad]=c;
}
function ogeCiz(o){
  const w=gozBoy(),h=BANT.h-2*RAY,acik=acikMi(o.tip),b=h-29;
  const c=bantTuval(o.tip+acik+!!o.yeni,w,h,()=>{
    if(!acik)g.globalAlpha=.5;hamurOrnek(o.tip,w/2,3+b/2,w-22,b-3);g.globalAlpha=1;
    boya(kutu(w/2-48,h-28,96,25,8),acik&&!o.yeni?'#fffaf0':'#f6cf6a',{g:0,w:1.9});
    sigdir(acik?AYAR.urun[o.tip].kisa||AYAR.urun[o.tip].baslik:KALEM[o.tip].bedel+' ₺',w/2,h-15.5,20,84,INK,'center');
  });g.drawImage(c,gozX(o.y)-w/2,BANT.y+RAY,c.width/S/dpr,c.height/S/dpr);
}
function bantCiz(){
  const {x,y,w,h}=BANT,a=y+RAY,b=y+h-RAY;
  g.save();g.beginPath();g.rect(x-20,a+1,w,b-a-2);g.clip();
  // Kenardaki kesik çizgiler ve dikişler hamurla birlikte kayar.
  g.lineCap='butt';g.strokeStyle='#a3cfca';g.lineWidth=3.5;const G1=gozBoy()/7;g.setLineDash([G1*.62,G1*.38]);g.lineDashOffset=-BANT.faz*gozBoy();
  for(const q of [a+5,b-5]){g.beginPath();g.moveTo(x,q);g.lineTo(x+w,q);g.stroke()}g.setLineDash([]);
  if(!az)for(let i=-1;i<gozSayi()+1;i++){const X=gozX(BANT.faz+i);cizgi(`M${X},${a+11}L${X},${b-11}`,1.3,'#d9bd93')}
  for(const o of BANT.oge)if(o!==d?.oge)ogeCiz(o);
  g.restore();
  const X=x+w-AGZ-20;g.drawImage(bantTuval('agiz',AGZ+30,h+20,()=>{g.translate(-X,10-y);bantAgiz()}),X,y-10,AGZ+30,h+20);
}
