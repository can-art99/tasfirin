/* ============ HİKÂYE: babadan kalan fırın, bakkal abinin karşılaması, ilk günlerin esnaf desteği ============
   Bütün isimler ve konuşmalar burada. Oyun başka dile çevrilince yalnız METIN değişir. */
const METIN={
 ad:{bakkal:'Hüsnü Abi',kasap:'Kasap Rıza',manav:'Manav Nermin'},
 kare:[
  'Babam bu fırında kırk yıl ekmek pişirdi. Bütün mahalle sabah ekmeğini buradan alırdı.',
  'Babamdan bana bu not, bir de dükkânın anahtarı kaldı.',
  'Kepengi yıllar sonra ilk kez kaldırdım.',
  'Taş Fırın yeniden açılıyor. Hadi bakalım usta!'],
 not:['Evladım,','Bu fırın mahallenin sofrasıdır.','Ateşi sönmesin, kapısı kimseye kapanmasın.','Gerisini Hüsnü Abin anlatır.','— Baban'],
 gec:'Geç',devam:'Dokun',dokun:'Dokun, devam et',ac:'Dükkânı aç',bitir:'Bitir',izle:'Hikâyeyi izle',
 bakkal:[
  'Hoş geldin evladım! Kepengi açık görünce gözlerim doldu.',
  'Baban bu fırında kırk yıl ekmek pişirdi. Bütün çarşı onun ekmeğiyle büyüdü.',
  'Fırın arkada. Hamuru al, şekil ver, küreğe koy, fırına sür.',
  'Ateşi canlı tut, sönerse odun at. Pişince üstüne dokun, dükkâna gelsin.',
  'Siftah benden olsun. Bir ekmek ver bakalım!'],
 bakkalSag:'Eline sağlık! Babanın ekmeğinin tadı var.',
 tanis:{kasap:'Ben kasap Rıza, babanla otuz yıl komşuyduk. %s ver bakalım.',manav:'Ben manav Nermin, hayırlı olsun evladım. %s alayım.',bakkal:'Yine ben geldim evladım. %s ver bakalım.'},
 esnafSoz:['Babanın hatırına geldim. %s ver bakalım.','Çarşı senin fırınını konuşuyor. %s lütfen.','Kolay gelsin usta. %s alayım.','Dükkân yine kokmaya başladı. %s ver.'],
 esnafSag:['Üstü kalsın, babanın hakkı çoktur.','Eline sağlık, çarşıya da söyleyeceğim.','Babanın fırını yine yaşıyor.']
};
const ESNAF=['bakkal','kasap','manav'];
// İlk günler müşterilerin çoğu çarşı esnafıdır. Sonra arada bir uğrarlar.
const esnafOlasilik=()=>[.75,.55,.4][G.gun-1]??.08;

/* ---- esnaf müşteri ---- */
function esnafSec(kul){const l=ESNAF.filter(t=>!kul.includes(t)&&!(t==='bakkal'&&G.bakkal));return Math.random()<esnafOlasilik()&&l.length?pick(l):null}
function esnafHazirla(m){
 m.esnaf=1;m.sab*=1.4;m.kal=m.sab;m.tesekkur=pick(METIN.esnafSag);
 const ilk=!G.tanis.includes(m.tip),s=siparisYaz(m.s);m.istek=undefined;
 m.soz=(ilk?METIN.tanis[m.tip]:pick(METIN.esnafSoz)).replace('%s',s[0].toLocaleUpperCase('tr')+s.slice(1));
 if(ilk)G.tanis.push(m.tip);
}
// Hikâyeden sonraki ilk müşteri bakkal abidir. Konuşurken süre işlemez.
function bakkalGelsin(yer){
 G.bakkal=0;G.gel++;if(!G.tanis.includes('bakkal'))G.tanis.push('bakkal');
 const l=METIN.bakkal.slice();
 G.must.push({tip:'bakkal',yer,fakir:false,esnaf:1,s:['somun'],tanit:1,konusma:l.slice(1),soz:l[0],sab:150,kal:150,gir:0,cik:0,ruh:1,f:rnd(9),tesekkur:METIN.bakkalSag});Ses.cal('kapi');
}
const konusan=()=>G.must.find(m=>m.konusma&&!m.cik&&m.gir>=.87);
function konusmaIlerle(m){
 m.soz=m.konusma.shift();m.ruh=m.konusma.length?1:0;if(!m.konusma.length)m.konusma=null;Ses.cal('konusma');
}

/* ---- açılış hikâyesi ---- */
function hikayeBasla(don){HKGEC.splice(0,4,1108,14,150,58);G.hk={i:0,t0:G.sn,don};G.ekran='hikaye';G.par=[];dugmeYerlestir()}
const HKGEC=[1108,14,150,58];
function hikayeDokun(p){
 const k=G.hk;Ses.basla();Ses.cal('tikla');
 if(ic(p,...HKGEC)||k.i>=METIN.kare.length-1)return hikayeBitti();
 // Kepenk kalkarken dokunmak animasyonu bitirir.
 if(k.i===2&&G.sn-k.t0<2.6){k.t0=G.sn-2.6;return}
 k.i++;k.t0=G.sn;if(k.i===2)Ses.cal('kepenk');
}
function hikayeBitti(){
 const don=G.hk.don;G.hk=null;
 if(!G.hikaye){G.hikaye=1;G.bakkal=1;sakla()}
 G.ekran=don==='yeni'?'giris':don;dugmeYerlestir();
 if(don==='yeni'){panelKapandi=-1e9;dukkanAc(false)}
}
function kepenk(x0,x1,y0,y1,a){
 // a: 0 kapalı, 1 tamamen yukarıda
 const h=(y1-y0)*(1-a);if(h<2)return;g.save();g.beginPath();g.rect(x0-6,y0,x1-x0+12,h+12);g.clip();
 const y=y0+h-(y1-y0);g.fillStyle='#93a3a6';g.fillRect(x0,y,x1-x0,y1-y0);
 for(let q=y+6;q<y0+h;q+=13){R(x0,q,x1-x0,5,0,'#7d8d91');cizgi(`M${x0},${q+6}L${x1},${q+6}`,1.2,'#b8c4c3')}
 leke(x0+120,y0+h-60,90,40,'#b3714a',.28);leke(x1-140,y0+h-30,120,30,'#8f5a3c',.25);leke(x0+330,y0+30,140,26,'#6c7b7f',.25);
 boya(kutu(x0-4,y0+h-14,x1-x0+8,16,3),'#6f7f84',{g:0,w:2});
 if(a<.02){boya(kutu((x0+x1)/2-12,y0+h-6,24,22,4),'#e0b552',{g:0,w:2});kontur(P2(`M${(x0+x1)/2-7},${y0+h-6}l0,-8q7,-10 14,0l0,8`),2.4)}
 kontur(kutu(x0,y0,x1-x0,h,2),2.2);g.restore();
}
function hkToz(x0,x1,y,n,t,o){g.save();for(let i=0;i<n;i++){const s=i*97.3,x=x0+((s*7.1+t*(8+i%5*3))%(x1-x0)),yy=y+((s*3.7+t*(14+i%7*4))%220);g.globalAlpha=o*(.25+.35*Math.sin(s+t*2)**2);E(x,yy,1.6+i%3,1.6+i%3,'#fff3d6')}g.restore()}
function hikayeCiz(){
 const k=G.hk,t=G.sn-k.t0,son=k.i===METIN.kare.length-1;
 if(k.i===1){
  tahtalar(-ex,-ey,W+2*ex,H+2*ey,9,'#a8664a','#b9745a');g.fillStyle='rgba(40,20,20,.25)';g.fillRect(-ex,-ey,W+2*ex,H+2*ey);
  const a=cl(t*2.5);g.save();g.globalAlpha=a;g.translate(560,H/2-46+(1-a)*14);g.rotate(-.035);
  R(-340+6,-180+10,680,360,8,'rgba(30,15,20,.3)');boya(kutu(-340,-180,680,360,6),'#fdf3dc',{d:6,w:2});
  for(let q=-120;q<170;q+=44)cizgi(`M-300,${q+12}L300,${q+12}`,1,'#cfe0dc90');cizgi('M-290,-180L-290,180',1.4,'#efb3a280');
  METIN.not.forEach((s,i)=>{const sg=i===METIN.not.length-1;Y(s,sg?290:-272,-128+i*48+(sg?16:0),i?28:32,'#3d4f7a',sg?'right':'left',600)});
  g.restore();
  // anahtar
  g.save();g.globalAlpha=a;g.translate(1060,H/2+90);g.rotate(-.5);boya(elips(0,0,34,34),'#e0b552',{d:5,w:2.2});E(0,0,13,13,'#a8664a');kontur(elips(0,0,13,13),2);boya(kutu(28,-9,120,18,4),'#e0b552',{d:4,w:2.2});boya(kutu(116,9,12,22,2),'#e0b552',{g:0,w:2});boya(kutu(96,9,10,16,2),'#e0b552',{g:0,w:2});cizgi('M-30,-30C-60,-70 -40,-110 -10,-120',3,'#c9584a');g.restore();
 }else{
  serBg('sokak');genis(()=>{const y0=yerS(),cy=y0-186,by=y0-372;masaDis();
  const ac=k.i===3?1:k.i===2?(az?1:cl(t/2.6)*cl(t/2.6)*(3-2*cl(t/2.6))):0;
  if(ac>.7){g.save();g.globalAlpha=cl((ac-.7)/.3);g.beginPath();g.ellipse(704,cy+144,46,66,0,Math.PI,T);g.clip();alevler(704,cy+143,66,48,3);g.restore()}
  kepenk(140,782,cy+2,y0,ac);
  g.fillStyle=`rgba(46,34,66,${.5-.36*ac})`;g.fillRect(-ex,-ey,W+2*ex,H+2*ey);
  // tabelanın tozu kepenkle kalkar
  if(ac<1){g.save();g.globalAlpha=.5*(1-ac);g.fillStyle=doku('#c9b8a8');g.fillRect(150,by-66,610,192);g.globalAlpha=.6*(1-ac);cizgi('M150,'+(by+4)+'q30,10 46,-30M150,'+(by+24)+'q40,4 60,-38M200,'+(by-10)+'l-6,40',1,'#e8e0d8');g.restore()}
  if(k.i===2)hkToz(140,782,cy-40+ac*60,26,G.sn,1-ac*.6);
  if(k.i===3){kedi(800,y0+34,.62);g.save();g.globalAlpha=.35+.15*Math.sin(G.sn*3);E(454,by+60,330,110,'#ffe3a0');g.restore()}});
 }
 // yazı kartı
 const a=cl(t*2.2),w=860,x=W/2-w/2,y=H-140;g.save();g.globalAlpha=a;kagit(x,y,w,104,18,'#fff6e4');
 const l=sar(METIN.kare[k.i],28,w-90);l.forEach((s,i)=>Y(s,W/2,y+52+(i-(l.length-1)/2)*34,28,INK,'center',600));
 if(t>1.2&&!son){g.globalAlpha=a*(.55+.45*Math.sin(G.sn*4));Y(METIN.dokun+' ▸',x+w-24,y+122,22,'#fff6e4','right',700)}g.restore();
 // geç / son düğme
 const[gx,gy,gw,gh]=HKGEC;
 if(son){const[bx,bw]=[W-390,340],by2=y-150;HKGEC.splice(0,4,bx,by2,bw,86);dugmeCiz(bx,by2,bw,80);Y(k.don==='yeni'?METIN.ac:METIN.bitir,bx+bw/2,by2+38,38,'#fffaf0')}
 else{HKGEC.splice(0,4,1108,14,150,58);kagit(gx,gy,gw,gh,16,'#fff6e4');Y(METIN.gec+' ▸▸',gx+gw/2,gy+gh/2,26,INK)}
 // kare noktaları
 for(let i=0;i<METIN.kare.length;i++)boya(elips(W/2+(i-1.5)*26,H-20,i===k.i?7:5,i===k.i?7:5),i===k.i?'#f6cf6a':'#fff6e480',{g:0,w:1.6});
}
