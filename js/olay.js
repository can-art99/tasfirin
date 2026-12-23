/* ============ GÜNÜN OLAYLARI: hava, konuklar ve martı ============
   Günde en çok bir hava, bir konuk ve bir martı. İlk üç gün hikâyenindir, olaylar 4. gün başlar.
   Metinler METIN_OLAY içinde. Denemek için adrese ?olay=yagmur,muhtar,marti eklenir. */
const METIN_OLAY={
 hava:{
  yagmur:{ad:'Yağmurlu',ust:'Bugün hava yağmurlu',alt:'Gelen az, bahşişi bol',ikon:'damla',soz:['Sırılsıklam oldum usta. %s ver de ısınayım.','Bu yağmurda sıcak ekmek ilaç gibi. %s lütfen.','Şemsiyeyi evde unuttum. %s alayım.','Paçalarım su içinde usta. %s ver.','Damlaya damlaya geldim. %s alayım.','Yağmur dinene kadar buradayım. %s!']},
  elektrik:{ad:'Elektrik kesik',ust:'Mahallede elektrik kesik',alt:'Bir tek odun fırını yanıyor',ikon:'alev',soz:['Öbür fırınlar kapalı, iyi ki sen varsın. %s lütfen.','Mumla kahvaltı edeceğiz. %s ver usta.','Elektrik gitti ama kokun gitmemiş. %s alayım.','Asansör durdu, yürüyerek indim. %s!','Evde ocak da çalışmıyor. %s lütfen.','Karanlıkta kokuyu takip ettim. %s ver.']},
  cuma:{ad:'Cuma',ust:'Bugün Cuma',alt:'Pide isteyen çok olur',ikon:'pide',soz:['Hayırlı cumalar usta. %s lütfen.','Hayırlı cumalar. %s alayım.','Cuman mübarek olsun usta. %s ver.','Cuma sofrasına %s lazım.','Camiden önce uğradım. %s alayım.']},
  kalabalik:{ad:'Gazetedesin',ust:'Yazın gazetede çıktı',alt:'Bugün kalabalık olacak',ikon:'yildiz',soz:['Seni gazetede okudum. %s lütfen.','Yazıyı okuyup geldim usta. %s alayım.','Meşhur olmuşsun usta. %s lütfen.','Gazeteyi kesip sakladım. %s ver.','Yazı doğru mu bakalım? %s alayım.','Öbür mahalleden geldim. %s ver usta.']},
  sakin:{ad:'Sakin gün',ust:'Yazar pek beğenmemiş',alt:'Bugün sakin geçer',ikon:'balon',soz:[]}},
 muhtar:['Kolay gelsin usta! Ben mahallenin muhtarıyım.','Panoya haftanın esnafını yazacağım, aklımda senin fırının var.','Bugün %n müşteriye hizmet et, fırının adını yazayım.','Bana da bir ekmek ver, dört gözle bekliyorum.'],
 muhtarSag:'Eline sağlık usta. Akşama haber beklerim.',
 yazar:['Merhaba, gazeteye mahalle fırınlarını yazıyorum.','Tek bir siparişim olacak. Yazıyı ona göre yazarım.','%s lütfen, tam kıvamında olsun.'],
 yazarIyi:'Harika! Yarın gazeteye mutlaka bak.',yazarOrta:'Güzelmiş, teşekkür ederim.',yazarKotu:'Hmm... Bunu da yazacağım.',
 not:{muhtar:'Adın mahalle panosunda! Muhtardan %o ₺ ödül.',yarim:'Muhtarın görevi yarım kaldı: %s/%n müşteri.',iyi:'Yemek yazarı bayıldı. Yarın kalabalık olur.',kotu:'Yemek yazarı beğenmedi. Yarın sakin geçer.',marti:'Martı sepetten bir simit kaptı.'},
 kapti:'Martı simidi kaptı!'
};
const KONUK=['muhtar','yazar'],MUHTAR_ODUL=40,OLAY_ILK=4;
const havaTur=()=>G.ozet?.hava||'';
// Müşteriler arasındaki süre bununla çarpılır.
const havaAra=()=>({yagmur:1.9,sakin:1.7,elektrik:.5,kalabalik:.55})[havaTur()]||1;
const havaOdun=()=>havaTur()==='elektrik'?1.35:1;
const havaBahsis=()=>havaTur()==='yagmur'?1.8:1;
const olayUrun=acik=>havaTur()==='cuma'&&acik.includes('pide')&&Math.random()<.5?'pide':pick(acik);

/* ---- sabah: günün olayları belli olur ---- */
function olayKur(){
 const o=G.ozet,ist=(new URLSearchParams(window.location?.search).get('olay')||'').split(',');
 const yarin=G.yarin;G.yarin='';
 if(ist[0]){o.hava=ist.find(t=>METIN_OLAY.hava[t])||'';o.konuk=ist.find(t=>KONUK.includes(t))||'';o.martiT=ist.includes('marti')?5:0}
 else if(G.gun>=OLAY_ILK){
  o.hava=yarin||(G.gun%7===5&&acikMi('pide')?'cuma':Math.random()<.4?pick(['yagmur','elektrik'].filter(t=>t!==G.dun.hava)):'');
  o.konuk=G.gun===OLAY_ILK?'muhtar':!G.dun.konuk&&Math.random()<.5?pick(KONUK):'';
  o.martiT=acikMi('simit')&&Math.random()<.3?rnd(40,120):0;
 }
 o.konukT=o.konuk==='yazar'?rnd(30,75):0;
 const h=METIN_OLAY.hava[o.hava];if(h)bildir(h.ust,h.alt,h.ikon);
}
function olayKapat(){
 const o=G.ozet;
 if(o.hedef&&(o.servis||0)<o.hedef)o.not=METIN_OLAY.not.yarim.replace('%s',o.servis||0).replace('%n',o.hedef);
 G.dun={hava:o.hava||'',konuk:o.konukGeldi?o.konuk:'',servis:o.servis||0,sat:o.sat,yanik:o.yanik,kayip:o.kayip,aski:o.aski};
}

/* ---- konuklar: Hüsnü Abi gibi konuşarak gelir ---- */
function konukGelsin(yer){
 const o=G.ozet;if(!o.konuk||o.konukGeldi||G.t<o.konukT||G.must.some(m=>m.konusma))return false;
 o.konukGeldi=1;G.gel++;
 const t=o.konuk,s=[t==='muhtar'?'somun':pick(aciklar())];
 if(t==='muhtar')o.hedef=Math.round(cl((G.dun.servis||6)+1,5,10)*(havaAra()>1?.6:1)); // müşterinin az olduğu günde hedef düşer
 const u=siparisYaz(s),l=METIN_OLAY[t].map(q=>q.replace('%n',o.hedef).replace('%s',u[0].toLocaleUpperCase('tr')+u.slice(1)));
 G.must.push({tip:t,yer,konuk:t,fakir:false,s,konusma:l.slice(1),soz:l[0],sab:120,kal:120,gir:0,cik:0,ruh:0,f:rnd(9),tesekkur:METIN_OLAY.muhtarSag});Ses.cal('kapi');return true;
}
// Siparişi biten her müşteride çağrılır.
function olayServis(m){
 const o=G.ozet;o.servis=(o.servis||0)+1;
 if(m.konuk==='yazar'){
  const iyi=m.kalite>.85,kotu=m.kalite<.6;m.yavas=1;m.ruh=kotu?-1:1;m.soz=iyi?METIN_OLAY.yazarIyi:kotu?METIN_OLAY.yazarKotu:METIN_OLAY.yazarOrta;
  if(iyi||kotu){G.yarin=iyi?'kalabalik':'sakin';o.not=METIN_OLAY.not[iyi?'iyi':'kotu']}
 }
 if(o.hedef&&o.servis===o.hedef){
  G.para+=MUHTAR_ODUL;o.kazanc+=MUHTAR_ODUL;say('kazanc',MUHTAR_ODUL);gonul(8);o.not=METIN_OLAY.not.muhtar.replace('%o',MUHTAR_ODUL);
  bildir('Muhtarın görevi tamam','+'+MUHTAR_ODUL+' ₺, +8 gönül','yildiz');Ses.cal('hazir');
 }
}
function olayKacti(m){if(m.konuk==='yazar'){G.yarin='sakin';G.ozet.not=METIN_OLAY.not.kotu}}
// Üst şeritte günün yanında yazan kısa bilgi
function gunYazi(){
 const h=METIN_OLAY.hava[G.ozet?.hava];
 return G.t>AYAR.gunSuresi?'Son müşteriler':G.gun+'. gün'+(h?' · '+h.ad:'');
}

/* ---- muhtarın görev kartı: iki balonun arasında, pencere pervazından iple asılı ----
   Muhtar sözünü bitirince iner. Her müşteride bir kişi boyanır, hedefe varınca kart yeşile döner ve gün sonuna kadar kalır. */
let MK={};
const MKG=100,MKH=122;
function muhtarKart(){
 const o=G.ozet;if(!o?.hedef||G.must.some(m=>m.konuk==='muhtar'&&m.konusma))return;
 const n=G.sn,v=Math.min(o.servis||0,o.hedef),ok=v>=o.hedef;
 if(MK.o!==o)MK={o,t0:n,v,tv:-9};
 if(v!==MK.v){MK.v=v;MK.tv=n}
 const y0=94,ip=17+Math.round(SY*.12),i=az?1:cl((n-MK.t0)/.5),iner=1-(1-i)**3,vur=az?0:Math.max(0,1-(n-MK.tv)/.45);
 const sal=az?0:Math.sin(n*1.5)*.011+Math.sin((n-MK.t0)*9)*.07*Math.max(0,1-(n-MK.t0)/1.6);
 g.save();g.beginPath();g.rect(480,y0-2,270,260);g.clip();g.translate(613,y0-(1-iner)*(MKH+ip+12));g.rotate(sal);
 for(const s of[-1,1]){cizgi(`M${s*30},0L${s*30},${ip}`,4.2);cizgi(`M${s*30},0L${s*30},${ip}`,1.8,'#e9cf9f')}
 const x=-MKG/2,y=ip;kagit(x,y,MKG,MKH,12,'#fff8e8');
 g.save();g.clip(kutu(x,y,MKG,MKH,12));leke(20,y+92,54,26,'#efd3a6',.34);R(x,y,MKG,27,0,ok?'#8ccab0':'#e98568');leke(-14,y+9,44,12,'#fff6e2',.3);g.restore();
 cizgi(`M${x},${y+27}L${-x},${y+27}`,2);kontur(kutu(x,y,MKG,MKH,12));
 for(const s of[-1,1])boya(kutu(s*30-5,y-5,10,9,3),'#f6cf6a',{g:0,w:1.8});
 Y('Muhtar',0,y+16,20,ok?INK:'#fffaf0');
 // portre
 const X=x+25,Y0=y+53,c=elips(X,Y0,19,19);g.fillStyle='#cfe6e2';g.fill(c);g.save();g.clip(c);kisi({tip:'muhtar',px:X,py:Y0+62,po:.37,sab:9,kal:9,gir:1,cik:0,ruh:ok?1:0,f:2});g.restore();olc=1;kontur(c,2);
 const b=1+vur*.22;g.save();g.translate(21,Y0);g.scale(b,b);sigdir(v+'/'+o.hedef,0,0,28,45,ok?'#2f7d68':INK,'center');g.restore();
 // müşteriler: beşerli iki sıra
 const ust=Math.min(5,Math.ceil(o.hedef/2)),tek=o.hedef<=5;
 for(let k=0;k<o.hedef;k++){
  const sr1=tek||k<ust,m=tek?o.hedef:sr1?ust:o.hedef-ust,j=sr1?k:k-ust,dolu=k<v,son=k===v-1?1+vur*.6:1;
  g.save();g.translate((j-(m-1)/2)*18.5,y+(tek?98:sr1?88:108));g.scale(son,son);
  const r=dolu?(ok?'#6fbd9f':'#f0a24e'):'#f3e3c8',kn=dolu?INK:'#b99b7d';
  boya(P2('M-7,8Q-7,0 0,0Q7,0 7,8Z'),r,{g:0,w:1.6,r:kn});boya(elips(0,-4,4.3,4.3),r,{g:0,w:1.6,r:kn});g.restore()}
 if(ok){const s=az?1:cl((n-MK.tv)/.22),q=az?1:lerp(1.7,1,s);g.save();g.translate(MKG/2-9,y+MKH-8);g.scale(q,q);g.globalAlpha=s;boya(elips(0,0,16,16),'#f6cf6a',{d:3,w:2.3});cizgi('M-7,0l5,6 9,-11',4.4,'#2f7d68');g.restore()}
 g.restore();olc=1;
}

/* ---- martı: sepette simit görünce dalar ---- */
const MARTI_SURE=2.8,MARTI_KAP=.46;
function martiAdim(dt){
 const o=G.ozet,q=G.marti;
 if(!q){if(o.martiT&&G.t>o.martiT&&G.gor==='dukkan'&&!d&&!konusan()&&G.raf.some(u=>u.tip==='simit')){o.martiT=0;G.marti={t:0,x:sepetX(G.raf.findIndex(u=>u.tip==='simit'))};Ses.cal('firca')}return}
 const e=q.t;q.t+=dt/MARTI_SURE;
 if(e<MARTI_KAP&&q.t>=MARTI_KAP){
  const i=G.raf.findIndex(u=>u.tip==='simit'&&!(d&&d.u===u));
  if(i>=0){q.u=G.raf.splice(i,1)[0];Ses.cal('tahta');yaz(METIN_OLAY.kapti,q.x,sepetY()-96,'#ffe08a');if(!o.not)o.not=METIN_OLAY.not.marti}
 }
 if(q.t>=1)G.marti=null;
}
function martiCiz(){
 const q=G.marti;if(!q)return;
 const y1=sepetY()-52;let x,y,r;
 if(q.t<MARTI_KAP){const a=q.t/MARTI_KAP,e=a*a;x=lerp(W+ex+90,q.x+34,a);y=lerp(150,y1,e);r=-.28*a}
 else{const a=(q.t-MARTI_KAP)/(1-MARTI_KAP);x=lerp(q.x+34,-ex-150,a);y=lerp(y1,120,1-(1-a)*(1-a));r=.22}
 const kanat=az?0:Math.sin(G.sn*(q.t<MARTI_KAP?13:19));
 g.save();g.translate(x,y);g.rotate(r);const e0=olc;g.scale(1.15,1.15);olc=1.15;
 const kn=(s,c)=>{g.save();g.translate(6,-6);g.scale(1,s);boya(P2('M-16,2C-12,-26 14,-52 58,-58C50,-44 44,-34 46,-26C36,-22 34,-14 24,2Z'),c,{d:4,w:2.2});boya(P2('M58,-58C50,-44 44,-34 46,-26C58,-32 68,-46 72,-60Z'),'#4c4653',{g:0,w:2});g.restore()};
 kn(kanat*.8-.15,'#c3ccd4');
 boya(P2('M44,4L74,-4L72,6L78,14L46,14Z'),'#f3efe9',{d:3,w:2.2});
 boya(P2('M-34,-2C-30,-18 0,-18 24,-8C40,-2 52,4 50,10C34,22 -8,24 -24,14C-32,10 -36,6 -34,-2Z'),'#fffdf8',{d:5,w:2.3});
 boya(elips(-34,-9,16,14.5),'#fffdf8',{d:4,w:2.3});
 if(q.u){g.save();g.translate(-62,12);urun(ORN.simit,0,0,.42,1,false);g.restore()}
 boya(P2('M-48,-13C-58,-13 -68,-8 -70,1C-64,1 -54,0 -47,-3Z'),'#f0a13e',{g:0,w:2});E(-65,-3,2,2,'#d9604e');
 E(-39,-13,2.6,3.2,INK);cizgi('M-45,-19l9,2',2.2);
 cizgi('M10,16l10,9M20,15l10,8',2.6,'#e08a35');
 kn(kanat,'#dfe5ea');
 g.restore();olc=e0;
}

/* ---- pencerede yağmur: net çizgiler, camda damlalar ---- */
function yagmurCiz(x,y,w,h){
 const n=az?0:G.sn;g.fillStyle='rgba(96,112,140,.34)';g.fillRect(x,y,w,h);
 for(const[v,b,c,a]of[[620,17,'#e6eef6',.5],[820,26,'#ffffff',.75]]){
  const p=new Path2D();for(let i=0;i<46;i++){const X=x+((i*73.7+b*9-n*70)%(w+60)+w+60)%(w+60)-10,Y0=y+((i*131.3+n*v)%(h+50))-40;p.moveTo(X,Y0);p.lineTo(X-b*.22,Y0+b)}
  g.save();g.globalAlpha*=a;g.strokeStyle=c;g.lineWidth=b>20?2:1.4;g.lineCap='round';g.stroke(p);g.restore()}
 for(let i=0;i<15;i++){const X=x+24+(i*157.3)%(w-48),t=((i*.37+n*(.03+i%4*.02))%1),Y0=y+t*h,r=3+i%3;g.save();g.globalAlpha*=.85;cizgi(`M${X},${Y0-r*5}L${X},${Y0-r}`,1.3,'#ffffff90');boya(P2(`M${X},${Y0-r*2}Q${X+r*1.5},${Y0} ${X},${Y0+r}Q${X-r*1.5},${Y0} ${X},${Y0-r*2}Z`),'#dcebf4',{g:0,w:1.2});g.restore()}
}
