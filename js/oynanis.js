/* ============ DURUM ============ */
const G=window.oyun={ekran:'yukleme',gor:'firin',gun:1,para:60,gonul:50,t:0,raf:[],aski:[],must:[],goz:[[],[],[]],tez:null,kurek:{x:KX,t:0,u:[],kilit:false},yakit:62,isi:62,par:[],yazi:[],dok:[],ozet:null,alet:null,sonraki:2,kayma:0,ders:0};
Object.assign(G,{top:{},bas:{},gorev:null,an:null,ses:{efekt:1,muzik:1,titre:1},bildirim:[],panel:null,yigin:[],sakSure:0,sahip:{somun:1,jilet:1},yeniSor:[],hediye:[],hediyeBekle:0,veresiye:[],borc:0,hikaye:0,bakkal:0,tanis:[],yarin:'',dun:{},marti:null,sohbet:[],sadaka:0,mud:null,sonSatis:0,bedava:null,cift:null,sb:null,ozetKart:null,kavSalla:0});
try{yukle(JSON.parse(localStorage.getItem(KAYIT)))}catch(e){}
window.claude?.hot?.snapshot?.(kayit);window.claude?.hot?.ready?.(yukle);
function gunBasla(){Object.assign(G,{ekran:'oyun',gor:'dukkan',t:0,raf:[],must:[],goz:[[],[],[]],tez:null,yakit:66,isi:62,par:[],yazi:[],dok:[],alet:null,sonraki:.6,ozet:{sat:0,aski:0,kayip:0,yanik:0,kazanc:0,gider:0,bahsis:0,az:0,fazla:0,yanlis:0,soru:0},marti:null});
 G.kurek={x:KX,t:0,u:[],kilit:false};G.gel=0;KES=null;
 if(G.an){try{yaridanAc(G.an)}catch(e){G.raf=[];G.must=[]}G.an=null}else{borclar();olayKur();bedavaHaber();yukHaber()}
 // Bir kutunun durumu değiştiyse tezgâh yeniden çizilir.
 if(ALETLER.imza!==tezgahImza())delete bg.firin;
 bantKur()}
const pisme=b=>b<.7?[Dl('Çiğ'),.1]:b<.9?[Dl('Az pişmiş'),.7]:b<=1.32?[Dl('Nar gibi'),1]:b<=1.65?[Dl('Fazla pişmiş'),.6]:[Dl('Yanık'),.05];
// Yanık satılmaz, tezgâhta dokununca çöpe gider. Koyu olan ucuza satılır, istenirse çöpe sürüklenir.
const yanik=u=>u.b>1.65,koyu=u=>u.b>1.32;
const boyu=u=>u.tip==='somun'?lerp(76,54,u.p??1):AYAR.urun[u.tip].boy;
const yaz=(s,x,y,r='#fff3d6')=>G.yazi.push({s,x,y,r,o:1.7});
function ode(n,x,y){G.para=Math.max(0,G.para-n);G.ozet.gider+=n;yaz('-'+n+' ₺',x,y,'#ffd2bd')}

/* ---- müşteri ---- */
const TIP=['teyze','amca','ogrenci','kurye','esnaf','hemsire','balikci','ogretmen','muzisyen','nine','emekli'];
// Sayı ile ürün adı aynı satırda kalsın diye aralarında bölünmez boşluk var.
function siparisYaz(s){const n={};s.forEach(k=>n[k]=(n[k]||0)+1);if(EN_MI)return enSiparis(n);return Object.entries(n).map(([k,v])=>(v>1?v:'bir')+'\u00a0'+AYAR.urun[k].ad).join(', ')}
function gelsin(){const yer=[0,1].find(i=>!G.must.some(m=>m.yer===i));if(yer===undefined)return;
 if(G.bakkal&&G.gun===1)return bakkalGelsin(yer);
 if(konukGelsin(yer))return;
 G.gel++;const fakir=G.gel%5===4,d=G.gun;let s;
 const secim=siparisSec(fakir),istek=secim.istek;s=secim.s;
 const kul=G.must.map(m=>m.tip),es=fakir||secim.tanit&&istek?null:esnafSec(kul),huy=fakir||es||secim.tanit?null:huyluSec(kul),tip=fakir?pick(['dede','cocuk']):es||huy||pick(TIP.filter(t=>!kul.includes(t)));
 const sab=Math.max(48,92-d*6)+s.length*10;
 const m={tip,yer,fakir,s,istek,tanit:secim.tanit,soz:'',sab,kal:sab,gir:0,cik:0,ruh:0,f:rnd(9)};
 if(es)esnafHazirla(m);else if(huy)huyluHazirla(m);else m.soz=siparisSoz(m);
 G.must.push(m);if(!es&&!huy)belkiSor(m);Ses.cal('kapi')}
function ver(m,u){ // ürünü müşteriye ver
 const [ad,p]=pisme(u.b);
 if(p<.2){m.soz=sozSec(m,u.b<.7?METIN_SOZ.cig:METIN_SOZ.yanik);m.ruh=-1;Ses.cal('olmadi');return false}
 const i=m.s.indexOf(u.tip);if(i<0){if(!huyYanlis(m))m.soz=sozSec(m,METIN_SOZ.yanlis);Ses.cal('olmadi');return false}
 m.s.splice(i,1);const tercih=miktarPuani(m.istek,u),k=p*(.6+.4*u.el)*(.55+.45*tercih);
 const icsiz=ICTE.includes(IC[u.tip])&&!u.pey.length;
 if(u.b<.9)G.ozet.az++;if(u.b>1.32)G.ozet.fazla++;if(tercih<.52)G.ozet.yanlis++;
 if(p===1)say('nar');if(m.istek&&tercih>.7)say('istek');
 if(m.fakir){G.gonul=cl(G.gonul+8,0,100);yaz(Dl('+8 gönül'),XM(m),250+SY,'#ffd977');m.ucret=0;say('fakir')}
 else{const u2=Math.round(AYAR.urun[u.tip].fiyat*(.35+.65*k)*(m.indirim||1)*((u.tip==='pide'||u.tip==='kir')&&yumurtaOrani(u)>.6||(ICTE.includes(m.istek?.tur)&&m.istek.bol||m.istek?.tur==='dilim')&&tercih>.7?1.1:1));m.ucret=(m.ucret||0)+u2;if(!m.veresiye){G.sonSatis=m.ucret;G.para+=u2;G.ozet.kazanc+=u2;say('kazanc',u2)}G.ozet.sat++;say('sat');say(u.tip);yaz((m.veresiye?Dl('Deftere '):'+')+u2+' ₺',XM(m),250+SY,'#ffe08a');G.gonul=cl(G.gonul+(k>.85?1.5:k<.6?-2:0),0,100)}
 m.kalite=Math.min(m.kalite??1,k);Ses.cal('para');
 if(!m.s.length){siradaki();say('musteri');m.cik=.01;m.ruh=tercih<.52?-1:1;const hs=m.huy&&huyTesekkur(m,u.tip);m.soz=hs?hs:!m.fakir&&m.tesekkur&&tercih>=.52&&m.kalite>.6?m.tesekkur:!m.fakir&&tercih<.52?sikayet(m,u):!m.fakir&&icsiz?sozSec(m,IC[u.tip]==='tahin'?METIN_SOZ.tahinsiz:METIN_SOZ.peynirsiz):teslimSoz(m);
  bahsisBirak(m);olayServis(m);if(m.veresiye)G.veresiye.push({tip:m.tip,n:Math.round(m.ucret*1.1)});if(m.fakir)hediyeGetir(m)}
 else m.soz=sozSec(m,METIN_SOZ.kaldi,siparisYaz(m.s));
 return true}
// Bir müşterinin işi bitince yenisi birkaç saniyeye gelir.
function siradaki(){G.sonraki=Math.min(G.sonraki,rnd(2,4)*havaAra())}
const XM=m=>[420,806][m.yer];

/* ============ GİRDİ ============ */
function yerel(e){
 const r=cv.getBoundingClientRect?.();
 let x=e.clientX,y=e.clientY;
 if(r&&r.width&&r.height){x=(x-r.left)*innerWidth/r.width;y=(y-r.top)*innerHeight/r.height}
 if(rot)[x,y]=[y,innerWidth-x];return{x:(x-ox)/S,y:(y-oy)/S}}
const ic=(p,x,y,w,h)=>p.x>x&&p.x<x+w&&p.y>y&&p.y<y+h;
const BT={gec:[1050,7,216,62],defter:[900,8,66,66],dur:[978,8,66,66],ana:[70,392,300,92],mag:[934,8,172,66],zarf:[0,0,0,0],haber:[0,0,0,0],gonul:[0,0,0,0]};
const sepetX=i=>sepetYer(i)[0],sepetY=()=>500+SY+(DY-SY)*.45,askiY=()=>SY*.6,askiX=()=>ADA.sag?-28:0;
// Ada sağdaysa askı panosu küçülüp pencereyle adanın arasına girer.
function askiYerine(){g.translate(0,askiY());if(ADA.sag){g.translate(1046,96);g.scale(.79,.79);g.translate(-1070,-96)}}

const kurekP=k=>{const t=k.t,e=t*t*(3-2*t),c=cl((t-.3)/.4);return{x:lerp(k.x,GX(yakinGoz(k.x)),c*c*(3-2*c)),y:lerp(fy(372)+110+(H-fy(372)-236)*.3,fy(292),e),o:lerp(1,.8*OS,e),b:lerp(1,.62,e)}};
function dizili(u){let top=u.reduce((a,i)=>a+boyu(i),0),y=-top/2;u.forEach(i=>{const b=boyu(i);i.hy=y+b/2;y+=b;if(i.ly===undefined)i.ly=i.hy})}
const sigar=(u,y)=>u.length<gozYeri()&&u.reduce((a,i)=>a+boyu(i),0)+boyu(y)<=172;
function kuregeKoy(u){const k=G.kurek;if(!sigar(k.u,u)){yaz(Dl('Kürek dolu'),k.x,fy(400));Ses.cal('olmadi');return false}u.ly=undefined;k.u.push(u);dizili(k.u);Ses.cal('tahta');return true}
function rafaKoy(u){if(G.raf.length>=9){yaz(Dl('Tezgâhta yer kalmadı'),RAF.x+RAF.w/2,RAF.y+10);Ses.cal('olmadi');return false}
 const [ad,p]=pisme(u.b);if(u.b>1.65)G.ozet.yanik++;G.raf.push(u);Ses.cal('tahta');yaz(ad,RAF.x+RAF.w/2,RAF.y+RAF.h+64,p===1?'#ffe08a':'#fff3d6');return true}
let d=null; // etkin sürükleme
// Menüdeki gerçek düğme çizilen düğmeyle aynı yerde. Tek dokunuş bir gün açar.
const menude=()=>!G.panel&&(G.ekran==='giris'||G.ekran==='ozet');
const gunDugme=document.querySelector?.('#gun-ac');
let sonDugme='';
function dugmeYerlestir(){
 if(!gunDugme)return;
 const aktif=menude();
 if(!aktif){gunDugme.hidden=true;sonDugme='';return}
 const [x,y,w,h]=BT.ana,X=ox+x*S,Y0=oy+y*S;
 const imza=[G.ekran,!!G.an,X,Y0,S,rot,innerWidth].join('/');
 if(sonDugme===imza)return;
 sonDugme=imza;
 Object.assign(gunDugme.style,{
  width:(w*S)+'px',height:(h*S)+'px',
  transform:rot?'translate('+(innerWidth-Y0)+'px,'+X+'px) rotate(90deg)':'translate('+X+'px,'+Y0+'px)'
 });
 gunDugme.setAttribute('aria-label',G.ekran==='giris'?anaYazi():Dl('Yeni gün'));
 gunDugme.hidden=false;
}
function dukkanAc(sesli=true){
 if(G.ekran==='oyun'||performance.now()-panelKapandi<450)return;
 // İlk oyunda dükkân açılmadan önce hikâye gösterilir.
 if(G.ekran==='giris'&&!G.hikaye&&!G.an){if(sesli){Ses.basla();Ses.cal('tikla')}hikayeBasla('yeni');return}
 d=null;
 const yeniGun=!G.an;
 gunBasla();
 if(yeniGun&&sohbetGunu())sohbetBasla();
 dugmeYerlestir();
 // Tarayıcı ses izni istemeden önce ilk oyun karesini hazırla.
 ciz();
 if(sesli){Ses.basla();Ses.cal('tikla')}
}
gunDugme?.addEventListener('click',()=>dukkanAc());
cv.addEventListener('click',e=>{
 if(menude()&&ic(yerel(e),...BT.ana))dukkanAc();
});
cv.addEventListener('lostpointercapture',e=>{if(d?.id===e.pointerId)d=null});
addEventListener('blur',()=>{d=null});
cv.addEventListener('pointerdown',e=>{
 const p=yerel(e);
 Ses.basla(); // ilk dokunuşta müzik ve sokak sesi başlar
 if(G.panel){panelBas(p,e);return}
 if(G.ekran==='hikaye'){hikayeDokun(p);return}
 if(G.ekran==='sohbet'){sohbetDokun(p);return}
 if(haberDokun(p))return;
 if((G.ekran==='giris'||G.ekran==='oyun'&&!d)&&ic(p,...BT.gonul)){Ses.cal('tikla');panelAc('gonul');return}
 for(const[b,e]of[['mag',{giris:1,ozet:1}],['zarf',{giris:1}]])if(e[G.ekran]&&ic(p,...BT[b])){Ses.cal('tikla');b==='mag'?magazaAc():panelAc('yenilik');return}
 if(G.ekran!=='yukleme')for(const b of ['defter','dur'])if(ic(p,...BT[b])){Ses.basla();Ses.cal('tikla');panelAc(b==='defter'?'defter':G.ekran==='oyun'?'durdur':'ayar');return}
 if(G.ekran==='ozet'&&ciftGec())return;
 if(G.ekran==='ozet'&&!G.cift&&ciftKalan().length&&ic(p,...CIF)){Ses.basla();ciftGonder();return}
 if(G.ekran==='ozet'&&G.ozetKart&&!acikMi(G.ozetKart)&&ic(p,...BAL)){Ses.basla();kalemAl(G.ozetKart);return}
 if(G.ekran!=='oyun'){if(menude()&&ic(p,...BT.ana))dukkanAc();return}
 if(d)return;
 try{cv.setPointerCapture(e.pointerId)}catch(_){}
 d={id:e.pointerId,bx:p.x,by:p.y,x:p.x,y:p.y,ne:null};
 Ses.basla();
 if(ic(p,...BT.gec)){G.gor=G.gor==='firin'?'dukkan':'firin';G.kayma=1;G.yazi=[];KES=null;Ses.cal('tikla');return}
 if(G.gor==='dukkan'){
  if(kesBas(p))return;
  {const k=konusan();if(k){if(!sozTamam(k))konusmaIlerle(k);return}}
  for(const m of G.must)if(m.soru&&m.gir>=.87&&!m.cik)for(const i of [0,1])if(ic(p,...soruAlan(m,i))){cevapla(m,!i);return}
  for(let i=0;i<G.raf.length;i++)if(sepetTuttu(p,i)){d.ne='mal';d.u=G.raf[i];d.kay='raf';d.i=i;Ses.cal('tikla');return}
  if(kutuTuttu(p)){sadakaVer();d=null;return}
  if(ic(p,1070+askiX(),96+askiY(),200,320)&&G.aski.length){d.ne='mal';d.u=G.aski[G.aski.length-1];d.kay='aski';Ses.cal('tikla')}
  return}
 const k=G.kurek,kp=kurekP(k);
 const u=G.tez;if(u?.oto)otoBitir(u);
 if(bantta(p)){const o=bantTut(p);if(!o)return;
  if(!acikMi(o.tip)){yaz(Dl`Defterden aç: ${KALEM[o.tip].bedel} ₺`,Math.max(150,gozX(o.y)),BANT.y-8);Ses.cal('olmadi');return}
  if(u&&(u.gecmis.length||u.pey.length||u.p>(u.tip==='pide'?1:.02))){yaz(Dl('Önce tezgâhtakini küreğe koy'),TH.x,TH.y);Ses.cal('olmadi');return}
  d.ne='hamur';d.oge=o;d.tip=o.tip;Ses.cal('hamur');return}
 if(ic(p,...GERI)){d.ne='geri';return}
 const kap=ALETLER.find(b=>kutuda(p,b));
 if(kap&&!acikMi(kap.tur)){if(yeri(kap.tur)!==2)return;yaz(Dl`Defterden aç: ${KALEM[satilan(kap.tur)].bedel} ₺`,kap.x+kap.w/2+40,kap.y+kap.h/2);Ses.cal('olmadi');return}
 if(kap){d.ne='alet';d.alet=kap.tur;d.kaptan=true;d.artik=0;hazirla(u);Ses.cal('tikla');return}
 if(katlaVar(u)&&ic(p,...BITTI)){d.ne='katla';return}
 if(u&&u.p>=1&&ic(p,...BITTI)){d.ne='bitti';return}
 // Bitti dendiyse tahtanın neresinden tutulursa tutulsun hamur kalkar.
 if(u?.bitti&&tahtada(p)){d.ne='mal';d.u=u;d.kay='tez';Ses.cal('hamur');return}
 if(tahtada(p)){
  const q=hamurKoord(p),ustte=u&&hamuruTuttu(u,...q);hazirla(u);d.artik=0;
  if(u&&u.p<1&&(!(G.alet&&peynirOlur(u)&&(ICTE.includes(G.alet)||u.tip==='kir'))||ustKenar(u,p))){d.ne='sekil';d.bosta=!ustte;d.a=Math.atan2(p.y-TH.y,p.x-TH.x);return}
  if(G.alet){d.ne='alet';d.alet=G.alet;d.bosta=!ustte;
   if(ustte||G.alet==='susam'||G.alet==='corek')aletSur(u,p,0);return}
  if(u?.tip==='pide'){parmakBas(u,p);d.bosta=!ustte;return}
  if(!ustte)return;
  d.ne='mal';d.u=u;d.kay='tez';Ses.cal('hamur');return}
 if(ic(p,...COP))return;
 if(ic(p,...KOVA)){d.ne='odun';Ses.cal('tahta');return}
 if(k.t<.1)for(const u of k.u)if(Math.abs(p.x-kp.x)<72&&Math.abs(p.y-kp.y-u.ly)<boyu(u)/2+2){d.ne='belki';d.u=u;return}
 if(Math.abs(p.x-kp.x)<105&&p.y>kp.y-100){d.ne='kurek';d.kx=k.x;d.kt=k.t;return}
});
// Hareket başlarken hamurun önceki halini sakla.
function hazirla(u){if(u){d.once=goruntu(u);d.imza=imza(u)}}
// Hamuru tahtadan sağa çekmek onu küreğe taşır. O hareketle serpilen ya da çizilen geri alınır.
function tasimayaGec(u){
 if(katlanir(u)&&u.p<1)u.p=0;
 d.sonra={ne:d.ne,yol:d.yol,basinc:d.basinc,hal:goruntu(u)};
 goruntuKoy(u,d.once);d.harc=0;
 d.ne='mal';d.u=u;d.kay='tez';d.surus=d.kes=null;Ses.cal('hamur');
}
cv.addEventListener('pointermove',e=>{if(!d||e.pointerId!==d.id)return;const p=yerel(e),dx=p.x-d.x,dy=p.y-d.y,m=Math.hypot(dx,dy),u=G.tez;
 if(u&&p.x>SAG+14&&(d.ne==='sekil'||!d.bosta&&(d.ne==='tirnak'||d.ne==='alet'&&!d.kaptan)))tasimayaGec(u);
 if(d.ne==='belki'){const X=p.x-d.bx,Y=p.y-d.by;if(Math.hypot(X,Y)>14){if(Y<0&&-Y>Math.abs(X)*.7){d.ne='kurek';d.kx=G.kurek.x;d.kt=0}else{d.ne='mal';d.kay='kurek'}}}
 if(d.ne==='kurek'){const k=G.kurek;k.t=cl(d.kt+(d.by-p.y)/170);if(k.t>.25&&!d.surSes){d.surSes=1;Ses.cal('kurekSur')}if(k.t<.1)d.surSes=0;k.x=cl(d.kx+(p.x-d.bx),GX(0)-30,GX(2)+30);const a=Math.floor(k.t*9);if(a!==d.adim){if(d.adim!==undefined)Titre.cal('surme');d.adim=a}surus()}
 if(d.ne==='sekil'&&u){if(u.tip==='somun')u.p+=m/1150;else if(u.tip==='pogaca')u.p=cl((p.y-d.by-6)/190);else if(u.tip==='kir')u.p=cl(((p.y-d.by)*(d.by<TH.y?1:-1)-6)/130);else if(u.tip==='catal'){if(u.p<CATAL_FITIL){d.fitil=1;u.p=Math.min(CATAL_FITIL,u.p+Math.abs(dx)/1500);if(u.p===CATAL_FITIL)Ses.cal('tahta')}else if(!d.fitil)u.p+=m/750}else if(u.tip==='acma')u.p=u.p<BURMA?Math.min(BURMA,u.p+(Math.abs(dy)+Math.abs(dx)*.3)/950):u.p+m/800;else{const a=Math.atan2(p.y-TH.y,p.x-TH.x);let f=a-d.a;f=Math.atan2(Math.sin(f),Math.cos(f));if(Math.hypot(p.x-TH.x,p.y-TH.y)>25)u.p+=Math.min(.12,Math.abs(f)/(T*(u.tip==='tahinli'?1.7:1.35)));d.a=a}
  if(m>2)Ses.cal('hamur',.2);u.salla=cl((u.salla||0)+m/300);
  if(u.p>=1&&katlanir(u)){d.ne=null;katlandi(u)}
  else if(u.p>=1){u.p=1;d.ne=null;Ses.cal('tahta');toz(TH.x,TH.y+20,14,'#fff6e0')}}
 if(d.ne==='tirnak'&&u)parmakSur(u,p);
 if(d.ne==='dilim')kesSur(p);
 if(d.ne==='alet'&&m&&tahtada(p))aletSur(u,p,m);
 d.x=p.x;d.y=p.y});
function birak(e){if(!d||e.pointerId!==d.id)return;const k=d,p=yerel(e),tik=Math.hypot(p.x-k.bx,p.y-k.by)<14;if(e.type==='pointercancel'){d=null;return}
 const t=G.tez;if(k.ne==='tirnak'&&t)parmakSur(t,p);
 d=null;
 if(k.ne==='tirnak'&&t){iziBitir(t,k);hareketBitti(t,k);return}
 if(k.ne==='sekil'){if(tik&&k.bosta&&G.alet)G.alet=null;return}
 if(k.ne==='katla'){if(t&&katlaVar(t)&&ic(p,...BITTI))hamurKatla(t);return}
 if(k.ne==='alet'){aletBitir(t,k,tik);return}
 if(k.ne==='bitti'&&t&&ic(p,...BITTI)){t.bitti=!t.bitti;G.alet=null;Ses.cal('tikla');return}
 if(k.ne==='geri'&&G.tez&&ic(p,...GERI)){if(G.tez.gecmis.length){geriAl(G.tez);Ses.cal('tikla')}return}
 if(k.ne==='hamur'){if(tik||p.y<BANT.y&&p.x<SAG+14){
  // El sürülmemiş hamur değiştirilirse eskisi banda döner, ikinci kez para düşmez.
  if(!G.tez)ode(AYAR.hamurBedeli,Math.max(40,k.bx),BANT.y+20);
  BANT.oge=BANT.oge.filter(o=>o!==k.oge);G.dok=[];G.alet=null;G.tez=yeniHamur(k.tip);Ses.cal('hamur');toz(TH.x,TH.y+10,12,'#fff6e0')}}
 else if(k.ne==='odun'){if(tik||!ic(p,...KOVA)){if(G.par.filter(q=>q.tur==='odun').length<3){const x=tik?KOVA[0]+60:p.x,y=tik?KOVA[1]+60:p.y;ode(AYAR.odunBedeli,KOVA[0]+66,KOVA[1]-4);say('odun');G.par.push({tur:'odun',x,y,t:0,x0:x,y0:y,o:1})}}}
 else if(k.ne==='belki'){if(k.u.b>=.7)tasi(k.u,'kurek',rafaKoy);else yaz(Dl('Küreği yukarı, fırına sür'),G.kurek.x,fy(400))}
 else if(k.ne==='mal')malBirak(k,p,tik)}
// Kaba dokunmak aleti seçer, yeniden dokunmak bırakır. Kaptan sürükleyince parmak kalkınca yerine döner.
function aletBitir(u,k,tik){
 if(k.kaptan&&u)u.bitti=false;
 if(k.kaptan&&tik){G.alet=G.alet===k.alet?null:k.alet;return}
 aletBirak(u,k);hareketBitti(u,k);
 if(k.harc>=.05){const a=ALETLER.find(b=>b.tur===k.alet);yaz('-'+tl(k.harc)+' ₺',a.x+a.w/2,a.y+a.h*.7,'#ffd2bd')}
 if(k.kaptan)G.alet=null;
 else if(tik&&k.bosta){if(u&&k.once)goruntuKoy(u,k.once);G.alet=null}
}
cv.addEventListener('pointerup',birak);cv.addEventListener('pointercancel',birak);
cv.addEventListener('contextmenu',e=>e.preventDefault());
function tasi(u,kay,koy){if(kay==='tez')u.el=ustalikPuani(u);if(!koy(u))return false;if(kay==='kurek'){const a=G.kurek.u;a.splice(a.indexOf(u),1);dizili(a)}if(kay==='tez'){G.tez=null;G.dok=[];G.alet=null;u.gecmis=[]}return true}
function malBirak(k,p,tik){const u=k.u;
 if(G.gor==='firin'){
  if(k.kay==='aski')return;
  if(ic(p,...COP)&&!tik){if(k.kay==='kurek'){G.kurek.u.splice(G.kurek.u.indexOf(u),1);dizili(G.kurek.u)}else{G.tez=null;G.dok=[];G.alet=null}Ses.cal('tahta');return}
  if(k.kay==='tez'){
   if(!tik&&p.x>(u.bitti?SAG+14:KX-150)&&tasi(u,'tez',kuregeKoy))return;
   // Küreğe varmadıysa hamur yerine döner, yarım kalan hareket de korunur.
   if(k.sonra&&p.x<=KX-150){goruntuKoy(u,k.sonra.hal);if(k.sonra.ne==='tirnak')iziBitir(u,k.sonra);hareketBitti(u,k)}
   return}
  if(u.b>=.7){if(p.x<SAG+30||kutuda(p,RAF))tasi(u,'kurek',rafaKoy)}
  else if(tahtada(p)){if(G.tez)yaz(Dl('Tezgâh dolu'),TH.x,TH.y);else{const a=G.kurek.u;a.splice(a.indexOf(u),1);dizili(a);u.gecmis=[];G.tez=u;G.dok=[];Ses.cal('tahta')}}
  return}
 const al=()=>{if(k.kay==='raf')G.raf.splice(G.raf.indexOf(u),1);else G.aski.pop()};
 if(k.kay==='raf'&&(tik?yanik(u):koyu(u)&&copte(p))){copeAt(u,p,tik);return}
 if(k.kay==='raf'&&tik&&kesilir(u)&&dilimGerek()){kesAc(u);return}
 if(k.kay==='raf'&&ic(p,1060+askiX(),80+askiY(),220,350)){const q=pisme(u.b)[1];if(u.tip!=='somun'||q<.5){yaz(u.tip!=='somun'?Dl('Askıya ekmek asılır'):Dl('Bu askıya olmaz'),1150+askiX(),110+askiY());Ses.cal('olmadi');return}
  if(G.aski.length>=askiYeri()){yaz(Dl('Askı dolu'),1160+askiX(),110+askiY());return}al();G.aski.push(u);G.ozet.aski++;say('aski');G.gonul=cl(G.gonul+5,0,100);yaz(Dl('+5 gönül'),1160+askiX(),110+askiY(),'#ffd977');Ses.cal('hazir');return}
 const aday=G.must.filter(m=>!m.cik&&m.gir>=.8&&!m.soru);
 if(!tik){const s=G.must.find(m=>m.soru&&!m.cik&&Math.abs(p.x-XM(m))<135&&p.y<440+SY);if(s){yaz(Dl('Önce cevap ver'),XM(s),250+SY);return}}
 let m=tik?aday.filter(m=>k.kay==='aski'?m.fakir:m.s.includes(u.tip)&&!m.fakir).sort((a,b)=>uyum(b,u)-uyum(a,u))[0]:aday.find(m=>Math.abs(p.x-XM(m))<135&&p.y<440+SY);
 if(!m){if(tik&&k.kay==='raf'&&koyu(u)){const [x,,y]=sepetYer(G.raf.indexOf(u));yaz(Dl('Bu satılır. Atmak için sürükle'),x,y-70)}return}if(k.kay==='aski'&&!m.fakir){m.soz=sozSec(m,METIN_SOZ.askiYok);return}
 if(ver(m,u)){if(k.kay==='raf'){const i=G.raf.indexOf(u);sepetGitti(u,tik?sepetX(i):p.x,tik?sepetYer(i)[2]:p.y,m)}al()}}
function copeAt(u,p,tik){const i=G.raf.indexOf(u),[x,,y]=sepetYer(i);G.raf.splice(i,1);G.top.cop=(G.top.cop||0)+1;yaz(Dl('Çöpe gitti'),tik?x:p.x,(tik?y:p.y)-70);copeUcur(u,tik?x:p.x,tik?y-9:p.y-10)}
function cizikAt(x1,y1,x2,y2){const u=G.tez;if(!cizilir(u)||u.ciz.length>=9)return;
 let a=[(x1-TH.x)/TH.o,(y1-TH.y)/TH.o],b=[(x2-TH.x)/TH.o,(y2-TH.y)/TH.o];const N=40,iç=[],[A,B]=u.tip==='pide'?[46,30]:u.tip==='kir'?[46,14.5]:olcu(u).map((v,i)=>v*(i?.82:.88));
 for(let i=0;i<=N;i++){const x=lerp(a[0],b[0],i/N),y=lerp(a[1],b[1],i/N);if((x/A)**2+(y/B)**2<1)iç.push([x,y])}
 if(iç.length<2)return;a=iç[0];b=iç[iç.length-1];if(Math.hypot(a[0]-b[0],a[1]-b[1])<13)return;
 u.ciz.push([...a,...b]);Ses.cal('cizik');toz(x2,y2,5,'#fff6e0');
 if(u.tip==='somun'&&u.ciz.length===3){const e=ustalikPuani(u);yaz(e>.88?Dl('Usta işi!'):e>.7?Dl('Güzel çizik'):Dl('Biraz yamuk oldu'),TH.x,TH.ust+78,'#ffe08a')}}
function surus(){const k=G.kurek;if(k.t<.45)k.kilit=false;if(k.t<.93||k.kilit)return;k.kilit=true;
 const i=yakinGoz(k.x),z=G.goz[i];
 // İkili gözde tek ürün varsa kürekteki onun yanına girer.
 if(k.u.length&&z.length&&z.length+k.u.length<=gozYeri()&&[...z,...k.u].reduce((a,u)=>a+boyu(u),0)<=172){z.push(...k.u);k.u=[];z.forEach(u=>u.ly=undefined);dizili(z);Ses.cal('kurek');toz(GX(i),fy(320),6,'#ffe9c0');return}
 if(k.u.length&&z.length){yaz(Dl('Bu göz dolu'),GX(i),fy(205));Ses.cal('olmadi');return}
 if(k.u.length){G.goz[i]=k.u;k.u=[];Ses.cal('kurek');toz(GX(i),fy(320),6,'#ffe9c0')}
 else if(z.length){k.u=z;G.goz[i]=[];Ses.cal('kurek');G.cikti=1}}
function toz(x,y,n,r){for(let i=0;i<(az?3:n);i++)G.par.push({tur:'toz',x:x+rnd(-70,70),y:y+rnd(-20,20),vx:rnd(-40,40),vy:rnd(-50,-10),b:rnd(3,9),o:1,r})}

/* ============ GÜNCELLE ============ */
function guncel(dt){
 Ses.sokakSesi(G.ekran==='giris'||G.ekran==='hikaye'&&G.hk?.i!==1?1:0);
 if(G.ekran!=='sohbet')G.bildirim=G.bildirim.filter((b,i)=>i>0||(b.o-=dt)>0);
 Ses.kahveSesi(G.ekran==='sohbet'?G.panel?.3:1:0);
 muzikAyar();yenilikBak();
 if(G.panel){Ses.atesSesi(0);return}
 G.kayma=Math.max(0,G.kayma-dt*5);G.harcaSn=Math.max(0,(G.harcaSn||0)-dt);
 G.yazi=G.yazi.filter(y=>(y.o-=dt)>0);
 for(const p of G.par){if(p.tur==='toz'){p.x+=p.vx*dt;p.y+=p.vy*dt;p.o-=dt*1.7}else if(p.tur==='susam'){p.vy+=900*dt;p.y+=p.vy*dt;if(p.y>=p.hy)p.o=0}
  else if(p.tur==='duman'){p.x+=p.vx*dt;p.y-=34*dt;p.b+=14*dt;p.o-=dt*.75}
  else if(p.tur==='bozuk'){p.t+=dt*1.7;const t=cl(p.t),[kx,ky]=KAV();p.x=lerp(p.x0,kx,t);p.y=lerp(p.y0,ky-96,t)-Math.sin(t*Math.PI)*120;if(p.t>=1){p.o=0;G.kavSalla=.5;Ses.cal('bahsis',.12)}}
  else if(p.tur==='odun'){p.t+=dt*1.9;const t=cl(p.t);p.x=lerp(p.x0,fx(842),t);p.y=lerp(p.y0,fy(306),t)-Math.sin(t*Math.PI)*110;if(p.t>=1){p.o=0;G.yakit=cl(G.yakit+(yukVar('odun')?AYAR.yukselt.odun.isi:AYAR.odunIsi),0,112);Ses.cal('odun');for(let i=0;i<8;i++)G.par.push({tur:'kiv',x:fx(842),y:fy(290),vx:rnd(-40,90),vy:rnd(-150,-50),o:1})}}
  else if(p.tur==='kiv'){p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=120*dt;p.o-=dt*1.5}}
 G.par=G.par.filter(p=>p.o>0);G.kavSalla=Math.max(0,G.kavSalla-dt);
 Ses.atesSesi(G.ekran==='oyun'?(G.gor==='firin'?.2:.06)*cl(G.isi/80,.2,1):0);
 if(G.ekran!=='oyun')return;
 G.sakSure+=dt;if(G.sakSure>12){G.sakSure=0;if(!d)sakla()}
 if(!konusan())G.t+=dt;G.yakit=Math.max(8,G.yakit-dt*.95*havaOdun());G.isi+=(G.yakit-G.isi)*dt*.22;
 const hiz=G.isi<25?.15:lerp(.35,1.55,cl((G.isi-25)/75));
 G.goz.forEach((z,i)=>z.forEach(u=>{const o=u.b;u.b+=dt/AYAR.urun[u.tip].sure*hiz*AYAR.goz[i].k;
  if(o<.9&&u.b>=.9){Ses.cal('hazir',.5)}
  if(yukVar('can')&&o<CAN_ESIK&&u.b>=CAN_ESIK)canCal();
  if(Math.random()<dt*(u.b>1.4?5:u.b>.9?1.6:.5))G.par.push({tur:'duman',x:AYAR.goz[i].x+rnd(-30,30),y:262,vx:rnd(-8,8),b:8,o:u.b>1.4?.75:.4,r:u.b>1.4?'#3a3230':'#fff1da'})}));
 const k=G.kurek;if(!(d&&d.ne==='kurek')){k.t=Math.max(0,k.t-dt*4.5);if(k.t<.6)k.x=lerp(k.x,KX,cl(dt*9));if(k.t<.45)k.kilit=false}
 k.u.forEach(u=>u.ly=lerp(u.ly,u.hy,cl(dt*14)));
 if(G.tez&&G.tez.salla)G.tez.salla=Math.max(0,G.tez.salla-dt*3);
 katlaAdim(dt);bantAdim(dt);martiAdim(dt);
 // müşteriler
 const kap=G.t>AYAR.gunSuresi;G.sonraki-=dt;
 if(!kap&&G.sonraki<=0&&!konusan()&&G.must.length<(G.gun===1&&G.t<24?1:AYAR.maxMusteri)){gelsin();G.sonraki=rnd(4,8)*havaAra()}
 for(const m of G.must){m.gir=Math.min(1,m.gir+dt*1.6);if(m.cik){m.cik+=dt*(m.yavas?.34:.62);continue}
  soylet(m);
  if(m.konusma)continue;
  if(m.huy)huyAdim(m);
  const ilk=G.gun===1&&G.gel<3?.45:1;m.kal-=dt*ilk*(1.3-G.gonul/170);
  if(m.ruh<0&&!m.cik){m.kizSn=(m.kizSn||0)+dt;if(m.kizSn>4){m.ruh=0;m.kizSn=0}} // bekleyen müşteri biraz sonra yatışır
  if(m.kal<=0){m.cik=.01;m.ruh=-1;m.soz=sozSec(m,m.fakir?METIN_SOZ.askiGec:METIN_SOZ.gec);G.ozet.kayip++;olayKacti(m);siradaki();G.gonul=cl(G.gonul-5,0,100);Ses.cal('olmadi')}}
 G.must=G.must.filter(m=>m.cik<1.3);
 if(kap&&!G.must.length){d=null;gunuKapat()}
}
