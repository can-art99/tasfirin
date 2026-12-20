/* ============ AYARLAR (dengeyi buradan değiştir) ============ */
const AYAR={gunSuresi:170,muzikSesi:.3,maxMusteri:3,hamurBedeli:4,komurBedeli:3,
  urun:{somun:{ad:'ekmek',fiyat:20,sure:21,boy:54},simit:{ad:'simit',fiyat:25,sure:14,boy:82},pide:{ad:'pide',fiyat:32,sure:18,boy:82}},
  goz:[{x:912,k:1.3},{x:1032,k:1},{x:1152,k:.76}]};

/* ============ SES DOSYALARI ============
   Kendi seslerin gelince yolunu buraya yaz (ör. tikla:'ses/tikla.mp3').
   null olanlar kodla üretilen yumuşak sesle çalar. */
const SES_DOSYA={tikla:null,hamur:null,cizik:null,susam:null,firca:null,tahta:null,kurek:null,komur:null,hazir:null,para:null,kapi:null,olmadi:null,
  ates:null,   // fırın ateşi, döngüde çalar
  muzik:null   // arka plan müziği, döngüde çalar
};
