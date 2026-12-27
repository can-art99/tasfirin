/* ============ AYARLAR (dengeyi buradan değiştir) ============ */
// gozYeri: fırın gözüne ve küreğe sığan ürün sayısı, ikili göz alınınca bir artar. askiYeri: askıdaki çengel sayısı.
// bant.gecis: bantta iki hamur arasındaki saniye. Büyütülürse bant yavaşlar.
const AYAR={gunSuresi:255,bant:{gecis:3},muzikSesi:.3,
  // Müzik ekrana göre açılıp kısılır, konuşan varken biraz daha iner.
  muzikYer:{giris:1.25,hikaye:1.1,ozet:1.1,dukkan:.72,firin:.6,konusan:.75},
  maxMusteri:2,gozYeri:1,askiYeri:6,odunIsi:20,hamurBedeli:4,odunBedeli:3,
  urun:{
    // acilis: alınabildiği gün, bedel: açma ücreti, yaninda: birlikte gelen alet
    somun:{ad:'ekmek',baslik:'Ekmek',fiyat:20,sure:21,boy:54,acilis:1,bedel:0},
    simit:{ad:'simit',baslik:'Simit',fiyat:28,sure:14,boy:82,acilis:3,bedel:150},
    pide:{ad:'pide',baslik:'Pide',fiyat:38,sure:18,boy:82,acilis:6,bedel:300,yaninda:'yumurta'},
    acma:{ad:'açma',baslik:'Açma',fiyat:34,sure:16,boy:82,acilis:8,bedel:400,yaninda:'yumurta'},
    pogaca:{ad:'poğaça',baslik:'Poğaça',fiyat:40,sure:15,boy:66,acilis:11,bedel:550,yaninda:['yumurta','peynir']},
    // kendi hamur kutusu yok: pide hamuruna kıyma konunca olur, bu yüzden önce pide gerekir
    kir:{ad:'kır pidesi',baslik:'Kır pidesi',fiyat:48,sure:19,boy:52,acilis:14,bedel:700,yaninda:['yumurta','kiyma'],gerek:'pide'},
    catal:{ad:'çatal',baslik:'Çatal',fiyat:52,sure:15,boy:50,acilis:17,bedel:850,yaninda:['yumurta','corek']},
    tahinli:{ad:'tahinli çörek',baslik:'Tahinli çörek',kisa:'Tahinli',fiyat:60,sure:18,boy:82,acilis:20,bedel:1000,yaninda:['yumurta','tahin']}},
  // hamurBedeli un ve mayadır. Su ile elektrik yedi günde bir fatura olarak gelir, yetmezse kalanı sonraki haftaya geçer.
  fatura:{gun:7,su:35,elektrik:55},
  // bedeli 0 olan günü gelince hediye edilir. gider: serpmede her tutamın, yumurtada sürülen her birimin ücreti. enCok: bir ürüne en fazla yazılan tutar
  alet:{
    jilet:{baslik:'Jilet',acilis:1,bedel:0},
    susam:{baslik:'Susam',acilis:2,bedel:0,gider:.025,enCok:3},
    corek:{baslik:'Çörekotu',acilis:5,bedel:100,gider:.03,enCok:3},
    yumurta:{baslik:'Yumurta',acilis:6,gider:.003,enCok:2.5,ile:'Pide ile'},
    peynir:{baslik:'Peynir',acilis:11,gider:.125,enCok:4,ile:'Poğaça ile'},
    kiyma:{baslik:'Kıyma',acilis:14,gider:.2,enCok:6,ile:'Kır pidesi ile',satan:'kir'},
    tahin:{baslik:'Tahin',acilis:20,gider:.22,enCok:6,ile:'Tahinli çörek ile'}},
  // Yükseltmeler oyun parasıyla alınır. gun: bu gün tamamlanınca açılır.
  yukselt:{
    can:{ad:'Fırın çanı',alt:'Yanmadan önce uyarır',gun:15,bedel:2000},
    aski:{ad:'Geniş askı',alt:'Askıya dokuz ekmek sığar',gun:20,bedel:2250,yer:9},
    odun:{ad:'Büyük odun',alt:'Ateş daha uzun yanar',gun:25,bedel:2500,isi:34},
    goz:{ad:'İkili göz',alt:'Her göze iki ürün sığar',gun:30,bedel:3000,yer:2}},
  goz:[{x:912,k:1.3},{x:1032,k:1},{x:1152,k:.76}]};

/* ============ SES DOSYALARI ============
   Dosyası olmayan (null) sesler kodla üretilen yumuşak sesle çalar. */
const SES_DOSYA={tikla:'ses/tikla.m4a',hamur:'ses/hamur.m4a',cizik:'ses/cizik.m4a',susam:'ses/susam.m4a',firca:'ses/firca.m4a',tahta:'ses/tahta.m4a',kurek:'ses/kurek.m4a',kurekSur:'ses/kurekSur.m4a',odun:'ses/odun.m4a',hazir:'ses/hazir.m4a',para:'ses/para.m4a',kapi:'ses/kapi.m4a',olmadi:'ses/olmadi.m4a',bahsis:'ses/bahsis.m4a',gunsonu:'ses/gunsonu.m4a',hediye:'ses/hediye.m4a',konusma:'ses/konusma.m4a',kepenk:'ses/kepenk.m4a',
  ates:'ses/ates.m4a',   // fırın ateşi, döngüde çalar
  sokak:'ses/sokak.m4a', // giriş ekranında martı ve dalga, döngüde çalar
  kahve:'ses/kahve.m4a', // kıraathane: çay kaşığı, zar ve taş, çaydanlık, soba, döngüde çalar
  miril1:'ses/miril1.m4a',miril2:'ses/miril2.m4a', // söz açılınca kısa mırıltı, her dosyada 3,2 saniye arayla sekiz parça
  muzik:'ses/muzik.m4a'  // arka plan müziği, döngüde çalar
};
// Her sesin kendi düzeyi (1 tam ses). Sık çalanlar biraz kısık.
const SES_DUZEY={susam:.5,firca:.6,konusma:.7,tikla:.8,ates:3.5,sokak:.9,kahve:.9,miril:.8};
