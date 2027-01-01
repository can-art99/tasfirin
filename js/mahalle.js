/* ============ MAHALLE: bahşiş, hediyeler, Evet/Hayır konuşmaları, veresiye ============ */
const KISI_AD={teyze:Dl('Teyze'),amca:Dl('Amca'),ogrenci:Dl('Öğrenci'),kurye:Dl('Kurye'),esnaf:Dl('Esnaf'),hemsire:Dl('Hemşire'),balikci:Dl('Balıkçı'),ogretmen:Dl('Öğretmen'),muzisyen:Dl('Müzisyen'),nine:Dl('Nine'),bakkal:Dl('Bakkal'),kasap:Dl('Kasap'),manav:Dl('Manav'),turist:Dl('Turist'),mudavim:Dl('Postacı'),dolmuscu:Dl('Dolmuşçu'),kararsiz:Dl('Kararsız'),aile:Dl('Aile'),emekli:Dl('Emekli Öğretmen')};

/* ---- sadaka kutusu: bahşişler burada birikir. Dokununca biriken paradan askıya bir ekmek asılır,
   dokunulmayan para gün sonunda dükkâna kalır. Gönlü elle asılan ekmekten az artırır. ---- */
const SADAKA={bedel:5,gonul:3};
const kutuTuttu=p=>{const[x,y]=KAV();return Math.abs(p.x-x)<54&&p.y>y-108&&p.y<y+8};
function sadakaVer(){
  const o=G.ozet,[x,y]=KAV(),olmaz=s=>{yaz(s,x,y-128,'#ffe08a');Ses.cal('olmadi')};
  if(G.aski.length>=askiYeri())return olmaz(Dl('Askı dolu'));
  if(o.bahsis<SADAKA.bedel)return olmaz(Dl`Kutuda ${SADAKA.bedel} ₺ birikmeli`);
  o.bahsis-=SADAKA.bedel;G.sadaka++;G.kavSalla=.4;
  const i=G.aski.length;G.aski.push({...yeniHamur('somun'),p:1,b:1.05,ciz:ORN.somun.ciz});
  if(!az)ucan.push({aski:1,x,y:y-120,X:askiNokta(i)[0]+askiX(),Y:askiNokta(i)[1]+askiY(),t0:G.sn});
  o.aski++;say('aski');gonul(SADAKA.gonul);yaz(Dl`+${SADAKA.gonul} gönül`,1160+askiX(),110+askiY(),'#ffd977');yaz('-'+SADAKA.bedel+' ₺',x,y-128,'#c9f0dc');Ses.cal('hazir');
}
// Kutuyu hiç kullanmayan oyuncuya yeterince para birikince bir kez anlatılır.
function sadakaIpucu(){
  if(!G.sadaka&&G.ozet.bahsis>=SADAKA.bedel&&G.aski.length<askiYeri()){
    const X=1160+askiX(),Y0=414+SY;kagit(X-104,Y0-27,208,54,13,'#ffe9a8');cizgi(`M${X-104},${Y0-6}L${X-118},${Y0+3}L${X-104},${Y0+10}`,2.2);
    Y(Dl('Kutuya dokun,'),X,Y0-11,20,INK);Y(Dl`${SADAKA.bedel} ₺ ile askıya ekmek`,X,Y0+12,19,INK,'center',600);
  }
}
const KAV=()=>[985,452+SY];
function bahsisBirak(m){
  const hiz=m.kal/m.sab;
  const pay=m.esnaf?.2:m.huy?huyBahsis(m):0;
  if(pay&&!m.veresiye&&m.kalite>=.6){const n=Math.max(3,Math.round(m.ucret*pay));G.ozet.bahsis+=n;yaz(Dl`+${n} ₺ bahşiş`,XM(m)+40,300+SY,'#c9f0dc');for(let i=0;i<3;i++)G.par.push({tur:'bozuk',x0:XM(m),y0:330+SY,x:XM(m),y:330+SY,t:-i*.16,o:1});return}
  if(m.fakir||m.veresiye||m.kalite<.8||hiz<.45)return;
  const n=Math.max(1,Math.round(m.ucret*(.08+.22*(hiz-.45)/.55)*(.6+G.gonul/100)*havaBahsis()));
  G.ozet.bahsis+=n;yaz(Dl`+${n} ₺ bahşiş`,XM(m)+40,300+SY,'#c9f0dc');
  for(let i=0;i<Math.min(4,n);i++)G.par.push({tur:'bozuk',x0:XM(m),y0:330+SY,x:XM(m),y:330+SY,t:-i*.16,o:1});
}
function bahsisKavanozu(x,y,n,o=1){
  g.save();g.translate(x,y+Math.sin((G.kavSalla||0)*30)*(G.kavSalla||0)*5);g.scale(o,o);olc=o;yerGolge(3,1,44,9);
  const p=P2('M-28,-88C-28,-78 -43,-76 -43,-60L-43,-12Q-43,0 -31,0L31,0Q43,0 43,-12L43,-60C43,-76 28,-78 28,-88Z');
  g.fillStyle='rgba(226,243,240,.82)';g.fill(p);g.save();g.clip(p);
  const k=Math.min(30,Math.ceil(n/2));for(let i=0;i<k;i++){const s=i/6|0,X=((i*37)%70)-35+(s%2?6:0),Y0=-6-s*10-((i*13)%5);boya(elips(X,Y0,11,6.5,((i*7)%5-2)*.12),i%4?'#f9d36b':'#e9b65a',{g:0,w:1.6})}
  g.globalAlpha=.55;R(-34,-66,8,50,4,'#fff');g.globalAlpha=1;g.restore();kontur(p,2.2,'#4d6f70');
  boya(kutu(-32,-97,64,12,5),'#c3dcd8',{g:0,w:2.1});boya(kutu(-33,-47,66,24,6),'#fff6e4',{g:0,w:1.8});Y(Dl('Sadaka'),0,-35,17.5,INK);
  boya(kutu(-23,-72,46,20,6),'#478e83',{g:0,w:1.7});sigdir(n+' ₺',0,-61.5,16,40,'#fffdf2','center');
  g.restore();olc=1;
}

/* ---- hediyeler: ihtiyaç sahibi bazen bir şey bırakır, dükkânda durur ---- */
const HEDIYE=[
  {id:'boncuk',ad:Dl('Nazar boncuğu'),soz:Dl('Nazar değmesin, bunu dükkânına as.')},
  {id:'foto',ad:Dl('Eski fotoğraf'),soz:Dl('Bu fırının eski hali. Sende dursun.'),kim:'dede'},
  {id:'resim',ad:Dl('Çocuk resmi'),soz:Dl('Senin fırınının resmini yaptım!'),kim:'cocuk'},
  {id:'saksi',ad:Dl('Fesleğen'),soz:Dl('Kendim yetiştirdim, tezgâhına koy.')},
  {id:'degirmen',ad:Dl('Kahve değirmeni'),soz:Dl('Babamdan kalmaydı. Artık senin.'),kim:'dede'},
  {id:'cezve',ad:Dl('Bakır cezve'),soz:Dl('Bununla kendine bir kahve yap.'),kim:'dede'}
];
function hediyeGetir(m){
  const l=HEDIYE.filter(h=>!G.hediye.includes(h.id)&&(!h.kim||h.kim===m.tip));G.hediyeBekle++;
  if(!l.length||Math.random()>.3&&G.hediyeBekle<3)return;
  const h=pick(l);G.hediye.push(h.id);G.hediyeBekle=0;m.soz=h.soz;m.yavas=1;bildir(Dl('Hediye geldi'),h.ad,h.id);Ses.cal('hediye');
}
function hediyeCiz(id,x,y,o=1){
  g.save();g.translate(x,y);g.scale(o,o);const e=olc;olc=o;
  if(id==='boncuk'){cizgi('M0,-44L0,-20',2.2,'#8a5a3c');boya(elips(0,0,21,21),'#3f78b8',{d:5,w:2.3});for(const [r,c] of [[14,'#fffaf0'],[9,'#8fc4dd'],[4.6,'#2f2833']])E(0,0,r,r,c);E(-8,-11,4,2.6,'#ffffffb0',-.7)}
  else if(id==='foto'){cizgi('M-14,-28L0,-42L14,-28',1.8,'#8a5a3c');boya(kutu(-36,-28,72,56,4),'#a8684a',{d:5,w:2.2});const p=kutu(-28,-20,56,40,2);g.fillStyle='#ead3ab';g.fill(p);g.save();g.clip(p);R(-20,-6,40,30,0,'#c9a478');R(-24,-12,48,9,0,'#a67a55');for(let i=0;i<4;i++)R(-24+i*12,-3,6,6,0,'#f3e3c4');R(-5,4,10,18,0,'#7d5a44');E(-13,9,5,6,'#8d6749');E(14,12,3,7,'#6b4c3c');E(14,4,3,3,'#8d6749');g.restore();kontur(p,1.6)}
  else if(id==='resim'){g.rotate(-.07);boya(kutu(-34,-28,68,54,2),'#fffdf7',{d:3,w:1.8});E(20,-16,7,7,'#f6cf6a');for(let i=0;i<6;i++){const a=i*T/6;cizgi(`M${20+Math.cos(a)*9},${-16+Math.sin(a)*9}L${20+Math.cos(a)*13},${-16+Math.sin(a)*13}`,1.8,'#eaa53f')}cizgi('M-26,16L-26,-6L-12,-18L2,-6L2,16Z',2.4,'#d9604e');cizgi('M-17,16Q-17,2 -12,2Q-7,2 -7,16',2.2,'#e88a3f');cizgi('M14,18L14,6M9,10L19,10M14,18L10,23M14,18L18,23',2,'#4d7fa8');kontur(elips(14,2,4,4),2,'#4d7fa8');cizgi('M-30,20Q0,16 30,21',2.2,'#7fae6a');R(-9,-34,18,10,1,'#f3d9a0c0')}
  else if(id==='saksi'){yerGolge(3,2,28,7);for(const [a,b,r,q] of [[-16,-44,-.7,0],[16,-44,.7,1],[-8,-56,-.3,1],[9,-57,.35,0],[0,-66,0,1],[-21,-34,-1.1,1],[21,-34,1.1,0],[0,-46,.1,0]])boya(elips(a,b,9,13,r),q?'#8fbf86':'#74a973',{g:0,w:1.8});boya(P2('M-20,-30L20,-30L15,0L-15,0Z'),'#d9805c',{d:5,w:2.2});boya(kutu(-23,-35,46,10,3),'#e6936d',{g:0,w:2.1})}
  else if(id==='degirmen'){yerGolge(3,2,24,6);boya(kutu(-15,-62,30,62,5),'#d9a441',{d:5,w:2.2});for(const y1 of [-46,-30,-14])cizgi(`M-15,${y1}q15,5 30,0`,1.6,'#946a22');boya(P2('M-15,-61Q0,-80 15,-61Z'),'#e9bd62',{g:0,w:2.1});cizgi('M0,-72L0,-82L30,-86',7);cizgi('M0,-72L0,-82L30,-86',3.4,'#c9ced0');boya(elips(31,-90,6,7),'#9a5f43',{g:0,w:1.9})}
  else if(id==='cezve'){yerGolge(0,2,26,6);cizgi('M18,-30L52,-44',10);cizgi('M18,-30L52,-44',5.6,'#8d5a40');boya(P2('M-19,-38C-13,-28 -24,-18 -24,-8Q-24,0 -14,0L14,0Q24,0 24,-8C24,-18 13,-28 19,-38Z'),'#d1764a',{d:5,w:2.2});boya(elips(0,-38,19,5.5),'#5b3527',{g:0,w:2});cizgi('M-17,-13q17,6 34,0',1.6,'#8f4a2c');E(-11,-22,3,7,'#ffffff70',.2)}
  g.restore();olc=e;
}
const HEDIYE_YER={boncuk:()=>[46,150+askiY()],foto:()=>[132,146+askiY()],resim:()=>[ADA.sol?132:88,240+askiY()],saksi:()=>[1084,sepetY()+50],degirmen:()=>[1160,sepetY()+54],cezve:()=>[1218,sepetY()+50]};
// Satın alınan masa süsü takılıysa o köşedeki hediyenin yerini alır. Hediye Defter'de durur, süs çıkınca geri gelir.
const susOrter=id=>{const n=(secili('sus')||[]).length;return n>1||n===1&&id!=='cezve'};
function hediyeler(tezgah){for(const id of G.hediye){if((HEDIYE_YER[id]()[1]>390+SY)!==tezgah)continue;if(tezgah&&susOrter(id))continue;hediyeCiz(id,...HEDIYE_YER[id](),id==='boncuk'?.95:1)}}

/* ---- nadir konuşmalar: günde en çok bir kez, her gün değil ---- */
const SORU_OLASILIK=.05;
function soruSor(m,tur){
  m.asil=m.soz;
  if(tur==='pazarlik'){
    const t=m.s[0];m.istek=undefined;m.s=Array(2+(Math.random()<.4)).fill(t);m.asil=sozSec(m,METIN_SOZ.coklu,siparisYaz(m.s));
    m.soz=sozSec(m,m.tip==='ogrenci'?METIN_SOZ.pazarlikOgrenci:METIN_SOZ.pazarlik,siparisYaz(m.s));
  }else m.soz=sozSec(m,METIN_SOZ.veresiye);
  m.soru=tur;G.ozet.soru=1;
}
function belkiSor(m){
  if(G.gun<2||m.fakir||m.tanit||G.ozet.soru||Math.random()>SORU_OLASILIK)return;
  soruSor(m,Math.random()<.5&&!G.veresiye.length?'veresiye':'pazarlik');
}
const gonul=n=>G.gonul=cl(G.gonul+n,0,100);
function cevapla(m,evet){
  const tur=m.soru;m.soru=null;Ses.cal('tikla');
  if(evet){if(tur==='veresiye'){m.veresiye=1;gonul(5)}else{m.indirim=.8;gonul(3)}m.soz=m.asil;yaz(tur==='veresiye'?Dl('Yarına yazıldı'):Dl('%20 indirim'),XM(m),250+SY,'#ffe08a');return}
  if(tur==='pazarlik'&&Math.random()<.5){m.soz=m.asil;yaz(Dl('Canın sağ olsun'),XM(m),250+SY);return}
  m.cik=.01;m.ruh=-1;m.soz=Dl('Peki, başka zaman uğrarım.');gonul(-2);siradaki();
}
const soruAlan=(m,i)=>[XM(m)-130+i*134,94+Math.round(SY*.72)+122,126,58];
function soruDugme(m){
  if(!m.soru||m.gir<.87||m.cik)return;
  [Dl('Evet'),Dl('Hayır')].forEach((s,i)=>{const [x,y,w,h]=soruAlan(m,i);boya(kutu(x,y+6,w,h-6,16),i?'#c9a88c':'#507f78',{g:0});boya(kutu(x,y,w,h-6,16),i?'#fff6e4':'#9bd4be',{d:5,i:.5});Y(s,x+w/2,y+h/2-3,27,INK)});
}
// Veresiye alan ertesi sabah öder, üstünü de bırakır.
function borclar(){
  for(const b of G.veresiye){G.para+=b.n;G.ozet.kazanc+=b.n;say('kazanc',b.n);bildir(Dl('Borç ödendi'),Dl`${KISI_AD[b.tip]} ${b.n} ₺ getirdi`,'para')}
  G.veresiye=[];
}
