/* ============ DURUM ============ */
const G=window.oyun={ekran:'yukleme',gor:'firin',gun:1,para:60,gonul:50,t:0,raf:[],aski:[],must:[],goz:[[],[],[]],tez:null,kurek:{x:KX,t:0,u:[],kilit:false},yakit:62,isi:62,par:[],yazi:[],dok:[],ozet:null,surukle:null,sonraki:2,kayma:0,ders:0};
const yukle=d=>{if(d&&d.gun){G.gun=d.gun;G.para=d.para;G.gonul=d.gonul}};
try{yukle(JSON.parse(localStorage.getItem('tas-firin')))}catch(e){}
const kayit=()=>({gun:G.gun,para:G.para,gonul:G.gonul});
const sakla=()=>{try{localStorage.setItem('tas-firin',JSON.stringify(kayit()))}catch(e){}};
window.claude?.hot?.snapshot?.(kayit);window.claude?.hot?.ready?.(yukle);
function gunBasla(){BT.ses[0]=978;Object.assign(G,{ekran:'oyun',gor:'dukkan',t:0,raf:[],must:[],goz:[[],[],[]],tez:null,yakit:66,isi:62,par:[],yazi:[],dok:[],surukle:null,sonraki:.6,ozet:{sat:0,aski:0,kayip:0,yanik:0,kazanc:0,gider:0}});
 G.kurek={x:KX,t:0,u:[],kilit:false};G.gel=0}
const pisme=b=>b<.7?['Çiğ',.1]:b<.9?['Az pişmiş',.7]:b<=1.32?['Nar gibi',1]:b<=1.65?['Fazla pişmiş',.6]:['Yanık',.05];
const yaz=(s,x,y,r='#fff3d6')=>G.yazi.push({s,x,y,r,o:1.7});
function ode(n,x,y){G.para=Math.max(0,G.para-n);G.ozet.gider+=n;yaz('-'+n+' ₺',x,y,'#ffd2bd')}

/* ---- müşteri ---- */
const TIP=['teyze','amca','ogrenci','kurye','esnaf','hemsire'];
const SOZ=['Günaydın usta! %s alayım.','Kolay gelsin. %s lütfen.','Kokusu sokağa taşmış. %s ver hele.','Acelem var usta, %s!','Bizim eve %s, sıcağından.'];
function siparisYaz(s){const n={};s.forEach(k=>n[k]=(n[k]||0)+1);return Object.entries(n).map(([k,v])=>(v>1?v:'bir')+' '+AYAR.urun[k].ad).join(', ')}
function gelsin(){const yer=[0,1,2].find(i=>!G.must.some(m=>m.yer===i));if(yer===undefined)return;
 G.gel++;const fakir=G.gel%5===4,d=G.gun;let s;
 const secim=siparisSec(fakir),istek=secim.istek;s=secim.s;
 const kul=G.must.map(m=>m.tip),tip=fakir?pick(['dede','cocuk']):pick(TIP.filter(t=>!kul.includes(t)));
 const sab=Math.max(48,92-d*6)+s.length*10;
 const soz=fakir?(tip==='dede'?'Askıda ekmek var mı evladım?':'Abi, askıda ekmek var mı?'):
   istek?istek.ad+' '+AYAR.urun[s[0]].ad+' lütfen.':
   s.length>1?siparisYaz(s)+' lütfen.':pick(SOZ).replace('%s',siparisYaz(s));
 G.must.push({tip,yer,fakir,s,istek,soz:soz.replace(/(^|[.!?] )(\S)/g,(_,a,b)=>a+b.toLocaleUpperCase('tr')),sab,kal:sab,gir:0,cik:0,ruh:0,f:rnd(9)});Ses.cal('kapi')}
function ver(m,u){ // ürünü müşteriye ver
 const [ad,p]=pisme(u.b);
 if(p<.2){m.soz=u.b<.7?'Bunun içi hamur kalmış usta.':'Bu yanmış ama usta...';m.ruh=-1;Ses.cal('olmadi');return false}
 const i=m.s.indexOf(u.tip);if(i<0){m.soz='Ben bunu istememiştim ki.';Ses.cal('olmadi');return false}
 m.s.splice(i,1);const tercih=miktarPuani(m.istek,u),k=p*(.6+.4*u.el)*(.55+.45*tercih);
 if(m.fakir){G.gonul=cl(G.gonul+8,0,100);yaz('+8 gönül',XM(m),250+SY,'#ffd977');m.ucret=0}
 else{const u2=Math.round(AYAR.urun[u.tip].fiyat*(.35+.65*k)*(m.kal/m.sab>.6?1.15:1));m.ucret=(m.ucret||0)+u2;G.para+=u2;G.ozet.kazanc+=u2;G.ozet.sat++;yaz('+'+u2+' ₺',XM(m),250+SY,'#ffe08a');G.gonul=cl(G.gonul+(k>.85?1.5:k<.6?-2:0),0,100)}
 m.kalite=Math.min(m.kalite??1,k);Ses.cal('para');
 if(!m.s.length){m.cik=.01;m.ruh=tercih<.52?-1:1;m.soz=m.fakir?'Allah razı olsun, sağ ol.':tercih<.52?m.istek.ad+' istemiştim.':m.kalite>.85?'Nar gibi olmuş, eline sağlık!':m.kalite>.6?'Eline sağlık usta.':'Eh, idare eder...'}
 else m.soz=siparisYaz(m.s)+' kaldı.';
 return true}
const XM=m=>[330,610,890][m.yer];

/* ============ GİRDİ ============ */
function yerel(e){
 const r=cv.getBoundingClientRect?.();
 let x=e.clientX,y=e.clientY;
 if(r&&r.width&&r.height){x=(x-r.left)*innerWidth/r.width;y=(y-r.top)*innerHeight/r.height}
 if(rot)[x,y]=[y,innerWidth-x];return{x:(x-ox)/S,y:(y-oy)/S}}
const ic=(p,x,y,w,h)=>p.x>x&&p.x<x+w&&p.y>y&&p.y<y+h;
const BT={gec:[1056,7,210,68],ses:[978,8,66,66],ana:[70,392,300,92]};
const rafX=i=>RAF.x+RAF.w*(.21+.29*(i%3)),sepetX=i=>292+i*80,sepetY=()=>500+SY+(DY-SY)*.45,askiY=()=>SY*.6;
const kurekP=k=>{const t=k.t,e=t*t*(3-2*t);return{x:k.x,y:lerp(455+FY+(DY-FY)*.35,292+FY,e),o:lerp(1,.8,e),b:lerp(1,.62,e)}};
function dizili(u){let top=u.reduce((a,i)=>a+AYAR.urun[i.tip].boy,0),y=-top/2;u.forEach(i=>{const b=AYAR.urun[i.tip].boy;i.hy=y+b/2;y+=b;if(i.ly===undefined)i.ly=i.hy})}
const sigar=(u,y)=>u.reduce((a,i)=>a+AYAR.urun[i.tip].boy,0)+AYAR.urun[y.tip].boy<=172;
function kuregeKoy(u){const k=G.kurek;if(!sigar(k.u,u)){yaz('Kürek doldu',k.x,390+FY);Ses.cal('olmadi');return false}u.ly=undefined;k.u.push(u);dizili(k.u);Ses.cal('tahta');return true}
function rafaKoy(u){if(G.raf.length>=9){yaz('Sepet doldu',RAF.x+RAF.w/2,RAF.y+60);Ses.cal('olmadi');return false}
 const [ad,p]=pisme(u.b);if(u.b>1.65)G.ozet.yanik++;G.raf.push(u);Ses.cal('tahta');yaz(ad,RAF.x+RAF.w/2,RAF.y+64,p===1?'#ffe08a':'#fff3d6');return true}
let d=null; // etkin sürükleme
// Menüdeki gerçek düğme çizilen düğmeyle aynı yerde. Tek dokunuş bir gün açar.
const menude=()=>G.ekran==='giris'||G.ekran==='ozet';
const gunDugme=document.querySelector?.('#gun-ac');
let sonDugme='';
function dugmeYerlestir(){
 if(!gunDugme)return;
 const aktif=menude();
 if(!aktif){gunDugme.hidden=true;sonDugme='';return}
 const [x,y,w,h]=BT.ana,X=ox+x*S,Y0=oy+y*S;
 const imza=[G.ekran,X,Y0,S,rot,innerWidth].join('/');
 if(sonDugme===imza)return;
 sonDugme=imza;
 Object.assign(gunDugme.style,{
  width:(w*S)+'px',height:(h*S)+'px',
  transform:rot?'translate('+(innerWidth-Y0)+'px,'+X+'px) rotate(90deg)':'translate('+X+'px,'+Y0+'px)'
 });
 gunDugme.setAttribute('aria-label',G.ekran==='giris'?'Dükkânı aç':'Yeni gün');
 gunDugme.hidden=false;
}
function dukkanAc(sesli=true){
 if(G.ekran==='oyun')return;
 d=null;
 gunBasla();
 dugmeYerlestir();
 // Tarayıcı ses izni istemeden önce ilk oyun karesini hazırla.
 ciz();
 if(sesli){Ses.basla();Ses.cal('tikla')}
}
gunDugme?.addEventListener('click',()=>dukkanAc());
cv.addEventListener('click',e=>{
 if(menude()&&ic(yerel(e),...BT.ana))dukkanAc();
});
cv.addEventListener('lostpointercapture',e=>{if(d?.id===e.pointerId)d=null});
addEventListener('blur',()=>{d=null});
cv.addEventListener('pointerdown',e=>{
 const p=yerel(e);
 if(ic(p,...BT.ses)){Ses.sus();Ses.cal('tikla');return}
 if(G.ekran!=='oyun'){if(menude()&&ic(p,...BT.ana))dukkanAc();return}
 if(d)return;
 try{cv.setPointerCapture(e.pointerId)}catch(_){}
 d={id:e.pointerId,bx:p.x,by:p.y,x:p.x,y:p.y,ne:null};
 Ses.basla();
 if(ic(p,...BT.gec)){G.gor=G.gor==='firin'?'dukkan':'firin';G.kayma=1;G.yazi=[];Ses.cal('tikla');return}
 if(G.gor==='dukkan'){
  for(let i=0;i<G.raf.length;i++)if(Math.hypot(p.x-sepetX(i),p.y-sepetY())<52){d.ne='mal';d.u=G.raf[i];d.kay='raf';d.i=i;Ses.cal('tikla');return}
  if(ic(p,1070,96+askiY(),200,320)&&G.aski.length){d.ne='mal';d.u=G.aski[G.aski.length-1];d.kay='aski';Ses.cal('tikla')}
  return}
 const k=G.kurek,kp=kurekP(k);
 const kasa=KASALAR.find(a=>kutuda(p,a));
 if(kasa){if(G.tez){yaz('Tezgâh dolu',TH.x,TH.y);Ses.cal('olmadi');return}
  d.ne='hamur';d.tip=kasa.tip;Ses.cal('hamur');return}
 if(islemeBasla(p,G.tez))return;
 if(ic(p,...COP))return;
 if(G.tez?.as==='cizik'&&kutuda(p,JILET)){d.ne='bicak';return}
 if(ic(p,...KOVA)){d.ne='komur';Ses.cal('tahta');return}
 if(k.t<.1)for(const u of k.u)if(Math.abs(p.x-kp.x)<72&&Math.abs(p.y-kp.y-u.ly)<AYAR.urun[u.tip].boy/2+2){d.ne='belki';d.u=u;return}
 if(Math.abs(p.x-kp.x)<105&&p.y>kp.y-100){d.ne='kurek';d.kx=k.x;d.kt=k.t;return}
 if(G.tez&&tahtada(p)){const u=G.tez;
  if(u.as==='serp'||u.as==='tirnak')return;
  if(u.as==='hazir'){d.ne='mal';d.u=u;d.kay='tez'}else d.ne=u.as;d.a=Math.atan2(p.y-TH.y,p.x-TH.x)}
});
cv.addEventListener('pointermove',e=>{if(!d||e.pointerId!==d.id)return;const p=yerel(e),dx=p.x-d.x,dy=p.y-d.y,m=Math.hypot(dx,dy),u=G.tez;
 if(d.ne==='bicak'&&u&&hamurKesiminde(p)){d.ne='cizik';d.bx=p.x;d.by=p.y}
 if(d.ne==='belki'){const X=p.x-d.bx,Y=p.y-d.by;if(Math.hypot(X,Y)>14){if(Y<0&&-Y>Math.abs(X)*.7){d.ne='kurek';d.kx=G.kurek.x;d.kt=0}else{d.ne='mal';d.kay='kurek'}}}
 if(d.ne==='kurek'){const k=G.kurek;k.t=cl(d.kt+(d.by-p.y)/170);k.x=cl(d.kx+(p.x-d.bx),880,1170);surus()}
 if(d.ne==='sekil'&&u){if(u.tip==='somun')u.p+=m/1150;else{const a=Math.atan2(p.y-TH.y,p.x-TH.x);let f=a-d.a;f=Math.atan2(Math.sin(f),Math.cos(f));if(Math.hypot(p.x-TH.x,p.y-TH.y)>25)u.p+=Math.min(.12,Math.abs(f)/(T*1.35));d.a=a}
  if(m>2)Ses.cal('hamur',.2);u.salla=cl((u.salla||0)+m/300);
  if(u.p>=1){u.p=1;u.as=u.tip==='somun'?'cizik':'serp';d.ne=null;Ses.cal('tahta');toz(TH.x,TH.y+20,14,'#fff6e0')}}
 if((d.ne==='serp'||d.ne==='tirnak')&&u)islemSur(d,u,p,m);
 d.x=p.x;d.y=p.y});
function birak(e){if(!d||e.pointerId!==d.id)return;const k=d,p=yerel(e),tik=Math.hypot(p.x-k.bx,p.y-k.by)<14;if(e.type==='pointercancel'){d=null;return}
 if(k.ne==='tirnak'&&G.tez)parmakSur(G.tez,p);
 d=null;
 if(k.ne==='tirnak'&&G.tez){iziBitir(G.tez,k);return}
 if(k.ne==='geri'&&G.tez&&ic(p,...GERI)){geriAl(G.tez);return}
 if(k.ne==='islem'&&G.tez&&ic(p,...ISLEM)){islemOnayla(G.tez);return}
 if(k.ne==='hamur'){if(tik||tahtada(p)){G.dok=[];G.tez=yeniHamur(k.tip);
{const a=KASALAR.find(q=>q.tip===k.tip);ode(AYAR.hamurBedeli,a.x+a.w/2,a.y+a.h*.7)};Ses.cal('hamur');toz(TH.x,TH.y+10,12,'#fff6e0')}}
 else if(k.ne==='komur'){if(tik||p.y<KOVA[1]||p.x<KOVA[0]-10){if(G.par.filter(q=>q.tur==='komur').length<3){ode(AYAR.komurBedeli,1188,420+DY);G.par.push({tur:'komur',x:tik?1188:p.x,y:tik?462+DY:p.y,t:0,x0:tik?1188:p.x,y0:tik?462+DY:p.y,o:1})}}}
 else if(k.ne==='cizik'&&G.tez){cizikAt(k.bx,k.by,p.x,p.y)}
 else if(k.ne==='belki'){if(k.u.b>=.7)tasi(k.u,'kurek',rafaKoy);else yaz('Küreği yukarı, fırına sür',G.kurek.x,400+FY)}
 else if(k.ne==='mal')malBirak(k,p,tik)}
cv.addEventListener('pointerup',birak);cv.addEventListener('pointercancel',birak);
cv.addEventListener('contextmenu',e=>e.preventDefault());
function tasi(u,kay,koy){if(!koy(u))return;if(kay==='kurek'){const a=G.kurek.u;a.splice(a.indexOf(u),1);dizili(a)}if(kay==='tez'){G.tez=null;G.dok=[]}}
function malBirak(k,p,tik){const u=k.u;
 if(G.gor==='firin'){
  if(k.kay==='aski')return;
  if(ic(p,...COP)&&!tik){if(k.kay==='kurek'){G.kurek.u.splice(G.kurek.u.indexOf(u),1);dizili(G.kurek.u)}else G.tez=null;Ses.cal('tahta');return}
  if(k.kay==='tez'){if(tik||p.x>760)tasi(u,'tez',kuregeKoy)}
  else if((p.x<790||kutuda(p,RAF))&&u.b>=.7)tasi(u,'kurek',rafaKoy);else if(p.x<790)yaz('Daha pişmemiş, fırına sür',G.kurek.x,400+FY);
  return}
 const al=()=>{if(k.kay==='raf')G.raf.splice(G.raf.indexOf(u),1);else G.aski.pop()};
 if(k.kay==='raf'&&ic(p,1060,80+askiY(),220,350)){const q=pisme(u.b)[1];if(u.tip!=='somun'||q<.5){yaz(u.tip!=='somun'?'Askıya ekmek asılır':'Bu askıya olmaz',1150,110+askiY());Ses.cal('olmadi');return}
  if(G.aski.length>=6){yaz('Askı dolu',1160,110+askiY());return}al();G.aski.push(u);G.ozet.aski++;G.gonul=cl(G.gonul+5,0,100);yaz('+5 gönül',1160,110+askiY(),'#ffd977');Ses.cal('hazir');return}
 const aday=G.must.filter(m=>!m.cik&&m.gir>=.8);
 let m=tik?aday.filter(m=>k.kay==='aski'?m.fakir:m.s.includes(u.tip)&&!m.fakir).sort((a,b)=>miktarPuani(b.istek,u)-miktarPuani(a.istek,u))[0]:aday.find(m=>Math.abs(p.x-XM(m))<135&&p.y<440+SY);
 if(!m)return;if(k.kay==='aski'&&!m.fakir){m.soz='Yok, o ihtiyacı olana kalsın.';return}
 if(ver(m,u))al()}
function hamurKesiminde(p){
 const [x,y]=hamurKoord(p);return (x/57)**2+(y/28)**2<1;
}
function cizikAt(x1,y1,x2,y2){const u=G.tez;if(u.as!=='cizik')return;let a=[(x1-TH.x)/TH.o,(y1-TH.y)/TH.o],b=[(x2-TH.x)/TH.o,(y2-TH.y)/TH.o];const N=40,iç=[];
 for(let i=0;i<=N;i++){const x=lerp(a[0],b[0],i/N),y=lerp(a[1],b[1],i/N);if((x/51)**2+(y/22)**2<1)iç.push([x,y])}
 if(iç.length<2)return;a=iç[0];b=iç[iç.length-1];if(Math.hypot(a[0]-b[0],a[1]-b[1])<13)return;
 u.ciz.push([...a,...b]);Ses.cal('cizik');toz(x2,y2,5,'#fff6e0');
 if(u.ciz.length>=3){const o=u.ciz.map(c=>(c[0]+c[2])/2).sort((m,n)=>m-n),ac=u.ciz.map(c=>{let q=Math.atan2(c[3]-c[1],c[2]-c[0]);return q<0?q+Math.PI:q});
  const ar=Math.abs((o[1]-o[0])-(o[2]-o[1]))/40,ay=(Math.max(...ac)-Math.min(...ac));u.el=cl(1.08-ar*.5-Math.min(ay,Math.PI-ay)*.45,.5,1);u.as='hazir';Ses.cal('tahta');yaz(u.el>.88?'Usta işi!':u.el>.7?'Güzel çizik':'Biraz yamuk oldu',TH.x,TH.ust+78,'#ffe08a')}}
function surus(){const k=G.kurek;if(k.t<.45)k.kilit=false;if(k.t<.93||k.kilit)return;k.kilit=true;
 let i=0;AYAR.goz.forEach((z,j)=>{if(Math.abs(z.x-k.x)<Math.abs(AYAR.goz[i].x-k.x))i=j});const z=G.goz[i];
 if(k.u.length&&z.length){yaz('Bu göz dolu',AYAR.goz[i].x,210+FY);Ses.cal('olmadi');return}
 if(k.u.length){G.goz[i]=k.u;k.u=[];Ses.cal('kurek');toz(AYAR.goz[i].x,320+FY,6,'#ffe9c0')}
 else if(z.length){k.u=z;G.goz[i]=[];Ses.cal('kurek');G.cikti=1}}
function toz(x,y,n,r){for(let i=0;i<(az?3:n);i++)G.par.push({tur:'toz',x:x+rnd(-70,70),y:y+rnd(-20,20),vx:rnd(-40,40),vy:rnd(-50,-10),b:rnd(3,9),o:1,r})}

/* ============ GÜNCELLE ============ */
function guncel(dt){
 G.kayma=Math.max(0,G.kayma-dt*5);
 G.yazi=G.yazi.filter(y=>(y.o-=dt)>0);
 for(const p of G.par){if(p.tur==='toz'){p.x+=p.vx*dt;p.y+=p.vy*dt;p.o-=dt*1.7}else if(p.tur==='susam'){p.vy+=900*dt;p.y+=p.vy*dt;if(p.y>=p.hy)p.o=0}
  else if(p.tur==='duman'){p.x+=p.vx*dt;p.y-=34*dt;p.b+=14*dt;p.o-=dt*.75}
  else if(p.tur==='komur'){p.t+=dt*1.9;const t=cl(p.t);p.x=lerp(p.x0,838,t);p.y=lerp(p.y0,306+FY,t)-Math.sin(t*Math.PI)*110;if(p.t>=1){p.o=0;G.yakit=cl(G.yakit+20,0,112);Ses.cal('komur');for(let i=0;i<8;i++)G.par.push({tur:'kiv',x:838,y:290+FY,vx:rnd(-40,90),vy:rnd(-150,-50),o:1})}}
  else if(p.tur==='kiv'){p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=120*dt;p.o-=dt*1.5}}
 G.par=G.par.filter(p=>p.o>0);
 Ses.atesSesi(G.ekran==='oyun'?(G.gor==='firin'?.2:.06)*cl(G.isi/80,.2,1):0);
 if(G.ekran!=='oyun')return;
 G.t+=dt;G.yakit=Math.max(8,G.yakit-dt*.95);G.isi+=(G.yakit-G.isi)*dt*.22;
 const hiz=G.isi<25?.15:lerp(.35,1.55,cl((G.isi-25)/75));
 G.goz.forEach((z,i)=>z.forEach(u=>{const o=u.b;u.b+=dt/AYAR.urun[u.tip].sure*hiz*AYAR.goz[i].k;
  if(o<.9&&u.b>=.9){Ses.cal('hazir',.5)}
  if(Math.random()<dt*(u.b>1.4?5:u.b>.9?1.6:.5))G.par.push({tur:'duman',x:AYAR.goz[i].x+rnd(-30,30),y:262,vx:rnd(-8,8),b:8,o:u.b>1.4?.75:.4,r:u.b>1.4?'#3a3230':'#fff1da'})}));
 const k=G.kurek;if(!(d&&d.ne==='kurek')){k.t=Math.max(0,k.t-dt*4.5);if(k.t<.6)k.x=lerp(k.x,KX,cl(dt*9));if(k.t<.45)k.kilit=false}
 k.u.forEach(u=>u.ly=lerp(u.ly,u.hy,cl(dt*14)));
 if(G.tez&&G.tez.salla)G.tez.salla=Math.max(0,G.tez.salla-dt*3);
 // müşteriler
 const kap=G.t>AYAR.gunSuresi;G.sonraki-=dt;
 if(!kap&&G.sonraki<=0&&G.must.length<(G.gun===1&&G.t<24?1:AYAR.maxMusteri)){gelsin();G.sonraki=G.gun===1?rnd(15,22):Math.max(8,18-G.gun*1.5)+rnd(5)}
 for(const m of G.must){m.gir=Math.min(1,m.gir+dt*1.6);if(m.cik){m.cik+=dt*.62;continue}
  const ilk=G.gun===1&&G.gel<3?.45:1;m.kal-=dt*ilk*(1.3-G.gonul/170);
  if(m.kal<=0){m.cik=.01;m.ruh=-1;m.soz=m.fakir?'Olsun, sağlık olsun.':'Geç kaldım, başka fırına bakayım.';G.ozet.kayip++;G.gonul=cl(G.gonul-5,0,100);Ses.cal('olmadi')}}
 G.must=G.must.filter(m=>m.cik<1.3);
 if(kap&&!G.must.length){d=null;G.ekran='ozet';G.gun++;G.par=[];sakla();Ses.cal('para')}
}
