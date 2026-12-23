/* ============ RENK AYARI: canlılık ve sıcaklık ============
   Çizim dosyalarındaki renkler oyunun orijinal renkleridir ve değişmez. Tuvale giden her renk buradan geçer,
   aynı renk kalır ama daha canlı ve daha sıcak boyanır. Hepsine 0 verilirse orijinal görünüm geri gelir. */
// ten: yüzlerin payı. Tamı verilirse yüzler turuncuya kaçar.
const RENK={canli:.42,sicak:1,derin:.03,ten:.35};
const CANLI=(()=>{
 const f=v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4,t=v=>v<=.0031308?v*12.92:1.055*v**(1/2.4)-.055,k=Math.PI/180;
 // Rengi açıklık, doygunluk ve ton olarak ayırır (OKLCH). Böylece ton bozulmadan canlanır.
 const ayir=(r,g,b)=>{r=f(r);g=f(g);b=f(b);
  const l=Math.cbrt(.4122214708*r+.5363325363*g+.0514459929*b),m=Math.cbrt(.2119034982*r+.6806995451*g+.1073969566*b),s=Math.cbrt(.0883024619*r+.2817188376*g+.6299787005*b);
  return[.2104542553*l+.793617785*m-.0040720468*s,1.9779984951*l-2.428592205*m+.4505937099*s,.0259040371*l+.7827717662*m-.808675766*s]};
 const birles=(L,a,b)=>{const l=(L+.3963377774*a+.2158037573*b)**3,m=(L-.1055613458*a-.0638541728*b)**3,s=(L-.0894841775*a-1.291485548*b)**3;
  return[4.0767416621*l-3.3077115913*m+.2309699292*s,-1.2684380046*l+2.6097574011*m-.3413193965*s,-.0041960863*l-.7034186147*m+1.707614701*s]};
 // h etrafında g genişliğinde yumuşak tepe
 const tepe=(v,h,g)=>{const d=Math.abs(((v-h+540)%360)-180)/g;return d<1?(1-d*d)**2:0};
 const boya=(R,G,B,o)=>{
  let[L,a,b]=ayir(R/255,G/255,B/255),C=Math.hypot(a,b),h=(Math.atan2(b,a)/k+360)%360;
  const S=RENK.sicak*o,ac=Math.min(1,Math.max(0,(L-.25)/.3));
  // pembeye kaçan soluk ahşap ve tuğla kiremite yaklaşır, canlı kırmızı ve mercan olduğu gibi kalır; altın tonları bal rengine iner
  h+=S*(8*tepe(h,36,40)*Math.max(0,1-C/.15)*ac-3*tepe(h,74,26)-3*tepe(h,205,50));
  C*=1+RENK.canli*o*(1-Math.min(1,C/.3)*.75)*(.55+.45*ac);
  L-=RENK.derin*o*tepe(L*100,68,30)*Math.min(1,C/.08);
  a=C*Math.cos(h*k);b=C*Math.sin(h*k);
  // beyazlar ve griler hafif krem
  const n=S*(1-Math.min(1,C/.06));a+=.0015*n;b+=.009*n*Math.min(1,L);
  // ekranın gösteremeyeceği kadar canlıysa yalnız doygunluğu kısılır
  let q=birles(L,a,b);for(let i=0;i<12&&q.some(v=>v<-.0005||v>1.0005);i++){a*=.95;b*=.95;q=birles(L,a,b)}
  return q.map(v=>Math.round(t(Math.min(1,Math.max(0,v)))*255));
 };
 const B=new Map(),TEN=new Set(),iki=v=>v.toString(16).padStart(2,'0');
 const cevir=c=>{
  if(typeof c!=='string')return c;
  let y=B.get(c);if(y)return y;
  const h=/^#([\da-f]{2})([\da-f]{2})([\da-f]{2})([\da-f]{2})?$/i.exec(c)||/^#([\da-f])([\da-f])([\da-f])$/i.exec(c),r=h?null:/^rgba?\(\s*([\d.]+)[ ,]+([\d.]+)[ ,]+([\d.]+)(?:[ ,/]+([\d.]+))?\s*\)$/.exec(c);
  if(h)y='#'+boya(...h.slice(1,4).map(v=>parseInt(v.length<2?v+v:v,16)),TEN.has(c)?RENK.ten:1).map(iki).join('')+(h[4]||'');
  else if(r)y=`rgba(${boya(+r[1],+r[2],+r[3],1)},${r[4]??1})`;
  else y=c;
  if(B.size>6000)B.clear();B.set(c,y);return y;
 };
 cevir.ten=l=>{for(const c of l){TEN.add(c);B.delete(c)}};
 return cevir;
})();
for(const ad of['fillStyle','strokeStyle']){
 const P=CanvasRenderingContext2D.prototype,o=Object.getOwnPropertyDescriptor(P,ad);
 Object.defineProperty(P,ad,{configurable:true,enumerable:o.enumerable,get:o.get,set(c){o.set.call(this,CANLI(c))}});
}
{const P=CanvasGradient.prototype,o=P.addColorStop;P.addColorStop=function(x,c){return o.call(this,x,CANLI(c))}}
