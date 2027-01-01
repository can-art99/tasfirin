/* ============ YENİLİKLER, GİRİŞ DÜĞMELERİ, GEÇİŞ PERDESİ ============ */
// surum büyüyünce pencere eski oyuncuya bir kez kendiliğinden açılır, hediye de bir kez alınır.
const YENILIK={surum:19,hediye:100};
const METIN_YENI={baslik:Dl('Fırında yeni ne var?'),hediye:Dl('Senin için hediye'),al:Dl('Al'),aldi:Dl('Alındı'),git:Dl('Mağazaya git'),tamam:Dl('Tamam'),
 l:[{r:'yukselt',ad:Dl('Dört yükseltme geldi'),s:[Dl('Fırın çanı, geniş askı, büyük odun ve'),Dl('ikili göz. Oyunda kazandığın parayla alınır.')],git:'yukselt'},
  {r:'gorunum',ad:Dl('Dükkânına yeni görünüm'),s:[Dl('İznik, Köy Evi, Ramazan ve Sahil.'),Dl('Beğendiğini önce kendi dükkânında dene.')],git:'gorunum'},
  {r:'corek',ad:Dl('Çatal ve tahinli çörek'),s:[Dl('17. günde çatal, 20. günde tahinli.'),Dl('Tahini sür, sar, yumurtasını unutma.')]},
  {r:'kahve',ad:Dl('Kahve artık sessiz değil'),s:[Dl('Kaşık, zar ve sohbet mırıltısı.'),Dl('İki günde bir sabah, fırın açılmadan.')]}]};
// Yeni başlayana her şey yenidir, pencere kendiliğinden açılmaz.
if(!G.yen)G.yen={gor:YENILIK.surum,al:YENILIK.surum};
const YN={i:0,aldi:false},yenilikler=()=>METIN_YENI.l.filter(q=>q.git!=='gorunum'||tlAcik());
const yenilikOkunmadi=()=>G.yen.gor<YENILIK.surum||G.yen.al<YENILIK.surum;
function yenilikBak(){
 if(G.panel==='yenilik'&&G.yen.gor<YENILIK.surum)G.yen.gor=YENILIK.surum;
 if(G.ekran==='giris'&&!G.panel&&G.yen.gor<YENILIK.surum&&G.sn>.9)panelAc('yenilik')}
function hediyeAl(){if(G.yen.al>=YENILIK.surum)return;G.yen.al=YENILIK.surum;YN.aldi=true;G.para+=YENILIK.hediye;Ses.cal('hediye');sakla()}

/* ---- küçük ikonlar ---- */
const nokta=(x,y)=>boya(elips(x,y,10,10),'#d9604e',{g:0,w:2});
function magazaIkon(o=1){const e=olc;g.save();g.scale(o,o);olc=o;boya(kutu(-15,-3,30,20,2),'#fbe3bd',{g:0,w:2.1});boya(kutu(-3,3,11,14,1.5),'#5f9f9c',{g:0,w:1.7});for(let i=0;i<4;i++){const a=-19+i*9.5,b=a+9.5;boya(P2(`M${a},-14L${b},-14L${b},-3Q${(a+b)/2},4 ${a},-3Z`),i%2?'#fffaf0':'#e2604c',{g:0,w:1.7})}g.restore();olc=e}
function zarfIkon(){boya(kutu(-18,-12,36,25,4),'#fff6e4',{g:0,w:2.1});cizgi('M-17,-10L0,4L17,-10',2.1)}
function hediyeKutu(){boya(kutu(-20,-8,40,26,3),'#e2604c',{d:3,w:2.1});boya(kutu(-24,-17,48,12,3),'#f0846a',{g:0,w:2.1});R(-4,-16,8,33,0,'#fbe08a');boya(P2('M0,-17C-16,-34 -22,-18 0,-17C22,-18 16,-34 0,-17Z'),'#fbe08a',{g:0,w:2})}

/* ---- giriş ekranı: üstte durum, altta düğmeler ---- */
function girisDugme(){
 const sx=W-76,pw=172,px=sx-86-pw,hx=px-136,kose=(x,f)=>{kagit(x,10,62,54,16);g.save();g.translate(x+31,37);f();g.restore()};
 kagit(hx,10,124,54,16);ikon('kalp',hx+32,37,.62);BT.gonul.splice(0,4,hx-4,6,132,62);Y(Math.round(G.gonul)+'',hx+78,38,28,INK);
 kagit(px,10,pw,54,16);boya(elips(px+30,37,15,15),'#f9d36b',{d:3,w:2.1});Y('₺',px+30,37,18,'#9a5a30');sigdir(paraYaz(G.para),px+100,38,28,120,INK,'center');
 kose(sx,disliIkon);BT.dur.splice(0,4,sx-4,6,70,64);kose(sx-74,zarfIkon);BT.zarf.splice(0,4,sx-78,6,70,64);if(yenilikOkunmadi())nokta(sx-15,15);
 const n=hazirSayi();
 [[Dl('Defter'),'defter',()=>{g.scale(1.35,1.35);olc=1.35;defterIkon();olc=1}],[Dl('Mağaza'),'mag',()=>magazaIkon(1.4)]].forEach(([s,k,f],i)=>{
  const x=22+i*116,y=H-116;BT[k].splice(0,4,x-4,y-6,112,114);boya(kutu(x,y+5,104,98,18),'#c9a06a',{g:0,w:2.3});boya(kutu(x,y,104,96,18),'#fff6e4',{d:4,w:2.3});
  g.save();g.translate(x+52,y+38);f();g.restore();Y(s,x+52,y+79,22,INK);
  if(i?magazaYeni():n){if(i)nokta(x+98,y+6);else{boya(elips(x+98,y+6,13,13),'#d9604e',{g:0,w:2});Y(n+'',x+98,y+6,18,'#fffaf0')}}});
 const bw=318,bh=96,bx=W-bw-22,by=H-bh-18,s=G.an?Dl`${G.gun}. gün  ·  ${saatYaz(G.an.t)}`:G.gun>1?Dl`${G.gun}. gün`:Dl('İlk gün'),tw=G.an?226:178;BT.ana.splice(0,4,bx,by,bw,bh);
 kagit(bx+(bw-tw)/2,by-40,tw,58,13,'#fff6e4');sigdir(s,bx+bw/2,by-20,25,tw-24,INK,'center');dugme(anaYazi(),40)}

/* ---- pencere ---- */
const YENI_RESIM={
 yukselt(w,h){R(0,0,w,h,0,'#fbe3bd');g.fillStyle='#f3cf94';for(let i=0;i<9;i++){const a=i*T/9;g.beginPath();g.moveTo(w/2,h/2);g.lineTo(w/2+Math.cos(a)*w,h/2+Math.sin(a)*w);g.lineTo(w/2+Math.cos(a+.32)*w,h/2+Math.sin(a+.32)*w);g.fill()}
  const k=h/200;[()=>canIkon(0,4*k,1.25*k),()=>ikon('poset',0,0,.95*k),()=>ikon('odun',0,0,1.05*k),()=>{ikon('somun',0,-15*k,.75*k);ikon('somun',0,17*k,.75*k)}].forEach((f,i)=>{g.save();g.translate(w/2+(i-1.5)*w*.235,h/2);boya(elips(0,0,48*k,48*k),'#fffaf0',{g:0,w:2.3});f();g.restore()})},
 gorunum(w,h){['iznik','ramazan'].forEach((t,i)=>{g.save();g.translate(i*w/2,0);g.beginPath();g.rect(0,0,w/2,h);g.clip();temaMini(t,w/2,h);g.restore()});cizgi(`M${w/2},0L${w/2},${h}`,3)},
 corek(w,h){R(0,0,w,h,0,'#e8bb9e');const k=1.25*h/200;ONIZ={sepet:null};urunSepeti(ORN.catal,w*.3,h*.52,k);urunSepeti(ORN.tahinli,w*.7,h*.52,k)},
 kahve(w,h){R(0,0,w,h,0,'#efc98f');R(0,h*.62,w,h,0,'#b8683c');for(const[t,x]of[['amca',.3],['balikci',.7]]){g.save();g.beginPath();g.rect(0,0,w,h*.72);g.clip();kisi({tip:t,px:w*x,py:h*.92,po:.86*h/200,sab:1,kal:1,gir:1,cik:0,ruh:0,f:1});g.restore()}R(0,h*.72,w,h,0,'#c98450');cizgi(`M0,${h*.72}L${w},${h*.72}`,2.4)}};
function yenilikCiz(){
 const M=METIN_YENI,l=yenilikler(),w=1010,h=500,x=(W-w)/2,y=(H-h)/2;YN.i=Math.min(YN.i,l.length-1);
 boya(kutu(x,y,w,h,26),'#fffaf0',{d:8,w:2.6});R(x+2,y+2,w-4,68,24,'#8fc9bd');R(x+2,y+40,w-4,34,0,'#8fc9bd');cizgi(`M${x},${y+74}L${x+w},${y+74}`,2.2);
 Y(M.baslik,x+34,y+40,36,INK,'left');dgm('',x+w-76,y+10,60,56,()=>panelKapat(),{r:16});cizgi(`M${x+w-55},${y+26}l18,18m0,-18l-18,18`,6,'#fffaf0');
 l.forEach((q,i)=>{const Y0=y+90+i*76,a=i===YN.i,p=kutu(x+28,Y0+8,78,52,9);boya(kutu(x+20,Y0,330,68,14),a?'#ffe3a0':'#fff3dd',{d:4,w:a?2.4:1.7});g.save();g.clip(p);mini('yk-'+q.r,x+28,Y0+8,78,52,YENI_RESIM[q.r]);g.restore();kontur(p,1.7);sigdir(q.ad,x+118,Y0+35,21,222,INK);alan(x+20,Y0-3,330,74,()=>YN.i=i)});
 const al=G.yen.al<YENILIK.surum;
 if(al||YN.aldi){const hy=y+h-92;boya(kutu(x+20,hy,330,72,14),'#e6f3e6',{d:4,w:2.2});g.save();g.translate(x+56,hy+38);hediyeKutu();g.restore();Y(M.hediye,x+94,hy+24,18,'#4f8f78','left',700);Y(YENILIK.hediye+' ₺',x+94,hy+49,27,INK,'left');
  if(al)dgm(M.al,x+252,hy+9,84,54,hediyeAl,{b:24,...YESIL});else Y(M.aldi,x+336,hy+37,21,'#4f8f78','right')}
 cizgi(`M${x+368},${y+92}L${x+368},${y+h-22}`,1.6,'#e7cfae');
 const q=l[YN.i],rx=x+388,rw=w-408,p=kutu(rx,y+92,rw,206,14);g.save();g.clip(p);mini('yb-'+q.r,rx,y+92,rw,206,YENI_RESIM[q.r]);g.restore();kontur(p,2.2);
 Y(q.ad,rx+4,y+330,31,INK,'left');q.s.forEach((s,i)=>Y(s,rx+4,y+366+i*29,23,'#7a5546','left',600));
 dgm(q.git?M.git:M.tamam,rx+rw-240,y+h-84,240,64,()=>{if(!q.git)return panelKapat();magazaAc();if(tlAcik())MG.sekme=q.git},{b:27})}

/* ---- haber kutusuna dokununca mağaza ---- */
function haberDokun(p){const b=G.bildirim[0];if(b?.git!=='magaza'||!BT.haber[3]||d||!ic(p,...BT.haber))return false;b.o=0;Ses.cal('tikla');magazaAc();return true}

/* ---- söz açılınca yazı baştan yazılır, dükkândaysak kısık mırıltı gelir ---- */
function soylet(m){
 if(m.gir<.87||m.yzS===m.soz)return;m.yzS=m.soz;m.yz=G.sn;
 if(G.gor==='dukkan')Ses.miril(m.tip,m.yer?.35:-.35,m.soz.length,MIRIL_YER.dukkan)}
// Konuşan bitmeden dokunulursa söz tamamlanır.
function sozTamam(m){if(harfSay(m)>=m.soz.length)return false;m.yz=undefined;return true}

/* ---- müzik düzeyi ---- */
function muzikAyar(){
 Ses.ezgiBak();
 const M=AYAR.muzikYer,e=G.ekran;if(e==='yukleme'||e==='sohbet')return;
 let k=e==='oyun'?M[G.gor]:M[e]||1;if(e==='oyun'&&konusan())k*=M.konusan;Ses.muzikYeri(k)}

/* ---- ekran değişirken kararıp açılma: eski ekranın son karesi kararır, yenisi açılır ---- */
let perde=null,perdeEkran=null;const PERDE={kapa:200,ac:260};
function perdeBak(){
 const e=G.ekran;if(e===perdeEkran)return;const ilk=perdeEkran===null;perdeEkran=e;if(ilk||az||G.dur)return;
 const c=perde?.c||document.createElement('canvas');c.width=cv.width;c.height=cv.height;c.getContext('2d').drawImage(cv,0,0);perde={c,t:performance.now()}}
function perdeCiz(){
 if(!perde)return;const t=performance.now()-perde.t,{kapa,ac}=PERDE;
 if(t>=kapa+ac||perde.c.width!==cv.width||perde.c.height!==cv.height){perde.c.width=0;perde=null;return}
 g.save();g.setTransform(1,0,0,1,0,0);if(t<kapa)g.drawImage(perde.c,0,0);g.globalAlpha=t<kapa?t/kapa:1-(t-kapa)/ac;g.fillStyle='#2b1d24';g.fillRect(0,0,cv.width,cv.height);g.restore()}
