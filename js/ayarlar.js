/* ============ AYARLAR (dengeyi buradan değiştir) ============ */
// gozYeri: fırın gözüne ve küreğe sığan ürün sayısı. İkili gözler ileride yükseltme olarak açılacak.
const AYAR={gunSuresi:170,muzikSesi:.3,maxMusteri:2,gozYeri:1,hamurBedeli:4,odunBedeli:3,
  urun:{
    // acilis: alınabildiği gün, bedel: açma ücreti, yaninda: birlikte gelen alet
    somun:{ad:'ekmek',baslik:'Ekmek',fiyat:20,sure:21,boy:54,acilis:1,bedel:0},
    simit:{ad:'simit',baslik:'Simit',fiyat:28,sure:14,boy:82,acilis:3,bedel:150},
    pide:{ad:'pide',baslik:'Pide',fiyat:38,sure:18,boy:82,acilis:6,bedel:300,yaninda:'yumurta'},
    acma:{ad:'açma',baslik:'Açma',fiyat:34,sure:16,boy:82,acilis:8,bedel:400,yaninda:'yumurta'},
    pogaca:{ad:'poğaça',baslik:'Poğaça',fiyat:40,sure:15,boy:66,acilis:11,bedel:550,yaninda:'yumurta'}},
  // hamurBedeli un ve mayadır. Su ile elektrik yedi günde bir fatura olarak gelir, yetmezse kalanı sonraki haftaya geçer.
  fatura:{gun:7,su:35,elektrik:55},
  // bedeli 0 olan günü gelince hediye edilir. gider: serpmede her tutamın, yumurtada sürülen her birimin ücreti. enCok: bir ürüne en fazla yazılan tutar
  alet:{
    jilet:{baslik:'Jilet',acilis:1,bedel:0},
    susam:{baslik:'Susam',acilis:2,bedel:0,gider:.025,enCok:3},
    corek:{baslik:'Çörekotu',acilis:5,bedel:100,gider:.03,enCok:3},
    yumurta:{baslik:'Yumurta',acilis:6,gider:.003,enCok:2.5,ile:'Pide ile'}},
  goz:[{x:912,k:1.3},{x:1032,k:1},{x:1152,k:.76}]};

/* ============ SES DOSYALARI ============
   Kendi seslerin gelince yolunu buraya yaz (ör. tikla:'ses/tikla.mp3').
   null olanlar kodla üretilen yumuşak sesle çalar. */
const SES_DOSYA={tikla:null,hamur:null,cizik:null,susam:null,firca:null,tahta:null,kurek:null,odun:null,hazir:null,para:null,kapi:null,olmadi:null,
  ates:null,   // fırın ateşi, döngüde çalar
  muzik:null   // arka plan müziği, döngüde çalar
};
