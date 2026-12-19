/* ============ DÖNGÜ ============ */
function boyut(){const iw=innerWidth,ih=innerHeight;rot=ih>iw&&matchMedia('(pointer:coarse)').matches;const vw=rot?ih:iw,vh=rot?iw:ih;dpr=Math.min(3,devicePixelRatio||1);cv.width=iw*dpr;cv.height=ih*dpr;S=Math.min(vw/W,vh/H);ox=(vw-W*S)/2;oy=(vh-H*S)/2;ex=ox/S;ey=oy/S;yerlesim();arkalar();sonDugme='';ciz()}
function ciz(){g=g0;g.setTransform(dpr,0,0,dpr,0,0);if(rot){g.translate(innerWidth,0);g.rotate(Math.PI/2)}g.translate(ox,oy);g.scale(S,S);
 if(G.ekran==='giris')giris();else if(G.ekran==='ozet')ozet();else{g.save();if(!az&&G.kayma)g.translate(0,(G.gor==='firin'?1:-1)*G.kayma**2*60);G.gor==='firin'?sahneFirin():sahneDukkan();g.restore();ust();
  if(d&&d.ne==='mal')urun(d.u,d.x,d.y-10,d.kay==='tez'?1.5:1.1);
  for(const y of G.yazi){g.globalAlpha=cl(y.o*1.6);const yy=y.y-(1.7-y.o)*26;g.font='800 31px "Baloo 2",sans-serif';g.textAlign='center';g.textBaseline='middle';g.lineWidth=8;g.lineJoin='round';g.strokeStyle='#46292f';g.strokeText(y.s,y.x,yy+2);Y(y.s,y.x,yy,31,y.r);g.globalAlpha=1}}
 dugmeYerlestir();
}
let son=0;G.sn=0;G.adim=dt=>{G.sn+=dt;guncel(dt)};G.ciz=ciz;
function kare(t){if(!G.dur){const dt=Math.min(.05,(t-son)/1000||0);G.adim(dt);ciz()}son=t;requestAnimationFrame(kare)}
let bz;addEventListener('resize',()=>{clearTimeout(bz);bz=setTimeout(boyut,80)});
document.addEventListener('visibilitychange',()=>{
 d=null;
 if(document.hidden){try{Ses.ac?.suspend()?.catch(()=>{})}catch(_){}}
 else if(Ses.acik)Ses.devam();
});
boyut();
if(new URLSearchParams(window.location?.search).get('oyna')==='1')dukkanAc(false);
requestAnimationFrame(kare);
document.fonts?.load('800 30px "Baloo 2"','Fırınğş').then(arkalar).catch(()=>{});
