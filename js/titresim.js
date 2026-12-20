/* Dokunuş titreşimi. Yalnız iPhone uygulamasında çalışır, Safari titreşime izin vermez.
   Her vuruş: [başlama sn, süre sn (0 tek tık), güç 0-1, keskinlik 0-1]. ara: iki titreşim arasındaki en az süre. */
const DESEN={
 tikla:{v:[[0,0,.45,.55]]},
 hamur:{v:[[0,.07,.42,.08]],ara:.15},                       // yumuşak, boğuk
 tahta:{v:[[0,0,.7,.25]]},
 susam:{v:[[0,.085,.4,.65]],ara:.135},                      // serptikçe kesik kesik uzar
 corek:{v:[[0,.085,.52,.4]],ara:.135},                      // susamdan biraz tok
 firca:{v:[[0,.1,.26,.05]],ara:.14},
 kesik:{v:[[0,.05,.45,.9]],ara:.06},                        // jilet hamurda ilerlerken
 cizik:{v:[[0,0,.75,.9]]},
 surme:{v:[[0,0,.3,.2]],ara:.04},                           // kürek kayarken küçük tıklar
 kurek:{v:[[0,0,.95,.3],[.05,.14,.5,.1]]},                  // göze bırakınca ya da alınca
 odun:{v:[[0,0,.9,.35],[.1,0,.6,.3],[.2,0,.4,.25]],uzak:1}, // dokunuştan biraz sonra ateşe düşer
 hazir:{v:[[0,0,.45,.5],[.1,0,.7,.6]]},
 para:{v:[[0,0,.4,.8],[.08,0,.5,.8],[.16,0,.6,.8]]},
 olmadi:{v:[[0,0,.6,.15],[.12,0,.6,.15]]}
};
const Titre={son:{},el:-9,
 var:()=>!!window.webkit?.messageHandlers?.titre,
 cal(k){
  const a=DESEN[k],h=window.webkit?.messageHandlers?.titre,t=performance.now()/1000;
  // Parmak değmeden olan şeyler (müşterinin gitmesi, ürünün pişmesi) titretmez.
  if(!a||!h||!G.ses.titre||!a.uzak&&t-this.el>.08||a.ara&&t-(this.son[k]??-9)<a.ara)return;
  this.son[k]=t;try{h.postMessage(a.v)}catch(_){}
 }};
for(const o of['pointerdown','pointermove','pointerup'])addEventListener(o,()=>{Titre.el=performance.now()/1000},true);
