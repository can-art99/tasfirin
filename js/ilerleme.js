/* ============ İLERLEME: açılan ürünler, görevler, başarımlar, kayıt ============ */
const URUNLER=Object.keys(AYAR.urun);
const acikMi=tip=>G.gun>=AYAR.urun[tip].acilis;
const aciklar=()=>URUNLER.filter(acikMi);
const gunUrunu=()=>G.gun>1?URUNLER.find(t=>AYAR.urun[t].acilis===G.gun):undefined;

/* Başarımların üçer basamağı var. k: sayılan iş, b: basamaklar, is: açıklama */
const ODUL=[20,60,150];
const BASARIM=[
  {id:'sat',ad:'Fırıncı',k:'sat',b:[10,50,200],is:n=>n+' ürün sat',ikon:'somun'},
  {id:'gun',ad:'İş Başında',k:'gun',b:[1,7,30],is:n=>n+' gün tamamla',ikon:'gunes'},
  {id:'nar',ad:'Nar Gibi',k:'nar',b:[10,60,200],is:n=>n+' ürünü tam kıvamında sat',ikon:'alev'},
  {id:'istek',ad:'Tam İstediği Gibi',k:'istek',b:[5,25,100],is:n=>n+' özel siparişi tuttur',ikon:'balon'},
  {id:'kusursuz',ad:'Kusursuz Gün',k:'kusursuz',b:[1,5,20],is:n=>n+' günü müşteri kaçırmadan bitir',ikon:'yildiz'},
  {id:'aski',ad:'Askıda Ekmek',k:'aski',b:[3,20,75],is:n=>'Askıya '+n+' ekmek as',ikon:'poset'},
  {id:'fakir',ad:'Gönül Kapısı',k:'fakir',b:[1,10,50],is:n=>n+' ihtiyaç sahibine ekmek ver',ikon:'kalp'},
  {id:'simit',ad:'Simitçi',k:'simit',b:[10,50,150],is:n=>n+' simit sat',ikon:'simit'},
  {id:'pide',ad:'Pideci',k:'pide',b:[10,50,150],is:n=>n+' pide sat',ikon:'pide'},
  {id:'acma',ad:'Açmacı',k:'acma',b:[10,50,150],is:n=>n+' açma sat',ikon:'acma'},
  {id:'kazanc',ad:'Bereketli Kasa',k:'kazanc',b:[500,3000,10000],is:n=>'Toplam '+n+' ₺ kazan',ikon:'para'},
  {id:'odun',ad:'Ateşbaz',k:'odun',b:[10,60,250],is:n=>'Fırına '+n+' odun at',ikon:'odun'}
];
const GOREV=[
  {k:'musteri',n:8,o:25,ad:'8 müşteriye servis yap',ikon:'musteri'},
  {k:'gun',n:2,o:30,ad:'2 gün tamamla',ikon:'gunes'},
  {k:'nar',n:8,o:25,ad:'8 ürünü tam kıvamında sat',ikon:'alev'},
  {k:'istek',n:3,o:20,ad:'3 özel siparişi tuttur',ikon:'balon'},
  {k:'aski',n:3,o:20,ad:'Askıya 3 ekmek as',ikon:'poset'},
  {k:'odun',n:6,o:15,ad:'Fırına 6 odun at',ikon:'odun'},
  {k:'somun',n:6,o:20,ad:'6 ekmek sat',ikon:'somun',tip:'somun'},
  {k:'simit',n:5,o:20,ad:'5 simit sat',ikon:'simit',tip:'simit'},
  {k:'pide',n:4,o:25,ad:'4 pide sat',ikon:'pide',tip:'pide'},
  {k:'acma',n:4,o:25,ad:'4 açma sat',ikon:'acma',tip:'acma'}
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
const hazirSayi=()=>BASARIM.filter(b=>basarim(b).hazir).length+gorevler().filter(q=>q.bitti&&!q.alindi).length;
const basamak=t=>['I','II','III'][Math.min(2,t)];
const bildir=(ust,alt)=>G.bildirim.push({ust,alt,o:3.4});

// Oyunda olan her iş buradan sayılır.
function say(k,n=1){
  gorevTazele();
  const once=G.top[k]||0,son=G.top[k]=once+n;
  for(const b of BASARIM)if(b.k===k)b.b.forEach((h,i)=>{if(once<h&&son>=h){bildir('Başarım kazanıldı',b.ad+' '+basamak(i));Ses.cal('hazir')}});
  const g0n=G.gorev.say[k]||0,g1=G.gorev.say[k]=g0n+n;
  G.gorev.l.forEach(i=>{const q=GOREV[i];if(q.k===k&&g0n<q.n&&g1>=q.n){bildir('Görev tamam',q.ad);Ses.cal('hazir')}});
}
function odulAl(n){G.para+=n;Ses.cal('para');sakla()}
function basarimAl(b){const q=basarim(b);if(!q.hazir)return;G.bas[b.id]=q.t+1;odulAl(ODUL[q.t])}
function gorevAl(q){if(!q.bitti||q.alindi)return;G.gorev.al.push(q.j);odulAl(q.o)}

/* ---- kayıt ---- */
const KAYIT='tas-firin';
const TANE_RENK=['#fff0cb','#f7d596','#ffe7b8','#efc98a'];
// Ürünleri küçültüp yazar: taneler düz sayı dizisine döner, geri alma geçmişi atılır.
const paket=u=>({tip:u.tip,p:u.p,b:u.b,f:u.f,el:u.el,ciz:u.ciz,iz:u.iz,yum:u.yum,adet:u.adet,bitti:u.bitti,s:u.sus.flatMap(z=>[z.x,z.y,z.d,z.siyah?-1:TANE_RENK.indexOf(z.c)])});
function ac(q){
  const u={...yeniHamur(q.tip),...q},s=q.s||[];delete u.s;
  for(let i=0;i<s.length;i+=4)u.sus.push({x:s[i],y:s[i+1],d:s[i+2],siyah:s[i+3]===-1,c:TANE_RENK[s[i+3]]||TANE_RENK[0]});
  return u;
}
const anlik=()=>({t:G.t,gel:G.gel,ozet:G.ozet,yakit:G.yakit,isi:G.isi,sonraki:G.sonraki,must:G.must,raf:G.raf.map(paket),goz:G.goz.map(z=>z.map(paket)),kurek:G.kurek.u.map(paket),tez:G.tez&&paket(G.tez)});
const kayit=()=>({v:2,gun:G.gun,para:G.para,gonul:G.gonul,top:G.top,bas:G.bas,gorev:G.gorev,ses:G.ses,aski:G.aski.map(paket),an:G.ekran==='oyun'?anlik():G.an});
function sakla(){try{localStorage.setItem(KAYIT,JSON.stringify(kayit(),(k,v)=>typeof v==='number'?Math.round(v*100)/100:v))}catch(e){}}
function yukle(q){
  if(!q||!q.gun)return;
  Object.assign(G,{gun:q.gun,para:q.para??60,gonul:q.gonul??50,top:q.top||{gun:q.gun-1},bas:q.bas||{},gorev:q.gorev||null,ses:{...G.ses,...q.ses},an:q.an||null});
  try{G.aski=(q.aski||[]).map(ac)}catch(e){G.aski=[]}
}
// Yarıda kalan günü kaldığı saatten açar.
function yaridanAc(a){
  const k=a.kurek.map(ac);
  Object.assign(G,{t:a.t,gel:a.gel,ozet:a.ozet,yakit:a.yakit,isi:a.isi,sonraki:a.sonraki,must:a.must,raf:a.raf.map(ac),goz:a.goz.map(z=>z.map(ac)),tez:a.tez?ac(a.tez):null});
  G.goz.forEach(dizili);G.kurek.u=k;dizili(k);
}
function sifirla(){
  Object.assign(G,{ekran:'giris',gun:1,para:60,gonul:50,top:{},bas:{},gorev:null,an:null,raf:[],aski:[],must:[],goz:[[],[],[]],tez:null,par:[],yazi:[],dok:[],bildirim:[],panel:null,yigin:[]});
  G.kurek={x:KX,t:0,u:[],kilit:false};
  try{localStorage.removeItem(KAYIT)}catch(e){}
  delete bg.firin;
}
