/* ============ AYARLAR (dengeyi buradan değiştir) ============ */
// gozYeri: fırın gözüne ve küreğe sığan ürün sayısı. İkili gözler ileride yükseltme olarak açılacak.
const AYAR={gunSuresi:170,muzikSesi:.3,maxMusteri:2,gozYeri:1,hamurBedeli:4,odunBedeli:3,
  urun:{
    // acilis: alınabildiği gün, bedel: açma ücreti, yaninda: birlikte gelen alet
    somun:{ad:'ekmek',baslik:'Ekmek',fiyat:20,sure:21,boy:54,acilis:1,bedel:0},
    simit:{ad:'simit',baslik:'Simit',fiyat:25,sure:14,boy:82,acilis:3,bedel:150},
    pide:{ad:'pide',baslik:'Pide',fiyat:32,sure:18,boy:82,acilis:6,bedel:300,yaninda:'yumurta'},
    acma:{ad:'açma',baslik:'Açma',fiyat:28,sure:16,boy:82,acilis:8,bedel:400,yaninda:'yumurta'}},
  // bedeli 0 olan günü gelince hediye edilir. gider: serpmede her tutamın, yumurtada sürülen her birimin ücreti
  alet:{
    jilet:{baslik:'Jilet',acilis:1,bedel:0},
    susam:{baslik:'Susam',acilis:2,bedel:0,gider:.04},
    corek:{baslik:'Çörekotu',acilis:5,bedel:100,gider:.05},
    yumurta:{baslik:'Yumurta',acilis:6,gider:.005,ile:'Pide ile'}},
  goz:[{x:912,k:1.3},{x:1032,k:1},{x:1152,k:.76}]};

/* ============ SES DOSYALARI ============
   Kendi seslerin gelince yolunu buraya yaz (ör. tikla:'ses/tikla.mp3').
   null olanlar kodla üretilen yumuşak sesle çalar. */
const SES_DOSYA={tikla:null,hamur:null,cizik:null,susam:null,firca:null,tahta:null,kurek:null,odun:null,hazir:null,para:null,kapi:null,olmadi:null,
  ates:null,   // fırın ateşi, döngüde çalar
  muzik:null   // arka plan müziği, döngüde çalar
};
