/* ============ DÖNGÜ ============ */
// iOS kenar payını bazen oyun açıldıktan sonra bildirir. Bu yüzden arada bir bakılır.
// Adanın hangi yanda olduğunu uygulama adaYani ile söyler (ios/TasFirin/TasFirin.swift).
let centikSon='';
function centik(){
 const p=getComputedStyle(document.getElementById('guvenli')),k=innerHeight>innerWidth?0:Math.max(parseFloat(p.paddingLeft)||0,parseFloat(p.paddingRight)||0);
 return [k,k&&window.adaYani==='sag'?'sag':'sol'];
}
function boyut(){const iw=innerWidth,ih=innerHeight;rot=ih>iw&&matchMedia('(pointer:coarse)').matches;const vw=rot?ih:iw,vh=rot?iw:ih;H=cl(Math.round(W*vh/vw),592,790);DY=H-592;FY=Math.round(DY*.5);SY=Math.round(DY*.62);dpr=Math.min(3,devicePixelRatio||1);cv.width=iw*dpr;cv.height=ih*dpr;S=Math.min(vw/W,vh/H);ox=(vw-W*S)/2;oy=(vh-H*S)/2;ex=ox/S;ey=oy/S;const c=centik(),[k,yan]=c;centikSon=c+'';ADA={sol:0,sag:0,boy:(k>54?64:108)/S};if(k)ADA[yan]=(k-7)/S-ex;yerlesim();arkalar();sonDugme='';ciz()}
function ciz(){g=g0;g.setTransform(dpr,0,0,dpr,0,0);if(rot){g.translate(innerWidth,0);g.rotate(Math.PI/2)}g.translate(ox,oy);g.scale(S,S);
 perdeBak();
 if(G.ekran==='yukleme')yukleme();else if(G.ekran==='giris')giris();else if(G.ekran==='ozet')ozet();else if(G.ekran==='hikaye')hikayeCiz();else if(G.ekran==='sohbet')sohbetCiz();else{g.save();if(!az&&G.kayma)g.translate(0,(G.gor==='firin'?1:-1)*G.kayma**2*60);G.gor==='firin'?sahneFirin():sahneDukkan();g.restore();ust();
  if(d&&d.ne==='mal'&&d.kay==='raf')urunSepeti(d.u,d.x,d.y-10,1.02,false);
  else if(d&&d.ne==='mal')urun(d.u,d.x,d.y-10,d.kay==='tez'?1.5:1.1*pisenOlcu(d.u));
  for(const y of G.yazi){g.globalAlpha=cl(y.o*1.6);const yy=y.y-(1.7-y.o)*26;g.font='800 31px "Baloo 2",sans-serif';g.textAlign='center';g.textBaseline='alphabetic';g.lineWidth=8;g.lineJoin='round';g.strokeStyle='#46292f';g.strokeText(y.s,y.x,yy+31*BUYUK);Y(y.s,y.x,yy,31,y.r);g.globalAlpha=1}}
 if(G.panel)panelCiz();
 bildirimCiz();perdeCiz();
 dugmeYerlestir();
}
let son=0,bak=0;G.sn=0;G.adim=dt=>{G.sn+=dt;guncel(dt)};G.ciz=ciz;
function kare(t){if(++bak%20===0&&centik()+''!==centikSon)boyut();if(!G.dur){const dt=Math.min(.05,(t-son)/1000||0);G.adim(dt);if(G.ekran==='yukleme')yukAdim(dt);ciz()}son=t;requestAnimationFrame(kare)}
let bz;addEventListener('resize',()=>{clearTimeout(bz);bz=setTimeout(boyut,80)});
addEventListener('pagehide',()=>{if(G.ekran!=='yukleme')sakla()});
document.addEventListener('visibilitychange',()=>{
 d=null;
 if(document.hidden){if(G.ekran==='oyun'&&!G.panel)panelAc('durdur');sakla();try{Ses.ac?.suspend()?.catch(()=>{})}catch(_){}}
 else if(Ses.acik)Ses.devam();
});
// Yükleme: önce yazı tipi, sonra her karede bir arka plan. Resim en az iki buçuk saniye görünür.
const ISLER=['sokak','firin','dukkan','tezgah'].map(n=>()=>{if(!bg[n])kat(n,KATLAR[n])}).concat(()=>TIP.concat('dede','cocuk',...ESNAF,...KONUK,...Object.keys(HUY)).forEach(kisiGovde));
const isSayisi=ISLER.length;let yuvaZaman=0;
function yukAdim(dt){
 YUK.t+=dt;yuvaZaman-=dt;
 if(ISLER.length&&yuvaZaman<=0&&YUK.t>.25){ISLER.shift()();yuvaZaman=.12}
 YUK.a=Math.min(YUK.a+dt*1.4,(isSayisi-ISLER.length)/isSayisi,YUK.t/2.5);
 if(YUK.a>=.999){G.ekran='giris';G.sn=0}
}
const yaziTipi=Promise.race([Promise.all(['600','800'].map(w=>document.fonts.load(w+' 30px "Baloo 2"','Fırınğş₺'))),new Promise(r=>setTimeout(r,2500))]).catch(()=>{});
yaziTipi.then(()=>{
 boyut();
 if(new URLSearchParams(window.location?.search).get('oyna')==='1'){G.hikaye=1;dukkanAc(false)}
 requestAnimationFrame(kare);
});
