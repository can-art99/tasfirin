/* ============ İLERLEME: açılan ürünler, görevler, başarımlar, kayıt ============ */
const URUNLER=Object.keys(AYAR.urun);
/* Her ürün ve malzeme günü gelince alınabilir olur, sonra Defter'den ya da gün sonunda parayla açılır. */
const KALEM={...AYAR.urun,...AYAR.alet};
const acikMi=t=>!!G.sahip[t];
const gunuGeldi=t=>G.gun>=KALEM[t].acilis;
const aciklar=()=>URUNLER.filter(acikMi);
// Pide hamurundan yapılan ürün, pide açılmadan alınamaz.
const gerekVar=t=>!KALEM[t].gerek||acikMi(KALEM[t].gerek);
const alinabilir=()=>Object.keys(KALEM).filter(t=>KALEM[t].bedel&&!acikMi(t)&&gunuGeldi(t)&&gerekVar(t));
// Tezgâhtaki yeri: 0 günü gelmedi ve yeri boş, 1 kutusu tezgâhta, 2 günü geldi ve alınmayı bekliyor.
// Kendi hamur kutusu olmayan ürünün fiyat etiketi malzemesinin yerinde durur (satan).
const satilan=t=>KALEM[t].satan||t;
const yeri=t=>acikMi(t)?1:alinabilir().includes(satilan(t))?2:0;
const tezgahImza=()=>Object.keys(KALEM).map(yeri).join('');
// Yeni açılanlar burada bekler, oyuncu fırına baktığında yerlerine konur (pastel.js, yeniKutular).
let YENI=[];
function kalemAc(t){for(const y of [t].concat(KALEM[t].yaninda||[])){if(!acikMi(y)){if(ALETLER.some(k=>k.tur===y))YENI.push({tur:y});else if(HAMURLAR.includes(y))bantaYeni(y)}G.sahip[y]=1}G.yeniSor.push(t);delete bg.firin}
function kalemAl(t){
  const a=KALEM[t];if(!alinabilir().includes(t)||G.para<a.bedel)return;
  G.para-=a.bedel;kalemAc(t);bildir(Dl('Tezgâhta hazır'),a.baslik,t);Ses.cal('para');sakla();
}
// Ücretsiz malzeme günü gelince kendiliğinden gelir.
function hediyeKalem(){const t=Object.keys(KALEM).find(t=>KALEM[t].bedel===0&&!acikMi(t)&&gunuGeldi(t));if(t)kalemAc(t);return t}
function kalemCiz(t,x,y,o=1){
  if(ORN[t]){urun(ORN[t],x,y,t==='simit'||t==='acma'||t==='tahinli'?o*1.15:o);return}
  g.save();g.translate(x,y);g.scale(o,o);if(t==='yumurta')firca(6,38,.5,.95);else if(t==='jilet')jilet(-44,16,-.4,1);
  else{g.scale(1.5,1.5);kepce(-18,50,t)}g.restore();olc=1;
}

/* Başarımların üçer basamağı var. k: sayılan iş, b: basamaklar, is: açıklama */
const ODUL=[20,60,150];
const BASARIM=[
  {id:'sat',ad:Dl('Fırıncı'),k:'sat',b:[10,50,200],is:n=>Dl`${n} ürün sat`,ikon:'somun'},
  {id:'gun',ad:Dl('İş Başında'),k:'gun',b:[1,7,30],is:n=>Dl`${n} gün tamamla`,ikon:'gunes'},
  {id:'nar',ad:Dl('Nar Gibi'),k:'nar',b:[10,60,200],is:n=>Dl`${n} ürünü tam kıvamında sat`,ikon:'alev'},
  {id:'istek',ad:Dl('Tam İstediği Gibi'),k:'istek',b:[5,25,100],is:n=>Dl`${n} özel siparişi tuttur`,ikon:'balon'},
  {id:'kusursuz',ad:Dl('Kusursuz Gün'),k:'kusursuz',b:[1,5,20],is:n=>Dl`${n} günü müşteri kaçırmadan bitir`,ikon:'yildiz'},
  {id:'aski',ad:Dl('Askıda Ekmek'),k:'aski',b:[3,20,75],is:n=>Dl`Askıya ${n} ekmek as`,ikon:'poset'},
  {id:'fakir',ad:Dl('Gönül Kapısı'),k:'fakir',b:[1,10,50],is:n=>Dl`${n} ihtiyaç sahibine ekmek ver`,ikon:'kalp'},
  {id:'simit',ad:Dl('Simitçi'),k:'simit',b:[10,50,150],is:n=>Dl`${n} simit sat`,ikon:'simit'},
  {id:'pide',ad:Dl('Pideci'),k:'pide',b:[10,50,150],is:n=>Dl`${n} pide sat`,ikon:'pide'},
  {id:'acma',ad:Dl('Açmacı'),k:'acma',b:[10,50,150],is:n=>Dl`${n} açma sat`,ikon:'acma'},
  {id:'pogaca',ad:Dl('Poğaçacı'),k:'pogaca',b:[10,50,150],is:n=>Dl`${n} poğaça sat`,ikon:'pogaca'},
  {id:'kir',ad:Dl('Kır Pideci'),k:'kir',b:[10,50,150],is:n=>Dl`${n} kır pidesi sat`,ikon:'kir'},
  {id:'catal',ad:Dl('Çatalcı'),k:'catal',b:[10,50,150],is:n=>Dl`${n} çatal sat`,ikon:'catal'},
  {id:'tahinli',ad:Dl('Tahin Ustası'),k:'tahinli',b:[10,50,150],is:n=>Dl`${n} tahinli çörek sat`,ikon:'tahinli'},
  {id:'kazanc',ad:Dl('Bereketli Kasa'),k:'kazanc',b:[500,3000,10000],is:n=>Dl`Toplam ${n} ₺ kazan`,ikon:'para'},
  {id:'odun',ad:Dl('Ateşbaz'),k:'odun',b:[10,60,250],is:n=>Dl`Fırına ${n} odun at`,ikon:'odun'}
];
const GOREV=[
  {k:'musteri',n:8,o:25,ad:Dl('8 müşteriye servis yap'),ikon:'musteri'},
  {k:'gun',n:2,o:30,ad:Dl('2 gün tamamla'),ikon:'gunes'},
  {k:'nar',n:8,o:25,ad:Dl('8 ürünü tam kıvamında sat'),ikon:'alev'},
  {k:'istek',n:3,o:20,ad:Dl('3 özel siparişi tuttur'),ikon:'balon',tip:'susam'},
  {k:'aski',n:3,o:20,ad:Dl('Askıya 3 ekmek as'),ikon:'poset'},
  {k:'odun',n:6,o:15,ad:Dl('Fırına 6 odun at'),ikon:'odun'},
  {k:'somun',n:6,o:20,ad:Dl('6 ekmek sat'),ikon:'somun',tip:'somun'},
  {k:'simit',n:5,o:20,ad:Dl('5 simit sat'),ikon:'simit',tip:'simit'},
  {k:'pide',n:4,o:25,ad:Dl('4 pide sat'),ikon:'pide',tip:'pide'},
  {k:'acma',n:4,o:25,ad:Dl('4 açma sat'),ikon:'acma',tip:'acma'},
  {k:'pogaca',n:4,o:30,ad:Dl('4 poğaça sat'),ikon:'pogaca',tip:'pogaca'},
  // Kayıt görevi sırasıyla tutar, yenisi hep sona eklenir.
  {k:'kir',n:3,o:30,ad:Dl('3 kır pidesi sat'),ikon:'kir',tip:'kir'},
  {k:'catal',n:3,o:30,ad:Dl('3 çatal sat'),ikon:'catal',tip:'catal'},
  {k:'tahinli',n:3,o:35,ad:Dl('3 tahinli çörek sat'),ikon:'tahinli',tip:'tahinli'}
];
const bugun=()=>{const t=new Date();return t.getFullYear()*10000+(t.getMonth()+1)*100+t.getDate()};
// Görevler her gün gece yarısı değişir. Aynı gün içinde liste sabit kalır.
function gorevTazele(){
  const b=bugun();if(G.gorev?.b===b)return;
  let s=b%2147483647;const r=()=>(s=s*16807%2147483647)/2147483647;r();
  const havuz=GOREV.map((q,i)=>i).filter(i=>!GOREV[i].tip||acikMi(GOREV[i].tip)),l=[];
  while(l.length<4)l.push(havuz.splice(r()*havuz.length|0,1)[0]);
  G.gorev={b,l,say:{},al:[]};
}
const kalanSure=()=>{const t=new Date(),s=86400-(t.getHours()*3600+t.getMinutes()*60+t.getSeconds());return [s/3600,s/60%60,s%60].map(v=>String(v|0).padStart(2,'0')).join(':')};
const gorevler=()=>{gorevTazele();return G.gorev.l.map((i,j)=>{const q=GOREV[i],n=Math.min(q.n,G.gorev.say[q.k]||0);return {...q,j,var:n,bitti:n>=q.n,alindi:G.gorev.al.includes(j)}})};
const basarim=b=>{const t=G.bas[b.id]||0,son=t>=b.b.length,hedef=b.b[Math.min(t,b.b.length-1)];return {t,son,hedef,var:Math.min(hedef,Math.floor(G.top[b.k]||0)),hazir:!son&&(G.top[b.k]||0)>=hedef}};
const hazirSayi=()=>BASARIM.filter(b=>basarim(b).hazir).length+gorevler().filter(q=>q.bitti&&!q.alindi).length+alinabilir().filter(t=>G.para>=KALEM[t].bedel).length+(isHediyesi()?1:0);
// Günün dört işi de bitince defterde küçük bir hediye çıkar, günde bir kez alınır.
const IS_HEDIYE=50,isHediyesi=()=>!G.gorev?.hep&&gorevler().every(q=>q.bitti);
function isHediyeAl(){if(!isHediyesi())return;G.gorev.hep=1;isHediyeSn=G.sn;odulAl(IS_HEDIYE)}
let isHediyeSn=-9;
const basamak=t=>['I','II','III'][Math.min(2,t)];
const bildir=(ust,alt,ikon='yildiz',git)=>G.bildirim.push({ust,alt,ikon,git,o:git?5:3.4,sure:git?5:3.4});

// Oyunda olan her iş buradan sayılır.
function say(k,n=1){
  gorevTazele();
  const once=G.top[k]||0,son=G.top[k]=once+n;
  for(const b of BASARIM)if(b.k===k)b.b.forEach((h,i)=>{if(once<h&&son>=h){bildir(Dl('Başarım kazanıldı'),b.ad+' '+basamak(i));Ses.cal('hazir')}});
  const g0n=G.gorev.say[k]||0,g1=G.gorev.say[k]=g0n+n;
  G.gorev.l.forEach(i=>{const q=GOREV[i];if(q.k===k&&g0n<q.n&&g1>=q.n){bildir(Dl('Görev tamam'),q.ad);Ses.cal('hazir');if(isHediyesi())bildir(Dl('Bütün işler bitti'),Dl('Defterde hediyen var'))}});
}
function odulAl(n){G.para+=n;Ses.cal('para');sakla()}
function basarimAl(b){const q=basarim(b);if(!q.hazir)return;G.bas[b.id]=q.t+1;odulAl(ODUL[q.t])}
function gorevAl(q){if(!q.bitti||q.alindi)return;G.gorev.al.push(q.j);odulAl(q.o)}

/* ---- kayıt ---- */
const KAYIT='tas-firin';
const TANE_RENK=['#fff0cb','#f7d596','#ffe7b8','#efc98a'];
// Ürünleri küçültüp yazar: taneler düz sayı dizisine döner, geri alma geçmişi atılır.
const paket=u=>({tip:u.tip,p:u.p,b:u.b,f:u.f,el:u.el,ciz:u.ciz,iz:u.iz,yum:u.yum,pey:u.pey,dil:u.dil,adet:u.adet,mal:u.mal,bitti:u.bitti,s:u.sus.flatMap(z=>[z.x,z.y,z.d,z.siyah?-1:TANE_RENK.indexOf(z.c)])});
function ac(q){
  const u={...yeniHamur(q.tip),...q},s=q.s||[];delete u.s;
  for(let i=0;i<s.length;i+=4)u.sus.push({x:s[i],y:s[i+1],d:s[i+2],siyah:s[i+3]===-1,c:TANE_RENK[s[i+3]]||TANE_RENK[0]});
  // Peynir kutusundan önce yapılmış poğaçanın peyniri zaten içindedir.
  if(q.tip==='pogaca'&&!q.pey)u.pey=ornekPeynir();
  return u;
}
const anlik=()=>({t:G.t,gel:G.gel,ozet:G.ozet,yakit:G.yakit,isi:G.isi,sonraki:G.sonraki,must:G.must,raf:G.raf.map(paket),goz:G.goz.map(z=>z.map(paket)),kurek:G.kurek.u.map(paket),tez:G.tez&&paket(G.tez)});
const kayit=()=>({v:3,sahip:G.sahip,yeniSor:G.yeniSor,hediye:G.hediye,hediyeBekle:G.hediyeBekle,veresiye:G.veresiye,borc:G.borc,hikaye:G.hikaye,bakkal:G.bakkal,tanis:G.tanis,yarin:G.yarin,dun:G.dun,sohbet:G.sohbet,sadaka:G.sadaka,mud:G.mud,sonSatis:G.sonSatis,bedava:G.bedava,yuk:G.yuk,yukG:G.yukG,yen:G.yen,gun:G.gun,para:G.para,gonul:G.gonul,top:G.top,bas:G.bas,gorev:G.gorev,ses:G.ses,aski:G.aski.map(paket),an:G.ekran==='oyun'||G.ekran==='sohbet'?anlik():G.an});
function sakla(){try{localStorage.setItem(KAYIT,JSON.stringify(kayit(),(k,v)=>typeof v==='number'?Math.round(v*100)/100:v))}catch(e){}}
// Eski kayıtta günle açılmış olanlar oyuncuda kalır.
function eskiSahip(q){
  const s={somun:1,jilet:1},eski={simit:2,pide:3,acma:5};
  if(q.gun>1||q.an)Object.assign(s,{susam:1,corek:1,yumurta:1});
  for(const t in eski)if(q.gun>=eski[t])s[t]=1;
  return s;
}
function yukle(q){
  if(!q||!q.gun)return;
  Object.assign(G,{gun:q.gun,para:q.para??60,gonul:q.gonul??50,top:q.top||{gun:q.gun-1},bas:q.bas||{},gorev:q.gorev||null,ses:{...G.ses,...q.ses},an:q.an||null});
  Object.assign(G,{sahip:q.sahip||eskiSahip(q),yeniSor:q.yeniSor||[],hediye:q.hediye||[],hediyeBekle:q.hediyeBekle||0,veresiye:q.veresiye||[],borc:q.borc||0,hikaye:q.hikaye??1,bakkal:q.bakkal||0,tanis:q.tanis||[],yarin:q.yarin||'',dun:q.dun||{},sohbet:q.sohbet||[],sadaka:q.sadaka||0,mud:q.mud||null,sonSatis:q.sonSatis||0,bedava:q.bedava||null,yuk:q.yuk||{},yukG:q.yukG||{},yen:q.yen||{gor:0,al:0}});
  if(G.sahip.pogaca)G.sahip.peynir=1;if(G.sahip.kir)G.sahip.kiyma=1;if(G.sahip.tahinli)G.sahip.tahin=1;
  try{G.aski=(q.aski||[]).map(ac)}catch(e){G.aski=[]}
}
// Yarıda kalan günü kaldığı saatten açar.
function yaridanAc(a){
  const k=a.kurek.map(ac);
  Object.assign(G,{t:a.t,gel:a.gel,ozet:{...G.ozet,...a.ozet},yakit:a.yakit,isi:a.isi,sonraki:a.sonraki,must:a.must.map(m=>({...m,yzS:m.soz,yz:undefined})),raf:a.raf.map(ac),goz:a.goz.map(z=>z.map(ac)),tez:a.tez?ac(a.tez):null});
  if(katlanir(G.tez)&&G.tez.p<1)G.tez.p=G.tez.p<KATLA?0:.99; // yarım katlanmış hamur kapanır
  G.goz.forEach(dizili);G.kurek.u=k;dizili(k);
  // Eski kayıtta yan yana aynı sözle bekleyen iki müşteri varsa ikincisi başka söz söyler.
  const [m,n]=G.must;if(n&&m.soz===n.soz&&!n.cik&&!n.soru&&!n.konusma)n.soz=siparisSoz(n);
}
function sifirla(){
  Object.assign(G,{ekran:'giris',gun:1,para:60,gonul:50,sahip:{somun:1,jilet:1},yeniSor:[],hediye:[],hediyeBekle:0,veresiye:[],borc:0,hikaye:0,bakkal:0,tanis:[],yarin:'',dun:{},sohbet:[],sadaka:0,mud:null,sonSatis:0,bedava:null,yuk:{},yukG:{},cift:null,sb:null,ozetKart:null,top:{},bas:{},gorev:null,an:null,raf:[],aski:[],must:[],goz:[[],[],[]],tez:null,par:[],yazi:[],dok:[],bildirim:[],panel:null,yigin:[]});
  YENI=[];BANT.yeni=[];G.kurek={x:KX,t:0,u:[],kilit:false};
  try{localStorage.removeItem(KAYIT)}catch(e){}
  delete bg.firin;delete bg.dukkan;
}
