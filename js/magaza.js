/* ============ YÜKSELTMELER ============ */
if(!G.yuk)G.yuk={};if(!G.yukG)G.yukG={};
const yukVar=id=>!!G.yuk[id],yukAcik=id=>G.gun>AYAR.yukselt[id].gun,paraYaz=n=>String(Math.floor(n)).replace(/\B(?=(\d{3})+$)/g,EN_MI?',':'.');
const gozYeri=()=>yukVar('goz')?AYAR.yukselt.goz.yer:AYAR.gozYeri,askiYeri=()=>yukVar('aski')?AYAR.yukselt.aski.yer:AYAR.askiYeri;
const askiNokta=i=>[1112+(i%3)*56,yukVar('aski')?187+(i/3|0)*60:206+(i/3|0)*84];
function askiPoset(i){const [x,y]=askiNokta(i);if(!yukVar('aski'))return poset(x,y);g.save();g.translate(x,y);g.scale(.74,.74);const e=olc;olc=.74;poset(0,8);olc=e;g.restore()}
// Fırın çanı: pişen ürün yanmaya yaklaşınca iki kez çalar.
const CAN_ESIK=1.1;
function canCal(){Ses.cal('hazir');setTimeout(()=>{if(G.ekran==='oyun'&&!G.panel)Ses.cal('hazir')},260);if(G.gor==='firin')yaz(Dl('Yanmadan çıkar!'),KX,fy(150),'#ffe08a')}
function yukAl(id){const u=AYAR.yukselt[id];if(yukVar(id)||!yukAcik(id)||G.para<u.bedel)return;G.para-=u.bedel;G.yuk[id]=1;Ses.cal('para');if(id==='aski')katSil('dukkan');sakla()}
// Bir yükseltmenin günü gelince sabah bir kez haber verilir.
function yukHaber(){for(const id in AYAR.yukselt)if(!yukVar(id)&&G.gun===AYAR.yukselt[id].gun+1)bildir(Dl`${AYAR.yukselt[id].ad} açıldı`,Dl('Dokun, mağazaya git'),'yildiz','magaza')}

/* ============ MAĞAZA ============ */
// Gerçek paralı bölüm yalnız iPhone uygulamasında (App Store köprüsü varsa) ve deneme sayfasında görünür.
const tlAcik=()=>!!(window.MAGAZA_TEST||Satis.kopru());
// Görünüm sekmesi gerçek parayla (TL), Yükseltmeler oyun parasıyla (₺) satılır.
// Buradaki fiyatlar ürünler açılırken kullanılır. Uygulamada App Store'un verdiği fiyat yazar.
const SATILIK=[
 {id:'p-iznik',tur:'paket',ad:Dl('İznik paketi'),fiyat:99.99,parca:['iznik','f-cini','k-boyali','s-tabak']},
 {id:'p-koy',tur:'paket',ad:Dl('Köy paketi'),fiyat:99.99,parca:['koy','f-tas','k-ceviz','s-hasir']},
 {id:'p-ramazan',tur:'paket',ad:Dl('Ramazan paketi'),fiyat:99.99,parca:['ramazan','f-bakir','k-yuvarlak','s-tepsi','d-semaver']},
 {id:'p-sahil',tur:'paket',ad:Dl('Sahil paketi'),fiyat:99.99,parca:['sahil','f-sahil','s-kasa','d-vapur']},
 {id:'p-hepsi',tur:'paket',ad:Dl('Hepsi bir arada'),fiyat:299.99,hepsi:1},
 {id:'iznik',tur:'tema',ad:Dl('İznik Çinisi'),fiyat:49.99},{id:'koy',tur:'tema',ad:Dl('Köy Evi'),fiyat:49.99},{id:'ramazan',tur:'tema',ad:Dl('Ramazan Akşamı'),fiyat:49.99},{id:'sahil',tur:'tema',ad:Dl('Sahil Kasabası'),fiyat:49.99},
 {id:'f-cini',tur:'firin',d:'cini',ad:Dl('Çinili fırın'),fiyat:39.99},{id:'f-tas',tur:'firin',d:'tas',ad:Dl('Taş köy fırını'),fiyat:39.99},{id:'f-bakir',tur:'firin',d:'bakir',ad:Dl('Bakır fırın'),fiyat:39.99},{id:'f-kara',tur:'firin',d:'kara',ad:Dl('Kara tuğla fırın'),fiyat:39.99},{id:'f-sahil',tur:'firin',d:'sahil',ad:Dl('Beyaz tuğla fırın'),fiyat:39.99},
 {id:'k-ceviz',tur:'kurek',d:'ceviz',ad:Dl('Oymalı ceviz'),fiyat:29.99},{id:'k-metal',tur:'kurek',d:'metal',ad:Dl('Delikli metal'),fiyat:29.99},{id:'k-boyali',tur:'kurek',d:'boyali',ad:Dl('Boyalı kürek'),fiyat:29.99},{id:'k-yuvarlak',tur:'kurek',d:'yuvarlak',ad:Dl('Yuvarlak kürek'),fiyat:29.99},
 {id:'y-pirinc',tur:'kasa',d:'pirinc',ad:Dl('Pirinç antika'),fiyat:29.99},{id:'y-ahsap',tur:'kasa',d:'ahsap',ad:Dl('Ahşap çekmeceli'),fiyat:29.99},{id:'y-pastel',tur:'kasa',d:'pastel',ad:Dl('Pastel retro'),fiyat:29.99},
 {id:'s-hasir',tur:'sepet',d:'hasir',ad:Dl('Kareli hasır'),fiyat:29.99},{id:'s-tepsi',tur:'sepet',d:'tepsi',ad:Dl('Bakır tepsi'),fiyat:29.99},{id:'s-kasa',tur:'sepet',d:'kasa',ad:Dl('Ahşap kasa'),fiyat:29.99},{id:'s-tabak',tur:'sepet',d:'tabak',ad:Dl('Çinili tabak'),fiyat:29.99},
 {id:'d-radyo',tur:'sus',d:'radyo',ad:Dl('Eski radyo'),fiyat:19.99},{id:'d-semaver',tur:'sus',d:'semaver',ad:Dl('Semaver'),fiyat:19.99},{id:'d-gramofon',tur:'sus',d:'gramofon',ad:Dl('Gramofon'),fiyat:19.99},{id:'d-vazo',tur:'sus',d:'vazo',ad:Dl('Çiçekli vazo'),fiyat:19.99},{id:'d-vapur',tur:'sus',d:'vapur',ad:Dl('Minyatür vapur'),fiyat:19.99},{id:'d-kure',tur:'sus',d:'kure',ad:Dl('Kar küresi'),fiyat:19.99},
 {id:'e-sarman',tur:'kedi',d:'sarman',ad:Dl('Sarman'),fiyat:39.99},{id:'e-tekir',tur:'kedi',d:'tekir',ad:Dl('Tekir'),fiyat:39.99},{id:'e-van',tur:'kedi',d:'van',ad:Dl('Van kedisi'),fiyat:39.99},{id:'e-kara',tur:'kedi',d:'kara',ad:Dl('Kara kedi'),fiyat:39.99}];
const BOLUM=[['paket',Dl('Paketler')],['tema',Dl('Dükkân')],['firin',Dl('Fırın')],['kurek',Dl('Kürek')],['kasa',Dl('Kasa')],['sepet',Dl('Sepet')],['sus',Dl('Masa süsü')],['kedi',Dl('Kedi')]];
const YUK_IKON={goz:'somun',odun:'odun',can:'can',aski:'poset'};
const MG={sekme:'gorunum',bolum:'paket',sahip:new Set(),on:null,onay:null,gor:null,sahne:'dukkan'};
const urunBul=id=>SATILIK.find(u=>u.id===id),tlYaz=n=>n.toFixed(2).replace('.',',')+' TL';
const parcalar=u=>u.hepsi?SATILIK.filter(q=>q.tur!=='paket'):u.parca?u.parca.map(urunBul):[u];
/* ---- App Store: iPhone'da ios/TasFirin/Magaza.swift ile konuşur. Ödeme ve kart Apple'dadır, oyun yalnız neyin alındığını öğrenir. ---- */
const Satis={
 fiyat:{},alinan:[],durum:'bekle',isle:null,not:'',nt:-1e9,
 kopru:()=>window.webkit?.messageHandlers?.satis,
 kod:u=>'com.canart99.tasfirin.'+(u.tur==='paket'?'paket.'+u.id.slice(2):u.tur+'.'+deger(u)),
 gonder(is,kod=''){this.kopru()?.postMessage({is,kod})},
 soyle(t){this.not=t;this.nt=performance.now()},
 yazi(){return this.isle?METIN_SATIS.acilis:performance.now()-this.nt<6000?this.not:''},
 yaz(u){if(!this.kopru())return tlYaz(u.fiyat);const f=this.fiyat[this.kod(u)];return f?f.replace(/^₺\s?(.+)$/,'$1 TL'):this.durum==='bekle'?'...':Dl('Kapalı')},
 basla(){if(!this.kopru())return;this.oku();this.gonder('ac')},
 tazele(){if(this.kopru()&&this.durum!=='hazir'){this.durum='bekle';this.gonder('urunler')}},
 al(u){if(this.isle)return;if(!this.kopru())return satinAl(u);const k=this.kod(u);
  if(!this.fiyat[k]){this.soyle(this.durum==='bekle'?METIN_SATIS.bekle:METIN_SATIS.yok);this.tazele();return}
  this.isle=k;this.gonder('al',k)},
 geri(){if(this.isle)return;if(!this.kopru())return this.soyle(METIN_SATIS.geri);this.isle='geri';this.gonder('geri')},
 kodGir(){if(this.isle||!this.kopru())return;this.isle='kod';this.gonder('kod')},
 // iPhone'dan gelenler
 urunler(l){for(const[k,f]of l)this.fiyat[k]=f;this.durum=l.length?'hazir':'yok'},
 hak(l){this.alinan=l;MG.sahip=new Set(SATILIK.filter(u=>l.includes(this.kod(u))).flatMap(u=>[u.id,...parcalar(u).map(q=>q.id)]));
  // İade edilen ya da bu hesapta olmayan parça dükkândan kalkar.
  const var_=(tur,v)=>SATILIK.some(u=>u.tur===tur&&deger(u)===v&&MG.sahip.has(u.id));let degisti=false;
  for(const k of['tema','firin','kurek','kasa','sepet','kedi'])if(TAK[k]&&!var_(k,TAK[k])){TAK[k]=null;degisti=true}
  const s=TAK.sus.filter(v=>var_('sus',v));if(s.length!==TAK.sus.length){TAK.sus=s;degisti=true}
  if(degisti)gorunumTaze();this.sakla()},
 sonuc(kod,d){this.isle=null;
  if(d==='oldu'){const u=SATILIK.find(q=>this.kod(q)===kod);MG.onay=null;Ses.cal('para');this.soyle(METIN_SATIS.oldu);if(u&&!u.hepsi)tak(u)}
  else this.soyle(METIN_SATIS[d]??METIN_SATIS.hata)},
 // Takılanlar ve son bilinen haklar, oyun kaydından ayrı durur. İlerleme sıfırlansa da kaybolmaz.
 sakla(){if(this.kopru())try{localStorage.setItem(GORUNUM_KAYIT,JSON.stringify({tak:TAK,hak:this.alinan}))}catch(e){}},
 oku(){try{const q=JSON.parse(localStorage.getItem(GORUNUM_KAYIT));if(!q)return;Object.assign(TAK,q.tak);TAK.sus=q.tak?.sus||[];this.hak(q.hak||[])}catch(e){}}};
const GORUNUM_KAYIT='tasfirin-gorunum';
const METIN_SATIS={acilis:Dl('App Store açılıyor...'),bekle:Dl('Fiyatlar geliyor, bir an bekle'),yok:Dl('App Store\'a ulaşılamadı, internetini kontrol et'),oldu:Dl('Hayrını gör, senin oldu'),vazgecti:'',bekliyor:Dl('Onay bekleniyor, gelince kendiliğinden açılır'),geri:Dl('Satın aldıkların geri geldi'),geriyok:Dl('Bu hesapta satın alım bulunamadı'),kodoldu:Dl('Kodun kabul edildi, hayrını gör'),kod:'',kodhata:Dl('Kod ekranı açılamadı, biraz sonra dene'),hata:Dl('Satın alma tamamlanamadı, biraz sonra dene')};
const benim=u=>parcalar(u).every(q=>MG.sahip.has(q.id));
const deger=u=>u.d||u.id;
const takili=u=>!u.hepsi&&parcalar(u).every(q=>q.tur==='sus'?TAK.sus.includes(deger(q)):TAK[q.tur]===deger(q));
const gorunumTaze=()=>katSil('firin','dukkan','tezgah');
// Alınabilecek ve henüz bakılmamış yükseltme varsa düğmede nokta çıkar.
const magazaYeni=()=>Object.keys(AYAR.yukselt).some(id=>yukAcik(id)&&!yukVar(id)&&!G.yukG[id]&&G.para>=AYAR.yukselt[id].bedel);
function magazaAc(){for(const id in AYAR.yukselt)if(yukAcik(id)&&G.para>=AYAR.yukselt[id].bedel)G.yukG[id]=1;Satis.tazele();if(!tlAcik())MG.sekme='yukselt';panelAc('magaza')}
function tak(u){for(const q of parcalar(u)){const v=deger(q);if(q.tur==='sus'){if(!TAK.sus.includes(v))TAK.sus=[...TAK.sus,v].slice(-2)}else TAK[q.tur]=v}gorunumTaze();Satis.sakla()}
function cikar(u){for(const q of parcalar(u))if(q.tur==='sus')TAK.sus=TAK.sus.filter(v=>v!==deger(q));else TAK[q.tur]=null;gorunumTaze();Satis.sakla()}
function onizle(u){
 const o={};for(const q of parcalar(u)){const v=deger(q);if(q.tur==='sus')o.sus=TAK.sus.includes(v)?TAK.sus:[...TAK.sus,v].slice(-2);else o[q.tur]=v}
 ONIZ=o;MG.on=u;MG.sahne=u.tur==='firin'||u.tur==='kurek'?'firin':'dukkan';gorunumTaze()}
function onizleBit(){ONIZ=null;MG.on=null;gorunumTaze()}
function satinAl(u){parcalar(u).forEach(q=>MG.sahip.add(q.id));MG.onay=null;Ses.cal('para');if(!u.hepsi)tak(u)}

/* ---- küçük resimler bir kez çizilir ---- */
let MINI={},miniOlcu='';
function mini(ad,x,y,w,h,f){
 const k=S*dpr,o=k+','+H+','+ex+','+ey;if(o!==miniOlcu){for(const q in MINI)MINI[q].width=0;MINI={};miniOlcu=o}
 if(!MINI[ad]){const c=document.createElement('canvas');c.width=Math.ceil(w*k);c.height=Math.ceil(h*k);const eg=g,eo=olc,es=sd,en=ONIZ;g=c.getContext('2d');g.scale(k,k);sd=7;olc=1;try{f(w,h)}finally{g=eg;olc=eo;sd=es;ONIZ=en}MINI[ad]=c}
 g.drawImage(MINI[ad],x,y,w,h)}
function sahneMini(w,h,o,f,X,Y0,G0){ONIZ=o;const k=Math.max(w/G0,h/(G0*h/w));g.save();g.scale(k,k);g.translate(-X,-Y0);olc=Math.max(.6,k);f();g.restore();olc=1}
const temaMini=(id,w,h)=>{g.save();sahneMini(w,h,{tema:id,kasa:null,sus:[]},()=>{KATLAR.dukkan();KATLAR.tezgah()},0,66,Math.min(W,(H-70)*w/h));g.restore()};
const firinMini=(id,w,h)=>sahneMini(w,h,{firin:id},()=>{g.save();KATLAR.firin();g.restore()},SAG+20,fy(82),W-SAG-30);
function urunMini(u,w,h){
 const v=deger(u),yer=(k,X,Y0,f)=>{g.save();g.translate(X,Y0);g.scale(k,k);olc=k;f();g.restore();olc=1},zemin=()=>{R(0,0,w,h,0,'#fbf0db');R(0,h*.66,w,h,0,'#e8bb9e');cizgi(`M0,${h*.66}L${w},${h*.66}`,1.8)};
 if(u.hepsi){['iznik','koy','ramazan','sahil'].forEach((t,i)=>{g.save();g.translate((i%2)*w/2,(i>>1)*h/2);g.beginPath();g.rect(0,0,w/2,h/2);g.clip();temaMini(t,w/2,h/2);g.restore()});cizgi(`M${w/2},0L${w/2},${h}M0,${h/2}L${w},${h/2}`,2.4);return}
 if(u.tur==='paket'){const p=parcalar(u),f=p.find(q=>q.tur==='firin'),s=p.find(q=>q.tur==='sepet'),b=w*.44,bh=h*.62;temaMini(p[0].id,w,h);g.save();g.translate(w-b-8,h-bh-8);const r=kutu(0,0,b,bh,10);g.save();g.clip(r);firinMini(f.d,b,bh);g.restore();kontur(r,2.4,'#fffaf0');kontur(kutu(-1.5,-1.5,b+3,bh+3,11),1.6);g.restore();return}
 if(u.tur==='tema')return temaMini(v,w,h);if(u.tur==='firin')return firinMini(v,w,h);
 zemin();const k=h/150;
 if(u.tur==='kurek')yer(k*.62,w/2,h*.44,()=>{boya(kutu(-13,86,26,190,7),KUREK_SAP[v],{d:5,w:2.4});KUREK[v]()});
 else if(u.tur==='kasa')yer(k*.86,w/2,h*.93,()=>{KASA[v]();for(const[i,s]of['6','0','₺'].entries()){boya(kutu((i-1)*20-8.5,-110,17,19,2),'#fffaf0',{g:0,w:1.3});Y(s,(i-1)*20,-99.5,16,INK)}});
 else if(u.tur==='sepet'){ONIZ={sepet:v};const e=1.04*k;urunSepeti(ORN.simit,w/2,h*.55,e)}
 else if(u.tur==='sus')yer(k*.92,w/2,h*.93,()=>SUS[v]());
 else if(u.tur==='kedi')kediMinder(v,w/2,h*.84,k*1.1)}

/* ---- ekran ---- */
// Gerçek para hep koyu yeşil, oyun parası hep altın sarısı ve paralı görünür.
const GERCEK={renk:'#3f7f79',alt:'#28514e',yazi:'#fffaf0'},ALTIN={renk:'#f6cf6a',alt:'#b98a3c',yazi:INK};
function altinPara(x,y,r=14){boya(elips(x,y,r,r),'#f9d36b',{d:3,w:2.1});Y('₺',x,y,r*1.2,'#9a5a30')}
const MGY=()=>({x:34,y:12,w:W-68,h:H-24});
function tikliRozet(x,y){boya(elips(x,y,15,15),'#9bd4be',{g:0,w:2.1});cizgi(`M${x-6},${y}l5,5 8,-10`,3.4,INK)}
function magazaCiz(){
 const {x,y,w,h}=MGY();boya(kutu(x,y,w,h,26),'#fffaf0',{d:8,w:2.6});R(x+2,y+2,w-4,76,24,'#f3dcae');R(x+2,y+50,w-4,30,0,'#f3dcae');cizgi(`M${x},${y+80}L${x+w},${y+80}`,2.2);
 Y(Dl('Mağaza'),x+34,y+42,40,INK,'left');
 if(tlAcik())[['gorunum',Dl('Görünüm'),Dl('gerçek parayla')],['yukselt',Dl('Yükseltmeler'),Dl('oyun parasıyla')]].forEach(([id,s,alt],i)=>{const X=x+346+i*226,a=MG.sekme===id;const R_=i?ALTIN:GERCEK,yr=a?R_.yazi:INK;boya(kutu(X,y+9,214,62,15),a?R_.renk:'#fff6e4',{d:4,w:2.2});Y(s,X+107,y+31,25,yr);{g.font='600 17px "Baloo 2",sans-serif';const m=g.measureText(alt).width;if(i)altinPara(X+107-m/2-4,y+55,9);Y(alt,X+107+(i?10:0),y+55,17,yr,'center',600)}alan(X,y+8,214,64,()=>MG.sekme=id)});
 const kx=x+w-82;dgm('',kx,y+12,62,58,()=>panelKapat(),{r:16});cizgi(`M${kx+22},${y+29}l18,18m0,-18l-18,18`,6,'#fffaf0');
 if(MG.sekme==='yukselt')yukseltCiz(x,y+80,w,h-80);else gorunumCiz(x,y+80,w,h-80);
 satisYazi();if(MG.onay)onayCiz()}
// Satın almanın durumu, altta kısa bir şeritte
function satisYazi(){const n=Satis.yazi();if(!n||MG.onay)return;g.font='700 22px "Baloo 2",sans-serif';const w=g.measureText(n).width+48;boya(kutu(W/2-w/2,H-60,w,44,14),'#3d5c5b',{g:0,w:2.2});Y(n,W/2,H-38,22,'#fffaf0','center',700)}
function gorunumCiz(x,y,w,h){
 const ar=6,ch=Math.min(58,(h-28-46-ar*8)/8);
 BOLUM.forEach(([id,s],i)=>{const Y0=y+14+i*(ch+ar),a=MG.bolum===id;boya(kutu(x+20,Y0,206,ch,13),a?'#8fc9bd':'#fff3dd',{g:a?1:0,d:4,w:a?2.3:1.6});sigdir(s,x+40,Y0+ch/2+1,25,170,INK);
  if(SATILIK.some(u=>u.tur===id&&id!=='paket'&&takili(u)))tikliRozet(x+206,Y0+ch/2);alan(x+20,Y0-3,206,ch+6,()=>MG.bolum=id)});
 Y(Dl('Satın alımları geri yükle'),x+123,y+h-30,17,'#8a5a48','center',700);alan(x+20,y+h-52,206,44,()=>Satis.geri());
 cizgi(`M${x+246},${y+12}L${x+246},${y+h-14}`,1.6,'#e7cfae');
 const l=SATILIK.filter(u=>u.tur===MG.bolum),X=x+262,B=w-262-20,a=14,cw=(B-a*2)/3,kh=Math.min(300,(h-28-a)/2),toplam=kh*2+a,Y0=y+Math.max(14,(h-toplam)/2);
 l.forEach((u,i)=>kartCiz(u,X+(i%3)*(cw+a),Y0+(i/3|0)*(kh+a),cw,kh));
 if(l.length===5){const kod=!!Satis.kopru(),cx=X+2*(cw+a),cy=Y0+kh+a;[Dl('Karta dokun,'),Dl('dükkânında dene.')].forEach((s,i)=>Y(s,cx+cw/2,cy+kh/2-(kod?53:15)+i*30,22,'#a9826c','center',600));
  // Apple'ın kod ekranı yalnızca iPhone uygulamasında var, tarayıcıda düğme çıkmaz.
  if(kod){const bw=Math.min(170,cw-24),bx=cx+cw/2-bw/2,by=cy+kh/2+8;boya(kutu(bx,by,bw,50,15),GERCEK.renk,{d:4,w:2.2});Y(Dl('Kod gir'),cx+cw/2,by+26,25,GERCEK.yazi);alan(bx-6,by-6,bw+12,62,()=>Satis.kodGir())}}}
function kartCiz(u,x,y,w,h){
 const a=takili(u),s=benim(u),rh=h-58;boya(kutu(x,y,w,h,16),a?'#e6f3e6':'#fff6e4',{d:4,w:a?3:2.2});
 g.save();g.clip(kutu(x+8,y+8,w-16,rh-8,11));mini(u.id,x+8,y+8,w-16,rh-8,(b,c)=>urunMini(u,b,c));g.restore();kontur(kutu(x+8,y+8,w-16,rh-8,11),1.9);
 const f=s?(a?Dl('Takılı'):Dl('Senin')):Satis.yaz(u),fw=s?78:104;sigdir(u.ad,x+14,y+h-24,23,w-fw-36,INK);
 boya(kutu(x+w-fw-10,y+h-43,fw,34,11),s?(a?'#9bd4be':'#e3eedd'):GERCEK.renk,{g:0,w:1.9});sigdir(f,x+w-fw/2-10,y+h-25,19,fw-12,s?INK:GERCEK.yazi,'center');
 alan(x,y,w,h,()=>u.hepsi?(s?0:MG.onay=u):onizle(u))}
function canIkon(x,y,o){const e=olc;g.save();g.translate(x,y);g.scale(o,o);olc=o;cizgi('M0,-34L0,-24',4);boya(elips(0,20,6,6),'#c98a2e',{g:0,w:1.8});boya(P2('M-28,18C-18,10 -22,-22 0,-26C22,-22 18,10 28,18Z'),'#f0c465',{d:5,w:2.3});g.restore();olc=e}
function yukseltCiz(x,y,w,h){
 Y(Dl('Oyunda kazandığın parayla alınır'),x+34,y+34,24,'#8a5a48','left',600);altinPara(x+w-150,y+34);Y(paraYaz(G.para),x+w-126,y+35,27,INK,'left');
 const a=16,cw=(w-48-a)/2,kh=Math.min(190,(h-66-20-a)/2);
 Object.entries(AYAR.yukselt).forEach(([id,q],i)=>{const u={...q,id,ikon:YUK_IKON[id]},acik=yukAcik(id),X=x+24+(i%2)*(cw+a),Y0=y+64+(i>>1)*(kh+a),s=yukVar(id),t=kh-32;boya(kutu(X,Y0,cw,kh,16),s?'#e6f3e6':acik?'#fff6e4':'#efe6d8',{d:4,w:2.2});boya(kutu(X+16,Y0+16,t,t,14),acik||s?'#fbe3bd':'#e2d6c4',{g:0,w:1.9});
  g.save();if(!acik&&!s)g.globalAlpha=.45;
  if(u.ikon==='can')canIkon(X+16+t/2,Y0+16+t/2,1.5);
  else if(u.id==='goz'){ikon('somun',X+16+t/2,Y0+16+t*.34,t/92);ikon('somun',X+16+t/2,Y0+16+t*.7,t/92)}else if(u.ikon==='poset')ikon('poset',X+16+t/2,Y0+16+t*.42,t/128);else ikon(u.ikon,X+16+t/2,Y0+16+t/2,t/84);
  g.restore();
  const tx=X+t+36;sigdir(u.ad,tx,Y0+34,29,cw-t-52,INK);sigdir(u.alt,tx,Y0+66,21,cw-t-52,'#8d6a5c','left',600);
  if(s){tikliRozet(tx+16,Y0+kh-42);Y(Dl('Alındı'),tx+42,Y0+kh-41,24,'#4f8f78','left')}else if(!acik){kilit(tx+18,Y0+kh-46,.95);Y(Dl`${u.gun}. günü tamamla`,tx+46,Y0+kh-55,22,'#7a5546','left');altinPara(tx+55,Y0+kh-29,9);Y(paraYaz(u.bedel),tx+70,Y0+kh-28,20,'#a08573','left')}
  else{const p=G.para<u.bedel;dgm('',tx,Y0+kh-74,170,58,()=>yukAl(id),{...ALTIN,pasif:p});g.save();if(p)g.globalAlpha=.55;altinPara(tx+42,Y0+kh-47,15);Y(paraYaz(u.bedel),tx+66,Y0+kh-46,27,INK,'left');g.restore()}})}
/* ---- satın alma onayı ---- */
function onayCiz(){
 BUTON=[];g.fillStyle='rgba(58,34,42,.5)';g.fillRect(-ex,-ey,W+2*ex,H+2*ey);const u=MG.onay,w=620,h=386,x=(W-w)/2,y=(H-h)/2;
 kagit(x,y,w,h,26);kontur(kutu(x+10,y+10,w-20,h-20,18),1.8,'#e7cfae');Y(u.ad,W/2,y+52,36,INK);
 const rw=236,rh=146;g.save();g.clip(kutu(x+34,y+88,rw,rh,12));mini('o-'+u.id,x+34,y+88,rw,rh,(b,c)=>urunMini(u,b,c));g.restore();kontur(kutu(x+34,y+88,rw,rh,12),2.1);
 const tx=x+34+rw+24,l=u.hepsi?[Dl('4 dükkân, 5 fırın, 4 kürek'),Dl('3 kasa, 4 sepet'),Dl('6 masa süsü, 4 kedi')]:u.tur==='paket'?parcalar(u).map(q=>q.ad):[BOLUM.find(b=>b[0]===u.tur)[1]];
 l.forEach((s,i)=>sigdir(s,tx,y+104+i*27,21,w-rw-90,'#7a5546','left',600));if(l.length<5)Y(Satis.yaz(u),tx,y+218,34,GERCEK.renk,'left');else Y(Satis.yaz(u),x+w-34,y+218,30,GERCEK.renk,'right');
 {const n=window.MAGAZA_TEST?Dl('Test: gerçek para alınmaz'):Satis.yazi()||Dl('Bir kez ödenir, hep senin kalır');Y(n,W/2,y+262,21,'#4f8f78','center',700)}
 dgm(Dl('Vazgeç'),x+34,y+h-100,266,70,()=>MG.onay=null,{b:27,...KREM});dgm(Dl('Satın al'),x+w-300,y+h-100,266,70,()=>Satis.al(u),{b:28,...GERCEK,pasif:!!Satis.isle})}
/* ---- önizleme: parça kendi dükkânının üstünde görünür ---- */
const ORNRAF=['somun','simit','pide','pogaca','tahinli'];let ornRaf=null;
function onizleCiz(){
 const u=MG.on,r=G.raf,oz=G.ozet,F=MG.sahne==='firin';if(!oz)G.ozet={bahsis:0,sat:0,aski:0,kayip:0,kazanc:0,gider:0}; // giriş ekranında gün başlamamıştır
 if(!r.length&&!F)G.raf=ornRaf||=ORNRAF.map(t=>({...yeniHamur(t),...ORN[t],p:1,b:1,adet:{susam:20,corek:0}}));
 g.save();try{F?sahneFirin():sahneDukkan()}finally{G.raf=r;G.ozet=oz;g.restore();olc=1;g.globalAlpha=1}
 const l=SATILIK.filter(q=>q.tur===u.tur&&!q.hepsi),i=l.indexOf(u),git=n=>onizle(l[(i+n+l.length)%l.length]),s=benim(u),t=takili(u);
 dgm(Dl('Geri'),14,8,132,60,()=>onizleBit(),{b:26,...KREM});
 for(const [X,n] of[[262,-1],[720,1]]){dgm('',X,8,62,60,()=>git(n),{...KREM});cizgi(n<0?`M${X+37},24l-13,12 13,12`:`M${X+25},24l13,12 -13,12`,5,INK)}
 kagit(334,10,376,55,14);sigdir(u.ad,522,38,27,350,INK,'center');
 if(u.tur==='paket')dgm(F?Dl('Dükkânı gör'):Dl('Fırını gör'),800,8,196,60,()=>{MG.sahne=F?'dukkan':'firin'},{b:24,...YESIL});
 if(!s)dgm(Dl`Satın al ${Satis.yaz(u)}`,W-262,8,248,60,()=>u.tur==='paket'||window.MAGAZA_TEST?MG.onay=u:Satis.al(u),{b:23,...GERCEK,pasif:!!Satis.isle});
 else dgm(t?Dl('Çıkar'):Dl('Kullan'),W-262,8,248,60,()=>{if(t){cikar(u);onizleBit()}else tak(u)},{b:27,...(t?KREM:YESIL)});
 if(t)tikliRozet(700,14);satisYazi();
 if(MG.onay)onayCiz()}

Satis.basla();
