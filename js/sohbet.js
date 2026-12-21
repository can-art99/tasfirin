/* ============ KIRAATHANE: iki günde bir, dükkân açılmadan önce kısa bir sohbet ============
   Bütün konuşmalar SOHBET içinde: [konuşan, söz]. 0 soldaki, 1 sağdaki, 2 çaycı.
   olay: o günün olayını önceden fısıldar. dun: dünkü işini konuşur. genel: ekmek üzerine derin meseleler. */
const SOHBET={
 genel:{
  delik:[[0,'Simidin ortası niye boş, hiç düşündün mü?'],[1,'Düşündüm. Oradan mahalleye bakılıyor.'],[0,'Otuz yıldır yiyorum, bir kere bakmadım.']],
  buzluk:[[0,'Ekmeği buzluğa koydum, taze kalsın diye.'],[1,'Kaldı mı?'],[0,'Kaldı. Hâlâ çözülmesini bekliyoruz.']],
  sendika:[[0,'Martılar sendika kurmuş.'],[1,'Ne istiyorlarmış?'],[0,'Günde iki simit, pazarları izin.']],
  tavla:[[0,'Dün rüyamda ekmekle tavla oynadım.'],[1,'Kim kazandı?'],[0,'Ekmek. Zar tutuyor kerata.']],
  yolpayi:[[0,'Ekmeği tarttım, fırındakinden hafif çıktı.'],[1,'Yolda ucunu yemişsindir.'],[0,'O yol payı. Tartıya girmez.']],
  yassi:[[0,'Pide ekmeğin yassısı mı, ekmek pidenin kabarığı mı?'],[1,'Bu soruyu sana kim sordurdu?'],[2,'Burada sorulmasın. Geçen sefer akşama kadar sürdü.']],
  cay:[[0,'Bu kaçıncı çay?'],[2,'Sekiz.'],[0,'Dokuzda bırakıyorum. Söz verdim.']],
  surpriz:[[0,'Poğaçanın içinde peynir varmış.'],[1,'Biliyorum.'],[0,'Bana kimse söylemedi. Kırk yıldır sürpriz sanıyordum.']],
  olta:[[1,'Balığa çıktım, simit tuttum.'],[0,'Büyük müydü?'],[1,'Şu kadar vardı. Ama ortası kaçtı.']],
  birikim:[[0,'Simitten düşen susamları biriktiriyorum.'],[1,'Ne yapacaksın?'],[0,'Hesapladım. Kırk yılda bir simit ediyor.']],
  saat:[[2,'Duvardaki saat durmuş.'],[0,'Ne zaman?'],[2,'Baktığımda dokuzdu. Hâlâ dokuz.']],
  acma:[[0,'Açma niye açma? Bildiğin kapalı.'],[1,'Belki bir gün açılır diye.'],[0,'Umutlu hamur yani.']],
  sira:[[0,'Kedi sabah fırının önünde oturuyordu.'],[1,'Ekmek mi bekliyor?'],[0,'Yok. Sıra tutuyor, parayla satacak.']],
  aslan:[[0,'Takvimde bugün ne yazıyor?'],[2,'"Ekmek aslanın ağzında" yazıyor.'],[1,'Aslan hangi fırından almış?']],
  uclar:[[0,'Ekmeğin ucunu kim yedi?'],[1,'Hangi ucunu?'],[0,'Demek iki ucu da gitti.']],
  biraktim:[[1,'Ben ekmeği bıraktım.'],[0,'Nereye bıraktın?'],[1,'Masanın üstüne. Akşam yine buldum.']]
 },
 olay:{
  yagmur:[[[0,'Dizim sızlıyor, bugün yağar.'],[1,'Geçen de sızladı, güneş açtı.'],[0,'O öbür dizimdi.']],
          [[1,'Balıklar şemsiye açmış, yağmur geliyor.'],[0,'Balık ıslanmaktan mı korkuyor?'],[1,'Prensip meselesi.']]],
  elektrik:[[[2,'Elektrik gitti. Çayı odunda demledim.'],[0,'Belli, içinden orman geliyor.'],[1,'Bizim fırın hiç fark etmemiştir.']],
            [[0,'Televizyon kapandı.'],[1,'Elektrik gitti ya.'],[0,'Ben bana küstü sanmıştım.']]],
  cuma:[[[0,'Bugün Cuma, pideye erken gitmek lazım.'],[1,'Dün de erken gittin.'],[0,'Dün prova yaptım.']]],
  kalabalik:[[[0,'Gazetede bizim fırın çıkmış.'],[1,'Ne yazıyor?'],[0,'Okuyamadım, içine pide sarmışlar.']]],
  sakin:[[[0,'Gazeteci fırını pek beğenmemiş.'],[1,'Ekmeği neyle yemiş?'],[0,'Ayakta yemiş. Ondan olmamış.']]],
  muhtar:[[[0,'Muhtar bu sabah ceketini giymiş.'],[1,'Eyvah, birine görev verecek.'],[2,'Fırına doğru yürüyordu.']]],
  yazar:[[[0,'Gazeteden biri mahallede dolaşıyormuş.'],[1,'Nereden anladın?'],[0,'Simide bakıp not aldı.']]],
  marti:[[[1,'Martılar bu sabah pek aç.'],[0,'Nereden belli?'],[1,'Biri bana saati sordu. Gözü simitteydi.']]]
 },
 dun:{
  yanik:[[0,'Dün fırından duman çıkmış.'],[1,'Ekmek mi yanmış?'],[0,'Bir şey olmaz. Yana yana pişer usta.']],
  kayip:[[0,'Dün fırında sıra beklemişler.'],[1,'Çok mu?'],[0,'Biri sırada emekli olmuş.']],
  kusursuz:[[0,'Dün fırından eli boş dönen olmamış.'],[1,'Babasına çekmiş.'],[0,'Ekmek de öyle diyor.']],
  aski:[[0,'Dün askıya ekmek asılmış.'],[1,'Kim asmış?'],[0,'Soran olmamış. En güzeli de o.']]
 },
 son:['Bak, fırının ışığı yandı.','Fırın açıldı, hadi kalk.','Kokusu geldi bile.','Çayı bırak, ekmek çıkıyor.','Işık yandı. Usta iş başında.']
};
const MASA=[['amca','balikci'],['bakkal','amca'],['amca','muhtar'],['bakkal','balikci']];
const sohbetGunu=()=>G.gun>=2&&G.gun%2===0||/sohbet/.test(window.location?.search||'');

function sohbetSec(){
 const o=G.ozet,q=G.dun||{},gor=G.sohbet,l=[];
 for(const k of[o.hava,o.konuk,o.martiT?'marti':''])(SOHBET.olay[k]||[]).forEach((s,i)=>l.push(['o:'+k+i,s]));
 const yeni=a=>{const b=a.filter(x=>!gor.includes(x[0]));return b.length?pick(b):a.length?pick(a):null};
 if(l.length&&Math.random()<.75)return yeni(l);
 const k=q.yanik?'yanik':q.kayip?'kayip':q.aski?'aski':q.sat>4?'kusursuz':'';
 if(k&&!gor.includes('d:'+k)&&Math.random()<.5)return ['d:'+k,SOHBET.dun[k]];
 let a=Object.entries(SOHBET.genel).map(([k,s])=>['g:'+k,s]);
 // Hepsi konuşulunca baştan başlar.
 if(a.every(x=>gor.includes(x[0])))G.sohbet=gor.filter(x=>x[0]!=='g');
 return yeni(a.filter(x=>!G.sohbet.includes(x[0])));
}
function sohbetBasla(){
 const [id,s]=sohbetSec(),b=/^o:muhtar/.test(id)?MASA.filter(m=>!m.includes('muhtar')):MASA;
 // Balıktan söz eden konuşmada sağda balıkçı oturur.
 const masa=/olta|o:yagmur1/.test(id)?MASA[0]:pick(b);
 if(!G.sohbet.includes(id))G.sohbet.push(id);
 G.sb={i:0,t0:G.sn,masa,l:[...s,[Math.random()<.5?0:1,pick(SOHBET.son)]]};
 G.ekran='sohbet';dugmeYerlestir();
}
function sohbetDokun(p){
 const k=G.sb;Ses.basla();
 if(ic(p,...SBGEC)||k.i>=k.l.length-1){Ses.cal('tikla');G.sb=null;G.ekran='oyun';sakla();return}
 k.i++;k.t0=G.sn;Ses.cal('konusma');
}
const SBGEC=[1108,14,150,58];

/* ---- sahne ---- */
const SBX=[470,800,150],masaY=()=>H-150;
KATLAR.kahve=()=>{
 const m=masaY(),lam=m-150;
 // duvar ve ahşap lambri
 R(-ex,-ey,W+2*ex,H+2*ey,0,'#f0dcb6');for(let i=0;i<9;i++)leke(sr()*W,sr()*lam,120+sr()*90,50+sr()*40,i%2?'#e2c493':'#fff3d6',.4);
 for(let x=-ex-((-ex)%62)-62;x<W+ex;x+=62){boya(kd(x+1,lam+20,60,H+ey-lam,3,.8),mix('#7fa79b','#8db4a6',sr()),{d:4,w:1.6});leke(x+30,lam+90,20,60,'#5f8a80',.2)}
 boya(kd(-ex-8,lam,W+2*ex+16,22,3,1),'#b27350',{d:5,w:2.2});
 // sol: çay ocağı
 boya(kd(-ex-8,m-86,ex+338,H+ey-m+100,6,1),'#a8684a',{d:8});for(const x of[40,180])boya(kd(x-60,m-56,122,120,6,1),'#bb7a56',{d:5,w:1.9});
 boya(kd(-ex-8,m-104,ex+352,24,4,1),'#e7d5bd',{d:4,w:2.2});
 // raf ve bardaklar
 boya(kd(24,m-300,262,13,3,.8),'#b27350',{d:4,w:2});for(const x of[52,258])cizgi(`M${x},${m-287}l0,16`,3.4,'#8a5a3c');
 for(let i=0;i<6;i++)cay(50+i*42,m-300,.62);
 // semaver
 g.save();g.translate(286,m-104);yerGolge(2,2,42,8);boya(kutu(-26,-14,52,14,3),'#a87a35',{d:3,w:2.1});boya(P2('M-15,-14C-38,-30 -40,-78 -24,-92L24,-92C40,-78 38,-30 15,-14Z'),'#dcaa4c',{d:7,w:2.3});cizgi('M-33,-66q33,9 66,0M-34,-46q34,9 68,0',1.6,'#9c6f28');for(const s of[-1,1])cizgi(`M${s*33},-76q${s*15},2 ${s*13},17`,4,'#a87a35');boya(P2('M-5,-32L5,-32L5,-24L12,-24L12,-19L-5,-19Z'),'#a87a35',{g:0,w:1.8});cizgi('M0,-32l0,-8M-6,-40l12,0',2.4);boya(kutu(-15,-101,30,10,3),'#a87a35',{g:0,w:2});boya(P2('M-19,-101C-27,-118 -21,-132 -12,-134L12,-134C21,-132 27,-118 19,-101Z'),'#fbf3e4',{d:4,w:2.1});cizgi('M20,-122q14,-2 17,-12M-21,-123q-13,2 -8,14',3);E(0,-117,6,4.5,'#d9604e');boya(elips(0,-137,5,4),'#d9604e',{g:0,w:1.7});g.restore();
 // duvardakiler: gemi resmi, saat, takvim
 g.save();g.translate(470,170+(H-592)*.4);boya(kutu(-62,-44,124,88,4),'#a8684a',{d:5,w:2.3});const q=kutu(-51,-33,102,66,2);g.save();g.clip(q);R(-51,-33,102,40,0,'#cfe4e6');R(-51,5,102,30,0,'#6fa3ad');g.fillStyle='#fffaf0';g.fill(P2('M-4,-24L-4,6L-34,6ZM2,-18L2,6L26,6Z'));boya(P2('M-38,9L36,9L24,21L-26,21Z'),'#c9584a',{g:0,w:1.7});cizgi('M-51,25q12,-5 25,0t25,0t25,0t25,0',1.6,'#d8ecec');g.restore();kontur(q,1.8);g.restore();
 g.save();g.translate(638,128+(H-592)*.4);boya(elips(0,0,40,40),'#b27350',{d:5,w:2.4});boya(elips(0,0,31,31),'#fffaf0',{d:4,w:2});for(let i=0;i<12;i++){g.save();g.rotate(i*T/12);cizgi('M0,-26l0,5',i%3?1.4:2.6);g.restore()}cizgi('M0,0L-15,0M0,0L0,-21',3);E(0,0,3,3,INK);g.restore();
 g.save();g.translate(800,172+(H-592)*.4);boya(kutu(-38,-48,76,96,3),'#fffaf0',{d:4,w:2.1});R(-37,-47,74,25,2,'#c9584a');cizgi('M-38,-22L38,-22',1.8);for(let i=0;i<2;i++)cizgi(`M-24,${28+i*9}l${i?34:48},0`,1.7,'#b7a08c');g.restore();
};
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
 cizgi(`M${x+w/2},${y}l0,${h}`,7.5);cizgi(`M${x+w/2},${y}l0,${h}`,3.6,'#b27350');
}
function masaCiz(){
 const m=masaY(),el=G.ozet?.hava==='elektrik';
 g.save();yerGolge(640,H-6,420,20);
 boya(P2(`M272,${m}L1004,${m}L1060,${m+82}L216,${m+82}Z`),'#cf9566',{d:9});for(let i=1;i<4;i++)cizgi(`M${272-i*14},${m+i*20.5}L${1004+i*14},${m+i*20.5}`,1.4,'#a86f48');
 boya(kutu(212,m+80,852,26,7),'#b27350',{d:6});for(const x of[258,986])boya(kutu(x,m+105,34,H+ey-m,3),'#9c6244',{d:6});
 // tavla
 boya(P2(`M520,${m+8}L756,${m+8}L776,${m+70}L500,${m+70}Z`),'#8a5236',{d:5,w:2.3});boya(P2(`M531,${m+14}L633,${m+14}L631,${m+63}L513,${m+63}Z`),'#f3dcae',{g:0,w:1.7});boya(P2(`M643,${m+14}L745,${m+14}L763,${m+63}L645,${m+63}Z`),'#f3dcae',{g:0,w:1.7});
 for(let i=0;i<6;i++)for(const s of[0,1]){const a=(s?645:532)+i*17,b2=(s?648:516)+i*19;g.fillStyle=i%2?'#c9584a':'#4d6f70';g.fill(P2(`M${a},${m+15}l15,0l-7,20Z`));g.fillStyle=i%2?'#4d6f70':'#c9584a';g.fill(P2(`M${b2},${m+62}l17,0l-8,-20Z`))}
 for(const[x,y,c]of[[541,22,0],[541,31,0],[592,20,1],[525,55,1],[582,56,0],[582,47,0],[653,21,1],[704,22,0],[704,31,0],[738,56,1],[738,47,1],[676,56,0]])boya(elips(x,m+y,8,5),c?'#fff6e4':'#5a3a36',{g:0,w:1.5});
 for(const[x,r]of[[612,.2],[668,-.3]]){g.save();g.translate(x,m+41);g.rotate(r);boya(kutu(-5.5,-5.5,11,11,2),'#fffdf7',{g:0,w:1.6});E(-2,-2,1.2,1.2,INK);E(2,2,1.2,1.2,INK);g.restore()}
 cay(376,m+58,.82);cay(892,m+58,.82);
 // şekerlik ya da mum
 if(el){boya(elips(826,m+36,19,7),'#c9ced0',{g:0,w:1.9});boya(kutu(819,m-12,14,46,3),'#fff3d6',{d:3,w:1.9});const s=az?0:Math.sin(G.sn*9)*1.6;boya(P2(`M826,${m-14}C817,${m-22} 822,${m-32} ${826+s},${m-42}C832,${m-31} 835,${m-22} 826,${m-14}Z`),'#f9b04f',{g:0,w:1.8});E(826,m-20,2.6,4.6,'#fff0b8')}
 else{boya(P2(`M806,${m+20}L848,${m+20}Q848,${m+46} 827,${m+46}Q806,${m+46} 806,${m+20}Z`),'#a9d0cb',{d:4,w:2});for(const[x,y]of[[815,17],[827,13],[838,17]])boya(kutu(x-6,m+y-5,12,10,2),'#fffdf7',{g:0,w:1.5})}
 g.restore();
}
function sohbetBalon(x,s,sonMu){
 const w=430,l=sar(s,29,w-56),h=58+l.length*34,a=cl((G.sn-G.sb.t0)*6),bx=cl(x-w/2,22,488),y=Math.max(18,masaY()-272-h);
 g.save();g.globalAlpha=a;g.translate(0,(1-a)*8);
 kagit(bx,y,w,h,20,'#fffaf0');const k=P2(`M${x-15},${y+h-2}L${x},${y+h+19}L${x+15},${y+h-2}`);g.fillStyle='#fffaf0';g.fill(k);kontur(k,2.4);R(x-13,y+h-6,26,5,0,'#fffaf0');
 l.forEach((q,i)=>Y(q,bx+w/2,y+31+i*34,29,INK,'center',600));
 Y((sonMu?METIN.ac:METIN.dokun)+' ▸',bx+w-20,y+h-18,19,'#9a6048','right',700);g.restore();
}
function sohbetCiz(){
 const k=G.sb,[kim,s]=k.l[k.i],son=k.i===k.l.length-1,m=masaY(),u=(H-592)*.4;
 serBg('kahve');karsiFirin(944,m-346,268,250,son);
 Y(G.gun+'',800,176+u,36,INK); // duvar takvimi oyunun gününü gösterir
 const kisiler=[...k.masa,'esnaf'];
 [2,0,1].forEach(i=>{g.save();if(i===2){g.beginPath();g.rect(-ex-9,-ey,W,m-104+ey);g.clip()}kisi({tip:kisiler[i],px:SBX[i],py:i===2?m-78:m+4,po:i===2?.86:1,sab:1,kal:1,gir:1,cik:0,ruh:son&&i===kim?1:0,f:i*2.3});g.restore()});
 masaCiz();sohbetBalon(SBX[kim],s,son);
 const[gx,gy,gw,gh]=SBGEC;kagit(gx,gy,gw,gh,16,'#fff6e4');Y(METIN.gec+' ▸▸',gx+gw/2,gy+gh/2,26,INK);
}
