/* ============ DEFTER, MOLA VE AYARLAR ============ */
// G.panel açıkken oyun durur. Düğmeler her karede çizilirken dokunma listesine yazılır.
let BUTON=[],panelKapandi=-1e9,basili=null,sekme='gorev',sayfa=0,silOnay=false;
const pd={};
function panelAc(p){d=null;if(G.panel)G.yigin.push(G.panel);G.panel=p;sayfa=0;silOnay=false;if(p==='defter')gorevTazele();if(G.ekran!=='yukleme')sakla()}
function panelKapat(hepsi){G.panel=hepsi?null:G.yigin.pop()||null;if(hepsi)G.yigin=[];silOnay=false;panelKapandi=performance.now();sakla()}
const alan=(x,y,w,h,is,ek)=>BUTON.push({x,y,w,h,is,...ek});
function dgm(s,x,y,w,h,is,o={}){
 const b=basili&&basili.x===x&&basili.y===y?3:0,pasif=o.pasif;
 boya(kutu(x,y+6,w,h-6,o.r||16),pasif?'#b7a998':o.alt||'#b9574a',{g:0});boya(kutu(x,y+b,w,h-6,o.r||16),pasif?'#ded2c0':o.renk||'#e98568',{d:5,i:.5});
 Y(s,x+w/2,y+b+h/2-3,o.b||28,pasif?'#94857a':o.yazi||'#fffaf0');if(!pasif)alan(x,y,w,h,is)}
const YESIL={renk:'#9bd4be',alt:'#507f78',yazi:INK},KREM={renk:'#fff6e4',alt:'#c9a88c',yazi:INK};
function panelBas(p,e){
 const b=[...BUTON].reverse().find(q=>ic(p,q.x,q.y,q.w,q.h));if(!b)return;
 basili=b;pd.id=e.pointerId;try{cv.setPointerCapture(e.pointerId)}catch(_){}
 Ses.basla();if(b.kay)b.kay(p)}
cv.addEventListener('pointermove',e=>{if(basili?.kay&&e.pointerId===pd.id)basili.kay(yerel(e))});
cv.addEventListener('pointerup',e=>{if(!basili||e.pointerId!==pd.id)return;const b=basili,p=yerel(e);basili=null;
 if(b.kay){Ses.cal('tikla');sakla();return}
 if(G.panel&&ic(p,b.x-8,b.y-8,b.w+16,b.h+16)){Ses.cal('tikla');b.is()}});
cv.addEventListener('pointercancel',()=>{basili=null});

function panelCiz(){BUTON=[];if(G.panel==='magaza'&&MG.on){onizleCiz();return}g.fillStyle='rgba(58,34,42,.55)';g.fillRect(-ex,-ey,W+2*ex,H+2*ey);
 ({durdur:molaCiz,ayar:ayarCiz,defter:defterCiz,magaza:magazaCiz,yenilik:yenilikCiz,gonul:gonulCiz})[G.panel]()}
function kart(w,h,s){const x=(W-w)/2,y=(H-h)/2;kagit(x,y,w,h,28);kontur(kutu(x+10,y+10,w-20,h-20,20),1.8,'#e7cfae');Y(s,W/2,y+52,44,INK);return[x,y]}
function molaCiz(){
 const[x,y]=kart(460,484,Dl('Mola')),w=340,X=x+60;
 [[Dl('Devam et'),()=>panelKapat(true),{}],[Dl('Defter'),()=>panelAc('defter'),YESIL],[Dl('Ayarlar'),()=>panelAc('ayar'),KREM],[Dl('Ana ekran'),anaEkran,KREM]].forEach(([s,is,o],i)=>dgm(s,X,y+96+i*90,w,76,is,{b:32,...o}))}
function anaEkran(){G.an=anlik();sakla();G.ekran='giris';G.par=[];G.yazi=[];panelKapat(true)}
function surgu(s,k,x,y,w){
 const v=G.ses[k];Y(s,x,y,28,INK,'left');Y(Math.round(v*100)+'',x+w,y,26,'#9a6048','right');
 const c=kutu(x,y+30,w,20,10);g.fillStyle='#ecdcc4';g.fill(c);g.save();g.clip(c);R(x,y+30,w*v,20,0,'#8fc9bd');g.restore();kontur(c,2);
 boya(elips(x+14+(w-28)*v,y+40,19,19),'#e98568',{d:4,w:2.4});
 alan(x-20,y+8,w+40,64,null,{kay:p=>{G.ses[k]=Math.round(cl((p.x-x-14)/(w-28))*20)/20;Ses.duzey()}})}
// Aç kapa düğmesi. Titreşim satırı yalnız iPhone uygulamasında görünür.
function anahtar(s,k,x,y,w){
 const v=G.ses[k];Y(s,x,y+20,28,INK,'left');const X=x+w-92;
 boya(kutu(X,y,92,44,22),v?'#8fc9bd':'#ecdcc4',{d:4,w:2.2});boya(elips(X+(v?70:22),y+22,17,17),v?'#e98568':'#fffaf0',{d:4,w:2.4});
 alan(x-20,y-8,w+40,60,()=>{G.ses[k]=v?0:1;Titre.cal('tahta');sakla()})}
// Uygulamada bağlantıyı Safari açar (TasFirin.swift), tarayıcıda yeni sekme.
function gizlilikAc(){const a='https://can-art99.github.io/tasfirin/'+(EN_MI?'privacy':'gizlilik')+'.html';Ses.cal('tikla');if(location.protocol==='tasfirin:')location.href=a;else window.open(a,'_blank','noopener')}
function ayarCiz(){
 const mz=!!SES_DOSYA.muzik,ti=Titre.var(),hk=G.ekran!=='oyun',h=404+(mz?96:0)+(ti?72:0)+(hk?76:0),[x,y]=kart(560,h,Dl('Ayarlar'));let Y0=y+118;
 Y(Dl('Gizlilik'),x+504,y+48,21,'#9a6a4f','right');cizgi(`M${x+440},${y+61}L${x+504},${y+61}`,1.8,'#9a6a4f');alan(x+410,y+20,120,56,gizlilikAc);
 if(hk){const s=EN_MI?'Türkçe':'English',b=s.length*10.500;Y(s,x+56,y+48,21,'#9a6a4f','left');cizgi(`M${x+56},${y+61}l${b},0`,1.8,'#9a6a4f');alan(x+30,y+20,130,56,dilDegis)}
 surgu(Dl('Sesler'),'efekt',x+60,Y0,440);Y0+=96;if(mz){surgu(Dl('Müzik'),'muzik',x+60,Y0,440);Y0+=96}if(ti){anahtar(Dl('Titreşim'),'titre',x+60,Y0-10,440);Y0+=72}
 const mag=(w)=>dgm(Dl('Mağaza'),x+60,Y0+10,w,62,()=>magazaAc(),{b:28});
 if(hk){mag(440);Y0+=76}
 if(silOnay){Y(Dl('Bütün ilerleme silinsin mi?'),W/2,Y0-2,25,'#c9584a');dgm(Dl('Sil'),x+60,Y0+18,212,58,()=>{sifirla();panelKapandi=performance.now();sakla()},{b:25});dgm(Dl('Vazgeç'),x+288,Y0+18,212,58,()=>silOnay=false,{b:25,...KREM})}
 else{if(hk)dgm(METIN.izle,x+60,Y0+10,214,62,()=>{panelKapat(true);hikayeBasla(G.ekran)},{b:22,...KREM});else mag(214);dgm(Dl('İlerlemeyi sıfırla'),x+286,Y0+10,214,62,()=>silOnay=true,{b:22,...KREM})}
 dgm(Dl('Tamam'),x+60,y+h-92,440,70,()=>panelKapat(),{b:30,...YESIL})}

/* ---- defter ---- */
const DF=()=>({y:74,h:H-74-18,sol:78,sag:664,w:538,ust:98,ic:H-18-98-26});
const SEKME=[['gorev',Dl('Görevler'),'#f0bd55'],['basarim',Dl('Başarımlar'),'#e98568'],['urun',Dl('Ürünler'),'#8fc9bd'],['ilerleme',Dl('İlerleme'),'#b9a3c9']];
// Deri kapak, dikişler ve iki sayfa bir kez çizilir.
function arkaDefter(){
 const {y,h}=DF();R(48,y+10,1190,h,26,'rgba(40,20,30,.35)');boya(kd(42,y,1196,h,24,2),'#9c5f4c',{d:9});
 g.setLineDash([11,8]);kontur(kutu(50,y+8,1180,h-16,18),1.8,'#e9c49e');g.setLineDash([]);
 for(const s of[0,1]){const x=s?640:62,w=578;for(const i of[2,1,0])boya(kutu(x+(s?i*3:-i*3),y+14+i*2,w,h-30,s?[4,16,16,4]:[16,4,4,16]),i?'#eadbc0':'#fffaf0',{d:6,w:1.7});
  const p=kutu(x,y+14,w,h-30,14);g.save();g.clip(p);for(let q=y+46;q<y+h-20;q+=32)cizgi(`M${x},${q}L${x+w},${q}`,1,'#cfe0dc70');cizgi(`M${s?x+w-16:x+16},${y}L${s?x+w-16:x+16},${y+h}`,1.4,'#efb3a280');leke(x+w*.7,y+h*.8,120,60,'#e8cfa6',.18);leke(x+w*.25,y+h*.2,130,50,'#e8cfa6',.14);
  const q=g.createLinearGradient(s?x:x+w-46,0,s?x+46:x+w,0);q.addColorStop(s?0:1,'rgba(120,70,60,.3)');q.addColorStop(s?1:0,'rgba(120,70,60,0)');g.fillStyle=q;g.fillRect(s?x:x+w-46,y,46,h);g.restore()}
 for(let q=y+44;q<y+h-34;q+=58){for(const s of[-1,1])E(640+s*15,q,5,5,'#6b4642');cizgi(`M625,${q}Q640,${q-15} 655,${q}`,7);cizgi(`M625,${q}Q640,${q-15} 655,${q}`,3.4,'#dfe6e2')}
}
function defterCiz(){
 const {y}=DF();
 // sekmeler kapağın arkasından çıkar
 SEKME.forEach(([id,s,c],i)=>{const x=74+i*196,a=id===sekme,t=a?y-62:y-52;boya(P2(`M${x},${y+20}L${x},${t+14}Q${x},${t} ${x+14},${t}L${x+170},${t}Q${x+184},${t} ${x+184},${t+14}L${x+184},${y+20}Z`),a?'#fffaf0':c,{d:5,w:2.3});Y(s,x+92,t+(a?32:28),25,INK);
  const n=id==='urun'?alinabilir().filter(t=>G.para>=KALEM[t].bedel).length:id==='gorev'?gorevler().filter(q=>q.bitti&&!q.alindi).length+(isHediyesi()?1:0):id==='basarim'?BASARIM.filter(b=>basarim(b).hazir).length:0;if(n){boya(elips(x+174,t+6,13,13),'#d9604e',{g:0,w:2});Y(n+'',x+174,t+6,18,'#fffaf0')}
  alan(x,t,184,y-t+8,()=>{sekme=id;sayfa=0})});
 kagit(874,12,176,48,14);boya(elips(902,36,14,14),'#f9d36b',{d:3,w:2.1});Y('₺',902,36,17,'#9a5a30');Y(Math.floor(G.para)+'',980,36,26,INK);
 const kx=1166;dgm('',kx,6,66,60,()=>panelKapat(),{r:16});cizgi(`M${kx+23},23l20,20m0,-20l-20,20`,6,'#fffaf0');
 serBg('defter');({gorev:gorevSayfa,basarim:basarimSayfa,urun:urunSayfa,ilerleme:ilerlemeSayfa})[sekme]()}
function sigdir(s,x,y,b,w,c,al='left',k=800){g.font=k+' '+b+'px "Baloo 2",sans-serif';const m=g.measureText(s).width;Y(s,x,y,m>w?b*w/m:b,c,al,k)}
function bar(x,y,w,n,h){const p=kutu(x,y,w,22,11);g.fillStyle='#ecdcc4';g.fill(p);g.save();g.clip(p);R(x,y,w*cl(n/h),22,0,n>=h?'#f6cf6a':'#8fc9bd');R(x,y+2,w*cl(n/h),6,0,'rgba(255,255,255,.35)');g.restore();kontur(p,1.8);Y(n+' / '+h,x+w/2,y+11,17,INK)}
// Görev ve başarım satırı
function satir(x,y,w,h,q){
 const p=kutu(x,y,w,h,14);g.fillStyle=q.tamam?'#eef3e4':q.hazir?'#fff0c2':'#fffdf7';g.fill(p);kontur(p,2,q.hazir?'#d98a45':INK);
 const r=Math.min(76,h-18),X=x+12+r/2,O=y+h/2,t=kutu(x+12,O-r/2,r,r,12);g.fillStyle=q.tamam?'#cfe3cf':'#fbe3bd';g.fill(t);kontur(t,1.8);g.save();g.clip(t);ikon(q.ikon,X,O,r/76);g.restore();
 const a=x+26+r,bw=104,sw=w-r-bw-52;
 sigdir(q.ad,a,O-h*.27,25,sw,INK);sigdir(q.alt,a,O-h*.27+25,20,sw,'#8d6a5c','left',600);bar(a,O+h*.5-32,sw,q.var,q.hedef);
 if(q.tamam){const c=x+w-14-bw/2;cizgi(`M${c-16},${O}l11,12 21,-25`,10);cizgi(`M${c-16},${O}l11,12 21,-25`,5.4,'#7fc2a4')}
 else if(q.hazir)dgm(Dl`Al ${q.odul} ₺`,x+w-12-bw,O-29,bw,58,q.al,{b:22,r:14});
 else{Y(q.odul+' ₺',x+w-12-bw/2,O-9,26,'#9a5a30');Y(Dl('ödül'),x+w-12-bw/2,O+16,18,'#a78673','center',600)}}
function ikon(ad,x,y,o=1){
 g.save();g.translate(x,y);g.scale(o,o);const e=olc;olc=o;
 if(HEDIYE.some(h=>h.id===ad))hediyeCiz(ad,0,ad==='saksi'||ad==='degirmen'?30:ad==='cezve'?18:4,ad==='degirmen'?.72:.86);
 else if(AYAR.alet[ad])kalemCiz(ad,0,0,.62);
 else if(ORN[ad])urun(ORN[ad],0,0,ad==='simit'||ad==='acma'||ad==='tahinli'?.78:.6,1,false);
 else if(ad==='damla')boya(P2('M0,-26C12,-8 18,0 18,9A18,18 0 0 1 -18,9C-18,0 -12,-8 0,-26Z'),'#8fc4dd',{d:5,w:2.4});
 else if(ad==='gunes'){for(let i=0;i<10;i++){g.rotate(T/10);cizgi('M0,-21l0,-8',4.4,'#eaa53f')}boya(elips(0,0,16,16),'#f9d36b',{d:4,w:2.2})}
 else if(ad==='alev'){g.save();g.translate(0,6);g.scale(2.2,2.2);alevcik(0,0);g.restore();olc=o;g.save();g.translate(1,10);boya(P2('M0,9C-8,8 -8,0 -2,-9C3,-3 9,1 6,7C5,9 2,9 0,9Z'),'#ffe08a',{g:0,c:0});g.restore()}
 else if(ad==='balon'){boya(P2('M-27,-22H27q7,0 7,7V8q0,7 -7,7H-6l-10,11 0,-11H-27q-7,0 -7,-7V-15q0,-7 7,-7Z'),'#fffaf0',{d:4,w:2.2});urun(ORN.simit,-11,-4,.34,1,false);cizgi('M9,-3l6,7 11,-14',4.6,'#5f9f8c')}
 else if(ad==='yildiz'){const p=new Path2D();for(let i=0;i<10;i++){const a=i*Math.PI/5-Math.PI/2,r=i%2?12:27;p[i?'lineTo':'moveTo'](Math.cos(a)*r,Math.sin(a)*r+2)}p.closePath();boya(p,'#f6cf6a',{d:5,w:2.4})}
 else if(ad==='poset'){g.translate(0,-18);poset(0,0)}
 else if(ad==='kalp')boya(P2('M0,25C-50,-9 -21,-45 0,-18C21,-45 50,-9 0,25Z'),'#e9705c',{d:5,w:2.4});
 else if(ad==='para'){for(const[a,b]of[[8,14],[-8,10],[2,-8]]){boya(elips(a,b,20,18),'#f9d36b',{d:4,w:2.2});kontur(elips(a,b,14,12.5),1.3,'#c98d3a')}Y('₺',2,-8,20,'#9a5a30')}
 else if(ad==='odun'){odunC(0,9,.78,.12);odunC(3,-9,.7,-.2)}
 else if(ad==='musteri'){g.drawImage(kisiGovde('esnaf'),-78,-70,156,186);for(const s of[-1,1]){E(s*11.3,-3.4,2.6,3.4,INK);cizgi(`M${s*17},-12Q${s*11},-15 ${s*6},-12`,2.8,'#4d2f2c')}E(0,5,6,5,'#e09a7c');cizgi('M-6,18q6,5 12,0',2.2)}
 g.restore();olc=e}
function gorevSayfa(){
 const D=DF(),l=gorevler(),X=D.sol+D.w/2-10,O=D.ust+D.ic/2;
 Y(Dl('Bugünün işleri'),X,D.ust+30,42,INK);
 // defterin kenarına çizilmiş fırın kedisi
 g.save();g.translate(X,O+D.ic*.2);const s=Math.min(1.7,D.ic/300);g.scale(s,s);g.globalAlpha=.5;g.fillStyle=doku('#f6cf6a');g.beginPath();g.ellipse(0,-46,118,74,0,0,T);g.fill();g.globalAlpha=1;olc=s;
 kedi(-58,28);sepet(50,30,104,46,()=>{for(let i=0;i<3;i++)urun(ORN.simit,28,-20-i*9,.6,.48);for(const[x,r]of[[58,-1.3],[78,-1.05]]){g.save();g.translate(x,-36);g.rotate(r);urun(ORN.somun,0,0,.56,1,false);g.restore()}});g.restore();olc=1;
 isHediyeCiz(X,D.ust+62);
 const n=l.filter(q=>q.bitti).length;Y(Dl`${n} / ${l.length} tamam`,X,D.ust+D.ic-58,28,'#5f9f8c');Y(Dl`Yeni işler: ${kalanSure()}`,X,D.ust+D.ic-22,23,'#8d6a5c','center',600);
 const ar=10,h=Math.min(124,(D.ic-ar*3)/4),y0=D.ust+(D.ic-h*4-ar*3)/2;
 l.forEach((q,i)=>satir(D.sag,y0+i*(h+ar),D.w-6,h,{ad:q.ad,alt:q.alindi?Dl('Ödül alındı'):q.bitti?Dl('Tamamlandı, ödülünü al'):Dl('Bugün için'),ikon:q.ikon,var:q.var,hedef:q.n,odul:q.o,hazir:q.bitti&&!q.alindi,tamam:q.alindi,al:()=>gorevAl(q)}))}
// Bütün işler bitince başlığın altında hediye şeridi, alınınca paralar kasaya uçar.
function isHediyeCiz(X,y){
 const t=G.sn-isHediyeSn,w=356,h=68,x=X-w/2;
 if(isHediyesi()){boya(kutu(x,y,w,h,14),'#e6f3e6',{d:4,w:2.2});g.save();g.translate(x+40,y+36);if(!az)g.rotate(Math.sin(G.sn*6)*.07);hediyeKutu();g.restore();
  Y(Dl('Bütün işler bitti!'),x+78,y+22,19,'#4f8f78','left',700);Y(IS_HEDIYE+' ₺',x+78,y+47,26,INK,'left');dgm(Dl('Al'),x+w-104,y+8,92,54,isHediyeAl,{b:25,...YESIL})}
 else if(G.gorev.hep){boya(elips(X-104,y+30,14,14),'#9bd4be',{g:0,w:2});cizgi(`M${X-110},${y+30}l5,5 8,-10`,3.2,INK);Y(Dl('Günün hediyesi alındı'),X-80,y+31,22,'#4f8f78','left',700)}
 if(t<1.1&&!az)for(let i=0;i<8;i++){const q=cl((t-i*.05)/.7);if(q<=0||q>=1)continue;const a=x+60,b=y+36;boya(elips(lerp(a,902,q),lerp(b,36,q)-Math.sin(q*Math.PI)*(70+i*9),12,12),'#f9d36b',{g:0,w:2})}}
// Gönül göstergesine dokununca ne işe yaradığı. Yüzdeler başlangıçtaki 50 gönüle göredir.
function gonulCiz(){
 const M=METIN_GONUL,n=Math.round(G.gonul),w=640,h=486,[x,y]=kart(w,h,M.baslik),yz=(a,b)=>Math.round((a/b-1)*100),sabir=yz(1.3-50/170,1.3-n/170),bah=yz(.6+n/100,1.1);
 ikon('kalp',x+74,y+118,.95);bar(x+112,y+107,w-172,n,100);
 [[M.sabir,sabir],[M.bahsis,bah]].forEach(([s,v],i)=>{const Y0=y+166+i*46;Y(s,x+50,Y0,25,INK,'left',700);Y(v?(v>0?M.fazla:M.eksik).replace('%n',Math.abs(v)):M.normal,x+w-50,Y0,25,v<0?'#c9584a':'#4f8f78','right')});
 cizgi(`M${x+50},${y+242}l${w-100},0`,1.6,'#e7cfae');
 [[M.artar,M.artarSoz,'#4f8f78'],[M.azalir,M.azalirSoz,'#c9584a']].forEach(([s,l,c],i)=>{const Y0=y+270+i*66;Y(s,x+50,Y0,23,c,'left');l.forEach((q,j)=>Y(q,x+158,Y0+j*28,22,'#7a5546','left',600))});
 dgm(M.tamam,x+w/2-150,y+h-90,300,66,()=>panelKapat(),{b:28,...YESIL})}
const METIN_GONUL={baslik:Dl('Mahallenin gönlü'),sabir:Dl('Müşterinin sabrı'),bahsis:Dl('Bahşiş'),fazla:Dl('%%n fazla'),eksik:Dl('%%n az'),normal:Dl('Normal'),artar:Dl('Artar'),artarSoz:[Dl('Askıya ekmek asınca, ihtiyacı olana verince,'),Dl('veresiye yazınca ve indirim yapınca.')],azalir:Dl('Azalır'),azalirSoz:[Dl('Müşteri bekleyip giderse, isteği geri çevrilirse.')],tamam:Dl('Tamam')};
function basarimSayfa(){
 const D=DF(),ar=10,kac=H<700?4:6,h=Math.min(124,(D.ic-ar*(kac-1))/kac),y0=D.ust+(D.ic-h*kac-ar*(kac-1))/2,son=Math.ceil(BASARIM.length/(kac*2))-1;sayfa=Math.min(sayfa,son);
 // Ödülü hazır olanlar öne gelir.
 const l=BASARIM.map(b=>({b,q:basarim(b)})).sort((a,c)=>c.q.hazir-a.q.hazir||a.q.son-c.q.son).slice(sayfa*kac*2,(sayfa+1)*kac*2);
 l.forEach(({b,q},i)=>satir(i<kac?D.sol:D.sag,y0+(i%kac)*(h+ar),D.w-6,h,{ad:b.ad+' '+basamak(q.t),alt:q.son?Dl('Hepsi tamamlandı'):b.is(q.hedef),ikon:b.ikon,var:q.var,hedef:q.hedef,odul:ODUL[Math.min(q.t,2)],hazir:q.hazir,tamam:q.son,al:()=>basarimAl(b)}));
 sayfaOk(son)}
// Sayfa çevirme okları. Öbür yanda alınabilecek bir şey varsa kırmızı nokta çıkar.
function sayfaOk(son,nokta){
 if(son)for(const s of[-1,1]){if(s<0?!sayfa:sayfa>=son)continue;const x=s<0?16:1204,y=H/2-10;dgm('',x,y,62,74,()=>sayfa+=s,{r:18,...YESIL});if(nokta?.(s))boya(elips(x+56,y+4,11,11),'#d9604e',{g:0,w:2});cizgi(`M${x+31-s*8},${y+20}l${s*15},14 ${-s*15},14`,6,INK)}}
// Üstte ürünler, altta malzemeler. Günü gelen buradan parayla açılır.
function urunSayfa(){
 const D=DF(),h1=(D.ic-14)*.6,h2=(D.ic-14)*.4,ALETL=ALETLER.map(b=>b.tur),son=Math.ceil(Math.max(URUNLER.length,ALETL.length)/6)-1;sayfa=Math.min(sayfa,son);
 const ur=URUNLER.slice(sayfa*6,sayfa*6+6),al2=ALETL.slice(sayfa*6,sayfa*6+6);
 sayfaOk(son,s=>alinabilir().some(t=>{const i=Math.max(URUNLER.indexOf(t),ALETL.indexOf(t))/6|0;return s<0?i<sayfa:i>sayfa}));
 const zemin=(x,y,h,a,al,en)=>{const p=kutu(x,y,en,h,18);g.fillStyle=al?'#fff0c2':a?'#fffdf7':'#e3d8c8';g.fill(p);kontur(p,2.2,al?'#d98a45':INK)};
 const durum=(t,X,y,bw)=>{const a=KALEM[t],eksik=Math.ceil(a.bedel-G.para);
  if(a.ile)sigdir(Dl`${a.ile} gelir`,X,y,22,bw,'#8d6a5c','center',600);
  else if(!gunuGeldi(t))sigdir(Dl`${a.acilis}. günde${a.bedel?' · '+a.bedel+' ₺':Dl(' hediye')}`,X,y,23,bw-4,'#7a5244','center',600);
  else if(!gerekVar(t))sigdir(Dl`Önce ${KALEM[a.gerek].baslik.toLocaleLowerCase(DIL)} açılmalı`,X,y,21,bw-4,'#7a5244','center',600);
  else if(eksik<=0)dgm(Dl`Aç: ${a.bedel} ₺`,X-bw/2,y-28,bw,56,()=>kalemAl(t),{b:25,r:14,...YESIL});
  else{Y(a.bedel+' ₺',X,y-12,25,'#9a5a30');Y(Dl`${eksik} ₺ daha gerek`,X,y+14,20,'#8d6a5c','center',600)}};
 // Her sayfada üç ürün. Boş yer sıradaki ürünü bekler.
 const w3=(D.w-28)/3,yer3=i=>(i<3?D.sol:D.sag)+(i%3)*(w3+14);
 for(let i=ur.length;i<(ur.length>3?6:3);i++){const p=kutu(yer3(i),D.ust+1,w3,h1,18);g.save();g.setLineDash([10,9]);kontur(p,2,'#c9b08e');g.restore();Y(Dl('Yakında'),yer3(i)+w3/2,D.ust+h1/2,24,'#b39a7c','center',600)}
 ur.forEach((t,i)=>{const a=KALEM[t],x=yer3(i),w=w3,y=D.ust+1,X=x+w/2,ok2=acikMi(t),gel=gunuGeldi(t)&&gerekVar(t),r=h1*.26,O=y+h1*.3;
  zemin(x,y,h1,ok2,!ok2&&gel,w);g.save();g.globalAlpha=ok2||gel?.55:.3;g.fillStyle=doku(ok2||gel?'#f6cf6a':'#b9a58f');g.beginPath();g.arc(X,O,r,0,T);g.fill();g.restore();
  if(ok2||gel)kalemCiz(t,X,O,Math.min(h1/215,1.15));else kilit(X,O,h1/150);
  const b=kutu(x-3,y+h1*.6-22,w+6,45,10);boya(b,ok2?'#9bd4be':gel?'#f6cf6a':'#b9a58f',{d:4,w:2.2});sigdir(a.baslik,X,y+h1*.6,28,w-10,ok2||gel?INK:'#fffaf0','center');
  if(ok2){const y1=y+h1*.84;Y(a.fiyat+' ₺',X-40,y1-9,25,INK);Y(Dl('fiyat'),X-40,y1+15,18,'#8d6a5c','center',600);Y(Dl`${a.sure} sn`,X+40,y1-9,25,INK);Y(Dl('pişme'),X+40,y1+15,18,'#8d6a5c','center',600);cizgi(`M${X},${y1-20}l0,40`,1.5,'#dcc6ab')}
  else durum(t,X,y+h1*.85,w-24)});
 // Altı dar kart
 al2.forEach((t,i)=>{const a=KALEM[t],x=yer3(i),y=D.ust+h1+13,X=x+w3/2,ok2=acikMi(t),gel=gunuGeldi(t)&&!a.ile;
  zemin(x,y,h2,ok2,!ok2&&gel,w3);if(ok2||gel){g.save();g.beginPath();g.rect(x+4,y+4,w3-8,h2-8);g.clip();kalemCiz(t,X,y+h2*.27,.62);g.restore()}else kilit(X,y+h2*.26,1.05);
  Y(a.baslik,X,y+h2*.6,24,ok2||gel?INK:'#7a5244');
  if(ok2)Y(Dl('Tezgâhta'),X,y+h2*.83,20,'#4f8a72','center',600);else durum(t,X,y+h2*.82,w3-16)})}
function ilerlemeSayfa(){
 const D=DF(),X=D.sol+D.w/2-6,a=G.top,y=D.ust;
 Y(Dl`${G.gun}. gün`,X,y+52,64,INK);
 const s=Object.keys(KALEM).filter(t=>!acikMi(t)&&KALEM[t].bedel!==undefined).sort((p,q)=>KALEM[p].acilis-KALEM[q].acilis)[0],u1=y+D.ic*.28;
 if(s){const k=KALEM[s],h=gunuGeldi(s);kilit(D.sol+46,u1+20,1.3);Y(Dl`Sıradaki: ${k.baslik}`,D.sol+92,u1,27,INK,'left');Y(h?k.bedel+' ₺':Dl`${k.acilis}. gün`,D.sol+D.w-26,u1,25,'#9a6048','right');h?bar(D.sol+92,u1+22,D.w-118,Math.min(k.bedel,Math.floor(G.para)),k.bedel):bar(D.sol+92,u1+22,D.w-118,G.gun,k.acilis)}
 else{urun(ORN.somun,D.sol+46,u1+16,.62,1,false);Y(Dl('Hepsi açıldı'),D.sol+98,u1+14,28,INK,'left')}
 const top=BASARIM.length*3,n=BASARIM.reduce((t,b)=>t+b.b.filter(h=>(a[b.k]||0)>=h).length,0),u2=y+D.ic*.5;ikon('yildiz',D.sol+46,u2+18);Y(Dl('Başarım'),D.sol+92,u2,27,INK,'left');bar(D.sol+92,u2+22,D.w-118,n,top);
 const u3=y+D.ic*.72;ikon('kalp',D.sol+46,u3+18);Y(Dl('Mahallenin gönlü'),D.sol+92,u3,27,INK,'left');bar(D.sol+92,u3+22,D.w-118,Math.round(G.gonul),100);
 const l=[[Dl('Satılan ürün'),'sat'],...URUNLER.filter(acikMi).map(t=>[AYAR.urun[t].baslik,t]),[Dl('Toplam kazanç'),'kazanc',' ₺'],[Dl('Askıya asılan ekmek'),'aski'],[Dl('Kusursuz gün'),'kusursuz'],[Dl('Hediye'),'hediye']],h=Math.min(66,D.ic/l.length),yb=Math.min(26,h*.66);
 l.forEach(([s,k,ek=''],i)=>{const y1=y+(D.ic-h*l.length)/2+h*(i+.5);Y(s,D.sag+16,y1,yb,'#7a5244','left',600);Y(k==='hediye'?G.hediye.length+' / '+HEDIYE.length:Math.floor(a[k]||0)+ek,D.sag+D.w-26,y1,yb*1.15,'#c9584a','right');if(i)cizgi(`M${D.sag+10},${y1-h/2}l${D.w-30},0`,1.4,'#dcc6ab')})}

/* ---- üstten inen bildirim ---- */
function bildirimCiz(){
 BT.haber[3]=0;const b=G.bildirim[0];if(!b||G.ekran==='yukleme'||G.ekran==='sohbet')return;
 const a=cl(((b.sure||3.4)-b.o)*4)*cl(b.o*4);g.font='800 28px "Baloo 2",sans-serif';const w=Math.max(250,g.measureText(b.alt).width+122),duk=G.ekran==='oyun'&&G.gor==='dukkan',fir=G.ekran==='oyun'&&!duk&&!G.panel,x=G.ekran==='ozet'||fir?14:(duk?658:640)-w/2,y=lerp(-90,G.ekran==='ozet'?12:duk||fir?2:86,a*(2-a)); // fırında kutuların ve biletlerin üstüne gelmez
 BT.haber.splice(0,4,x,y,w,b.git&&a>.5?74:0);
 kagit(x,y,w,74,18,'#fff3cf');ikon(b.ikon,x+44,y+36,.86);Y(b.ust,x+82,y+23,20,'#9a6048','left',600);Y(b.alt,x+82,y+50,28,INK,'left')}
