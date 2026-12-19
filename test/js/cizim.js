/* ============ ÇİZİM: yardımcılar ============ */
const R=(x,y,w,h,r,c)=>{g.beginPath();g.roundRect(x,y,w,h,r);if(c){g.fillStyle=c;g.fill()}};
const E=(x,y,a,b,c,q=0)=>{g.beginPath();g.ellipse(x,y,Math.max(.1,a),Math.max(.1,b),q,0,T);if(c){g.fillStyle=c;g.fill()}};
const Y=(s,x,y,b,c,al='center',w=800)=>{g.font=w+' '+b+'px "Baloo 2",sans-serif';g.textAlign=al;g.textBaseline='middle';g.fillStyle=c;g.fillText(s,x,y+b*.06)};
function sar(s,b,gen){g.font='600 '+b+'px "Baloo 2",sans-serif';const o=[];let l='';for(const k of s.split(' ')){if(l&&g.measureText(l+' '+k).width>gen){o.push(l);l=k}else l=l?l+' '+k:k}o.push(l);return o}
const golge=(c,b,y)=>{g.shadowColor=c;g.shadowBlur=b*S*dpr;g.shadowOffsetY=y*S*dpr},gy=()=>{g.shadowColor='transparent';g.shadowBlur=0;g.shadowOffsetY=0};

/* ---- ürünler (birim: kürek üstü boy) ---- */
const KS=[[0,'#f4e6c8'],[.45,'#f1d9a6'],[.75,'#e9b565'],[1,'#d98a35'],[1.3,'#b8621f'],[1.6,'#6e3514'],[1.9,'#2c1b14']];
const KK=[[0,'#d9c295'],[.75,'#c98a3c'],[1,'#a85a1c'],[1.3,'#7e3b12'],[1.6,'#43200f'],[1.9,'#160e0b']];
const SS=[[0,'#f0deb8'],[.45,'#ecc98a'],[.75,'#d8924a'],[1,'#b9602a'],[1.3,'#8f4119'],[1.6,'#532511'],[1.9,'#241611']];
function somun(u){const a=lerp(40,58,u.p),b=lerp(37,27,u.p)*(1+.1*cl(u.b)),s=(u.salla||0)*3*Math.sin(G.sn*28),c=ramp(KS,u.b),k=ramp(KK,u.b);
 g.save();g.scale(1+s*.012,1-s*.012);
 E(0,b*.28,a*1.0,b*.92,k);
 const q=g.createRadialGradient(-a*.25,-b*.5,2,0,0,a*1.05);q.addColorStop(0,mix(c,'#fff6dd',.5));q.addColorStop(.45,c);q.addColorStop(1,mix(c,k,.65));
 g.beginPath();g.moveTo(-a,0);const e=lerp(.56,.98,u.p),f=lerp(.56,.5,u.p);g.bezierCurveTo(-a,-b*e,-a*f,-b*1.03,0,-b*1.03);g.bezierCurveTo(a*f,-b*1.03,a,-b*e,a,0);g.bezierCurveTo(a,b*e,a*f,b*1.03,0,b*1.03);g.bezierCurveTo(-a*f,b*1.03,-a,b*e,-a,0);g.fillStyle=q;g.fill();
 for(const z of u.ciz){const L=Math.hypot(z[2]-z[0],z[3]-z[1]),w=lerp(1.7,6.2,cl(u.b/.8));g.save();g.translate((z[0]+z[2])/2,(z[1]+z[3])/2);g.rotate(Math.atan2(z[3]-z[1],z[2]-z[0]));
  E(0,-.8,L/2+1.5,w+1.2,mix(k,c,.15));E(0,.5,L/2,w,mix(ramp([[0,'#cdb282'],[.5,'#f6e3b4'],[1,'#f0c67c'],[1.4,'#c17a35'],[1.8,'#2c1b14']],u.b),c,.1));g.restore()}
 if(u.b<.6){g.globalAlpha=.5*(1-u.b/.6);for(let i=0;i<9;i++)E(Math.sin(i*2.4+u.f)*a*.65,Math.cos(i*3.1+u.f)*b*.6,2.2,1.4,'#fffdf5');g.globalAlpha=1}
 g.globalAlpha=.4*cl(u.b);E(-a*.4,-b*.62,a*.28,b*.13,'#fff3cf',-.12);g.globalAlpha=1;g.restore()}
function simit(u){const c=ramp(SS,u.b),k=ramp(KK,u.b),R0=29.5,n=44,L=T*R0*lerp(.6,1,u.p),th=Math.max(.02,T*u.p),r=L/th,P=[];
 for(let i=0;i<=n;i++){const a=-th/2+th*i/n;P.push([Math.sin(a)*r,-Math.cos(a)*r+r])}
 const my=u.p>=1?R0:P.reduce((s,q)=>s+q[1],0)/(n+1);P.forEach(q=>q[1]-=my);
 const yol=(dy=0)=>{g.beginPath();P.forEach((q,i)=>i?g.lineTo(q[0],q[1]+dy):g.moveTo(q[0],q[1]+dy));if(u.p>=1)g.closePath()};
 g.lineCap=g.lineJoin='round';const w=lerp(17,20,cl(u.b*1.3))*lerp(1.15,1,u.p);
 yol(3);g.strokeStyle=mix(c,k,.85);g.lineWidth=w;g.stroke();yol();g.strokeStyle=c;g.lineWidth=w-1;g.stroke();yol(-2);g.strokeStyle=mix(c,'#ffe9bd',.38);g.lineWidth=w*.42;g.stroke();
 g.strokeStyle=mix(c,k,.6);g.lineWidth=1.7;for(let i=1;i<n;i+=2.75){const j=i|0,q=P[j],z=P[j+1],a=Math.atan2(z[1]-q[1],z[0]-q[0])+.75;g.beginPath();g.moveTo(q[0]-Math.cos(a)*w*.42,q[1]-Math.sin(a)*w*.42);g.quadraticCurveTo(q[0]+2,q[1]-1,q[0]+Math.cos(a)*w*.42,q[1]+Math.sin(a)*w*.42);g.stroke()}
 for(const s of u.sus)E(Math.cos(s.a)*s.r,Math.sin(s.a)*s.r-1,2.5,1.45,u.b>.5?mix(s.c,u.b>1.4?'#3a2114':'#e0a552',(u.b-.5)*.8):s.c,s.d)}
function urun(u,x,y,o=1,b=1,gl=true){g.save();g.translate(x,y);g.scale(o,o*b);if(gl){g.globalAlpha=.28;u.tip==='somun'?E(3,u.p<.5?22:15,lerp(40,56,u.p),22,'#2a1208'):u.p>=1&&(g.beginPath(),g.arc(3,8,29.5,0,T),g.strokeStyle='#2a1208',g.lineWidth=20,g.stroke());g.globalAlpha=1}
 u.tip==='somun'?somun(u):simit(u);g.restore()}
const ORN={somun:{tip:'somun',p:1,b:1.02,f:1,ciz:[[-30,12,-18,-13],[-5,14,7,-14],[20,12,32,-12]]},simit:{tip:'simit',p:1,b:1,kap:[],sus:[...Array(60)].map((_,i)=>({a:i*2.399,r:23+sr()*13,d:i,c:'#fbe9bd'}))}};
function kurekCiz(k){const p=kurekP(k);g.save();g.translate(p.x,p.y);const o=p.o,b=p.b;
 const ub=88*o*b;g.globalAlpha=.35;R(-70*o+6,-ub+12,140*o,ub*2,30,'#071a1d');g.globalAlpha=1;
 R(-15,ub-12,30,420,8,'#8a5527');R(-15,ub-12,11,420,6,'#b77a3f');
 g.save();g.scale(o,o*b);const q=g.createLinearGradient(-75,0,75,0);q.addColorStop(0,'#e2b577');q.addColorStop(.5,'#d3a063');q.addColorStop(1,'#b98248');
 g.beginPath();g.moveTo(-66,-88);g.quadraticCurveTo(0,-96,66,-88);g.quadraticCurveTo(76,-86,76,-72);g.lineTo(74,58);g.quadraticCurveTo(70,88,16,98);g.lineTo(-16,98);g.quadraticCurveTo(-70,88,-74,58);g.lineTo(-76,-72);g.quadraticCurveTo(-76,-86,-66,-88);g.fillStyle=q;g.fill();
 g.strokeStyle='rgba(120,70,30,.28)';g.lineWidth=2;for(const x of[-48,-20,12,44]){g.beginPath();g.moveTo(x,-86);g.bezierCurveTo(x+6,-30,x-7,20,x+3,82);g.stroke()}
 g.globalAlpha=.25;E(-20,-20,44,30,'#fff6df');E(26,30,30,26,'#fff6df');g.globalAlpha=1;
 R(-70,-90,140,6,3,'rgba(255,240,210,.55)');g.restore();
 for(const u of k.u)if(!(d&&d.ne==='mal'&&d.u===u))urun(u,0,u.ly*o*b,o,lerp(1,.8,k.t));g.restore()}

/* ---- kişiler ---- */
const KISI={teyze:{t:'#e9a98a',u:'#7a3b5e',s:'#d9992b'},amca:{t:'#d99a76',u:'#4d6b4a',s:'#6b6258'},ogrenci:{t:'#f0bd97',u:'#e2703a',s:'#3b2420'},kurye:{t:'#c98a5f',u:'#274c77',s:'#e8b22c'},esnaf:{t:'#dfa27c',u:'#b9c4b0',s:'#2d211d'},hemsire:{t:'#b97a52',u:'#3f9c95',s:'#24150f'},dede:{t:'#e3ad8b',u:'#6d5a4b',s:'#e9e4d8'},cocuk:{t:'#eab08a',u:'#5a86b0',s:'#5b3420'}};
function kisi(m){const k=KISI[m.tip],cz=m.tip==='cocuk',x=XM(m)+(1-m.gir)*-160+(m.cik>.45?(m.cik-.45)*900:0),yt=cz?62:0,n=G.sn+m.f,y=428+yt+Math.sin(n*1.7)*2.5+(m.cik>.45||m.gir<1?Math.abs(Math.sin(n*9))*-7:0),ks=mix(k.t,'#7a3420',.28),us=mix(k.u,'#1c1224',.32);
 g.save();g.globalAlpha=cl(m.gir*2)*cl((1.3-m.cik)*3);g.translate(x,y);if(cz)g.scale(.86,.86);
 // gövde
 g.beginPath();g.moveTo(-96,20);g.bezierCurveTo(-98,-60,-76,-84,-30,-92);g.lineTo(30,-92);g.bezierCurveTo(76,-84,98,-60,96,20);g.closePath();g.fillStyle=k.u;g.fill();
 g.save();g.clip();E(84,0,44,110,us);g.restore();
 if(m.tip==='ogrenci'){R(-62,-88,17,110,6,'#274c50');R(45,-88,17,110,6,'#1d3a3d')}
 if(m.tip==='esnaf'){g.beginPath();g.moveTo(-44,-86);g.lineTo(-52,20);g.lineTo(52,20);g.lineTo(44,-86);g.lineTo(30,-60);g.lineTo(-30,-60);g.fillStyle='#7c3427';g.fill()}
 if(m.tip==='hemsire'){g.beginPath();g.moveTo(-26,-92);g.lineTo(0,-56);g.lineTo(26,-92);g.fillStyle=k.t;g.fill();R(34,-40,30,34,4,'#eef6ee');R(46,-34,6,20,2,'#d6523c');R(39,-27,20,6,2,'#d6523c')}
 if(m.tip==='amca'||m.tip==='dede'){g.beginPath();g.moveTo(-28,-92);g.lineTo(0,-40);g.lineTo(28,-92);g.fillStyle='#efe3cb';g.fill();for(const i of[-24,-2])E(0,i,4,4,us)}
 if(m.tip==='kurye'){R(-90,-34,180,15,2,'#e8b22c');R(-90,-13,180,7,2,'#f3ead2')}
 if(m.tip==='cocuk')for(let i=0;i<3;i++)R(-96,-62+i*28,192,11,0,'rgba(255,245,220,.55)');
 R(-20,-118,40,42,16,ks);
 // baş
 if(m.tip==='teyze'){E(0,-158,60,66,'#b87a18');g.beginPath();g.moveTo(-44,-128);g.quadraticCurveTo(0,-70,44,-128);g.lineTo(58,-76);g.quadraticCurveTo(0,-40,-58,-76);g.fillStyle=k.s;g.fill()}
 if(m.tip==='ogrenci'){E(0,-214,24,22,k.s);E(0,-162,54,60,k.s)}
 if(m.tip==='hemsire')for(let i=0;i<13;i++){const a=Math.PI*.82+i/12*Math.PI*1.36;E(Math.cos(a)*50,-158+Math.sin(a)*50,21,21,k.s)}
 E(-46,-148,10,14,ks);E(46,-148,10,14,ks);
 g.beginPath();g.moveTo(-45,-168);g.bezierCurveTo(-46,-214,46,-214,45,-168);g.bezierCurveTo(48,-118,28,-98,0,-98);g.bezierCurveTo(-28,-98,-48,-118,-45,-168);g.fillStyle=k.t;g.fill();
 g.globalAlpha*=.4;E(-27,-133,11,8,'#e0604a');E(27,-133,11,8,'#e0604a');g.globalAlpha=cl(m.gir*2)*cl((1.3-m.cik)*3);
 // saç / başlık
 if(m.tip==='teyze'){g.beginPath();g.moveTo(-58,-140);g.bezierCurveTo(-72,-236,72,-236,58,-140);g.bezierCurveTo(48,-196,-48,-196,-58,-140);g.fillStyle=k.s;g.fill();for(const[a,b]of[[-34,-199],[0,-210],[34,-199],[-50,-172],[50,-172]]){E(a,b,6,6,'#b2382f');E(a,b,2.2,2.2,'#fff0c9')}}
 if(m.tip==='amca'){R(-50,-186,12,38,5,k.s);R(38,-186,12,38,5,k.s);g.beginPath();g.moveTo(-58,-180);g.bezierCurveTo(-62,-232,56,-236,60,-182);g.closePath();g.fillStyle='#5a4a3c';g.fill();g.beginPath();g.ellipse(-8,-180,58,11,-.04,0,T);g.fillStyle='#42352a';g.fill()}
 if(m.tip==='ogrenci'){g.beginPath();g.moveTo(-52,-150);g.bezierCurveTo(-60,-222,56,-226,52,-152);g.bezierCurveTo(40,-190,10,-192,-12,-194);g.bezierCurveTo(-30,-188,-44,-176,-52,-150);g.fillStyle=k.s;g.fill()}
 if(m.tip==='kurye'){g.beginPath();g.moveTo(-56,-160);g.bezierCurveTo(-64,-240,64,-240,56,-160);g.lineTo(44,-174);g.quadraticCurveTo(0,-186,-44,-174);g.closePath();g.fillStyle=k.s;g.fill();R(-9,-221,18,42,8,'#fff0c9')}
 if(m.tip==='hemsire'){for(const[a,b]of[[-30,-192],[-10,-201],[12,-201],[32,-191]])E(a,b,17,15,k.s)}
 if(m.tip==='dede'){g.beginPath();g.moveTo(-52,-172);g.bezierCurveTo(-54,-232,54,-232,52,-172);g.closePath();g.fillStyle='#8c3b35';g.fill();R(-55,-184,110,20,9,'#a5504a')}
 if(m.tip==='cocuk'){g.beginPath();g.moveTo(-49,-158);g.bezierCurveTo(-62,-226,62,-232,50,-160);g.lineTo(34,-184);g.lineTo(18,-176);g.lineTo(2,-186);g.lineTo(-16,-176);g.lineTo(-32,-184);g.closePath();g.fillStyle=k.s;g.fill()}
 // yüz
 const ks2=(n%4.2)<.13,uz=m.kal/m.sab<.35&&m.ruh<1||m.ruh<0,bo=m.tip==='dede'?'#cfc8b8':mix(k.s==='#d9992b'||k.s==='#e8b22c'?'#4a2c1c':k.s,'#24150f',.4);
 for(const s of[-1,1]){if(m.ruh>0||ks2){g.beginPath();g.arc(s*18,-150,6,Math.PI*1.1,Math.PI*1.9);g.strokeStyle='#2b1712';g.lineWidth=4;g.lineCap='round';g.stroke()}else{E(s*18,-152,5,6.5,'#2b1712');E(s*18+1.6,-154.5,1.7,2,'#fff')}
  g.beginPath();g.moveTo(s*28,-168+(uz?-1:1));g.lineTo(s*10,-169+(uz?6:-2));g.strokeStyle=bo;g.lineWidth=5;g.lineCap='round';g.stroke()}
 if(m.tip==='hemsire'){g.strokeStyle='#f1e6cc';g.lineWidth=3;for(const s of[-1,1]){g.beginPath();g.roundRect(s*18-14,-164,28,24,9);g.stroke()}}
 E(0,-139,m.tip==='amca'||m.tip==='dede'?11:7,m.tip==='amca'?10:7,ks);
 if(m.tip==='dede'){g.beginPath();g.moveTo(-44,-140);g.bezierCurveTo(-46,-74,46,-74,44,-140);g.bezierCurveTo(26,-122,-26,-122,-44,-140);g.fillStyle=k.s;g.fill()}
 if(m.tip==='esnaf'){g.beginPath();g.moveTo(-45,-150);g.bezierCurveTo(-46,-84,46,-84,45,-150);g.bezierCurveTo(28,-124,-28,-124,-45,-150);g.fillStyle=k.s;g.fill()}
 if(m.tip==='amca'){g.beginPath();g.moveTo(-28,-121);g.quadraticCurveTo(-14,-136,0,-128);g.quadraticCurveTo(14,-136,28,-121);g.quadraticCurveTo(10,-117,0,-121);g.quadraticCurveTo(-10,-117,-28,-121);g.fillStyle=k.s;g.fill()}
 g.beginPath();const my=m.tip==='amca'?-112:-117;uz?g.arc(0,my+7,8,Math.PI*1.2,Math.PI*1.8):g.arc(0,my-6,m.ruh>0?12:9,Math.PI*.15,Math.PI*.85);g.strokeStyle=m.tip==='dede'||m.tip==='esnaf'?'#8a3a2c':'#7a2e22';g.lineWidth=4;g.stroke();
 g.restore()}
function balon(m){if(m.gir<.8||m.cik>.95)return;const x=XM(m),l=sar(m.soz,25,236),h=l.length*29+(m.cik?22:62),w=268,y=92;
 g.save();golge('rgba(10,30,34,.35)',14,5);g.beginPath();g.roundRect(x-w/2,y,w,h,22);g.fillStyle='#fff8e6';g.fill();gy();
 g.beginPath();g.moveTo(x-12,y+h-2);g.lineTo(x+2,y+h+15);g.lineTo(x+18,y+h-2);g.fillStyle='#fff8e6';g.fill();
 l.forEach((s,i)=>Y(s,x,y+25+i*29,25,'#3a211a','center',600));
 if(!m.cik){m.s.forEach((t,i)=>urun(ORN[t],x-w/2+38+i*54,y+h-27,t==='somun'?.44:.46,1,false));const bx=x-w/2+38+m.s.length*54-12,bw=x+w/2-20-bx,o=m.kal/m.sab;R(bx,y+h-32,bw,12,6,'#e6d7b5');R(bx,y+h-32,Math.max(12,bw*o),12,6,o>.5?'#2f8f86':o>.25?'#e09a2d':'#cf4632')}
 g.restore()}
