/* ============ ÇİFTLİĞE GÖNDER ============
   Gün sonunda tezgâhta kalan ürünler istenirse çiftliğe gider. Ürün başına 1 gönül, günde en çok 5. Para vermez.
   Arada çiftlikten yumurta ya da peynir gelir, ertesi gün o malzeme bedava olur. Yanıklar gönderilmez. */
const CIFTLIK={enCok:5,hediye:.35,enAz:2,ara:3}; // en çok gönül, hediye olasılığı, hediye için en az ürün, iki hediye arasındaki gün
const METIN_CIFTLIK={
 soz:[Dl('Tavuklar bayram edecek!'),Dl('Keçi bunları görmesin, üstüme atlar.'),Dl('Kazlar kapıda bekliyor.'),Dl('Eşek simide bayılır, bilesin.'),Dl('Eline sağlık usta, boşa gitmedi.')],
 hediye:{yumurta:Dl('Tavuklardan selam var. Yarın yumurta benden!'),peynir:Dl('Bizim peynirden getireceğim. Yarın benden!')}};
Object.assign(KISI,{ciftci:{t:'#dba27c',u:'#c75d4c',w:45,c:-92,j:34}});
KAS.ciftci='#8a5a34';BURUN.ciftci=[11,9.5];CANLI.ten([KISI.ciftci.t,...[.08,.22].map(q=>mix(KISI.ciftci.t,'#c4695a',q))]);
KISI_CIZ.ciftci={
 ust(b){
  g.save();g.clip(GOVDE);for(const x of[-84,-62,-40,40,62,84])cizgi(`M${x},-96L${x},40`,5,'#9c4238');for(const y of[-66,-44,-22,0])cizgi(`M-110,${y}L110,${y}`,5,'#9c4238');g.restore();
  b('M-26,-97L0,-72L26,-97L15,-100L0,-84L-15,-100Z','#d9786a',{g:0});
  b('M-36,-58L36,-58L44,40L-44,40Z','#5f86a6',{d:5});for(const s of[-1,1]){b(`M${s*46},-90L${s*32},-95L${s*24},-52L${s*36},-52Z`,'#5f86a6',{d:3});boya(elips(s*30,-53,4.6,4.6),'#f0c04f',{g:0,w:1.6})}
  b('M-18,-38L18,-38L16,-14L-16,-14Z','#6f97b6',{g:0,w:1.8})},
 sac(b){
  // sakal, bıyık ve ağzında saman
  b('M-45,-140C-46,-104 -30,-74 0,-74C30,-74 46,-104 45,-140C36,-124 24,-120 0,-121C-24,-120 -36,-124 -45,-140Z','#a56c3f',{d:4,i:.22});
  b('M0,-126C-9,-135 -26,-132 -33,-117C-22,-111 -8,-112 0,-117C8,-112 22,-111 33,-117C26,-132 9,-135 0,-126Z','#bb7f4c',{d:2,w:1.9});
  cizgi('M8,-108L48,-118',5);cizgi('M8,-108L48,-118',2.4,'#efd07c');
  b('M-46,-182C-54,-214 -32,-234 2,-233C36,-232 54,-212 46,-182C22,-191 -22,-191 -46,-182Z','#d9a441',{d:6});b('M-48,-184C-26,-193 30,-193 52,-183C66,-178 70,-170 62,-168C38,-176 -20,-176 -46,-171Z','#b9832f',{d:3,w:2.2});boya(elips(2,-233,5,3.6),'#b9832f',{g:0,w:1.7})}};

const ciftKalan=()=>G.raf.filter(u=>!yanik(u));
const bedavaMi=t=>!!G.bedava&&G.bedava.t===t&&G.bedava.gun===G.gun;
const CIF=[0,0,0,0]; // düğmenin yeri, ozet() her karede yazar
function ciftGonder(){
 const l=ciftKalan();if(!l.length||G.cift)return;
 const n=l.length,puan=Math.min(CIFTLIK.enCok,n),sec=['yumurta','peynir'].filter(acikMi);
 gonul(puan);
 // G.gun gün sonunda ilerlemiştir, hediye yeni açılacak günündür.
 const h=n>=CIFTLIK.enAz&&sec.length&&G.gun-(G.bedava?.gun||0)>=CIFTLIK.ara&&Math.random()<CIFTLIK.hediye?pick(sec):null;
 if(h)G.bedava={t:h,gun:G.gun};
 G.cift={l:l.slice(0,9),n,puan,h,sn:G.sn,soz:h?METIN_CIFTLIK.hediye[h]:pick(METIN_CIFTLIK.soz),d:0};
 G.raf=G.raf.filter(yanik);Ses.cal('tikla');sakla();
}
// Tahtanın alt satırı: kalan ürün varsa gönderme düğmesi, gönderilince sonucu.
function ciftSatir(X,w,q){
 const c=G.cift,n=ciftKalan().length;
 if(c){const s=az?9:G.sn-c.sn;if(s<CIFT_SURE-.5)return true;if(s>CIFT_SURE+6)return false;
  sigdir(Dl`Çiftliğe ${c.n} ürün gitti, +${c.puan} gönül.`+(c.h?Dl` Yarın ${AYAR.alet[c.h].baslik.toLocaleLowerCase(DIL)} bedava!`:''),X+w/2,414,24,w-120,'#ffe08a','center',700);return true}
 if(!n)return false;
 CIF.splice(0,4,X+w-300,394+q,238,50);sigdir(Dl`Tezgâhta ${n} ürün kaldı`,X+62,418,26,250,'#fff4dc','left',700);dgm(Dl('Çiftliğe gönder'),X+w-300,399,238,42,null,{b:24,...YESIL});return true;
}
/* Çiftçi sağdan gelir, ürünler kasasına dolar, soldan çıkar. Dokununca geçilir. */
const CIFT_SURE=5;
function ciftSahne(M){
 const c=G.cift;if(!c||az)return;const s=G.sn-c.sn;if(s>CIFT_SURE)return;
 const yum=k=>k*k*(3-2*k),gir=yum(cl(s/.8)),cik=yum(cl((s-4.1)/.9)),x=M+(1-gir)*(W+ex-M+170)-cik*(M+ex+170),yur=(s<.8||s>4.1)?Math.abs(Math.sin(s*10))*-8:0,y=H-76+yur,n=c.l.length;
 const kon=i=>{const t=cl((s-1-i*.13)/.42);return t};
 kisi({tip:'ciftci',px:x,py:y,po:1,sab:1,kal:1,gir:1,cik:0,ruh:s>2.3?1:0,f:0});
 g.save();g.translate(x,y);
 const yer=i=>[(i%5-2)*37+(i>4?18:0),i>4?-52:-28];
 boya(P2('M-116,-22L116,-22L106,-4L-106,-4Z'),'#7a4a33',{g:0,w:2.2});
 const sira=c.l.map((u,i)=>i).sort((a,b)=>(b>4)-(a>4));
 for(const i of sira){const t=kon(i);if(t<=0)continue;const [a,b]=yer(i),e=yum(t);urun(c.l[i],lerp(-330+i*8,a,e),lerp(-10,b,e)-Math.sin(e*Math.PI)*62,.52*URUN_OLCU[c.l[i].tip],1,false);if(t>=1&&!(c.d>>i&1)){c.d|=1<<i;Ses.cal('tahta',.05);Titre.cal('susam')}}
 // kasanın önü
 const p=kutu(-120,-10,240,96,8);boya(p,'#c98a5b',{d:7});for(const k of[22,52])cizgi(`M-118,${k}L118,${k}`,2.4,'#7a4a33');for(const q of[-1,1])for(const k of[6,37,68])E(q*106,k,2.8,2.8,'#7a4a33');
 for(const q of[-1,1]){boya(elips(q*98,-8,16,13),KISI.ciftci.t,{d:3,w:2.2});for(const k of[-5,3])cizgi(`M${q*98+k},-3l0,7`,1.5)}
 g.restore();
 if(s>2.2&&s<4.1){const a=cl((s-2.2)*6);g.save();g.globalAlpha=a;g.font='700 25px "Baloo 2",sans-serif';const w=g.measureText(c.soz).width+48,X=cl(x-w/2,14,W-w-14),yy=y-316;boya(kutu(X,yy,w,54,18),'#fffaf0',{d:3});boya(P2(`M${x-14},${yy+50}L${x+2},${yy+72}L${x+16},${yy+50}Z`),'#fffaf0',{g:0});R(x-12,yy+44,26,8,0,'#fffaf0');Y(c.soz,X+w/2,yy+28,25,INK,'center',700);g.restore()}
}
const ciftGec=()=>G.cift&&!az&&G.sn-G.cift.sn<CIFT_SURE-.5?(G.cift.sn=G.sn-CIFT_SURE,true):false;
function bedavaHaber(){if(bedavaMi(G.bedava?.t))bildir(Dl('Çiftlikten geldi'),Dl`${AYAR.alet[G.bedava.t].baslik} bugün bedava`,G.bedava.t)}
// Bedava malzemenin kutusunda küçük etiket
function bedavaEtiket(){
 const a=G.bedava&&bedavaMi(G.bedava.t)&&ALETLER.find(q=>q.tur===G.bedava.t);if(!a)return;
 const w=Math.min(a.w-4,74),x=a.x+a.w/2-w/2,y=a.y-8;boya(kutu(x,y,w,23,8),'#8fcf9f',{g:0,w:1.9});sigdir(Dl('Bedava'),a.x+a.w/2,y+12,17,w-8,INK,'center');
}
