/* Tuval, ölçek ve küçük yardımcılar */
const W=1280,T=Math.PI*2;
// H telefonun oranına göre 592 ile 790 arasında değişir. DY artan boy, FY fırının, SY dükkânın aşağı kayması.
// ADA telefonun çentiği ya da dinamik adası: en kenardan içeri girdiği yer, boy ortadan yukarı ve aşağı uzanışı.
// Arka plan altına uzanır, dokunulan şeyler yanına kayar.
let H=592,DY=0,FY=0,SY=0;
const cv=document.getElementById('c'),g0=cv.getContext('2d');
let g=g0,rot=false,S=1,ox=0,oy=0,ex=0,ey=0,ADA={sol:0,sag:0,boy:0},dpr=1,bg={};
const lerp=(a,b,t)=>a+(b-a)*t,cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),rnd=(a=1,b)=>b===undefined?Math.random()*a:a+Math.random()*(b-a),pick=a=>a[Math.random()*a.length|0];
const az=matchMedia('(prefers-reduced-motion:reduce)').matches;
let sd=7;const sr=()=>(sd=(sd*16807)%2147483647)/2147483647;
function mix(a,b,t){const p=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),x=p(a),y=p(b);return '#'+x.map((v,i)=>Math.round(lerp(v,y[i],cl(t))).toString(16).padStart(2,'0')).join('')}
function ramp(st,v){for(let i=1;i<st.length;i++)if(v<=st[i][0])return mix(st[i-1][1],st[i][1],(v-st[i-1][0])/(st[i][0]-st[i-1][0]));return st[st.length-1][1]}
