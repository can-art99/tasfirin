/* ============ MÜŞTERİ SÖZLERİ: sipariş, teşekkür, şikâyet ============
   Bütün cümleler burada, oyun başka dile çevrilince yalnız METIN_SOZ değişir.
   %s yerine sipariş gelir ("bir ekmek", "2 simit, bir pide"). Ek almaz, cümle başındaysa büyük harfle yazılır.
   Cümle ne kadar kısaysa balonda o kadar büyük görünür. Sığmayan cümle kendiliğinden elenir. */
const METIN_SOZ={
 // Herkesin söyleyebileceği sözler. Dükkân sabah 6 ile 12 arası açık, sözler de sabaha göre.
 genel:['Günaydın usta! %s alayım.','Kolay gelsin. %s lütfen.','Kokusu sokağa taşmış. %s ver hele.','Acelem var usta, %s!','Bizim eve %s, sıcağından.',
  'Merhaba usta. %s alabilir miyim?','Hayırlı işler. %s rica edeyim.','Kahvaltıya %s lazım.','Canım çekti usta. %s ver.','Buradan geçiyordum. %s alayım.',
  'Yeni çıktı mı? %s lütfen.','Ne güzel kokuyor burası! %s alayım.','Burnum getirdi beni. %s ver usta.','Sıra bende mi? %s lütfen.','Bugün kendime %s ısmarlıyorum.',
  'Ayaküstü bir şey yiyeyim. %s ver.','Çay hazır, %s eksik.','Bir komşu övdü seni. %s lütfen.','Uyandım, doğru buraya geldim. %s!','Erkencisin usta. %s alayım.'],
 // Kim olduğuna göre
 kisi:{
  teyze:['Pazara gidiyorum evladım. %s alayım.','Çayı ocağa koydum. %s ver evladım.','Komşulara seni anlattım. %s lütfen.','Fileyi evde unuttum. %s alayım.','Kolay gelsin evladım. %s ver.','Bu koku beni çocukluğuma götürdü. %s!','Misafirim var evladım. %s lütfen.'],
  amca:['Gazetemi aldım, sıra sende. %s ver.','Sabah yürüyüşündeyim. %s alayım.','Eskiden de buradan alırdım. %s lütfen.','Kıraathanede bekliyorlar. %s ver evlat.','Tavlada yendim, keyfim yerinde. %s!','Ağır ağır geldim evlat. %s lütfen.','Radyo güzel gün dedi. %s ver evlat.'],
  ogrenci:['Derse yetişeceğim usta. %s lütfen.','Sınavım var, aç gidilmez. %s ver.','Kütüphaneye gidiyorum. %s alayım.','Gece ders çalıştım. %s lütfen usta.','Otobüsü kaçırmadan %s alayım.','Kantinden güzel burası. %s ver usta.','Matematik zor, bu kolay: %s!'],
  kurye:['Motor çalışıyor usta. %s ver.','İki paket arası uğradım. %s lütfen.','Bu sefer paket bana. %s alayım.','Kaskı çıkarmadan söyleyeyim: %s.','Beş dakika molam var. %s ver usta.','Yollar bugün dolu. %s alayım.','Adresi koku tarif etti. %s lütfen.'],
  esnaf:['Dükkânı açtım geldim. %s alayım.','Siftahı yaptım usta. %s ver.','Tezgâhı kurmadan uğradım. %s lütfen.','Bereketli olsun usta. %s alayım.','Çırakla paylaşacağız. %s ver.','Bozuk para da getirdim. %s lütfen.'],
  hemsire:['Nöbetten çıktım usta. %s lütfen.','Nöbete gidiyorum. %s alayım.','Serviste arkadaşlar bekliyor. %s ver.','Bütün gece ayaktaydım. %s lütfen.','Molam kısa usta. %s alayım.','Reçeteye yazdım: %s.','Hastaneye sıcak gitsin. %s lütfen.'],
  balikci:['Ağları topladık, acıktık. %s ver usta.','Deniz bugün çarşaf gibi. %s alayım.','Tekne iskelede bekliyor. %s ver.','Dörtten beri denizdeyim. %s lütfen.','Martılara kaptırmam. %s ver usta.','Balık yok ama iştah var. %s!','Lodos çıktı, erken döndük. %s alayım.'],
  ogretmen:['Zil çalmadan yetişeyim. %s lütfen.','Teneffüste yiyeceğim. %s alayım.','Gece yazılı okudum. %s lütfen.','Sınıfta fırınını anlattım. %s ver usta.','Öğretmenler odasına %s lütfen.','Bugünün konusu: %s.','Bu koku on üzerinden on. %s alayım.'],
  muzisyen:['Provaya gidiyorum. %s lütfen.','Akşama konser var usta. %s alayım.','Kürek sesi bile ritimli. %s ver.','Bu kokuya beste yapılır. %s lütfen.','Dün gece geç çaldık. %s alayım.','Aç karnına türkü olmaz. %s ver usta.','Notam eksik değil, %s eksik.'],
  nine:['Torunlar gelecek yavrum. %s ver.','Yavaş yavaş geldim yavrum. %s alayım.','Gözlüğü unuttum, sen seç. %s lütfen.','Babanı da tanırdım yavrum. %s ver.','Kolay gelsin yavrum. %s alayım.','Kedi de ben de acıktık. %s lütfen.','Erken kalkan yol alır yavrum. %s!'],
  emekli:['Otuz yıl öğretmenlik yaptım. %s ver evladım.','Gazetede üç yazım yanlışı buldum. %s lütfen.','Eski öğrencimi gördüm, acıktım. %s alayım.','Kıraathaneye geçiyorum. %s ver evladım.','Bugün ders yok, %s var.','Bulmacayı bitirdim, sıra %s.','Eskiden zil çalardı, şimdi karnım. %s!'],
  // Çarşı esnafı: ilk günlerin asıl müşterileri
  bakkal:['Babanın hatırına geldim. %s ver bakalım.','Dükkânı çırağa bıraktım. %s alayım.','Kokuya dayanamadım evladım. %s ver.','Çayı demledim, gerisi senden. %s lütfen.','Rafları dizdim, acıktım. %s ver evladım.','Müşteriler seni soruyor. %s alayım.','Baban da böyle erken açardı. %s lütfen.','Peynir bakkaldan, %s senden.','Nasıl gidiyor evladım? %s ver bakalım.','Terazim bile acıktı evladım. %s!'],
  kasap:['Tezgâhı hazırladım geldim. %s ver.','Bizim çıraklar acıktı. %s alayım.','Kokusu bizim dükkâna geldi. %s ver usta.','Babanla çok ekmek böldük. %s lütfen.','Bıçakları biledim, acıktım. %s alayım.','Dükkân kapısı açık kaldı. %s alayım hemen.','Eline kuvvet komşu. %s alayım.','Et benden, %s senden.','Kolay gelsin usta. %s ver bakalım.','Vitrini sildim, sıra karnımda. %s!'],
  manav:['Kasaları dizdim, acıktım. %s alayım.','Domatesler geldi, çok güzel. %s lütfen.','Halden yeni döndüm. %s ver evladım.','Sana iki mandalina ayırdım. %s lütfen.','Tezgâha komşu bakıyor. %s alayım.','Domates tamam, %s eksik.','Bugün taze nane geldi. %s ver evladım.','Limonlar parladı, sıra bende. %s!','Hayırlı sabahlar evladım. %s alayım.','Maydanoz benden, %s senden.']},
 carsi:['Çarşı senin fırınını konuşuyor. %s lütfen.','Fırın yine mis gibi kokuyor. %s ver.','Çarşıya neşe geldi. %s alayım.','Kepengi açık görmek güzel. %s lütfen.','İşler nasıl? %s ver bakalım.','Bereketli olsun. %s alayım.','Eski günlerdeki gibi. %s ver.','Çarşı uyanmadan geldim. %s lütfen.','Bütün çarşı kokuyla uyandı. %s!','Hayırlı işler olsun. %s alayım.'],
 // Birden çok ürün
 coklu:['%s lütfen.','%s alayım.','%s ver usta.','Bana %s.','Kalabalığız: %s.','%s, sıcak olsun.','Listem hazır: %s.','%s yeter bize.','Say usta: %s.','%s koyuver.','Evdekilere %s.','%s, paket olsun.'],
 // Özel istek: "bol susamlı simit"
 istek:['%s lütfen.','Benimki %s olsun.','Canım %s çekti.','Bana %s ver usta.','%s var mı usta?','Bugün %s istiyorum.','%s rica edeyim.','Şöyle güzel, %s olsun.','Rüyama girdi usta: %s!','%s alayım, unutma ha!','Her zamanki gibi %s.','Usta, bana özel %s.','Günaydın! %s alayım.','Kolay gelsin. %s ver usta.'],
 // Askıdan ekmek isteyenler
 aski:{
  dede:['Askıda ekmek var mı evladım?','Evladım, askıda ekmek kaldı mı?','Hayırlı sabahlar. Askıda ekmek var mı?','Askıdan bir ekmek alabilir miyim evladım?','Kolay gelsin evladım. Askı boş mu?'],
  cocuk:['Abi, askıda ekmek var mı?','Kolay gelsin! Askıda ekmek kaldı mı?','Annem sordu, askıda ekmek var mı?','Askıdan bir ekmek alabilir miyim?','Okula gidiyorum. Askıda ekmek var mı?']},
 askiSag:{
  dede:['Allah razı olsun, sağ ol.','Asana da pişirene de teşekkürler.','Eksik olma evladım.','Kesene bereket evladım.','Soframız şenlendi, sağ ol.'],
  cocuk:['Çok teşekkür ederim!','Yaşasın, sıcacık!','Kardeşim çok sevinecek!','Eve koşarak götüreceğim!','Büyüyünce ben de asacağım!']},
 // Teslimden sonra: çok iyi, iyi, zayıf
 iyi:['Nar gibi olmuş, eline sağlık!','Tam istediğim gibi, sağ ol!','Mis gibi kokuyor, sağ ol!','Eve varmadan biter bu!','Elin lezzetli usta!','Yarın yine buradayım!','Usta işi bu, belli!','Buna bayıldım usta!','Ucundan şimdi koparırım!','Sabahım güzelleşti, sağ ol!'],
 iyiKisi:{
  teyze:['Ellerine sağlık evladım!','Komşulara da söyleyeceğim!'],amca:['Eski günlerin tadı var evlat!','Aferin evlat, işi kapmışsın!'],
  ogrenci:['Sınıfa da söyleyeceğim!','Bununla sınav bile geçilir!'],kurye:['Benden sana beş yıldız!','Bunu kimseye teslim etmem!'],
  esnaf:['Bereketin bol olsun usta!','Çırak buna bayılacak!'],hemsire:['Yorgunluğum gitti, sağ ol!','Şifa gibi, eline sağlık!'],
  balikci:['Bugünün en iyi avı bu!','Martılar görmesin bunu!'],ogretmen:['Yıldızlı pekiyi!','Sınıfın birincisi sensin!'],
  muzisyen:['Alkışlar sana usta!','Kulağım çıtırtıda kaldı!'],nine:['Ellerin dert görmesin yavrum!','Berhudar ol yavrum!'],
  emekli:['Aferin, takdir belgesi senin!','Kırmızı kaleme gerek kalmadı!'],mudavim:['Bütün mahalleye anlatırım!','Bunu elden teslim aldım!'],dolmuscu:['Üstü kalsın kaptan, kaçtım!','Hah, bu iş böyle olur!','Yolcular kokudan inmeyecek!'],
  turist:['Çok güzel, çok!','Bir fotoğrafını çekeyim!'],kararsiz:['İyi ki bunu seçmişim. Galiba.','Oh, kararım doğruymuş!'],aile:['Bebek bile gülümsedi!','Evde bayram olacak!']},
 orta:['Eline sağlık usta.','Güzel, sağ ol usta.','Teşekkürler, kolay gelsin.','Fena değil, sağ ol.','Sağ ol usta, afiyetle yeriz.','Olmuş usta, teşekkürler.'],
 zayif:['Eh, idare eder...','Daha iyisini yaparsın usta.','Neyse, çayla gider...','Biraz aceleye gelmiş usta.','Bir dahakine daha iyi olur.'],
 // Çarşı esnafının teşekkürü, bahşişle birlikte
 esnafSag:['Üstü kalsın, babanın hakkı çoktur.','Eline sağlık, çarşıya da söyleyeceğim.','Babanın fırını yine yaşıyor.','Babana çekmişsin, belli.','Baban görse çok sevinirdi.','Mis gibi olmuş, üstü kalsın.','Çarşının yüzü güldü, sağ ol.','Bu lezzeti özlemişiz.'],
 // Evet/Hayır soruları (mahalle.js)
 pazarlik:['%s alırsam indirim yapar mısın?','%s alsam biraz iner misin usta?','Hepsini alıyorum: %s. İndirim var mı?'],
 pazarlikOgrenci:['Öğrenciyim usta, %s için indirim olur mu?','%s için öğrenci indirimi var mı?'],
 veresiye:['Cüzdanı evde unuttum. Yarın ödesem olur mu?','Param evde kalmış usta. Yarın getirsem olur mu?','Bunu deftere yazsan, yarın ödesem?','Üstümde para yok usta. Yarına yazar mısın?'],
 /* Huylu müşteriler (musteri.js). Tariflerde ürünün adı geçmez. */
 huy:{
  bilet:{turist:'Tarif etti',mudavim:'Her zamanki'},
  tarif:{
   somun:['Tombul, üstü çizikli olan. Adı neydi?','Herkesin sofrasında olan, uzun ve kabarık.','Kabuğu çıtır, içi yumuşak. Üstünde çizik var.'],
   simit:['Yuvarlak, ortası delik, çıtır çıtır olan.','Martıların sevdiği halka var ya, o.','İnce halka, üstü hep susamlı olan.'],
   pide:['Yassı, oval, üstü kare kare olan.','Parmakla iz yapılan, yassı olan.','Yayvan bir şey, üstünde çapraz izler var.'],
   acma:['Halka gibi ama yumuşacık, burgulu olan.','Delikli ama çıtır değil, pofuduk olan.','İp gibi burulmuş yumuşak halka var ya?'],
   pogaca:['Yarım ay gibi, içinden peynir çıkan.','Küçük, tombul, içinde sürpriz olan.','Aya benziyor, içi peynirli. Ondan.'],
   kir:['İnce uzun, içine kıyma saklanmış olan.','Kapalı, uzun, içi etli olan.','Kayık gibi ama üstü örtülü. İçi kıymalı.'],
   catal:['Uzun, ortası açık, ucu iki kollu olan.','Yandan bakınca balığa benziyor. O ne?','Sofrada da var ama bu yeniyor. Üç dişli değil!'],
   tahinli:['Salyangoz gibi kıvrılmış, tatlı olan.','Döne döne içine giren, kahverengi çizgili.','Sarmal bir şey, arasından kahverengi ezme çıkan.']},
  goster:['O değil. Hah, bak: %s!','Bu da güzel ama şu: %s.','Yok, şunun gibi bir şey: %s.'],
  turistSag:['Demek adı %s! Unutmam artık.','Evet, bu! %s... Ezberledim.','%s! Defterime yazdım bile.'],
  mudIlk:['Mahallenin yeni postacısıyım. Benimki hep %s.','Artık her gün geçerim. Benimki %s, unutma.'],
  mudYeni:['Alışkanlık değiştirdim. Bundan sonra %s.','Bıktım aynısından. Artık benimki %s.'],
  mudHep:['Her zamankinden usta.','Benimkini biliyorsun usta.','Yine aynısı usta, bildiğin.','Mektup yok ama iştah var. Her zamankinden!'],
  hatirlat:['Unuttun mu usta? Benimki %s.','Aşk olsun. Hep %s alırım.','Adres yanlış usta. Benimki %s.'],
  mudSag:['Hatırladın ha! Üstü kalsın.','İşte bu! Adresi hiç şaşmadın.','Sormadan bildin, sağ ol usta!'],
  dolmuscu:['Dolmuş çift sırada! %s, çabuk!','Yolcu korna çalıyor. %s ver!','Motor çalışıyor, ışık yeşil! %s!','Bir kişilik yer var, o da %s!','Kaptan aç, yolcu bekler. %s!'],
  kararsiz:['Hmm... %s olsun. Galiba.','Şey... %s alayım. Evet, evet.','Bir dakika... %s. Evet. Sanırım.','İçimden %s geçti. Dur bakalım.'],
  dondu:['Dur dur, vazgeçtim: %s!','Yok, ben en iyisi %s alayım.','Fikrimi değiştirdim usta: %s.','Olmadı bu. %s olsun, son kararım!'],
  aile:['Kalabalığız usta: %s.','Evde sofra kuruldu: %s.','Bebek uyanmadan %s alayım.','Herkes başka şey istedi: %s.']},
 kaldi:['%s kaldı.','Geriye %s kaldı.','Sağ ol, %s kaldı.','Tamam, %s kaldı.','Güzel, bir de şu: %s.'],
 cig:['Bunun içi hamur kalmış usta.','Bu daha pişmemiş usta.','Biraz daha fırında kalsa?','Bu hamur daha uykuda usta.'],
 yanik:['Bu yanmış ama usta...','Bu kömür olmuş usta.','Fırında unuttun galiba usta.','Dumanı üstünde, ama yanık.'],
 yanlis:['Ben bunu istememiştim ki.','Bu benim siparişim değil usta.','Karıştırdın galiba usta.','Güzel ama başka şey istemiştim.'],
 gec:['Geç kaldım, başka fırına bakayım.','Daha fazla bekleyemem usta.','Vaktim kalmadı, kusura bakma.','Gitmem lazım, sonra uğrarım.','Bugün kısmet değilmiş usta.'],
 askiGec:['Olsun, sağlık olsun.','Canın sağ olsun.','Olsun, yarın yine bakarım.'],
 askiYok:['Yok, o ihtiyacı olana kalsın.','Askıdaki bana değil, kalsın.','Onu almam, ihtiyacı olan alsın.'],
 peynirsiz:['Bunun peyniri nerede usta?','Peynirini unutmuşsun usta.','Baktım baktım, peynir yok.'],
 peynirAz:['Bol peynir demiştim, içi boş kalmış.','Peyniri az gelmiş, bol olacaktı.','Peyniri aradım aradım, zor buldum.'],
 peynirCok:['Az peynirli demiştim, taşıyor bu.','Peyniri çok olmuş, az demiştim.','Bu peynirle üç poğaça çıkardı usta.'],
 tahinsiz:['Bunun tahini nerede usta?','Tahinini unutmuşsun usta.','Tahinsiz çörek yetim kalmış usta.'],
 tahinAz:['Bol tahin demiştim, az kalmış.','Tahini az gelmiş, bol olacaktı.','Tahini saklamışsın usta, bulamadım.'],
 tahinCok:['Az tahinli demiştim, taşıyor bu.','Tahini çok olmuş, az demiştim.','Az demiştim, parmaklarım yapıştı.'],
 dilimsiz:['Dilimli istemiştim, bütün kalmış.','Dilimlemeyi unuttun galiba usta.','Bunu bölüşecektik, dilimli olacaktı.'],
 // Özel istek tutmadıysa. %s: "Bol susamlı", %m: "susam"
 sade:['Sade istemiştim usta.','Üstü sade olacaktı usta.','Süslemişsin, sade olacaktı.'],
 yumurtaAz:['Bol demiştim, az sürmüşsün.','Yumurtası az kalmış usta.'],
 yumurtaYok:['Hiç yumurta sürmemişsin.','Yumurtasını unutmuşsun usta.'],
 hicYok:['Hiç %m koymamışsın.','Bunda hiç %m yok usta.','Hani %m olacaktı usta?'],
 az:['Bol demiştim, az koymuşsun.','Bol olacaktı, az gelmiş usta.','Elin korkmuş, bol olacaktı.'],
 cok:['Az demiştim, çok koymuşsun.','Azıcık yeterdi, çok olmuş.','Kabı mı devirdin? Az demiştim.'],
 baska:['%s istemiştim.','%s olacaktı usta.']
};

/* ---- söz seçimi ----
   Yan yana iki müşteri aynı sözü söylemez, benzer başlayan ya da biten söz de elenir.
   Kalanlardan en uzun süredir söylenmeyenler arasından seçilir. */
const SOZ_SON={};let sozSira=0;
const SOZ_BOY=20; // cümle iki satıra en az bu boyda sığmalı
const sozSigar=(y,b=SOZ_BOY)=>sar(y,b,240).length<=2;
const sozYaz=(k,s='',ek='')=>k.replace('%s',s).replace('%m',ek).replace(/(^|[.!?] )(\S)/g,(_,a,b)=>a+b.toLocaleUpperCase('tr'));
const sozUc=y=>{const l=y.toLocaleLowerCase('tr').replace(/[.,!?:]/g,'').split(' ');return [l[0],l.at(-1)]};
function benzerSoz(a,b){const [x,y]=sozUc(a),[p,q]=sozUc(b);return x===p||y===q}
function sozSec(m,liste,s='',ek=''){
 const oteki=G.must.filter(q=>q!==m).flatMap(q=>[q.soz,q.asil]).filter(Boolean);
 let a=[...new Set(liste)].map(k=>[k,sozYaz(k,s,ek)]);
 // Öğleden sonra günaydın denmez.
 if(G.t>AYAR.gunSuresi*.5){const b=a.filter(q=>!/günaydın|bu sabah|sabahtan/i.test(q[1]));if(b.length)a=b}
 // Sipariş hiçbir cümleyle balona sığmıyorsa yalnız ürünler söylenir.
 if(s&&!a.some(q=>sozSigar(q[1],18)))return sozYaz('%s.',s);
 const ele=f=>{const b=a.filter(q=>f(q[1]));if(b.length)a=b};
 ele(y=>!oteki.includes(y));ele(y=>sozSigar(y,18));ele(y=>sozSigar(y));ele(y=>!oteki.some(o=>benzerSoz(o,y)));
 a=a.map(q=>[...q,(SOZ_SON[q[0]]||0)+Math.random()*.5]).sort((p,q)=>p[2]-q[2]);
 const [k,y]=pick(a.slice(0,Math.ceil(a.length/2)));SOZ_SON[k]=++sozSira;return y;
}
// Sipariş sözü: özel istek, çok ürün, günün havası, kişinin kendisi ya da herkesin sözü.
function siparisSoz(m){
 const M=METIN_SOZ,s=siparisYaz(m.s),kendi=M.kisi[m.tip]||[],hava=METIN_OLAY.hava[havaTur()]?.soz||[],r=Math.random();
 if(m.fakir)return sozSec(m,M.aski[m.tip]);
 if(m.istek)return sozSec(m,r<.35?kendi.concat(M.istek.slice(0,4)):M.istek,m.istek.ad.toLocaleLowerCase('tr')+' '+AYAR.urun[m.s[0]].ad);
 let l=hava.length&&r<.4?hava:Math.random()<.55?kendi:m.esnaf?M.carsi:M.genel;
 // Uzun siparişte cümle balona sığmıyorsa kısa sözler kullanılır.
 if(m.s.length>1&&(Math.random()<.5||!l.some(k=>sozSigar(sozYaz(k,s)))))l=M.coklu;
 return sozSec(m,l,s);
}
// Siparişi biten müşterinin sözü
function teslimSoz(m){
 const M=METIN_SOZ,k=m.kalite;
 if(m.fakir)return sozSec(m,M.askiSag[m.tip]);
 if(k<=.6)return sozSec(m,M.zayif);
 if(m.esnaf)return sozSec(m,M.esnafSag);
 return sozSec(m,k<=.85?M.orta:Math.random()<.4&&M.iyiKisi[m.tip]||M.iyi);
}
