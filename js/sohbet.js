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
 // çay kutuları, üst üste tabaklar ve temiz bardaklar
 for(const[x,c,h]of[[36,'#c9584a',46],[74,'#3f7f7c',38]]){boya(kutu(x,m-300-h,32,h,4),c,{d:4,w:2});R(x+1.5,m-300-h*.66,29,h*.34,0,'#f6e3bd');Y('Çay',x+16,m-300-h*.49,11.5,INK);boya(kutu(x+4,m-306-h,24,7,2),'#dcaa4c',{g:0,w:1.7})}
 for(let i=0;i<5;i++)boya(elips(140,m-303-i*5,20,5),i%2?'#fffaf0':'#e9f0ea',{g:0,w:1.6});
 for(let i=0;i<4;i++){const x=182+i*28;boya(P2(`M${x-10},${m-332}C${x-9},${m-322} ${x-5},${m-320} ${x-6},${m-314}C${x-10},${m-309} ${x-10},${m-303} ${x-7},${m-301}L${x+7},${m-301}C${x+10},${m-303} ${x+10},${m-309} ${x+6},${m-314}C${x+5},${m-320} ${x+9},${m-322} ${x+10},${m-332}Z`),'#e3efec',{g:0,w:1.8});cizgi(`M${x-5},${m-328}l1,7`,1.6,'#fff')}
 // sarkan lamba
 for(const x of[322]){cizgi(`M${x},${-ey-9}L${x},${m-392}`,2.6);boya(P2(`M${x-34},${m-360}Q${x-26},${m-392} ${x},${m-394}Q${x+26},${m-392} ${x+34},${m-360}Z`),'#3f7f7c',{d:5,w:2.3});boya(elips(x,m-358,11,7),'#ffe9ad',{g:0,w:1.8});R(x-33,m-362,66,4,2,'#2f625f')}
 // eski radyo, lambrinin üstünde
 g.save();g.translate(638,m-150);boya(kutu(-44,-50,88,50,8),'#a8684a',{d:5,w:2.2});boya(elips(-18,-25,17,17),'#e7d0a6',{g:0,w:1.8});for(let i=-2;i<3;i++)cizgi(`M${-18+i*6},-36l0,22`,1.4,'#a07a58');boya(kutu(7,-41,30,13,2),'#ffe9ad',{g:0,w:1.7});cizgi('M22,-41l0,13',1.6,'#c9584a');for(const x of[14,30])boya(elips(x,-15,5,5),'#fff6e4',{g:0,w:1.7});cizgi('M30,-50L46,-78',2);g.restore();
 // semaver
 g.save();g.translate(286,m-104);yerGolge(2,2,42,8);boya(kutu(-26,-14,52,14,3),'#a87a35',{d:3,w:2.1});boya(P2('M-15,-14C-38,-30 -40,-78 -24,-92L24,-92C40,-78 38,-30 15,-14Z'),'#dcaa4c',{d:7,w:2.3});cizgi('M-33,-66q33,9 66,0M-34,-46q34,9 68,0',1.6,'#9c6f28');for(const s of[-1,1])cizgi(`M${s*33},-76q${s*15},2 ${s*13},17`,4,'#a87a35');boya(P2('M-5,-32L5,-32L5,-24L12,-24L12,-19L-5,-19Z'),'#a87a35',{g:0,w:1.8});cizgi('M0,-32l0,-8M-6,-40l12,0',2.4);boya(kutu(-15,-101,30,10,3),'#a87a35',{g:0,w:2});boya(P2('M-19,-101C-27,-118 -21,-132 -12,-134L12,-134C21,-132 27,-118 19,-101Z'),'#fbf3e4',{d:4,w:2.1});cizgi('M20,-122q14,-2 17,-12M-21,-123q-13,2 -8,14',3);E(0,-117,6,4.5,'#d9604e');boya(elips(0,-137,5,4),'#d9604e',{g:0,w:1.7});g.restore();
 // duvardakiler: gemi resmi, saat, takvim
 g.save();g.translate(470,170+(H-592)*.4);boya(kutu(-62,-44,124,88,4),'#a8684a',{d:5,w:2.3});const q=kutu(-51,-33,102,66,2);g.save();g.clip(q);R(-51,-33,102,40,0,'#cfe4e6');R(-51,5,102,30,0,'#6fa3ad');g.fillStyle='#fffaf0';g.fill(P2('M-4,-24L-4,6L-34,6ZM2,-18L2,6L26,6Z'));boya(P2('M-38,9L36,9L24,21L-26,21Z'),'#c9584a',{g:0,w:1.7});cizgi('M-51,25q12,-5 25,0t25,0t25,0t25,0',1.6,'#d8ecec');g.restore();kontur(q,1.8);g.restore();
 g.save();g.translate(638,118+(H-592)*.4);g.scale(.86,.86);boya(elips(0,0,40,40),'#b27350',{d:5,w:2.4});boya(elips(0,0,31,31),'#fffaf0',{d:4,w:2});for(let i=0;i<12;i++){g.save();g.rotate(i*T/12);cizgi('M0,-26l0,5',i%3?1.4:2.6);g.restore()}cizgi('M0,0L-15,0M0,0L0,-21',3);E(0,0,3,3,INK);g.restore();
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
/* Tavla masada açık durur. tp tahtadaki bir noktayı perspektifle ekrana çevirir: u soldan sağa, v arkadan öne. */
function tavlaCiz(m){
 const tp=(u,v)=>[lerp(lerp(508,772,u),lerp(478,802,u),v),m+7+66*Math.pow(v,.94)],yol=l=>P2('M'+l.map(a=>tp(...a).join()).join('L')+'Z');
 g.save();g.globalAlpha=.22;g.fillStyle='#4a1f35';g.fill(P2(`M486,${m+76}L808,${m+76}L812,${m+84}L492,${m+84}Z`));g.restore();
 boya(P2(`M${tp(-.02,1.03)}L${tp(1.02,1.03)}L${802+6},${m+82}L${478-6},${m+82}Z`),'#6b3d2a',{g:0,w:2.2});
 boya(yol([[-.02,-.05],[1.02,-.05],[1.02,1.04],[-.02,1.04]]),'#8a5236',{d:3,w:2.3});
 for(const[a,b]of[[.035,.475],[.525,.965]]){
  const p=yol([[a,.07],[b,.07],[b,.93],[a,.93]]);g.fillStyle='#f0d6a4';g.fill(p);
  for(let i=0;i<6;i++){const w=(b-a)/6,u=a+i*w;for(const s of[0,1]){const q=yol([[u+.003,s?.93:.07],[u+w-.003,s?.93:.07],[u+w/2,s?.56:.44]]);g.fillStyle=(i+s)%2?'#b5503f':'#3f6b68';g.fill(q);kontur(q,.9,'#5a3a36')}}
  kontur(p,1.8);
 }
 const kol=(b,i)=>(b?.525:.035)+(i+.5)*.44/6;
 // [yarı, sütun, üstte mi, kaç pul, renk]
 for(const[b,i,ust,n,c]of[[0,0,1,3,0],[0,4,1,2,1],[1,0,1,3,1],[1,4,1,2,0],[0,1,0,2,1],[0,5,0,3,0],[1,1,0,3,0],[1,5,0,3,1]])
  for(let k=0;k<n;k++){const j=ust?k:n-1-k,v=ust?.135+j*.115:.865-(n-1-j)*0-(ust?0:(n-1-k)*.115),[x,y]=tp(kol(b,i),ust?v:v),r=lerp(8.2,10,v);boya(elips(x,y+1.6,r,r*.52),c?'#cdbb9a':'#2f2025',{g:0,w:1.4});boya(elips(x,y,r,r*.52),c?'#fff6e4':'#6b3f38',{g:0,w:1.5});kontur(elips(x,y,r*.55,r*.28),1,c?'#cbb48e':'#a5695c')}
 for(const[u,v,r]of[[.69,.5,.25],[.77,.47,-.3]]){const[x,y]=tp(u,v);g.save();g.translate(x,y);g.rotate(r);R(-5,-3,12,11,2,'rgba(60,30,30,.25)');boya(kutu(-6,-7,12,12,2.5),'#fffdf7',{g:0,w:1.7});for(const[a,b]of[[-2.6,-3.6],[2.6,1.4],[0,-1]])E(a,b,1.15,1.15,INK);g.restore()}
}
// Kenardaki müşteri: gazetesini okur, sohbete karışmaz.
function kenarMusteri(m){
 const x=1138,y=m+36,n=az?0:Math.sin(G.sn*.9)*1.2;
 kisi({tip:G.gun%4?'ogretmen':'muzisyen',px:x,py:y,po:.8,sab:1,kal:1,gir:1,cik:0,ruh:0,f:4.4});
 // gazete
 g.save();g.translate(x,y-34+n);for(const s of[-1,1]){boya(P2(`M0,-30L${s*66},-37L${s*68},30L0,38Z`),s<0?'#f7f0df':'#fffaf0',{d:4,w:2.1});R(s<0?-58:10,-25,46,8,1,'#8d7f78');for(let i=0;i<4;i++)cizgi(`M${s*9},${-8+i*9}L${s*(i%2?44:57)},${-10+i*9}`,1.6,'#b7a99a')}boya(kutu(16,-8,24,22,1),'#cfe3e2',{g:0,w:1.4});for(const s of[-1,1])boya(elips(s*66,4,8,9),'#e6b795',{g:0,w:2});g.restore();
 // küçük yuvarlak masa ve çayı
 cizgi(`M${x},${m+60}L${x},${H+ey}`,13);cizgi(`M${x},${m+60}L${x},${H+ey}`,8,'#9c6244');boya(elips(x,m+58,96,20),'#a86f48',{g:0,w:2.3});boya(elips(x,m+51,96,20),'#cf9566',{d:4,w:2.3});cay(x+38,m+56,.66);
}
function masaCiz(){
 const m=masaY(),el=G.ozet?.hava==='elektrik';
 g.save();yerGolge(640,H-6,420,20);
 boya(P2(`M272,${m}L1004,${m}L1060,${m+82}L216,${m+82}Z`),'#cf9566',{d:9});for(let i=1;i<4;i++)cizgi(`M${272-i*14},${m+i*20.5}L${1004+i*14},${m+i*20.5}`,1.4,'#a86f48');
 boya(kutu(212,m+80,852,26,7),'#b27350',{d:6});for(const x of[258,986])boya(kutu(x,m+105,34,H+ey-m,3),'#9c6244',{d:6});
 tavlaCiz(m);
 cay(372,m+58,.8);cay(904,m+58,.8);
 // şekerlik ya da mum
 if(el){boya(elips(840,m+30,19,7),'#c9ced0',{g:0,w:1.9});boya(kutu(833,m-16,14,46,3),'#fff3d6',{d:3,w:1.9});const s=az?0:Math.sin(G.sn*9)*1.6;boya(P2(`M840,${m-18}C831,${m-26} 836,${m-36} ${840+s},${m-46}C846,${m-35} 849,${m-26} 840,${m-18}Z`),'#f9b04f',{g:0,w:1.8});E(840,m-24,2.6,4.6,'#fff0b8')}
 else{boya(P2(`M824,${m+14}L862,${m+14}Q862,${m+37} 843,${m+37}Q824,${m+37} 824,${m+14}Z`),'#a9d0cb',{d:4,w:2});for(const[x,y]of[[833,11],[843,7],[853,11]])boya(kutu(x-6,m+y-5,12,10,2),'#fffdf7',{g:0,w:1.5})}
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
 // pencere önünde saksı
 g.save();g.translate(978,m-96);g.scale(.62,.62);hediyeCiz('saksi',0,0,1);g.restore();
 kenarMusteri(m);masaCiz();sohbetBalon(SBX[kim],s,son);
 const[gx,gy,gw,gh]=SBGEC;kagit(gx,gy,gw,gh,16,'#fff6e4');Y(METIN.gec+' ▸▸',gx+gw/2,gy+gh/2,26,INK);
}
