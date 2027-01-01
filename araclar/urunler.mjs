// Mağazadaki gerçek paralı ürünleri js/magaza.js'ten okur, iPhone ve App Store için listeler: ios/urunler.json ve ios/Tests/TasFirin.storekit
// Çalıştır: node araclar/urunler.mjs
import fs from 'node:fs';
const js=fs.readFileSync(new URL('../js/magaza.js',import.meta.url),'utf8'),i=js.indexOf('const SATILIK=['),L=new Function('Dl',js.slice(i,js.indexOf('];',i)+2)+'return SATILIK')(s=>s);
const EK={kurek:'kürek',kasa:'kasa',sepet:'sepet',tema:'görünümü',kedi:'kedi'},AC={tema:'Dükkânın duvarı, tezgâhı ve örtüsü değişir',firin:'Fırının taşları ve kemeri değişir',kurek:'Fırın küreğinin görünümü değişir',kasa:'Tezgâhtaki yazarkasa değişir',sepet:'Ürünlerin durduğu sepetler değişir',sus:'Tezgâhın köşesine konan süs',kedi:'Kasanın yanında oturan dükkân kedisi',paket:'Dükkân, fırın ve tezgâh birlikte değişir'};
const kucuk=s=>s.charAt(0).toLocaleLowerCase('tr')+s.slice(1);
const urunler=L.map(u=>{const son=['tepsi','tabak'].includes(u.d)?'':EK[u.tur];
 return {kod:u.tur==='paket'?'paket.'+u.id.slice(2):u.tur+'.'+(u.d||u.id),tur:u.tur,ad:son&&!u.ad.toLocaleLowerCase('tr').includes(son)?u.ad+' '+son:u.ad,acik:u.hepsi?'Mağazadaki bütün görünümler bir arada':AC[u.tur],tl:u.fiyat}});
for(const u of urunler)if(u.ad.length>30||u.acik.length>45||!/^[a-z.]+$/.test(u.kod))throw new Error('Uygun değil: '+JSON.stringify(u));
if(new Set(urunler.map(u=>u.kod)).size!==urunler.length)throw new Error('Aynı kod iki kez');
// İngilizce ad ve açıklama elle yazılır, dosyadaki korunur.
const eski=Object.fromEntries(JSON.parse(fs.readFileSync(new URL('../ios/urunler.json',import.meta.url),'utf8')).map(u=>[u.kod,u]));
for(const u of urunler){u.ad_en=eski[u.kod]?.ad_en;u.acik_en=eski[u.kod]?.acik_en;if(!u.ad_en||!u.acik_en)console.log('İngilizcesi eksik:',u.kod)}
fs.writeFileSync(new URL('../ios/urunler.json',import.meta.url),'[\n'+urunler.map(u=>JSON.stringify(u)).join(',\n')+'\n]\n');
const sk={appPolicies:{eula:'',policies:[{locale:'en_US',policyText:'',policyURL:''}]},identifier:'54415346',nonRenewingSubscriptions:[],products:urunler.map((u,n)=>({displayPrice:u.tl.toFixed(2),familyShareable:false,internalID:(0x7A100000+n).toString(16).toUpperCase(),localizations:[{description:u.acik,displayName:u.ad,locale:'tr'}],productID:'com.canart99.tasfirin.'+u.kod,referenceName:u.ad,type:'NonConsumable'})),...{"settings":{"_failTransactionsEnabled":false,"_locale":"tr","_storefront":"TUR","_storeKitErrors":[]},"subscriptionGroups":[],"version":{"major":4,"minor":0}}};
fs.writeFileSync(new URL('../ios/Tests/TasFirin.storekit',import.meta.url),JSON.stringify(sk,null,2)+'\n');
console.log(urunler.length,'ürün');
