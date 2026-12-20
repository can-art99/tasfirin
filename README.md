# Taş Fırın

Mahalle fırınında ekmek, simit, pide ve açma yap. Küreği fırına sür, pişen ürünleri müşterilere sat veya ekmeği askıya as. Telefonunu yatay tutarak oynayabilirsin.

[Oyunu aç](https://can-art99.github.io/tasfirin/) · [Doğrudan dükkâna gir](https://can-art99.github.io/tasfirin/?oyna=1)

## Nasıl oynanır

Adımların sırası yok, hepsi sürükleyerek yapılır.

- **Hamur:** Soldaki kasadan tahtaya al. Ekmeği sağa sola yuvarla, simidi daire çizerek birleştir, açmayı ucundan burup birleştir, pideye parmağını çapraz kaydırıp tırnak at.
- **Aletler:** Susam, çörekotu, yumurta fırçası ve jileti kabından hamura sürükle. Kaba dokunursan alet seçili kalır; yeniden dokununca ya da boş tahtaya dokununca bırakılır.
- **Küreğe koymak:** İşin bitince tahtadaki **Bitti** düğmesine bas, sonra tahtanın neresinden tutarsan tut hamuru küreğe sürükle. **Düzenle** ile işlemeye dönersin. Çiğ hamur kürekten tahtaya geri alınabilir.
- **Fırın:** Küreği yukarı sür; dolu kürek hamuru göze bırakır, boş kürek pişeni alır. Her göze bir ürün sığar. Gözün altındaki gösterge altın rengindeyken çıkar. Ateş düşünce odunluktan odun at.
- **Müşteriler:** Aynı anda en çok iki müşteri olur, biri gidince yenisi gelir.
- **Ürünler gün geçtikçe açılır:** Ekmek 1., simit 2., pide 3., açma 5. gün. Günler `ayarlar.js` içindeki `acilis` değeridir.
- **Defter:** Günlük görevler, başarımlar, ürünler ve ilerleme. Ödüller buradan alınır.
- **Mola ve kayıt:** Durdur düğmesi günü dondurur. İlerleme telefonda saklanır, yarıda kalan gün kaldığı saatten devam eder.
- **Eksik işlem serbest:** Çiziksiz ekmek ya da tırnaksız pide de pişer, yalnızca daha az kazandırır. İyi yumurtalanmış pide biraz fazla kazandırır.

## Dosyalar (`js/`)

| Dosya | İçerik |
|---|---|
| `ayarlar.js` | Süreler, fiyatlar, pişme hızları, ses dosyası listesi |
| `temel.js` | Tuval, ölçek, yardımcılar |
| `ses.js` | Ses motoru |
| `ustalik.js` | Aletler, tırnak, yumurta, serpme, yerleşim ve özel siparişler |
| `ilerleme.js` | Açılan ürünler, görevler, başarımlar ve kayıt |
| `oynanis.js` | Kurallar, dokunma, müşteriler |
| `cizim.js` | Ekmek, simit, kürek, kişiler |
| `pastel.js` | Tezgâh ve ürün çizimleri |
| `arkaplan.js` | Fırın ve dükkân arka planı |
| `sahneler.js` | Ekranlar, göstergeler, ipuçları |
| `giris.js` | Yükleme ekranı ve dükkânın sokaktan görünüşü |
| `defter.js` | Defter, mola ve ayarlar ekranları |
| `baslat.js` | Boyutlandırma ve oyun döngüsü |

Derleme adımı yok. Bir dosya değişince `index.html` içindeki `?v=` sayısı artırılır, yoksa telefon eski sürümü gösterebilir.

Yazı tipi (Baloo 2) `font/` klasöründe, açık lisanslıdır.

## Ekran düzeni

Genişlik 1280 birimdir, yükseklik telefonun oranına göre 592 ile 790 arasında değişir. Tezgâhtaki her parçanın yeri `ustalik.js` içindeki `yerlesim()` ile hesaplanır; dokunma alanları aynı ölçüleri kullanır.

## Sıradaki ürün fikirleri

| Ürün | Etkileşim |
|---|---|
| Poğaça | İç harcı koyup kenarlarını kapatma |
| Tahinli çörek | Tahin sürüp spiral sarma |
| Çatal | Hamuru üç parçalı şekillendirme |
| Kaşarlı pide | Kaşarı rendeleyip dağıtma |

## İleride: yükseltmeler

- **İkili fırın gözü:** Göze ve küreğe iki ürün sığması. `ayarlar.js` içindeki `gozYeri` değeri 2 yapılınca çalışır, şimdilik 1.

## iPhone uygulaması (`ios/`)

Uygulama, web sürümünün aynısını içinde taşır ve internetsiz çalışır. Ekran yatayda kilitlidir, kayıt telefonda durur.

- `main` dalına her gönderimde uygulama GitHub Actions'ta derlenip denetlenir, TestFlight'a bir şey gitmez.
- Yüklemek için: **Actions > Taş Fırın iPhone > Run workflow > yukle**. Notlar `ios/TestFlight-notlar.txt` dosyasından alınır, mağaza incelemesine gönderilmez.
- Gereken repo sırları: `APPLE_TEAM_ID`, `ASC_KEY_ID`, `ASC_ISSUER_ID`, `ASC_KEY_P8`. Paket kimliği: `com.canart99.tasfirin`.
