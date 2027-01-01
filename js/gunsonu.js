/* ============ GÜN SONU: dükkânın kara tahtası ============ */
const BAL=[0,0,0,0];
function gunuKapat(){
  const o=G.ozet;G.para+=o.bahsis;if(o.bahsis)say('kazanc',o.bahsis);
  olayKapat();faturaKes(o);say('gun');if(!o.kayip&&o.sat>2)say('kusursuz');
  G.gun++;G.cift=null;G.ekran='ozet';G.ozetSn=G.sn;G.par=[];
  const h=hediyeKalem();G.ozetKart=h||alinabilir().sort((a,b)=>(KALEM[b].acilis===G.gun)-(KALEM[a].acilis===G.gun))[0]||null;
  G.ozetHediye=!!h;sakla();Ses.ezgi('gunsonu',4.1);
}
// Yedi günde bir su ve elektrik. Para yetmezse kalanı cezasız olarak sonraki haftaya geçer.
const FT=AYAR.fatura,faturaTutar=()=>FT.su+FT.elektrik+G.borc;
function faturaKes(o){
  if(G.gun%FT.gun)return;
  const t=faturaTutar(),n=Math.min(t,Math.floor(G.para));G.para-=n;G.borc=t-n;o.fatura=n;
}
// Günden tek bir öneri
function gunIpucu(o){
  if(o.fatura!==undefined)return G.borc?Dl`Faturanın ${G.borc} ₺ kadarı gelecek haftaya kaldı.`:Dl`Su ve elektrik ödendi. Sıradaki ${G.gun-1+FT.gun}. gün.`;
  if(G.gun%FT.gun===0)return Dl`Yarın akşam su ve elektrik faturası var: ${faturaTutar()} ₺`;
  if(o.not)return o.not;
  if(o.yanik)return Dl('Yanan oldu. Gösterge kırmızıya varmadan çıkar.');
  if(o.kayip)return Dl('Kaçan müşteri var. Biri pişerken sıradakini hazırla.');
  if(o.az>1)return Dl('Bazıları az pişti. Gösterge altın rengine gelsin.');
  if(o.yanlis)return Dl('Özel siparişte malzemeyi istendiği kadar koy.');
  if(o.fazla>1)return Dl('Biraz fazla pişenler oldu. Daha erken çıkar.');
  if(!o.aski)return (o.bahsis>=SADAKA.bedel?Dl`Sadaka kutusuna dokunursan ${SADAKA.bedel} ₺ ile askıya ekmek asılır.`:Dl('Askıya bir ekmek asarsan mahallenin gönlü artar.'));
  return o.bahsis?Dl('Tertemiz bir gün. Eline sağlık usta!'):Dl('Hızlı verirsen kavanoza bahşiş düşer.');
}
function ozet(){
  const o=G.ozet,q=DY/2,t=az?9:G.sn-(G.ozetSn||0),kart=G.ozetKart,X=kart?256:296,w=626,M=X+w/2,B=sepetY(),gider=Math.round(o.gider);
  serBg('dukkan');cam();hediyeler(false);serBg('tezgah');kasaTutar();hediyeler(true);
  g.fillStyle='rgba(44,32,62,.56)';g.fillRect(-ex,-ey,W+2*ex,H+2*ey);
  // lambanın ışığı
  const l=g.createRadialGradient(M,60+q,30,M,200+q,620);l.addColorStop(0,'rgba(255,214,140,.5)');l.addColorStop(1,'rgba(255,190,110,0)');g.fillStyle=l;g.fillRect(-ex,-ey,W+2*ex,H+2*ey);
  kedi(222,B+64);bahsisKavanozu(312,B+64,o.bahsis,.95);
  const gel=(i,f)=>{const a=cl((t-.25-i*.16)*5);if(a<=0)return;g.save();g.globalAlpha=a;g.translate(0,(1-a)*10);f();g.restore()};
  g.save();g.translate(0,q);
  for(const x of [X+70,X+w-70]){cizgi(`M${x},${-ey-q-5}L${x},40`,7);cizgi(`M${x},${-ey-q-5}L${x},40`,3.4,'#d9b98c')}
  R(X+6,34,w,436,20,'rgba(30,18,30,.3)');boya(kutu(X,26,w,436,18),'#b27350',{d:8});
  const p=kutu(X+17,43,w-34,402,8);g.fillStyle='#3d5c5b';g.fill(p);g.save();g.clip(p);
  g.globalAlpha=.1;g.fillStyle=doku('#fff6e4');g.beginPath();g.ellipse(M-110,150,230,70,-.2,0,T);g.fill();g.beginPath();g.ellipse(M+130,350,210,60,.15,0,T);g.fill();g.restore();kontur(p,2.4);
  for(const x of [X+70,X+w-70])boya(elips(x,35,6,6),'#f6cf6a',{g:0,w:1.8});
  // tebeşir pervazı
  boya(kutu(X+w-150,437,104,11,3),'#8d5a40',{g:0,w:1.8});R(X+w-138,430,30,7,3,'#fff6e4');R(X+w-100,431,22,6,3,'#f6a48c');
  const TB='#fff4dc',soluk='#c9dcd5';
  Y(Dl`${G.gun-1}. gün bitti`,M,82,46,TB);cizgi(`M${M-150},110q75,7 150,0t150,0`,2.6,'#f6cf6a');
  [['somun',o.sat,Dl('Satılan')],['poset',o.aski,Dl('Askıya asılan')],['musteri',o.kayip,Dl('Kaçan müşteri')]].forEach(([ad,n,s],i)=>gel(i,()=>{
    const x=M+(i-1)*188;g.save();g.translate(x-34,160);boya(elips(0,0,35,35),'#fbe3bd',{g:0,w:2.2});g.clip(elips(0,0,34,34));ikon(ad,0,0,.82);g.restore();
    Y(n+'',x+32,161,46,ad==='musteri'&&n?'#f6a48c':TB);Y(s,x,213,22,soluk,'center',600)}));
  const sat=(i,y,s,v,c,b=27)=>gel(i,()=>{Y(s,X+62,y,b,b>30?TB:soluk,'left',b>30?800:600);Y(v,X+w-62,y,b+2,c,'right');if(b>30)return;g.setLineDash([2,9]);cizgi(`M${X+250},${y+6}L${X+w-190},${y+6}`,2,'#7f9f99');g.setLineDash([])});
  const fv=o.fatura!==undefined,ad=fv?29:36,y3=fv?246:250;
  sat(3,y3,Dl('Kazanç'),'+'+o.kazanc+' ₺',TB);sat(4,y3+ad,Dl('Bahşiş'),'+'+o.bahsis+' ₺','#b9ecd2');sat(5,y3+ad*2,Dl('Gider'),'-'+gider+' ₺','#f6a48c');if(fv)sat(6,y3+ad*3,Dl('Su, elektrik'),'-'+o.fatura+' ₺','#f6a48c');
  gel(6,()=>cizgi(`M${X+54},${fv?353:346}q130,4 260,0t258,1`,2.6,TB));
  const kal=o.kazanc+o.bahsis-gider-(o.fatura||0);sat(7,fv?378:373,Dl('Bugünden kalan'),(kal<0?'-':'')+Math.abs(kal)+' ₺','#ffe08a',34);
  gel(8,()=>ciftSatir(X,w,q)||sigdir(gunIpucu(o),M,411,22,w-80,soluk,'center',600));
  g.restore();
  BT.ana.splice(0,4,M-150,480+q,300,92);dugme(Dl('Yeni gün'));
  if(kart)gel(5,()=>yeniKart(kart,q));
  ciftSahne(M);ustDugmeler(1118,true);
}
// Günü gelen ürün ya da malzeme, tahtanın yanında kendi etiketiyle durur.
function yeniKart(t,q){
  const a=KALEM[t],x=914,w=326,y=100+q,h=372,X=x+w/2,acik=acikMi(t);
  kagit(x,y,w,h,22,'#fff3cf');kontur(kutu(x+9,y+9,w-18,h-18,15),1.7,'#e3bd84');
  Y(G.ozetHediye?Dl('Komşudan hediye!'):acik?Dl('Açıldı!'):AYAR.urun[t]?Dl('Yeni ürün!'):Dl('Yeni malzeme!'),X,y+44,31,'#c9584a');
  g.save();g.globalAlpha*=.6;g.fillStyle=doku('#f6cf6a');g.beginPath();g.arc(X,y+150,82,0,T);g.fill();g.restore();
  kalemCiz(t,X,y+150+Math.sin(G.sn*2)*4,1.5);if(EN_MI&&EN_TANIM[t]){sigdir(a.baslik,X,y+238,34,w-40,INK,'center');sigdir(EN_TANIM[t],X,y+264,20,w-40,'#8d6a5c','center',600)}else Y(a.baslik,X,y+256,36,INK);
  BAL.splice(0,4,x+38,y+284,w-76,66);
  if(acik){Y(Dl('Tezgâhta hazır'),X,y+314,27,'#4f8a72')}
  else if(G.para>=a.bedel)dgm(Dl`Aç: ${a.bedel} ₺`,...BAL,null,{b:30,...YESIL});
  else{Y(a.bedel+' ₺',X,y+300,30,'#9a5a30');Y(Dl('Biriktirince Defter\'den aç'),X,y+332,21,'#8d6a5c','center',600)}
}
