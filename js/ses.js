/* ============ SES ============ */
// Kahvedekilerin sesi: hangi kayıt, ne kadar kalın (1'den küçük kalın).
const MIRIL_YER={kahve:1,dukkan:.3};
const MIRIL={teyze:[2,1.32],nine:[2,1.22],hemsire:[2,1.4],ogretmen:[1,1.36],ogrenci:[1,1.42],cocuk:[2,1.6],kurye:[1,1.08],muzisyen:[2,1.06],esnaf:[2,.88],mudavim:[1,.98],turist:[2,1.1],kararsiz:[2,1.3],aile:[1,1.3],ciftci:[1,.88],amca:[1,.94],bakkal:[2,.9],muhtar:[1,.86],balikci:[2,.98],kasap:[1,.82],manav:[2,1.04],emekli:[1,1.02],dolmuscu:[2,.86],dede:[1,.9]};
// Parça numarası ve boyu: 1 kısa, 2 orta, 3 uzun söz.
const MIRIL_BOY=[[0,1],[4,1],[1,1],[2,2],[6,2],[3,3],[7,3],[5,3]];
const Ses={ac:null,acik:true,buf:{},son:{},
 // Ses açılamasa da oyun ve dokunma olayları devam etmeli.
 devreDisi(hata){
  const eski=this.ac;this.ac=null;this.ates=null;this.m=null;this.acik=false;
  try{eski?.close?.()?.catch(()=>{})}catch(_){}
  console.warn('Ses devre dışı kaldı',hata);
 },
 devam(){
  const a=this.ac;
  if(!a||a.state==='running')return;
  try{a.resume()?.catch(()=>{});
   // iOS sesi ancak bir ses çalınınca açar: duyulmayan kısa bir ses çalınır.
   const b=a.createBuffer(1,1,22050),s=a.createBufferSource();s.buffer=b;s.connect(a.destination);s.start(0)}catch(hata){this.devreDisi(hata)}
 },
 basla(){
  if(this.tazele)this.yenile();
  if(!this.acik)return;
  if(this.ac){this.devam();return}
  try{this.kur()}catch(hata){this.devreDisi(hata)}
 },
 // iPhone uygulama arkadayken sesi keser, dönünce eski ses hattı çalışıyor görünüp susabilir. İlk dokunuşta hat baştan kurulur, yüklü sesler kalır.
 yenile(){
  this.tazele=false;const eski=this.ac;this.ac=null;this.m=this.mz=this.ates=this.sk=this.kv=this.mr=null;this.kvde=false;this.mzBek=0;this.son={};this.acik=true;
  try{eski?.close?.()?.catch(()=>{})}catch(_){}
 },
 kur(){
  const A=window.AudioContext||window.webkitAudioContext;if(!A)return;
  const a=this.ac=new A();this.devam();if(!this.ac)return;
  this.m=a.createGain();this.m.gain.value=.9*G.ses.efekt;this.mz=a.createGain();this.mz.gain.value=AYAR.muzikSesi*G.ses.muzik;
  const lp=a.createBiquadFilter();lp.type='lowpass';lp.frequency.value=4600;lp.Q.value=.3;
  const co=a.createDynamicsCompressor();this.m.connect(lp);this.mz.connect(lp);lp.connect(co);co.connect(a.destination);
  const n=a.sampleRate*1.1|0,ir=a.createBuffer(2,n,a.sampleRate);
  for(let c=0;c<2;c++){const d=ir.getChannelData(c);let y=0;for(let i=0;i<n;i++){y+=.22*((Math.random()*2-1)-y);d[i]=y*Math.pow(1-i/n,3.2)}}
  const cvr=a.createConvolver();cvr.buffer=ir;this.rv=a.createGain();this.rv.gain.value=.35;this.rv.connect(cvr);cvr.connect(this.m);
  const nb=this.nb=a.createBuffer(1,a.sampleRate*2,a.sampleRate),d=nb.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
  const f=this.atesK=a.createBufferSource();f.buffer=nb;f.loop=true;const fl=a.createBiquadFilter();fl.type='lowpass';fl.frequency.value=210;
  this.ates=a.createGain();this.ates.gain.value=0;f.connect(fl);fl.connect(this.ates);this.ates.connect(this.m);f.start();
  const hazir=(k,b)=>{if(this.ac!==a)return;this.buf[k]=b;if(k==='ates'||k==='muzik'||k==='sokak'||k==='kahve')this.dongu(k,b)};
  for(const k in SES_DOSYA)if(SES_DOSYA[k])if(this.buf[k])hazir(k,this.buf[k]);else fetch(SES_DOSYA[k]).then(r=>r.arrayBuffer()).then(b=>a.decodeAudioData(b)).then(b=>hazir(k,b)).catch(()=>console.warn('Ses yüklenemedi: '+k));
 },
 dongu(k,b){const s=this.ac.createBufferSource();s.buffer=b;s.loop=true;if(k==='ates'){try{this.atesK.stop()}catch(_){}this.atesCarp=SES_DUZEY.ates;s.connect(this.ates)}else if(k==='sokak'||k==='kahve'){const q=this[k==='kahve'?'kv':'sk']=this.ac.createGain();q.gain.value=0;s.connect(q);q.connect(this.m)}else s.connect(this.mz);s.start()},
 sokakSesi(v){if(this.sk)try{this.sk.gain.setTargetAtTime(v*SES_DUZEY.sokak,this.ac.currentTime,.4)}catch(_){}},
 // Kıraathanede müzik kısılır, yerine kahvenin sesi gelir.
 kahveSesi(v){
  if(!this.ac||!this.kv)return;const t=this.ac.currentTime;
  try{this.kv.gain.setTargetAtTime(v*SES_DUZEY.kahve,t,.5);if(this.kvde!==!!v){this.kvde=!!v;if(!v)this.sus();this.duzey(.4)}}catch(_){}},
 // Gün sonu ezgisi çalarken müzik susar, ezgi bitince yavaşça döner.
 ezgi(k,sn){this.cal(k);if(!this.ac||!this.buf[k]||!G.ses.efekt)return;this.mzBek=this.ac.currentTime+sn;this.duzey(.12)},
 ezgiBak(){if(this.mzBek&&this.ac&&this.ac.currentTime>this.mzBek){this.mzBek=0;this.duzey(.9)}},
 // Ekrana göre müzik düzeyi, geçişi yavaştır.
 muzikYeri(k){if(!this.mz||this.mzK===k)return;this.mzK=k;this.duzey(.7)},
 // Konuşan kişi sözü okunurken mırıldanır. Her kişinin sesi ve kalınlığı aynı kalır.
 miril(kisi,yan,uzun,kis=1){
  this.sus();if(!this.ac||!G.ses.efekt)return;
  const [no,hiz]=MIRIL[kisi]||[1,1],b=this.buf['miril'+no];if(!b)return;
  try{const a=this.ac,t=a.currentTime+.12,s=a.createBufferSource(),q=a.createGain(),l=MIRIL_BOY.filter(i=>uzun<22?i[1]<2:uzun<40?i[1]<3:1),[i]=pick(l);
   s.buffer=b;s.playbackRate.value=hiz*rnd(.98,1.02);q.gain.value=SES_DUZEY.miril*kis;s.connect(q);
   if(a.createStereoPanner){const p=a.createStereoPanner();p.pan.value=yan;q.connect(p);p.connect(this.m)}else q.connect(this.m);
   s.start(t,i*3.2,3.15);this.mr=[s,q]}catch(_){}},
 sus(){if(!this.mr)return;const [s,q]=this.mr;this.mr=null;try{q.gain.setTargetAtTime(0,this.ac.currentTime,.05);s.stop(this.ac.currentTime+.3)}catch(_){}},
 ton(f,dur,v,kay=1,gec=0){const a=this.ac,t=a.currentTime+gec,o=a.createOscillator(),q=a.createGain();o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(f*kay,t+dur);
  q.gain.setValueAtTime(0,t);q.gain.linearRampToValueAtTime(v,t+.012);q.gain.exponentialRampToValueAtTime(.0001,t+dur);o.connect(q);q.connect(this.m);q.connect(this.rv);o.start(t);o.stop(t+dur+.02)},
 gur(dur,frek,v,tip='lowpass',at=.03,gec=0){const a=this.ac,t=a.currentTime+gec,s=a.createBufferSource(),f=a.createBiquadFilter(),q=a.createGain();s.buffer=this.nb;f.type=tip;f.frequency.value=frek;f.Q.value=.6;
  q.gain.setValueAtTime(0,t);q.gain.linearRampToValueAtTime(v,t+at);q.gain.exponentialRampToValueAtTime(.0001,t+dur);s.connect(f);f.connect(q);q.connect(this.m);q.connect(this.rv);s.start(t,Math.random());s.stop(t+dur+.02)},
 atesSesi(v){
  if(!this.ac||!this.ates)return;
  try{this.ates.gain.setTargetAtTime(v*(this.atesCarp||1),this.ac.currentTime,.3)}catch(hata){this.devreDisi(hata)}
 },
 cal(k,ara=0){
  if(k!=='susam')Titre.cal(k); // serpme kendi titreşimini çağırır
  if(!this.ac||!this.acik||!G.ses.efekt)return;
  try{this.efekt(k,ara)}catch(hata){this.devreDisi(hata)}
 },
 efekt(k,ara){const t=this.ac.currentTime;if(ara&&t-(this.son[k]||-9)<ara)return;this.son[k]=t;
  if(this.buf[k]){const s=this.ac.createBufferSource(),q=this.ac.createGain();q.gain.value=SES_DUZEY[k]??1;s.buffer=this.buf[k];s.playbackRate.value=k==='susam'||k==='hamur'||k==='tahta'?rnd(.94,1.06):1;s.connect(q);q.connect(this.m);s.start();return}
  const r=rnd(.94,1.06),yedek=({tikla:()=>{this.ton(390*r,.11,.13,.72);this.gur(.06,700,.07,'lowpass',.006)},
    hamur:()=>{this.gur(.24,330*r,.3,'lowpass',.07);this.ton(120*r,.16,.06,.8)},
    cizik:()=>{this.gur(.17,2100*r,.06,'bandpass',.04);this.gur(.13,500,.1)},
    susam:()=>this.gur(.08,3300*r,.028,'bandpass',.02),
    tahta:()=>{this.ton(190*r,.13,.2,.62);this.gur(.08,620,.13,'lowpass',.005)},
    firca:()=>{this.gur(.2,900*r,.07,'lowpass',.07);this.gur(.12,2400*r,.014,'bandpass',.05)},
    kurek:()=>this.gur(.42,540,.16,'lowpass',.14),
    odun:()=>{for(let i=0;i<3;i++){this.ton(rnd(150,235),.13,.15,.66,i*.1);this.gur(.08,760,.12,'lowpass',.006,i*.1)}for(let i=0;i<5;i++)this.gur(.03,1900,.03,'bandpass',.003,.35+rnd(.6));this.gur(.8,900,.06,'lowpass',.25,.2)},
    hazir:()=>{this.ton(523,.7,.07);this.ton(784,.9,.05,1,.12)},
    para:()=>{[659,880,1046].forEach((f,i)=>{this.ton(f,.42,.075,1,i*.075);this.ton(f*2,.12,.014,1,i*.075)})},
    kapi:()=>{this.ton(698,.6,.045);this.ton(880,.8,.035,1,.14)},
    olmadi:()=>{this.ton(262,.24,.09,.86);this.ton(208,.34,.09,.88,.14)}})[k];if(yedek)yedek()},
 // Ayarlardaki ses düzeyi
 duzey(gec=.08){
  if(!this.m)return;const t=this.ac.currentTime;
  try{this.m.gain.setTargetAtTime(.9*G.ses.efekt,t,.05);this.mz.gain.setTargetAtTime(this.kvde||this.mzBek?0:AYAR.muzikSesi*G.ses.muzik*(this.mzK||1),t,gec)}catch(hata){this.devreDisi(hata)}
 }
};

// iPhone ses kilidini parmak kalkınca açar, basınca değil. İkisinde de denenir.
for(const o of['touchend','click','keydown'])addEventListener(o,()=>Ses.basla(),{capture:true,passive:true});
let gizliAn=0;
document.addEventListener('visibilitychange',()=>{if(document.hidden)gizliAn=Date.now();else{if(Ses.ac&&Date.now()-gizliAn>700)Ses.tazele=true;Ses.devam()}});
