/* ============ HAMUR BANDI: hamurlar soldaki bantta döner, oyuncu istediğini alıp tahtaya koyar ============
   Yerler "göz" ile ölçülür: bir göz iki hamurun arasıdır, 0 bandın görünen üst kenarıdır.
   Hız ayarlar.js içindeki AYAR.bant.gecis değeridir. */
Object.assign(BANT,{oge:[],faz:0,sira:0,ust:0,son:{},yeni:[],sn:0,degis:0});
const BU=31,BA=21; // üstteki ve alttaki ahşap ağzın boyu
const gozBoy=()=>104+DY*.1,gozSayi=()=>(BANT.h-BU-BA)/gozBoy(),gozY=y=>BANT.y+BU+y*gozBoy();
const bantta=p=>ic(p,BANT.x,BANT.y,BANT.w,BANT.h);
// İki hamurun arasına basılırsa yakın olan alınır.
const bantTut=p=>bantta(p)?BANT.oge.find(o=>Math.abs(gozY(o.y)-p.y)<=gozBoy()/2):null;

/* Bekleyen müşterilerin istediği ama daha başlanmamış ürünler, en az vakti kalan önde. */
function eksikler(){
  const el=[G.tez,...G.kurek.u,...G.goz.flat(),...G.raf].filter(u=>u&&!yanik(u)),l=[];
  for(const m of G.must.filter(m=>!m.cik&&!(m.fakir&&G.aski.length)).sort((a,b)=>a.kal-b.kal))for(const t of m.s){
    const i=el.findIndex(u=>u.tip===t&&(u===G.tez||miktarPuani(m.istek,u)>=.52));
    if(i<0)l.push(t);else el.splice(i,1);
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
  return sec(URUNLER.filter(t=>yeri(t)===1||yeri(t)===2&&!bekler).map(t=>[puan(t),t]).sort((a,b)=>b[0]-a[0])[0][1]);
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
  // Alınmayan hamur aşağıdan girer, sonra yeniden döner. Parası yalnız tahtaya konunca düşer.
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
  else urun(HAMPIDE,X,Y0,o,1);
}
// Bandın duran parçaları tezgâhla birlikte bir kez boyanır.
function bantGovde(){
  const {x,y,w,h}=BANT;
  R(x+4,y+6,w,h,16,'#59372c33');boya(kutu(x,y,w,h,16),'#cf9a73',{d:6});
  const p=kutu(x+10,y+12,w-20,h-24,4);boya(p,'#fff6e4',{d:6,w:1.9});
  g.save();g.clip(p);for(let i=0;i<w*h*.0022;i++)E(x+10+sr()*(w-20),y+12+sr()*(h-24),.5+sr(),.5+sr()*.6,'#e6cfa9');g.restore();
}
// Bandın iki ucu: hamurlar üstteki ağızdan çıkar, alttakine girer.
function bantAgiz(){
  const {x,y,w,h}=BANT,X=x+w/2,sacak=(Y0,n)=>{for(let i=0;i<n;i++){const a=(w-22)/n;boya(P2(`M${x+11+i*a},${Y0}l0,7q${a/2},9 ${a},0l0,-7Z`),i%2?'#fff6e4':'#a3cfca',{g:0,w:1.6})}};
  sacak(y+BU-3,7);
  boya(kutu(x-3,y-1,w+6,BU,12),'#c98d5c',{d:5});kagit(X-44,y+3,88,23,7);Y('Hamur',X,y+15,19,INK);
  boya(kutu(x-3,y+h-BA,w+6,BA+1,10),'#c98d5c',{d:5});cizgi(`M${x+14},${y+h-BA/2}L${x+w-14},${y+h-BA/2}`,1.2,'#8e5a3c');
}
// Her hamur etiketiyle bir kez kendi tuvaline çizilir, bant dönerken yalnız yeri değişir.
let bantResim={},bantOlcu='';
function bantTuval(ad,w,h,ciz1){
  const k=S*dpr,im=[k,BANT.x,BANT.w,H].join();if(im!==bantOlcu){bantResim={};bantOlcu=im}
  if(bantResim[ad])return bantResim[ad];
  const c=document.createElement('canvas'),o=g,e=olc;c.width=Math.ceil(w*k);c.height=Math.ceil(h*k);g=c.getContext('2d');g.scale(k,k);olc=1;ciz1();g=o;olc=e;return bantResim[ad]=c;
}
function ogeCiz(o){
  const w=BANT.w-20,h=gozBoy(),acik=acikMi(o.tip),b=h-34;
  g.drawImage(bantTuval(o.tip+acik+!!o.yeni,w,h,()=>{
    if(!acik)g.globalAlpha=.5;hamurOrnek(o.tip,w/2,4+b/2,Math.min(w-16,b*1.62),b-6);g.globalAlpha=1;
    const e=Math.min(w-10,104);boya(kutu(w/2-e/2,h-32,e,28,8),acik&&!o.yeni?'#fffaf0':'#f6cf6a',{g:0,w:1.9});
    sigdir(acik?AYAR.urun[o.tip].baslik:KALEM[o.tip].bedel+' ₺',w/2,h-18,21,e-12,INK,'center');
  }),BANT.x+10,gozY(o.y)-h/2,w,h);
}
function bantCiz(){
  const {x,y,w,h}=BANT,a=y+12,b=y+h-12;
  g.save();g.beginPath();g.rect(x+11,a,w-22,b-a);g.clip();
  // Kenardaki kesik çizgiler ve dikişler hamurla birlikte kayar.
  g.lineCap='butt';g.strokeStyle='#a3cfca';g.lineWidth=4;const G1=gozBoy()/6;g.setLineDash([G1*.62,G1*.38]);g.lineDashOffset=-gozY(BANT.faz)+a;
  for(const q of [x+17,x+w-17]){g.beginPath();g.moveTo(q,a);g.lineTo(q,b);g.stroke()}g.setLineDash([]);
  if(!az)for(let i=-1;i<gozSayi()+1;i++){const Y0=gozY(BANT.faz+i);cizgi(`M${x+24},${Y0}L${x+w-24},${Y0}`,1.3,'#d9bd93')}
  for(const o of BANT.oge)if(o!==d?.oge)ogeCiz(o);
  g.restore();
  g.drawImage(bantTuval('agiz',w+12,h+12,()=>{g.translate(6-x,6-y);bantAgiz()}),x-6,y-6,w+12,h+12);
}
