/* ============ MÜŞTERİ SÖZLERİ: sipariş, teşekkür, şikâyet ============
   Bütün cümleler burada, oyun başka dile çevrilince yalnız METIN_SOZ değişir.
   %s yerine sipariş gelir ("bir ekmek", "2 simit, bir pide"). Ek almaz, cümle başındaysa büyük harfle yazılır.
   Cümle ne kadar kısaysa balonda o kadar büyük görünür. Sığmayan cümle kendiliğinden elenir. */
const METIN_SOZ={
 // Herkesin söyleyebileceği sözler. Dükkân sabah 6 ile 12 arası açık, sözler de sabaha göre.
 genel:[Dl('Günaydın usta! %s alayım.'),Dl('Kolay gelsin. %s lütfen.'),Dl('Kokusu sokağa taşmış. %s ver hele.'),Dl('Acelem var usta, %s!'),Dl('Bizim eve %s, sıcağından.'),
  Dl('Merhaba usta. %s alabilir miyim?'),Dl('Hayırlı işler. %s rica edeyim.'),Dl('Kahvaltıya %s lazım.'),Dl('Canım çekti usta. %s ver.'),Dl('Buradan geçiyordum. %s alayım.'),
  Dl('Yeni çıktı mı? %s lütfen.'),Dl('Ne güzel kokuyor burası! %s alayım.'),Dl('Burnum getirdi beni. %s ver usta.'),Dl('Sıra bende mi? %s lütfen.'),Dl('Bugün kendime %s ısmarlıyorum.'),
  Dl('Ayaküstü bir şey yiyeyim. %s ver.'),Dl('Çay hazır, %s eksik.'),Dl('Bir komşu övdü seni. %s lütfen.'),Dl('Uyandım, doğru buraya geldim. %s!'),Dl('Erkencisin usta. %s alayım.')],
 // Kim olduğuna göre
 kisi:{
  teyze:[Dl('Pazara gidiyorum evladım. %s alayım.'),Dl('Çayı ocağa koydum. %s ver evladım.'),Dl('Komşulara seni anlattım. %s lütfen.'),Dl('Fileyi evde unuttum. %s alayım.'),Dl('Kolay gelsin evladım. %s ver.'),Dl('Bu koku beni çocukluğuma götürdü. %s!'),Dl('Misafirim var evladım. %s lütfen.')],
  amca:[Dl('Gazetemi aldım, sıra sende. %s ver.'),Dl('Sabah yürüyüşündeyim. %s alayım.'),Dl('Eskiden de buradan alırdım. %s lütfen.'),Dl('Kıraathanede bekliyorlar. %s ver evlat.'),Dl('Tavlada yendim, keyfim yerinde. %s!'),Dl('Ağır ağır geldim evlat. %s lütfen.'),Dl('Radyo güzel gün dedi. %s ver evlat.')],
  ogrenci:[Dl('Derse yetişeceğim usta. %s lütfen.'),Dl('Sınavım var, aç gidilmez. %s ver.'),Dl('Kütüphaneye gidiyorum. %s alayım.'),Dl('Gece ders çalıştım. %s lütfen usta.'),Dl('Otobüsü kaçırmadan %s alayım.'),Dl('Kantinden güzel burası. %s ver usta.'),Dl('Matematik zor, bu kolay: %s!')],
  kurye:[Dl('Motor çalışıyor usta. %s ver.'),Dl('İki paket arası uğradım. %s lütfen.'),Dl('Bu sefer paket bana. %s alayım.'),Dl('Kaskı çıkarmadan söyleyeyim: %s.'),Dl('Beş dakika molam var. %s ver usta.'),Dl('Yollar bugün dolu. %s alayım.'),Dl('Adresi koku tarif etti. %s lütfen.')],
  esnaf:[Dl('Dükkânı açtım geldim. %s alayım.'),Dl('Siftahı yaptım usta. %s ver.'),Dl('Tezgâhı kurmadan uğradım. %s lütfen.'),Dl('Bereketli olsun usta. %s alayım.'),Dl('Çırakla paylaşacağız. %s ver.'),Dl('Bozuk para da getirdim. %s lütfen.')],
  hemsire:[Dl('Nöbetten çıktım usta. %s lütfen.'),Dl('Nöbete gidiyorum. %s alayım.'),Dl('Serviste arkadaşlar bekliyor. %s ver.'),Dl('Bütün gece ayaktaydım. %s lütfen.'),Dl('Molam kısa usta. %s alayım.'),Dl('Reçeteye yazdım: %s.'),Dl('Hastaneye sıcak gitsin. %s lütfen.')],
  balikci:[Dl('Ağları topladık, acıktık. %s ver usta.'),Dl('Deniz bugün çarşaf gibi. %s alayım.'),Dl('Tekne iskelede bekliyor. %s ver.'),Dl('Dörtten beri denizdeyim. %s lütfen.'),Dl('Martılara kaptırmam. %s ver usta.'),Dl('Balık yok ama iştah var. %s!'),Dl('Lodos çıktı, erken döndük. %s alayım.')],
  ogretmen:[Dl('Zil çalmadan yetişeyim. %s lütfen.'),Dl('Teneffüste yiyeceğim. %s alayım.'),Dl('Gece yazılı okudum. %s lütfen.'),Dl('Sınıfta fırınını anlattım. %s ver usta.'),Dl('Öğretmenler odasına %s lütfen.'),Dl('Bugünün konusu: %s.'),Dl('Bu koku on üzerinden on. %s alayım.')],
  muzisyen:[Dl('Provaya gidiyorum. %s lütfen.'),Dl('Akşama konser var usta. %s alayım.'),Dl('Kürek sesi bile ritimli. %s ver.'),Dl('Bu kokuya beste yapılır. %s lütfen.'),Dl('Dün gece geç çaldık. %s alayım.'),Dl('Aç karnına türkü olmaz. %s ver usta.'),Dl('Notam eksik değil, %s eksik.')],
  nine:[Dl('Torunlar gelecek yavrum. %s ver.'),Dl('Yavaş yavaş geldim yavrum. %s alayım.'),Dl('Gözlüğü unuttum, sen seç. %s lütfen.'),Dl('Babanı da tanırdım yavrum. %s ver.'),Dl('Kolay gelsin yavrum. %s alayım.'),Dl('Kedi de ben de acıktık. %s lütfen.'),Dl('Erken kalkan yol alır yavrum. %s!')],
  emekli:[Dl('Otuz yıl öğretmenlik yaptım. %s ver evladım.'),Dl('Gazetede üç yazım yanlışı buldum. %s lütfen.'),Dl('Eski öğrencimi gördüm, acıktım. %s alayım.'),Dl('Kıraathaneye geçiyorum. %s ver evladım.'),Dl('Bugün ders yok, %s var.'),Dl('Bulmacayı bitirdim, sıra %s.'),Dl('Eskiden zil çalardı, şimdi karnım. %s!')],
  // Çarşı esnafı: ilk günlerin asıl müşterileri
  bakkal:[Dl('Babanın hatırına geldim. %s ver bakalım.'),Dl('Dükkânı çırağa bıraktım. %s alayım.'),Dl('Kokuya dayanamadım evladım. %s ver.'),Dl('Çayı demledim, gerisi senden. %s lütfen.'),Dl('Rafları dizdim, acıktım. %s ver evladım.'),Dl('Müşteriler seni soruyor. %s alayım.'),Dl('Baban da böyle erken açardı. %s lütfen.'),Dl('Peynir bakkaldan, %s senden.'),Dl('Nasıl gidiyor evladım? %s ver bakalım.'),Dl('Terazim bile acıktı evladım. %s!')],
  kasap:[Dl('Tezgâhı hazırladım geldim. %s ver.'),Dl('Bizim çıraklar acıktı. %s alayım.'),Dl('Kokusu bizim dükkâna geldi. %s ver usta.'),Dl('Babanla çok ekmek böldük. %s lütfen.'),Dl('Bıçakları biledim, acıktım. %s alayım.'),Dl('Dükkân kapısı açık kaldı. %s alayım hemen.'),Dl('Eline kuvvet komşu. %s alayım.'),Dl('Et benden, %s senden.'),Dl('Kolay gelsin usta. %s ver bakalım.'),Dl('Vitrini sildim, sıra karnımda. %s!')],
  manav:[Dl('Kasaları dizdim, acıktım. %s alayım.'),Dl('Domatesler geldi, çok güzel. %s lütfen.'),Dl('Halden yeni döndüm. %s ver evladım.'),Dl('Sana iki mandalina ayırdım. %s lütfen.'),Dl('Tezgâha komşu bakıyor. %s alayım.'),Dl('Domates tamam, %s eksik.'),Dl('Bugün taze nane geldi. %s ver evladım.'),Dl('Limonlar parladı, sıra bende. %s!'),Dl('Hayırlı sabahlar evladım. %s alayım.'),Dl('Maydanoz benden, %s senden.')]},
 carsi:[Dl('Çarşı senin fırınını konuşuyor. %s lütfen.'),Dl('Fırın yine mis gibi kokuyor. %s ver.'),Dl('Çarşıya neşe geldi. %s alayım.'),Dl('Kepengi açık görmek güzel. %s lütfen.'),Dl('İşler nasıl? %s ver bakalım.'),Dl('Bereketli olsun. %s alayım.'),Dl('Eski günlerdeki gibi. %s ver.'),Dl('Çarşı uyanmadan geldim. %s lütfen.'),Dl('Bütün çarşı kokuyla uyandı. %s!'),Dl('Hayırlı işler olsun. %s alayım.')],
 // Birden çok ürün
 coklu:[Dl('%s lütfen.'),Dl('%s alayım.'),Dl('%s ver usta.'),Dl('Bana %s.'),Dl('Kalabalığız: %s.'),Dl('%s, sıcak olsun.'),Dl('Listem hazır: %s.'),Dl('%s yeter bize.'),Dl('Say usta: %s.'),Dl('%s koyuver.'),Dl('Evdekilere %s.'),Dl('%s, paket olsun.')],
 // Özel istek: "bol susamlı simit"
 istek:[Dl('%s lütfen.'),Dl('Benimki %s olsun.'),Dl('Canım %s çekti.'),Dl('Bana %s ver usta.'),Dl('%s var mı usta?'),Dl('Bugün %s istiyorum.'),Dl('%s rica edeyim.'),Dl('Şöyle güzel, %s olsun.'),Dl('Rüyama girdi usta: %s!'),Dl('%s alayım, unutma ha!'),Dl('Her zamanki gibi %s.'),Dl('Usta, bana özel %s.'),Dl('Günaydın! %s alayım.'),Dl('Kolay gelsin. %s ver usta.')],
 // Askıdan ekmek isteyenler
 aski:{
  dede:[Dl('Askıda ekmek var mı evladım?'),Dl('Evladım, askıda ekmek kaldı mı?'),Dl('Hayırlı sabahlar. Askıda ekmek var mı?'),Dl('Askıdan bir ekmek alabilir miyim evladım?'),Dl('Kolay gelsin evladım. Askı boş mu?')],
  cocuk:[Dl('Abi, askıda ekmek var mı?'),Dl('Kolay gelsin! Askıda ekmek kaldı mı?'),Dl('Annem sordu, askıda ekmek var mı?'),Dl('Askıdan bir ekmek alabilir miyim?'),Dl('Okula gidiyorum. Askıda ekmek var mı?')]},
 askiSag:{
  dede:[Dl('Allah razı olsun, sağ ol.'),Dl('Asana da pişirene de teşekkürler.'),Dl('Eksik olma evladım.'),Dl('Kesene bereket evladım.'),Dl('Soframız şenlendi, sağ ol.')],
  cocuk:[Dl('Çok teşekkür ederim!'),Dl('Yaşasın, sıcacık!'),Dl('Kardeşim çok sevinecek!'),Dl('Eve koşarak götüreceğim!'),Dl('Büyüyünce ben de asacağım!')]},
 // Teslimden sonra: çok iyi, iyi, zayıf
 iyi:[Dl('Nar gibi olmuş, eline sağlık!'),Dl('Tam istediğim gibi, sağ ol!'),Dl('Mis gibi kokuyor, sağ ol!'),Dl('Eve varmadan biter bu!'),Dl('Elin lezzetli usta!'),Dl('Yarın yine buradayım!'),Dl('Usta işi bu, belli!'),Dl('Buna bayıldım usta!'),Dl('Ucundan şimdi koparırım!'),Dl('Sabahım güzelleşti, sağ ol!')],
 iyiKisi:{
  teyze:[Dl('Ellerine sağlık evladım!'),Dl('Komşulara da söyleyeceğim!')],amca:[Dl('Eski günlerin tadı var evlat!'),Dl('Aferin evlat, işi kapmışsın!')],
  ogrenci:[Dl('Sınıfa da söyleyeceğim!'),Dl('Bununla sınav bile geçilir!')],kurye:[Dl('Benden sana beş yıldız!'),Dl('Bunu kimseye teslim etmem!')],
  esnaf:[Dl('Bereketin bol olsun usta!'),Dl('Çırak buna bayılacak!')],hemsire:[Dl('Yorgunluğum gitti, sağ ol!'),Dl('Şifa gibi, eline sağlık!')],
  balikci:[Dl('Bugünün en iyi avı bu!'),Dl('Martılar görmesin bunu!')],ogretmen:[Dl('Yıldızlı pekiyi!'),Dl('Sınıfın birincisi sensin!')],
  muzisyen:[Dl('Alkışlar sana usta!'),Dl('Kulağım çıtırtıda kaldı!')],nine:[Dl('Ellerin dert görmesin yavrum!'),Dl('Berhudar ol yavrum!')],
  emekli:[Dl('Aferin, takdir belgesi senin!'),Dl('Kırmızı kaleme gerek kalmadı!')],mudavim:[Dl('Bütün mahalleye anlatırım!'),Dl('Bunu elden teslim aldım!')],dolmuscu:[Dl('Üstü kalsın kaptan, kaçtım!'),Dl('Hah, bu iş böyle olur!'),Dl('Yolcular kokudan inmeyecek!')],
  turist:[Dl('Çok güzel, çok!'),Dl('Bir fotoğrafını çekeyim!')],kararsiz:[Dl('İyi ki bunu seçmişim. Galiba.'),Dl('Oh, kararım doğruymuş!')],aile:[Dl('Bebek bile gülümsedi!'),Dl('Evde bayram olacak!')]},
 orta:[Dl('Eline sağlık usta.'),Dl('Güzel, sağ ol usta.'),Dl('Teşekkürler, kolay gelsin.'),Dl('Fena değil, sağ ol.'),Dl('Sağ ol usta, afiyetle yeriz.'),Dl('Olmuş usta, teşekkürler.')],
 zayif:[Dl('Eh, idare eder...'),Dl('Daha iyisini yaparsın usta.'),Dl('Neyse, çayla gider...'),Dl('Biraz aceleye gelmiş usta.'),Dl('Bir dahakine daha iyi olur.')],
 // Çarşı esnafının teşekkürü, bahşişle birlikte
 esnafSag:[Dl('Üstü kalsın, babanın hakkı çoktur.'),Dl('Eline sağlık, çarşıya da söyleyeceğim.'),Dl('Babanın fırını yine yaşıyor.'),Dl('Babana çekmişsin, belli.'),Dl('Baban görse çok sevinirdi.'),Dl('Mis gibi olmuş, üstü kalsın.'),Dl('Çarşının yüzü güldü, sağ ol.'),Dl('Bu lezzeti özlemişiz.')],
 // Evet/Hayır soruları (mahalle.js)
 pazarlik:[Dl('%s alırsam indirim yapar mısın?'),Dl('%s alsam biraz iner misin usta?'),Dl('Hepsini alıyorum: %s. İndirim var mı?')],
 pazarlikOgrenci:[Dl('Öğrenciyim usta, %s için indirim olur mu?'),Dl('%s için öğrenci indirimi var mı?')],
 veresiye:[Dl('Cüzdanı evde unuttum. Yarın ödesem olur mu?'),Dl('Param evde kalmış usta. Yarın getirsem olur mu?'),Dl('Bunu deftere yazsan, yarın ödesem?'),Dl('Üstümde para yok usta. Yarına yazar mısın?')],
 /* Huylu müşteriler (musteri.js). Tariflerde ürünün adı geçmez. */
 huy:{
  bilet:{turist:Dl('Tarif etti'),mudavim:Dl('Her zamanki')},
  tarif:{
   somun:[Dl('Tombul, üstü çizikli olan. Adı neydi?'),Dl('Herkesin sofrasında olan, uzun ve kabarık.'),Dl('Kabuğu çıtır, içi yumuşak. Üstünde çizik var.')],
   simit:[Dl('Yuvarlak, ortası delik, çıtır çıtır olan.'),Dl('Martıların sevdiği halka var ya, o.'),Dl('İnce halka, üstü hep susamlı olan.')],
   pide:[Dl('Yassı, oval, üstü kare kare olan.'),Dl('Parmakla iz yapılan, yassı olan.'),Dl('Yayvan bir şey, üstünde çapraz izler var.')],
   acma:[Dl('Halka gibi ama yumuşacık, burgulu olan.'),Dl('Delikli ama çıtır değil, pofuduk olan.'),Dl('İp gibi burulmuş yumuşak halka var ya?')],
   pogaca:[Dl('Yarım ay gibi, içinden peynir çıkan.'),Dl('Küçük, tombul, içinde sürpriz olan.'),Dl('Aya benziyor, içi peynirli. Ondan.')],
   kir:[Dl('İnce uzun, içine kıyma saklanmış olan.'),Dl('Kapalı, uzun, içi etli olan.'),Dl('Kayık gibi ama üstü örtülü. İçi kıymalı.')],
   catal:[Dl('Uzun, ortası açık, ucu iki kollu olan.'),Dl('Yandan bakınca balığa benziyor. O ne?'),Dl('Sofrada da var ama bu yeniyor. Üç dişli değil!')],
   tahinli:[Dl('Salyangoz gibi kıvrılmış, tatlı olan.'),Dl('Döne döne içine giren, kahverengi çizgili.'),Dl('Sarmal bir şey, arasından kahverengi ezme çıkan.')]},
  goster:[Dl('O değil. Hah, bak: %s!'),Dl('Bu da güzel ama şu: %s.'),Dl('Yok, şunun gibi bir şey: %s.')],
  turistSag:[Dl('Demek adı %s! Unutmam artık.'),Dl('Evet, bu! %s... Ezberledim.'),Dl('%s! Defterime yazdım bile.')],
  mudIlk:[Dl('Mahallenin yeni postacısıyım. Benimki hep %s.'),Dl('Artık her gün geçerim. Benimki %s, unutma.')],
  mudYeni:[Dl('Alışkanlık değiştirdim. Bundan sonra %s.'),Dl('Bıktım aynısından. Artık benimki %s.')],
  mudHep:[Dl('Her zamankinden usta.'),Dl('Benimkini biliyorsun usta.'),Dl('Yine aynısı usta, bildiğin.'),Dl('Mektup yok ama iştah var. Her zamankinden!')],
  hatirlat:[Dl('Unuttun mu usta? Benimki %s.'),Dl('Aşk olsun. Hep %s alırım.'),Dl('Adres yanlış usta. Benimki %s.')],
  mudSag:[Dl('Hatırladın ha! Üstü kalsın.'),Dl('İşte bu! Adresi hiç şaşmadın.'),Dl('Sormadan bildin, sağ ol usta!')],
  dolmuscu:[Dl('Dolmuş çift sırada! %s, çabuk!'),Dl('Yolcu korna çalıyor. %s ver!'),Dl('Motor çalışıyor, ışık yeşil! %s!'),Dl('Bir kişilik yer var, o da %s!'),Dl('Kaptan aç, yolcu bekler. %s!')],
  kararsiz:[Dl('Hmm... %s olsun. Galiba.'),Dl('Şey... %s alayım. Evet, evet.'),Dl('Bir dakika... %s. Evet. Sanırım.'),Dl('İçimden %s geçti. Dur bakalım.')],
  dondu:[Dl('Dur dur, vazgeçtim: %s!'),Dl('Yok, ben en iyisi %s alayım.'),Dl('Fikrimi değiştirdim usta: %s.'),Dl('Olmadı bu. %s olsun, son kararım!')],
  aile:[Dl('Kalabalığız usta: %s.'),Dl('Evde sofra kuruldu: %s.'),Dl('Bebek uyanmadan %s alayım.'),Dl('Herkes başka şey istedi: %s.')]},
 kaldi:[Dl('%s kaldı.'),Dl('Geriye %s kaldı.'),Dl('Sağ ol, %s kaldı.'),Dl('Tamam, %s kaldı.'),Dl('Güzel, bir de şu: %s.')],
 cig:[Dl('Bunun içi hamur kalmış usta.'),Dl('Bu daha pişmemiş usta.'),Dl('Biraz daha fırında kalsa?'),Dl('Bu hamur daha uykuda usta.')],
 yanik:[Dl('Bu yanmış ama usta...'),Dl('Bu kömür olmuş usta.'),Dl('Fırında unuttun galiba usta.'),Dl('Dumanı üstünde, ama yanık.')],
 yanlis:[Dl('Ben bunu istememiştim ki.'),Dl('Bu benim siparişim değil usta.'),Dl('Karıştırdın galiba usta.'),Dl('Güzel ama başka şey istemiştim.')],
 gec:[Dl('Geç kaldım, başka fırına bakayım.'),Dl('Daha fazla bekleyemem usta.'),Dl('Vaktim kalmadı, kusura bakma.'),Dl('Gitmem lazım, sonra uğrarım.'),Dl('Bugün kısmet değilmiş usta.')],
 askiGec:[Dl('Olsun, sağlık olsun.'),Dl('Canın sağ olsun.'),Dl('Olsun, yarın yine bakarım.')],
 askiYok:[Dl('Yok, o ihtiyacı olana kalsın.'),Dl('Askıdaki bana değil, kalsın.'),Dl('Onu almam, ihtiyacı olan alsın.')],
 peynirsiz:[Dl('Bunun peyniri nerede usta?'),Dl('Peynirini unutmuşsun usta.'),Dl('Baktım baktım, peynir yok.')],
 peynirAz:[Dl('Bol peynir demiştim, içi boş kalmış.'),Dl('Peyniri az gelmiş, bol olacaktı.'),Dl('Peyniri aradım aradım, zor buldum.')],
 peynirCok:[Dl('Az peynirli demiştim, taşıyor bu.'),Dl('Peyniri çok olmuş, az demiştim.'),Dl('Bu peynirle üç poğaça çıkardı usta.')],
 tahinsiz:[Dl('Bunun tahini nerede usta?'),Dl('Tahinini unutmuşsun usta.'),Dl('Tahinsiz çörek yetim kalmış usta.')],
 tahinAz:[Dl('Bol tahin demiştim, az kalmış.'),Dl('Tahini az gelmiş, bol olacaktı.'),Dl('Tahini saklamışsın usta, bulamadım.')],
 tahinCok:[Dl('Az tahinli demiştim, taşıyor bu.'),Dl('Tahini çok olmuş, az demiştim.'),Dl('Az demiştim, parmaklarım yapıştı.')],
 dilimsiz:[Dl('Dilimli istemiştim, bütün kalmış.'),Dl('Dilimlemeyi unuttun galiba usta.'),Dl('Bunu bölüşecektik, dilimli olacaktı.')],
 // Özel istek tutmadıysa. %s: "Bol susamlı", %m: "susam"
 sade:[Dl('Sade istemiştim usta.'),Dl('Üstü sade olacaktı usta.'),Dl('Süslemişsin, sade olacaktı.')],
 yumurtaAz:[Dl('Bol demiştim, az sürmüşsün.'),Dl('Yumurtası az kalmış usta.')],
 yumurtaYok:[Dl('Hiç yumurta sürmemişsin.'),Dl('Yumurtasını unutmuşsun usta.')],
 hicYok:[Dl('Hiç %m koymamışsın.'),Dl('Bunda hiç %m yok usta.'),Dl('Hani %m olacaktı usta?')],
 az:[Dl('Bol demiştim, az koymuşsun.'),Dl('Bol olacaktı, az gelmiş usta.'),Dl('Elin korkmuş, bol olacaktı.')],
 cok:[Dl('Az demiştim, çok koymuşsun.'),Dl('Azıcık yeterdi, çok olmuş.'),Dl('Kabı mı devirdin? Az demiştim.')],
 baska:[Dl('%s istemiştim.'),Dl('%s olacaktı usta.')]
};

/* ---- söz seçimi ----
   Yan yana iki müşteri aynı sözü söylemez, benzer başlayan ya da biten söz de elenir.
   Kalanlardan en uzun süredir söylenmeyenler arasından seçilir. */
const SOZ_SON={};let sozSira=0;
const SOZ_BOY=20; // cümle iki satıra en az bu boyda sığmalı
const sozSigar=(y,b=SOZ_BOY)=>sar(y,b,240).length<=2;
const sozYaz=(k,s='',ek='')=>k.replace('%s',s).replace('%m',ek).replace(/(^|[.!?] )(\S)/g,(_,a,b)=>a+b.toLocaleUpperCase(DIL));
const sozUc=y=>{const l=y.toLocaleLowerCase(DIL).replace(/[.,!?:]/g,'').split(' ');return [l[0],l.at(-1)]};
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
 if(m.istek)return sozSec(m,r<.35?kendi.concat(M.istek.slice(0,4)):M.istek,EN_MI?enIstek(m.istek.ad,m.s[0]):m.istek.ad.toLocaleLowerCase(DIL)+' '+AYAR.urun[m.s[0]].ad);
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
