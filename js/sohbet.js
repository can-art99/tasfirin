/* ============ KIRAATHANE: iki günde bir, dükkân açılmadan önce kısa bir sohbet ============
   Bütün konuşmalar SOHBET içinde: [konuşan, söz]. 0 soldaki, 1 sağdaki, 2 çaycı.
   olay: o günün olayını önceden fısıldar. dun: dünkü işini konuşur. genel: ekmek üzerine derin meseleler. */
const SOHBET={
 genel:{
  delik:[[0,Dl('Simidin ortası niye boş, hiç düşündün mü?')],[1,Dl('Düşündüm. Oradan mahalleye bakılıyor.')],[0,Dl('Otuz yıldır yiyorum, bir kere bakmadım.')]],
  buzluk:[[0,Dl('Ekmeği buzluğa koydum, taze kalsın diye.')],[1,Dl('Kaldı mı?')],[0,Dl('Kaldı. Hâlâ çözülmesini bekliyoruz.')]],
  sendika:[[0,Dl('Martılar sendika kurmuş.')],[1,Dl('Ne istiyorlarmış?')],[0,Dl('Günde iki simit, pazarları izin.')]],
  tavla:[[0,Dl('Dün rüyamda ekmekle tavla oynadım.')],[1,Dl('Kim kazandı?')],[0,Dl('Ekmek. Zar tutuyor kerata.')]],
  yolpayi:[[0,Dl('Ekmeği tarttım, fırındakinden hafif çıktı.')],[1,Dl('Yolda ucunu yemişsindir.')],[0,Dl('O yol payı. Tartıya girmez.')]],
  yassi:[[0,Dl('Pide ekmeğin yassısı mı, ekmek pidenin kabarığı mı?')],[1,Dl('Bu soruyu sana kim sordurdu?')],[2,Dl('Burada sorulmasın. Geçen sefer akşama kadar sürdü.')]],
  cay:[[0,Dl('Bu kaçıncı çay?')],[2,Dl('Sekiz.')],[0,Dl('Dokuzda bırakıyorum. Söz verdim.')]],
  surpriz:[[0,Dl('Poğaçanın içinde peynir varmış.')],[1,Dl('Biliyorum.')],[0,Dl('Bana kimse söylemedi. Kırk yıldır sürpriz sanıyordum.')]],
  olta:[[1,Dl('Balığa çıktım, simit tuttum.')],[0,Dl('Büyük müydü?')],[1,Dl('Şu kadar vardı. Ama ortası kaçtı.')]],
  birikim:[[0,Dl('Simitten düşen susamları biriktiriyorum.')],[1,Dl('Ne yapacaksın?')],[0,Dl('Hesapladım. Kırk yılda bir simit ediyor.')]],
  saat:[[2,Dl('Duvardaki saat durmuş.')],[0,Dl('Ne zaman?')],[2,Dl('Baktığımda dokuzdu. Hâlâ dokuz.')]],
  acma:[[0,Dl('Açma niye açma? Bildiğin kapalı.')],[1,Dl('Belki bir gün açılır diye.')],[0,Dl('Umutlu hamur yani.')]],
  sira:[[0,Dl('Kedi sabah fırının önünde oturuyordu.')],[1,Dl('Ekmek mi bekliyor?')],[0,Dl('Yok. Sıra tutuyor, parayla satacak.')]],
  aslan:[[0,Dl('Takvimde bugün ne yazıyor?')],[2,Dl('"Ekmek aslanın ağzında" yazıyor.')],[1,Dl('Aslan hangi fırından almış?')]],
  uclar:[[0,Dl('Ekmeğin ucunu kim yedi?')],[1,Dl('Hangi ucunu?')],[0,Dl('Demek iki ucu da gitti.')]],
  biraktim:[[1,Dl('Ben ekmeği bıraktım.')],[0,Dl('Nereye bıraktın?')],[1,Dl('Masanın üstüne. Akşam yine buldum.')]],
  kose:[[0,Dl('Ekmeğin köşesi neden iki tane?')],[1,Dl('Evde kavga çıkmasın diye.')],[0,Dl('Biz üç kişiyiz. Şimdi anladım.')]],
  bayat:[[0,Dl('Bayat ekmek mi yaşlı, dünkü ekmek mi?')],[1,Dl('Dünkü ekmek daha genç. Bayat, onun emeklisi.')],[0,Dl('Desene bizim yaşıt.')]],
  terazi:[[0,Dl('Terazi bu sabah yarım kilo fazla gösterdi.')],[1,Dl('Bozulmuştur.')],[0,Dl('Yok. Üstünde kahvaltımı unutmuşum.')]],
  karpuz:[[0,Dl('Sabah karpuza vurdum, ses gelmedi.')],[1,Dl('Ham mıymış?')],[0,Dl('Bilmem. Müsait değildi herhalde.')]],
  musait:[[0,Dl('Dün bir yolcu "müsait bir yerde" dedi.')],[1,Dl('İndirdin mi?')],[0,Dl('Hâlâ arıyorum. Hiçbir yer müsait değil.')]],
  unlem:[[0,Dl('Fırının tabelasında bir eksik var.')],[1,Dl('"Taş Fırın" yazıyor, nesi eksik?')],[0,Dl('Sonunda ünlem yok. O koku ünlem ister.')]],
  sifir:[[0,Dl('Otuz yıl matematik anlattım, bir simidi bölemedim.')],[1,Dl('Niye?')],[0,Dl('Ortası sıfır. Sıfıra bölünmez.')]],
  gozluk:[[0,Dl('Gözlüğümü bulamıyorum.')],[1,Dl('Gözünde.')],[0,Dl('Demek ondan bulamadığımı bu kadar net görüyorum.')]],
  bardak:[[2,Dl('Gece bardaklar birbirine girmiş.')],[0,Dl('Kırılan var mı?')],[2,Dl('Bir tabak. Araya girmiş.')]],
  seker:[[0,Dl('Ben artık çayı şekersiz içiyorum.')],[1,Dl('Zor olmuyor mu?')],[0,Dl('Yok. Şekeri ayrı yiyorum.')]],
  numara:[[0,Dl('Rüyamda bir numara gördüm: otuz yedi.')],[1,Dl('Bilet aldın mı?')],[0,Dl('Aldım. Fırın sırasıymış.')]],
  selam:[[0,Dl('Kedi bu sabah bana selam verdi.')],[1,Dl('Sen ne yaptın?')],[0,Dl('Almadım. Dünden kırgınım.')]],
  parcali:[[0,Dl('Radyo yarın parçalı bulutlu dedi.')],[1,Dl('Kaç parça?')],[0,Dl('Söylemedi. Çaycı bilir, sekize böler.')],[2,Dl('Bulut kesmiyoruz.')]],
  unuttum:[[0,Dl('Fırına gittim, ne alacağımı unuttum.')],[1,Dl('Ne aldın?')],[0,Dl('Ekmek. Belki yerken hatırlarım.')]],
  kirinti:[[1,Dl('Masada kırıntı var.')],[0,Dl('Dokunma, kuşa ayırdım.')],[1,Dl('Hangi kuşa?')],[0,Dl('Daha haberi yok.')]],
  terlik:[[1,Dl('Terliklerin teki siyah, teki kahverengi.')],[0,Dl('Evde bir çift daha var, o da böyle.')],[2,Dl('Demek bu sene moda.')]]
 },
 // İki oturuş süren sohbetler: ikincisi hep bir sonraki oturuşta, aynı masada konuşulur.
 devam:{
  borc:[[[0,Dl('Sana geçen hafta bir çay ısmarladım.')],[1,Dl('Hiç hatırlamıyorum.')],[0,Dl('Yazdım. Bir dahakine defteri getiririm.')]],
        [[0,Dl('Defteri getirdim. Bak, burada yazıyor.')],[1,Dl('Burada "iki çay" yazıyor. Benden sana.')],[0,Dl('Ben bu defteri bakkaldan almıştım, bozuk çıktı.')]]],
  rovans:[[[0,Dl('Bu eli alırsam tavlayı bırakıyorum.')],[1,Dl('Ya alamazsan?')],[0,Dl('O zaman mecbur devam.')]],
          [[1,Dl('Geçen eli aldın, hani bırakacaktın?')],[0,Dl('Bıraktım. Bu, bırakmanın rövanşı.')],[2,Dl('Dokuzuncu rövanş.')]]],
  binen:[[[0,Dl('Bir martı her sabah dolmuşa biniyor.')],[1,Dl('Parasını veriyor mu?')],[0,Dl('Arka sıradan uzatıyor.')]],
         [[0,Dl('Martı bugün dolmuşa binmedi.')],[1,Dl('Hasta mıymış?')],[0,Dl('Ehliyet almış diyorlar.')]]]
 },
 // Fırında yeni çıkan ürün, ilk günlerinde burada konuşulur.
 urun:{
  simit:[[0,Dl('Fırın simide başlamış.')],[1,Dl('Martılara haber veren oldu mu?')],[0,Dl('Gerek kalmadı. Cam kenarını tutmuşlar.')]],
  pide:[[0,Dl('Fırından pide çıkmış.')],[1,Dl('Ramazan mı geldi?')],[0,Dl('Yok. Pide erken davranmış.')]],
  acma:[[0,Dl('Fırın açma yapmaya başlamış.')],[1,Dl('Kapama da yapıyor mu?')],[0,Dl('Onu akşam kepenkle yapıyor.')]],
  pogaca:[[0,Dl('Fırında poğaça varmış, peyniri içinde.')],[1,Dl('Niye içinde?')],[0,Dl('Dışarısı soğuk.')]],
  kir:[[0,Dl('Fırın kır pidesi çıkarmış.')],[1,Dl('Burada kır ne gezer?')],[0,Dl('Pencerede saksı var ya, ondan.')]],
  catal:[[0,Dl('Bu sabah fırından çatal aldım.')],[1,Dl('Kaşık da var mıymış?')],[0,Dl('Sordum. Usta bana uzun uzun baktı.')]],
  tahinli:[[0,Dl('Tahinli çöreğe ucundan başladım.')],[1,Dl('Nereye kadar vardın?')],[0,Dl('Ortasına. Dönüş yolunu bulamadım.')]]
 },
 olay:{
  yagmur:[[[0,Dl('Dizim sızlıyor, bugün yağar.')],[1,Dl('Geçen de sızladı, güneş açtı.')],[0,Dl('O öbür dizimdi.')]],
          [[1,Dl('Balıklar şemsiye açmış, yağmur geliyor.')],[0,Dl('Balık ıslanmaktan mı korkuyor?')],[1,Dl('Prensip meselesi.')]]],
  elektrik:[[[2,Dl('Elektrik gitti. Çayı odunda demledim.')],[0,Dl('Belli, içinden orman geliyor.')],[1,Dl('Bizim fırın hiç fark etmemiştir.')]],
            [[0,Dl('Televizyon kapandı.')],[1,Dl('Elektrik gitti ya.')],[0,Dl('Ben bana küstü sanmıştım.')]]],
  cuma:[[[0,Dl('Bugün Cuma, pideye erken gitmek lazım.')],[1,Dl('Dün de erken gittin.')],[0,Dl('Dün prova yaptım.')]]],
  kalabalik:[[[0,Dl('Gazetede bizim fırın çıkmış.')],[1,Dl('Ne yazıyor?')],[0,Dl('Okuyamadım, içine pide sarmışlar.')]]],
  sakin:[[[0,Dl('Gazeteci fırını pek beğenmemiş.')],[1,Dl('Ekmeği neyle yemiş?')],[0,Dl('Ayakta yemiş. Ondan olmamış.')]]],
  muhtar:[[[0,Dl('Muhtar bu sabah ceketini giymiş.')],[1,Dl('Eyvah, birine görev verecek.')],[2,Dl('Fırına doğru yürüyordu.')]]],
  yazar:[[[0,Dl('Gazeteden biri mahallede dolaşıyormuş.')],[1,Dl('Nereden anladın?')],[0,Dl('Simide bakıp not aldı.')]]],
  marti:[[[1,Dl('Martılar bu sabah pek aç.')],[0,Dl('Nereden belli?')],[1,Dl('Biri bana saati sordu. Gözü simitteydi.')]]]
 },
 dun:{
  yanik:[[0,Dl('Dün fırından duman çıkmış.')],[1,Dl('Ekmek mi yanmış?')],[0,Dl('Bir şey olmaz. Yana yana pişer usta.')]],
  kayip:[[0,Dl('Dün fırında sıra beklemişler.')],[1,Dl('Çok mu?')],[0,Dl('Biri sırada emekli olmuş.')]],
  kusursuz:[[0,Dl('Dün fırından eli boş dönen olmamış.')],[1,Dl('Babasına çekmiş.')],[0,Dl('Ekmek de öyle diyor.')]],
  aski:[[0,Dl('Dün askıya ekmek asılmış.')],[1,Dl('Kim asmış?')],[0,Dl('Soran olmamış. En güzeli de o.')]]
 },
 son:[Dl('Bak, fırının ışığı yandı.'),Dl('Fırın açıldı, hadi kalk.'),Dl('Kokusu geldi bile.'),Dl('Çayı bırak, ekmek çıkıyor.'),Dl('Işık yandı. Usta iş başında.')]
};
const MASA=[['amca','balikci'],['bakkal','amca'],['amca','muhtar'],['bakkal','balikci'],['kasap','manav'],['emekli','amca'],['dolmuscu','bakkal'],['emekli','balikci'],['manav','emekli'],['kasap','amca']];
// Kimin ağzından olduğu belli sohbetlerin masası sabittir.
const MASASI={olta:['amca','balikci'],yagmur1:['amca','balikci'],terazi:['kasap','manav'],karpuz:['manav','emekli'],musait:['dolmuscu','bakkal'],unlem:['emekli','amca'],sifir:['emekli','bakkal'],borc:['amca','balikci'],rovans:['bakkal','amca'],binen:['dolmuscu','emekli']};
const URUN_YENI=15; // bu kadar satılana kadar yeni ürün sayılır
const sohbetGunu=()=>G.gun>=2&&G.gun%2===0||/sohbet/.test(window.location?.search||'');

function sohbetSec(){
 const o=G.ozet,q=G.dun||{},gor=G.sohbet,l=[];
 for(const k of[o.hava,o.konuk,o.martiT?'marti':''])(SOHBET.olay[k]||[]).forEach((s,i)=>l.push(['o:'+k+i,s]));
 const yeni=a=>{const b=a.filter(x=>!gor.includes(x[0]));return b.length?pick(b):a.length?pick(a):null};
 if(l.length&&Math.random()<.75)return yeni(l);
 const v=gor.at(-1)?.match(/^v:(.+)0$/)?.[1];if(v&&SOHBET.devam[v])return ['v:'+v+'1',SOHBET.devam[v][1]];
 const taze=URUNLER.find(t=>SOHBET.urun[t]&&acikMi(t)&&(G.top[t]||0)<URUN_YENI&&!gor.includes('u:'+t));
 if(taze&&Math.random()<.75)return ['u:'+taze,SOHBET.urun[taze]];
 const k=q.yanik?'yanik':q.kayip?'kayip':q.aski?'aski':q.sat>4?'kusursuz':'';
 if(k&&!gor.includes('d:'+k)&&Math.random()<.5)return ['d:'+k,SOHBET.dun[k]];
 let a=Object.entries(SOHBET.genel).map(([k,s])=>['g:'+k,s]).concat(Object.entries(SOHBET.devam).map(([k,s])=>['v:'+k+'0',s[0]]));
 // Hepsi konuşulunca baştan başlar.
 if(a.every(x=>gor.includes(x[0])))G.sohbet=gor.filter(x=>x[0]!=='g'&&x[0]!=='v');
 return yeni(a.filter(x=>!G.sohbet.includes(x[0])));
}
function sohbetBasla(){
 const [id,s]=sohbetSec(),b=/^o:muhtar/.test(id)?MASA.filter(m=>!m.includes('muhtar')):MASA;
 const masa=MASASI[id.slice(2)]||MASASI[id.slice(2,-1)]||pick(b);
 if(!G.sohbet.includes(id))G.sohbet.push(id);
 G.sb={i:0,t0:G.sn,yz:G.sn,masa,l:[...s,[Math.random()<.5?0:1,pick(SOHBET.son)]]};
 G.ekran='sohbet';dugmeYerlestir();sohbetMiril();
}
function sohbetMiril(){const k=G.sb,[kim,s]=k.l[k.i];Ses.miril(k.masa[kim],kim?.35:-.35,s.length)}
function sohbetDokun(p){
 const k=G.sb;Ses.basla();
 if(!ic(p,...SBGEC)&&harfSay(k)<k.l[k.i][1].length){k.yz=-99;return} // ilk dokunuş sözü tamamlar
 if(ic(p,...SBGEC)||k.i>=k.l.length-1){Ses.cal('tikla');G.sb=null;G.ekran='oyun';sakla();return}
 k.i++;k.t0=k.yz=G.sn;Ses.cal('konusma');sohbetMiril();
}
const SBGEC=[1108,14,150,58];

/* ---- sahne ---- */
// Kenarlar ekranın altına göre: masanın arka kenarı, duvarın bittiği yer, ocağın üstü. SBX: iki oyuncu ve çaycı.
const SBX=[470,830,136],masaY=()=>H-212,zeminY=()=>H-128,ocakY=()=>H-262;
KATLAR.kahve=()=>{
 const F=zeminY(),lam=H-300,C=ocakY(),B=H-592;
 // sıva duvar, tavan kirişi ve askılık çıtası
 R(-ex,-ey,W+2*ex,H+2*ey,0,'#efd3a2');for(let i=0;i<10;i++)leke(sr()*W,sr()*lam,120+sr()*90,40+sr()*40,i%2?'#dcb77f':'#fbe6c0',.38);
 boya(kd(-ex-8,-ey-10,W+2*ex+16,24,2,.8),'#8f5a3e',{d:5,w:2.2});
 // lambri
 for(let x=-ex-((-ex)%54)-54;x<W+ex;x+=54){boya(kd(x+1,lam+18,52,F-lam-18,2,.6),mix('#4f8a80','#5b978b',sr()),{d:4,w:1.7});cizgi(`M${x+9},${lam+30}L${x+9},${F-12}`,1.3,'#7fb3a6')}
 boya(kd(-ex-8,lam,W+2*ex+16,20,3,.8),'#a8653f',{d:5,w:2.2});boya(kd(-ex-8,F-14,W+2*ex+16,16,2,.8),'#8f5a3e',{d:3,w:2});
 // karo zemin
 const ky=F-330,kx=(i,y)=>640+i*62*(y-ky)/330,sat=[F+2];while(sat.at(-1)<H+ey)sat.push(sat.at(-1)+13+sat.length*4.5);
 R(-ex,F+2,W+2*ex,H+ey-F,0,'#e9cfa8');
 for(let r=0;r<sat.length-1;r++)for(let i=-22;i<22;i++){const a=sat[r],b=sat[r+1],p=P2(`M${kx(i,a)},${a}L${kx(i+1,a)},${a}L${kx(i+1,b)},${b}L${kx(i,b)},${b}Z`);g.fillStyle=(i+r)&1?mix('#c4785c','#cf866a',sr()):mix('#f0dcb8','#e8d0a8',sr());g.fill(p);kontur(p,1,'#a8715a')}
 R(-ex,F+2,W+2*ex,7,0,'rgba(80,35,40,.22)');
 // sol: çay ocağı
 R(-ex,F+20,ex+318,12,0,'rgba(80,35,40,.25)');boya(kd(-ex-8,C+14,ex+306,F-C+12,4,.8),'#9c5c3c',{d:8});
 for(const x of[-46,64,174])boya(kd(x,C+38,98,F-C-34,5,.8),'#b87248',{d:5,w:1.9});cizgi(`M${-ex},${C+30}L296,${C+30}`,3.4,'#e0ad55');
 boya(kd(-ex-8,C-4,ex+322,22,4,.8),'#f0e3cd',{d:4,w:2.3});
 // raf: çay kutuları, tabaklar, ince belliler
 const ry=82+B;boya(kd(20,ry,228,12,3,.8),'#a8653f',{d:4,w:2});for(const x of[48,220])boya(P2(`M${x-3},${ry+12}L${x+3},${ry+12}L${x+3},${ry+26}Z`),'#8a5a3c',{g:0,w:1.7});
 for(const[x,c,h]of[[30,'#c9584a',46],[68,'#3f7f7c',38]]){boya(kutu(x,ry-h,32,h,4),c,{d:4,w:2});R(x+1.5,ry-h*.66,29,h*.34,0,'#f6e3bd');Y(Dl('Çay'),x+16,ry-h*.49,11.5,INK);boya(kutu(x+4,ry-6-h,24,7,2),'#dcaa4c',{g:0,w:1.7})}
 for(let i=0;i<5;i++)boya(elips(132,ry-3-i*5,20,5),i%2?'#fffaf0':'#e9f0ea',{g:0,w:1.6});
 for(let i=0;i<3;i++){const x=174+i*27;boya(P2(`M${x-10},${ry-32}C${x-9},${ry-22} ${x-5},${ry-20} ${x-6},${ry-14}C${x-10},${ry-9} ${x-10},${ry-3} ${x-7},${ry-1}L${x+7},${ry-1}C${x+10},${ry-3} ${x+10},${ry-9} ${x+6},${ry-14}C${x+5},${ry-20} ${x+9},${ry-22} ${x+10},${ry-32}Z`),'#e3efec',{g:0,w:1.8});cizgi(`M${x-5},${ry-28}l1,7`,1.6,'#fff')}
 // sarkan lamba
 {const x=302,y=86+B*.7;cizgi(`M${x},${-ey}L${x},${y-30}`,2.8);boya(kutu(x-7,y-40,14,12,3),'#c9983f',{g:0,w:1.9});boya(P2(`M${x-42},${y}Q${x-34},${y-30} ${x},${y-31}Q${x+34},${y-30} ${x+42},${y}Z`),'#c9584a',{d:6,w:2.3});boya(elips(x,y+2,12,8),'#ffeeb8',{g:0,w:1.9});boya(kutu(x-43,y-3,86,6,3),'#a8453f',{g:0,w:1.8})}
 // saat, gemi resmi, takvim, radyo
 g.save();g.translate(392,96+B);g.scale(.8,.8);boya(elips(0,0,40,40),'#a8653f',{d:5,w:2.4});boya(elips(0,0,31,31),'#fffaf0',{d:4,w:2});for(let i=0;i<12;i++){g.save();g.rotate(i*T/12);cizgi('M0,-26l0,5',i%3?1.4:2.6);g.restore()}cizgi('M0,0L-15,0M0,0L0,-21',3);E(0,0,3,3,INK);g.restore();
 g.save();g.translate(650,176+B);g.scale(.6,.6);boya(kutu(-62,-44,124,88,4),'#a8653f',{d:5,w:2.6});const q=kutu(-51,-33,102,66,2);g.save();g.clip(q);R(-51,-33,102,40,0,'#cfe4e6');R(-51,5,102,30,0,'#6fa3ad');g.fillStyle='#fffaf0';g.fill(P2('M-4,-24L-4,6L-34,6ZM2,-18L2,6L26,6Z'));boya(P2('M-38,9L36,9L24,21L-26,21Z'),'#c9584a',{g:0,w:1.9});cizgi('M-51,25q12,-5 25,0t25,0t25,0t25,0',1.8,'#d8ecec');g.restore();kontur(q,2);g.restore();
 g.save();g.translate(370,206+B);g.scale(.78,.78);boya(kutu(-38,-48,76,96,3),'#fffaf0',{d:4,w:2.4});R(-37,-47,74,25,2,'#c9584a');cizgi('M-38,-22L38,-22',2);for(let i=0;i<2;i++)cizgi(`M-24,${28+i*9}l${i?34:48},0`,1.9,'#b7a08c');g.restore();
 // arka masanın sandalyeleri, ortadaki küçük masa
 for(const x of[592,708])sandalye(x,H-270,.52,F+10);
 // karşıdaki fırın ve duvar takviminde oyunun günü
 karsiFirin(944,H-496,268,238,sbSon());Y(G.gun+'',370,210+B,28,INK);
};
const sbSon=()=>!!G.sb&&G.sb.i===G.sb.l.length-1;
// Ahşap kahve sandalyesi: arkalığı omuzların iki yanından, ayakları masanın altından görünür.
function sandalye(x,y,o,yer){
 const a=104*o,k=9*o+2;
 for(const s of[-1,1]){const p=`M${x+s*a},${y-82*o}L${x+s*(a-10*o)},${yer}`;cizgi(p,k+4.4);cizgi(p,k,'#8a4f35')}
 boya(P2(`M${x-a-8*o},${y-96*o}Q${x},${y-126*o} ${x+a+8*o},${y-96*o}L${x+a+5*o},${y-68*o}Q${x},${y-96*o} ${x-a-5*o},${y-68*o}Z`),'#b0693f',{d:4,w:2.2});
 cizgi(`M${x-a+2},${y-28*o}L${x+a-2},${y-28*o}`,k+3.6);cizgi(`M${x-a+2},${y-28*o}L${x+a-2},${y-28*o}`,k-.6,'#a05c3a');
}
// Oturak: sandalyenin hasır yüzü ve ön ayakları
function oturak(x,o,y,yer){
 for(const s of[-1,1]){const p=`M${x+s*84*o},${y+8*o}L${x+s*88*o},${yer}`;cizgi(p,9*o+4.4);cizgi(p,9*o,'#8a4f35')}
 boya(kutu(x-96*o,y-6*o,192*o,22*o,7*o),'#dcb173',{d:3,w:2.1});
}
// Oturan kişinin bacakları: ince baldır dizin altından iner, uyluk kucaktan dize doğru öne gelir
function bacaklar(x,o,y,diz,yer,pant){
 const koyu=mix(pant,'#2c1f28',.2),bil=yer-11*o;
 for(const s of[-1,1]){const u=q=>x+s*q*o;
  boya(P2(`M${u(38)},${bil}L${u(62)},${bil}Q${u(73)},${yer-4*o} ${u(72)},${yer+3}L${u(35)},${yer+3}Q${u(34)},${yer-6*o} ${u(38)},${bil}Z`),'#4b343a',{d:3,w:2.1});
  boya(P2(`M${u(34)},${diz}L${u(68)},${diz}C${u(69)},${lerp(diz,bil,.4)} ${u(65)},${lerp(diz,bil,.75)} ${u(64)},${bil+2}L${u(38)},${bil+2}C${u(37)},${lerp(diz,bil,.7)} ${u(35)},${lerp(diz,bil,.4)} ${u(35)},${diz}Z`),koyu,{d:3,w:2.1});cizgi(`M${u(39)},${bil-5*o}L${u(63)},${bil-5*o}`,1.3,'#4b343a');
 }
 for(const s of[-1,1]){const u=q=>x+s*q*o;
  boya(P2(`M${x},${y}L${u(57)},${y}C${u(63)},${lerp(y,diz,.35)} ${u(71)},${lerp(y,diz,.7)} ${u(70.5)},${diz}Q${u(69)},${diz+11*o} ${u(51)},${diz+11*o}Q${u(33)},${diz+11*o} ${u(31.5)},${diz}C${u(26)},${lerp(y,diz,.72)} ${u(10)},${lerp(y,diz,.6)} ${x},${lerp(y,diz,.56)}Z`),pant,{d:5,w:2.2});
  cizgi(`M${u(39)},${diz-1*o}Q${u(51)},${diz-7*o} ${u(63)},${diz-1*o}`,1.4,koyu);cizgi(`M${u(5)},${lerp(y,diz,.45)}Q${u(17)},${lerp(y,diz,.42)} ${u(24)},${lerp(y,diz,.24)}`,1.4,koyu);
 }
}
// Tezgâhın önündeki küçük odun sobası. Borusu dirsekle soldan dışarı çıkar.
function soba(x,yer){
 const y=yer-22;E(x+4,yer+1,62,10,'rgba(80,35,40,.28)');
 const boru=`M${x},${y-104}L${x},${y-142}Q${x},${y-158} ${x-16},${y-158}L${-ex-20},${y-158}`;cizgi(boru,24);cizgi(boru,19,'#5d5a62');cizgi(`M${x+5},${y-108}L${x+5},${y-140}M${x-18},${y-162}L${-ex-20},${y-162}`,2.6,'#8b8790');for(const p of[`M${x-12},${y-116}l24,0`,`M${x-20},${y-170}l0,24`])cizgi(p,4.6,'#3f3b43');
 for(const s of[-1,1])boya(P2(`M${x+s*30},${y-6}L${x+s*42},${y-6}L${x+s*48},${yer}L${x+s*38},${yer}Z`),'#3f3b43',{g:0,w:2.1});
 boya(P2(`M${x-44},${y-94}L${x+44},${y-94}C${x+54},${y-66} ${x+54},${y-28} ${x+44},${y}L${x-44},${y}C${x-54},${y-28} ${x-54},${y-66} ${x-44},${y-94}Z`),'#5d5a62',{d:9,w:2.4});
 boya(kutu(x-52,y-106,104,14,5),'#6f6b74',{d:3,w:2.2});boya(kutu(x-50,y-6,100,11,4),'#4a464f',{d:3,w:2.1});cizgi(`M${x-38},${y-82}Q${x-45},${y-50} ${x-39},${y-16}`,2.4,'#8b8790');
 // kapak ve içindeki ateş
 const k=kutu(x-28,y-74,56,46,9);boya(k,'#3a2630',{g:0,w:2.3});g.save();g.clip(k);boya(P2(`M${x-24},${y-27}Q${x-25},${y-46} ${x-14},${y-54}Q${x-12},${y-46} ${x-7},${y-48}Q${x-6},${y-62} ${x+3},${y-68}Q${x+5},${y-54} ${x+11},${y-50}Q${x+16},${y-54} ${x+17},${y-58}Q${x+27},${y-42} ${x+23},${y-27}Z`),'#f08a4b',{g:0,w:1.6});boya(P2(`M${x-12},${y-27}Q${x-12},${y-40} ${x},${y-50}Q${x+12},${y-40} ${x+12},${y-27}Z`),'#ffd978',{g:0,w:1.4});g.restore();for(const q of[-10,10])cizgi(`M${x+q},${y-74}l0,46`,3,'#4b343a');kontur(k,2.4);
 boya(elips(x+37,y-50,4.6,4.6),'#e0b552',{g:0,w:1.8});for(const q of[-16,0,16])cizgi(`M${x+q-5},${y-17}l10,0`,3,'#3a2630');
}
// Çelik, çift katlı çaydanlık: altta su, üstte demlik
function caydanlik(x,y,o){
 g.save();g.translate(x,y);g.scale(o,o);const e=olc;olc=o;
 // ocak ve alevi
 boya(kutu(-50,-16,100,16,4),'#5d5a62',{d:3,w:2.1});for(const s of[-1,1])boya(elips(s*34,-8,4.5,4.5),'#e9dcc6',{g:0,w:1.6});for(let i=-3;i<4;i++){const h=i%2?1.4:-1;boya(P2(`M${i*10-4},-16Q${i*10-3},${-23-h} ${i*10},${-27-h}Q${i*10+3},${-23-h} ${i*10+4},-16Z`),'#6fb3d0',{g:0,w:1.2})}
 cizgi('M-44,-27L44,-27',5.4);cizgi('M-44,-27L44,-27',2,'#8b8790');
 const celik=(d,sol,sag)=>{const p=P2(d);boya(p,'#c2ccd2',{d:0,g:0,w:2.4});g.save();g.clip(p);R(sol,-160,(sag-sol)*.16,160,0,'#93a1ab');R(sol+(sag-sol)*.24,-160,(sag-sol)*.13,160,0,'#f7fafa');R(sol+(sag-sol)*.42,-160,(sag-sol)*.05,160,0,'#e6ecee');R(sol+(sag-sol)*.7,-160,(sag-sol)*.12,160,0,'#a7b3bb');R(sol+(sag-sol)*.82,-160,(sag-sol)*.2,160,0,'#8794a0');g.restore();kontur(p,2.4)};
 // alt kap
 const em=(p,w,c)=>{cizgi(p,w+4.6);cizgi(p,w,c)};
 em('M36,-62C54,-60 54,-80 68,-88',9,'#aab6be');em('M-40,-76C-72,-82 -72,-40 -42,-42',7,'#3f363d');
 celik('M-40,-80L40,-80C48,-66 48,-44 40,-29L-40,-29C-48,-44 -48,-66 -40,-80Z',-46,46);cizgi('M-43,-72Q0,-66 43,-72',1.5,'#7b8892');
 // demlik
 em('M24,-104C38,-102 38,-116 50,-122',6.5,'#aab6be');em('M-27,-113C-52,-118 -52,-88 -29,-89',6,'#3f363d');
 celik('M-26,-118L26,-118C34,-108 34,-94 28,-82L-28,-82C-34,-94 -34,-108 -26,-118Z',-32,32);boya(kutu(-32,-85,64,6,3),'#dfe6e8',{g:0,w:1.9});
 celik('M-24,-118Q-20,-130 0,-131Q20,-130 24,-118Z',-24,24);boya(kutu(-28,-121,56,5,2.5),'#dfe6e8',{g:0,w:1.8});boya(elips(0,-136,6,5.5),'#3f363d',{g:0,w:1.9});
 olc=e;g.restore();
}
// Penceredeki fırın. acik: ışığı yanıyor
function karsiFirin(x,y,w,h,acik){
 const b=y+h-46,X=x+w/2,p=kutu(x,y,w,h,2),ya=G.ozet?.hava==='yagmur';
 g.save();g.clip(p);g.fillStyle=tonlama(0,y,0,h,['#b9b3d6','#f3c3b4','#fdeac6']);g.fillRect(x,y,w,h);
 R(x-4,y+40,40,h,0,'#c79aa0');cizgi(`M${x+36},${y+40}l0,${h}`,1.7,'#93707c');R(x+w-34,y+24,40,h,0,'#c9b39a');cizgi(`M${x+w-34},${y+24}l0,${h}`,1.7,'#93707c');
 const c=X-98,D=196;boya(kutu(c,y+16,D,b-y-16,2),'#f0dcbc',{d:5,w:2});
 for(const i of[0,1]){boya(kutu(c+34+i*88,y+26,40,40,2),'#a9b9cf',{d:3,w:1.8});cizgi(`M${c+54+i*88},${y+26}l0,40M${c+34+i*88},${y+46}l40,0`,1.3)}
 boya(kutu(c+10,y+78,D-20,40,8),'#3f7f7c',{d:4,w:2.2});Y('Taş Fırın',X,y+98,26,acik?'#fff1cf':'#c9d6cc');
 const t=y+122;boya(kutu(c+16,t+16,104,b-t-26,3),acik?'#ffdf8f':'#4c4660',{d:4,w:2});
 if(acik){for(let i=0;i<3;i++)urun(ORN.somun,c+38+i*31,b-26,.24,.9,false);for(let i=0;i<4;i++)urun(ORN.simit,c+34+i*23,b-52,.22,.9,false)}
 boya(kutu(c+132,t+16,46,b-t-16,3),acik?'#e98568':'#8a5560',{d:4,w:2});boya(kutu(c+140,t+24,30,34,2),acik?'#ffdf8f':'#4c4660',{g:0,w:1.6});
 for(let i=0;i<8;i++){const k=(D+8)/8,u=c-4+i*k;boya(P2(`M${u+2},${t}L${u+k+2-(i>3?4:0)},${t}L${u+k},${t+18}q${-k/2},11 ${-k},0Z`),i%2?'#fff6e4':'#5f9f9b',{g:0,w:1.6})}
 R(x,b,w,60,0,'#d8c0ae');cizgi(`M${x},${b}l${w},0`,2);for(let i=0;i<7;i++)cizgi(`M${x+i*44+(i%2)*9},${b+16}q14,-5 28,0M${x+i*44-12},${b+33}q14,-5 28,0`,1.4,'#a98a80');
 if(ya)yagmurCiz(x,y,w,h);
 g.restore();
 boya(kutu(x-13,y-13,w+26,13,3),'#b27350',{d:3,w:2.2});boya(kutu(x-20,y+h,w+40,16,4),'#b27350',{d:4,w:2.2});for(const u of[x-13,x+w])boya(kutu(u,y-2,13,h+4,2),'#b27350',{d:3,w:2.2});
 const ara=y+72;cizgi(`M${x+w/2},${y}L${x+w/2},${ara}`,8);cizgi(`M${x+w/2},${y}L${x+w/2},${ara}`,4,'#b27350');cizgi(`M${x},${ara}l${w},0`,8.5);cizgi(`M${x},${ara}l${w},0`,4.4,'#b27350');
}
/* Tavla masanın ortasında açık durur. tp tahtadaki noktayı perspektifle ekrana çevirir: u soldan sağa, v arkadan öne. */
function tavlaCiz(m){
 const M=650,tp=(u,v)=>[M+(u-.5)*lerp(200,236,v),m+13+66*v*(.9+.1*v)],yol=l=>P2('M'+l.map(a=>tp(...a).join()).join('L')+'Z');
 const[ax,ay]=tp(-.035,1.06),[bx]=tp(1.035,1.06),K=11;
 g.fillStyle='rgba(80,35,30,.28)';g.fill(P2(`M${ax-3},${ay+K-2}L${bx+5},${ay+K-2}L${bx+9},${ay+K+6}L${ax+3},${ay+K+6}Z`));
 // kutunun ön yüzü, sonra çerçevesi
 boya(P2(`M${ax},${ay}L${bx},${ay}L${bx-1},${ay+K}L${ax+1},${ay+K}Z`),'#6b3626',{g:0,w:2.2});cizgi(`M${ax+8},${ay+K/2}L${bx-8},${ay+K/2}`,1.6,'#d9a45c');boya(kutu(M-9,ay+1,18,8,2),'#e0b552',{g:0,w:1.6});
 boya(yol([[-.035,-.09],[1.035,-.09],[1.035,1.06],[-.035,1.06]]),'#8a4a30',{d:0,g:0,w:2.3});kontur(yol([[-.014,-.045],[1.014,-.045],[1.014,1.02],[-.014,1.02]]),1.2,'#d9a45c');
 for(const[a,b]of[[.015,.478],[.522,.985]]){
  const p=yol([[a,0],[b,0],[b,.97],[a,.97]]);g.fillStyle='#f6e2b8';g.fill(p);const w=(b-a)/6;
  for(let i=0;i<6;i++)for(const s of[0,1]){const u=a+i*w,q=yol([[u+.004,s?.97:0],[u+w-.004,s?.97:0],[u+w/2,s?.57:.4]]);g.fillStyle=(i+s)%2?'#b5503f':'#3f7f7c';g.fill(q)}
  kontur(p,1.8);
 }
 // pullar noktanın dibinden ortaya doğru dizilir: [yarı, sütun, arkada mı, kaç pul, renk]
 for(const[b,i,ark,n,c]of[[0,0,1,3,0],[0,4,1,2,1],[1,1,1,3,1],[1,5,1,2,0],[0,1,0,3,1],[0,5,0,2,0],[1,0,0,3,0],[1,4,0,2,1]])
  for(let k=0;k<n;k++){const v=ark?.1+k*.15:.87-(n-1-k)*.15,u=(b?.522:.015)+(i+.5)*.463/6,[x,y]=tp(u,v),r=lerp(7.8,9.2,v);boya(elips(x,y+2,r,r*.56),c?'#cbb48e':'#2b1a20',{g:0,w:1.5});boya(elips(x,y-.6,r,r*.56),c?'#fffaf0':'#5a343a',{g:0,w:1.5});cizgi(elips(x,y-.6,r*.5,r*.26),1,c?'#cbb48e':'#95626a')}
 // zarlar
 for(const[u,v,r,n]of[[.7,.5,.2,5],[.79,.45,-.28,3]]){const[x,y]=tp(u,v);g.save();g.translate(x,y);g.rotate(r);boya(kutu(-6.5,-8,13,13,3),'#fffdf7',{g:0,w:1.7});for(const[a,b]of n===5?[[-3,-4.6],[3,-4.6],[0,-1.5],[-3,1.6],[3,1.6]]:[[-3,-4.6],[0,-1.5],[3,1.6]])E(a,b,1.15,1.15,'#c9584a');g.restore()}
}
// Kollu müşteri: gövde bele doğru daralır, ince kollar omuzdan iner. el: ellerin yeri [x,y], omuz ölçüsünde.
function kolluKisi(m,el){
 const{px:x,py,po:o,tip}=m,k=KISI[tip],n=G.sn+m.f,hop=m.ruh>0&&!az?Math.abs(Math.sin(n*7))*-7:0,y=py+Math.sin(n*1.7)*2+hop;
 g.save();g.beginPath();g.moveTo(x-150*o,y-330*o);g.lineTo(x+150*o,y-330*o);
 for(const[a,b]of[[150,-73],[77,-71],[66,-52],[58,60],[-58,60],[-66,-52],[-77,-71],[-150,-73]])g.lineTo(x+a*o,y+b*o);
 g.closePath();g.clip();kisi(m);g.restore();
 return()=>{
  const[hx,hy]=el,koyu=mix(k.u,'#4a2a35',.16);g.save();g.translate(x,y);g.scale(o,o);const e=olc;olc=o;
  // eller yerinden oynamaz, nefes alınca yalnız kol oynar
  const ey2=hy-(y-py)/o;
  for(const s of[-1,1]){const q=(...a)=>a.map((v,i)=>i%2?v:v*s).join(' ');
   const dis=`C${q(87,-58,90,-26,86,-2)}C${q(84,14,72,22,hx+9,ey2+7)}`,ic=`C${q(54,8,60,4,61,-6)}C${q(63,-18,62,-28,58,-40)}`;
   const p=P2(`M${q(75.5,-71)}${dis}L${q(hx+3,ey2-11)}${ic}L${q(60,-62)}Z`);g.fillStyle=k.u;g.fill(p);
   g.save();g.clip(p);g.fillStyle=koyu;g.globalAlpha=.6;g.fill(P2(`M${q(92,-50)}C${q(80,-20,80,0,60,10)}L${q(hx,ey2+12)}L${q(100,40)}Z`));g.restore();
   cizgi(`M${q(75.5,-71)}${dis}`,2.3);cizgi(`M${q(hx+3,ey2-11)}${ic}`,2.1);cizgi(`M${q(82,-2)}Q${q(76,2,71,1)}`,1.4,'#6b4a50');
   // manşet ve el
   boya(P2(`M${q(hx-9,ey2-7)}C${q(hx-2,ey2-15,hx+9,ey2-12,hx+10,ey2-2)}C${q(hx+10,ey2+8,hx-4,ey2+12,hx-12,ey2+8)}C${q(hx-17,ey2+4,hx-15,ey2-4,hx-9,ey2-7)}Z`),k.t,{d:2,w:2.1});
   for(const a of[-9,-4.5])cizgi(`M${q(hx+a,ey2+3)}l${s*-1.5},5`,1.2,'#8a5548');cizgi(`M${q(hx+4,ey2-12)}Q${q(hx+13,ey2-4,hx+9,ey2+7)}`,2.6,koyu);
  }
  g.restore();olc=e;
 };
}
const gazeteci=()=>G.gun%4?'ogretmen':'muzisyen',OKUR=[1176,206,.7];
// Arkadaki masada iki kişi daha oturur. Öndekilerle aynı kişi olmaz.
function arkaKisiler(on){
 const l=['dede','manav','kasap','muhtar','bakkal','balikci','amca'].filter(t=>!on.includes(t)),n=G.gun>>1;
 [592,708].forEach((x,i)=>kisi({tip:l[(n+i*2)%l.length],px:x,py:H-268,po:.5,sab:1,kal:1,gir:1,cik:0,ruh:0,f:5+i*1.7}));
}
/* Hareketsiz her şey iki katta bir kez çizilir. Canlı kalanlar: kişiler, buhar, yağmur, mum ve balon.
   Orta kat: ocağın üstü, arka masa ve sandalyeler. Ön kat: kucaklar, kare masa, tavla, çaylar, gazete. */
KATLAR.kahveOrta=()=>{
 const m=masaY(),C=ocakY(),[ox1,oy1,oo]=OKUR;
 caydanlik(256,C+6,.88);boya(elips(56,C+7,50,9),'#93a1ab',{g:0,w:2});boya(elips(56,C+4,50,9),'#dfe6e8',{d:3,w:2});for(const x of[30,57,83])cay(x,C+7,.32);
 for(const x of[592,708])oturak(x,.5,H-228,zeminY()+10),bacaklar(x,.5,H-250,H-214,zeminY()+8,'#5f5560');for(const x of[560,740])cizgi(`M${x},${H-240}L${x},${zeminY()+14}`,9),cizgi(`M${x},${H-240}L${x},${zeminY()+14}`,5,'#8a4f35');
 boya(P2(`M556,${H-272}L744,${H-272}L758,${H-250}L542,${H-250}Z`),'#b87a4c',{d:4,w:2});boya(kutu(540,H-251,220,11,3),'#9c5f3d',{d:3,w:2});for(const x of[620,684])cay(x,H-256,.3);
 g.save();g.translate(966,H-258);g.scale(.62,.62);hediyeCiz('saksi',0,0,1);g.restore();
 for(const x of SBX.slice(0,2)){E(x,H-54,92,11,'rgba(80,35,40,.22)');sandalye(x,H-240,.8,H-72);oturak(x,.8,H-180,H-54)}
 sandalye(ox1,H-oy1,oo,H-66);oturak(ox1,oo,H-146,H-58);
};
KATLAR.kahveBacak=()=>{
 ['#6b5a50','#4d5f78'].forEach((c,i)=>{bacaklar(SBX[i],.8,H-217,H-160,H-58,c)});
 bacaklar(OKUR[0],OKUR[2],H-176,H-128,H-60,'#5b4a52');soba(92,H-26);
};
KATLAR.kahveOn=()=>{
 const m=masaY(),a=m+104,yer=H-10;
 // kare masa
 E(650,yer-4,214,13,'rgba(80,35,40,.25)');for(const x of[516,784])cizgi(`M${x},${a}L${x},${H-44}`,14),cizgi(`M${x},${a}L${x},${H-44}`,9.4,'#6f3f2c');
 for(const x of[474,826])boya(P2(`M${x-10},${a+16}L${x+10},${a+16}L${x+7},${yer}L${x-7},${yer}Z`),'#8a4f35',{d:4,w:2.2});
 const p=P2(`M508,${m}L792,${m}L838,${a}L462,${a}Z`);boya(p,'#cf935f',{d:7,w:2.4});g.save();g.clip(p);for(let i=1;i<4;i++)cizgi(`M${508-i*11.5},${m+i*26}L${792+i*11.5},${m+i*26}`,1.4,'#a8683f');g.restore();
 boya(kutu(457,a-2,386,21,6),'#a8653f',{d:5,w:2.4});
 tavlaCiz(m);for(const x of[500,794])cay(x,m+84,.46);
 // gazete okuyanın gazetesi ve yuvarlak masası
 const[x,q]=OKUR,y=H-q,yr=H-52;
 g.save();g.translate(x,y-26);g.scale(.88,.88);for(const s of[-1,1]){boya(P2(`M0,-30L${s*66},-37L${s*68},30L0,38Z`),s<0?'#f7f0df':'#fffaf0',{d:4,w:2.3});R(s<0?-58:10,-25,46,8,1,'#8d7f78');for(let i=0;i<4;i++)cizgi(`M${s*9},${-8+i*9}L${s*(i%2?44:57)},${-10+i*9}`,1.7,'#b7a99a')}boya(kutu(16,-8,24,22,1),'#cfe3e2',{g:0,w:1.5});for(const s of[-1,1])boya(elips(s*66,4,9,10),KISI[gazeteci()].t,{g:0,w:2.2});g.restore();
 E(x,yr+4,52,8,'rgba(80,35,40,.25)');cizgi(`M${x},${y+22}L${x},${yr}`,15);cizgi(`M${x},${y+22}L${x},${yr}`,10,'#8a4f35');boya(P2(`M${x-34},${yr+4}Q${x},${yr-20} ${x+34},${yr+4}Z`),'#8a4f35',{d:3,w:2.1});
 boya(elips(x,y+21,84,17),'#8a4f35',{g:0,w:2.2});boya(elips(x,y+14,84,17),'#c98a58',{d:4,w:2.2});cay(x+34,y+18,.5);
};
let kahveAn='';
function mumCiz(m){
 const s=az?0:Math.sin(G.sn*9)*1.6,y=m-4;boya(elips(760,y+17,14,5),'#c9ced0',{g:0,w:1.9});boya(kutu(755,y-16,10,32,3),'#fff3d6',{d:3,w:1.9});
 boya(P2(`M760,${y-17}C752,${y-25} 756,${y-34} ${760+s},${y-43}C766,${y-33} 768,${y-25} 760,${y-17}Z`),'#f9b04f',{g:0,w:1.8});E(760,y-23,2.2,4,'#fff0b8');
}
function sohbetBalon(x,s,sonMu){
 const w=430,l=sar(s,29,w-56),h=58+l.length*34,a=cl((G.sn-G.sb.t0)*6),yan=x<300,bx=yan?214:cl(x-w/2,352,488),y=yan?H-556:Math.max(16,H-452-h);
 g.save();g.globalAlpha=a;g.translate(0,(1-a)*8);
 kagit(bx,y,w,h,20,'#fffaf0');const k=P2(yan?`M${bx+2},${y+h-52}L${bx-17},${y+h-30}L${bx+2},${y+h-24}`:`M${x-15},${y+h-2}L${x},${y+h+19}L${x+15},${y+h-2}`);g.fillStyle='#fffaf0';g.fill(k);kontur(k,2.4);yan?R(bx+1.6,y+h-50,5,25,0,'#fffaf0'):R(x-13,y+h-6,26,5,0,'#fffaf0');
 yazan(l,G.sb,bx+w/2,i=>y+31+i*34,29);
 Y((sonMu?METIN.ac:METIN.dokun)+' ▸',bx+w-20,y+h-18,19,'#9a6048','right',700);g.restore();
}
function sohbetCiz(){
 const k=G.sb,[kim,s]=k.l[k.i],son=sbSon(),C=ocakY(),on=k.masa,hava=G.ozet?.hava;
 const kis=(tip,i,py,po,el)=>kolluKisi({tip,px:SBX[i],py,po,sab:1,kal:1,gir:1,cik:0,ruh:son&&i===kim?1:0,f:i*2.3},el);
 const an=[G.gun,on,son,hava]+'';if(an!==kahveAn){kahveAn=an;delete bg.kahve;delete bg.kahveOn}
 serBg('kahve');if(hava==='yagmur')karsiFirin(944,H-496,268,238,son);
 g.save();g.beginPath();g.rect(-ex-9,-ey,W,C-4+ey);g.clip();const ck=kis('esnaf',2,C-12,.94,[44,15]);g.restore();ck();
 arkaKisiler(on);serBg('kahveOrta');
 if(!az)for(const[a,b]of[[318,-80],[301,-110]])buhar(a,C+b,.6);
 const kl=[0,1].map(i=>kis(on[i],i,H-240,.8,[34,46]));
 kisi({tip:gazeteci(),px:OKUR[0],py:H-OKUR[1]+6,po:OKUR[2],sab:1,kal:1,gir:1,cik:0,ruh:0,f:4.4});
 serBg('kahveBacak');kl.forEach(f=>f());serBg('kahveOn');if(hava==='elektrik')mumCiz(masaY());sohbetBalon(SBX[kim],s,son);
 const[gx,gy,gw,gh]=SBGEC;kagit(gx,gy,gw,gh,16,'#fff6e4');Y(METIN.gec+' ▸▸',gx+gw/2,gy+gh/2,26,INK);
}
