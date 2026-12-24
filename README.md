# Taş Fırın

Mahalle fırınında ekmek, simit, pide, açma, poğaça ve kır pidesi yap. Küreği fırına sür, pişen ürünleri müşterilere sat veya ekmeği askıya as. Telefonunu yatay tutarak oynayabilirsin.

[Oyunu aç](https://can-art99.github.io/tasfirin/) · [Doğrudan dükkâna gir](https://can-art99.github.io/tasfirin/?oyna=1)

## Nasıl oynanır

Adımların sırası yok, hepsi sürükleyerek yapılır.

- **Hamur:** Tezgâhın altındaki bantta hamurlar kendi şekli ve adıyla soldan sağa döner, istediğini tahtaya sürükle ya da dokun. Bekleyen müşterinin hamuru daha sık gelir (kır pidesi isteyene pide hamuru), alınmayan hamur para düşürmeden döner. Parmağın bandın üstündeyken bant bekler. El sürülmemiş hamuru değiştirmek bedavadır. Bandın hızı `ayarlar.js` içindeki `bant.gecis` değeridir (iki hamur arasındaki saniye). Ekmeği sağa sola yuvarla, simidi daire çizerek birleştir, açmayı ucundan burup birleştir, pideye parmağını çapraz kaydırıp tırnak at.
- **Aletler:** Susam, çörekotu, yumurta fırçası ve jileti kabından hamura sürükle. Kaba dokunursan alet seçili kalır; yeniden dokununca ya da boş tahtaya dokununca bırakılır.
- **Poğaça:** Peyniri kutudan hamura gezdir. Yetince **Katla** düğmesine bas ya da hamuru üst kenarından aşağı çek, peynir seçiliyken de olur. Yarıda bırakılan katlama kendi kapanır ya da açılır. Geri al poğaçayı yeniden açar, üstü boş poğaça peynir gelince kendi açılır. Bir geçiş az, iki geçiş bol peynir sayılır (`ustalik.js`, `PEY_GECIS`), bol peynirli sipariş %10 fazla öder.
- **Kır pidesi:** Pide hamuruna kutudan kıyma gezdir, hamur kır pidesi olur (kıymasız kalırsa normal pide). **Katla** düğmesine bas ya da uzun kenarını ortaya çek. Üstüne çizik atılır, yumurta sürülür. Bazı müşteriler dilimli ister: tezgâhta "Dilimle" yazan sepete dokun, kesme tahtasında parmağınla iki kez kes. Dilimlenmeden verilirse az öder, dilimli %10 fazla öder. Çizimi ve kesme tahtası `kir.js` içinde.
- **Küreğe koymak:** İşin bitince tahtadaki **Bitti** düğmesine bas, sonra tahtanın neresinden tutarsan tut hamuru küreğe sürükle. **Düzenle** ile işlemeye dönersin. Çiğ hamur kürekten tahtaya geri alınabilir.
- **Fırın:** Küreği yukarı sür; dolu kürek hamuru göze bırakır, boş kürek pişeni alır. Her göze bir ürün sığar. Gözün altındaki gösterge altın rengindeyken çıkar. Ateş düşünce odunluktan odun at.
- **Müşteriler:** Aynı anda en çok iki müşteri olur, biri gidince yenisi gelir.
- **Hikâye:** İlk oyunda babadan kalan fırının dört karelik açılışı gelir, sonra bakkal Hüsnü Abi karşılar ve oyunu anlatır. İlk üç gün müşterilerin çoğu çarşı esnafıdır (bakkal, kasap, manav), bahşiş bırakırlar. Ayarlar'da "Hikâyeyi izle" var. Bütün isim ve metinler `hikaye.js` içindeki `METIN`'de.
- **Müşteri sözleri:** Sipariş, teşekkür ve şikâyet cümleleri `soz.js` içindeki `METIN_SOZ`'da, kişiye göre ayrı listeler hâlinde. Yan yana iki müşteri aynı sözü söylemez, söylenen söz bir süre geri gelmez. Balona iki satırda sığmayan cümle elenir.
- **Kıraathane:** 2. günden sonra iki günde bir, dükkân açılmadan önce kısa bir sohbet geçer. Bazen günün olayını fısıldar ya da dünkü işi konuşur. Konuşmalar `sohbet.js` içindeki `SOHBET` listesinde. Denemek için `?oyna=1&olay=sohbet`.
- **Günün olayları:** 4. günden sonra bazı günler yağmur, elektrik kesintisi ya da Cuma olur. Muhtar küçük bir hedef verir, yemek yazarının yazısı ertesi günü etkiler, martı sepetten simit kapabilir. Metinler `olay.js` içindeki `METIN_OLAY`'da. Denemek için adrese `?oyna=1&olay=yagmur,muhtar,marti` eklenir.
- **Açılışlar:** Susam 2. gün hediye gelir. Simit 3. gün (150 ₺), çörekotu 5. gün (100 ₺), pide ve yumurta 6. gün (300 ₺), açma 8. gün (400 ₺), poğaça 11. gün (550 ₺), kır pidesi 14. gün (700 ₺, önce pide açılmış olmalı) alınabilir olur. Gün sonunda ya da **Defter > Ürünler** sayfasından açılır. Günler ve ücretler `ayarlar.js` içindeki `acilis` ve `bedel` değerleridir.
- **Malzeme ücreti:** Hamur alınca 4 ₺, odun atınca 3 ₺ düşer. Susam, çörekotu, yumurta, peynir ve kıyma döktükçe ve sürdükçe azar azar düşer, Geri al parasını da geri verir. Ücretler `ayarlar.js` içindeki `gider`, bir ürüne en çok yazılan tutar `enCok` değeridir.
- **Fatura:** Hamur ücreti un ve mayadır. Su ve elektrik 7 günde bir gelir (35 + 55 ₺), gün sonu tahtasında görünür ve bir gün önceden haber verilir. Para yetmezse kalanı cezasız olarak sonraki haftaya geçer.
- **Yanıklar:** Yanan ürün tezgâhta "Yanık" etiketiyle durur, dokununca çöpe gider. Koyu ama yanmamış olan ucuza satılır, istenirse çöpe sürüklenir. Sınırlar `oynanis.js` içindeki `pisme`, `yanik` ve `koyu`.
- **Bahşiş:** Hızlı ve iyi pişmiş teslimat tezgâhtaki kavanozu doldurur, gün sonunda kasaya eklenir.
- **Hediyeler:** Askıdan ekmek alanlar bazen bir hediye bırakır. Altı hediye dükkânda durur.
- **Konuşmalar:** Arada bir müşteri indirim ya da veresiye ister, Evet veya Hayır denir. Veresiye ertesi sabah ödenir. Sıklığı `mahalle.js` içindeki `SORU_OLASILIK` değeridir.
- **Defter:** Günlük görevler, başarımlar, ürünler ve ilerleme. Ödüller buradan alınır.
- **Mola ve kayıt:** Durdur düğmesi günü dondurur. İlerleme telefonda saklanır, yarıda kalan gün kaldığı saatten devam eder.
- **Eksik işlem serbest:** Çiziksiz ekmek ya da tırnaksız pide de pişer, yalnızca daha az kazandırır. İyi yumurtalanmış pide biraz fazla kazandırır.

## Dosyalar (`js/`)

| Dosya | İçerik |
|---|---|
| `renk.js` | Bütün renklerin canlılık ve sıcaklık ayarı (`RENK`). Çizimlerdeki orijinal renkler değişmez |
| `ayarlar.js` | Süreler, fiyatlar, pişme hızları, ses dosyası listesi |
| `temel.js` | Tuval, ölçek, yardımcılar |
| `ses.js` | Ses motoru |
| `titresim.js` | Dokunuş titreşimi (yalnız iPhone uygulaması) |
| `ustalik.js` | Aletler, tırnak, yumurta, serpme, yerleşim ve özel siparişler |
| `bant.js` | Hamur bandı: sıradaki hamurun seçimi, dönüşü ve çizimi |
| `ilerleme.js` | Açılan ürünler, görevler, başarımlar ve kayıt |
| `soz.js` | Müşterilerin sipariş, teşekkür ve şikâyet sözleri |
| `oynanis.js` | Kurallar, dokunma, müşteriler |
| `cizim.js` | Ekmek, simit, kürek, kişiler |
| `pastel.js` | Tezgâh ve ürün çizimleri |
| `kir.js` | Kır pidesinin çizimi, katlanması ve tezgâhta dilimlenmesi |
| `arkaplan.js` | Fırın ve dükkân arka planı |
| `sahneler.js` | Ekranlar, göstergeler, ipuçları |
| `mahalle.js` | Bahşiş kavanozu, hediyeler, konuşmalar ve veresiye |
| `hikaye.js` | Açılış hikâyesi, bakkalın karşılaması, esnaf müşteriler |
| `sohbet.js` | Kıraathane sohbetleri |
| `olay.js` | Günün olayları: hava, konuklar, martı |
| `gunsonu.js` | Gün sonu kara tahtası |
| `giris.js` | Yükleme ekranı ve dükkânın sokaktan görünüşü |
| `defter.js` | Defter, mola ve ayarlar ekranları |
| `baslat.js` | Boyutlandırma ve oyun döngüsü |

Derleme adımı yok. Bir dosya değişince `index.html` içindeki `?v=` sayısı artırılır, yoksa telefon eski sürümü gösterebilir.

Yazı tipi (Baloo 2) `font/` klasöründe, açık lisanslıdır.

## Ekran düzeni

Genişlik 1280 birimdir, yükseklik telefonun oranına göre 592 ile 790 arasında değişir. Malzeme kutuları üstte, tahtanın ortasından başlayıp bir sağa bir sola eklenir. Hamur bandı en altta, ekranın sol ucundan (adanın altından) tahtanın sağ ucuna uzanır. Tezgâhtaki her parçanın yeri `ustalik.js` içindeki `yerlesim()` ile hesaplanır; dokunma alanları aynı ölçüleri kullanır.

## Sıradaki ürün fikirleri

| Ürün | Etkileşim |
|---|---|
| Tahinli çörek | Tahin sürüp spiral sarma |
| Çatal | Hamuru üç parçalı şekillendirme |
| Kaşarlı pide | Kaşarı rendeleyip dağıtma |

## İleride

- **Artanlar:** Yanık ve satılmayanları çöpe atmak yerine sokak hayvanlarına vermek.
- **Sıradaki olaylar:** Mahalle pazarı (toplu sipariş), maç akşamı (formalı müşteriler, toplu simit), zabıta denetimi, seyyar simitçinin toptan siparişi, askıya ekmek parası bırakan hayırsever teyze, telefon siparişi, parası eksik çocuk, tezgâha uğrayan mahalle kedisi.
- **Mağaza:** Yükseltmeler için ayarların içinde bir bölüm.
- **İkili fırın gözü:** Göze ve küreğe iki ürün sığması. `ayarlar.js` içindeki `gozYeri` değeri 2 yapılınca çalışır, şimdilik 1.

## iPhone uygulaması (`ios/`)

Uygulama, web sürümünün aynısını içinde taşır ve internetsiz çalışır. Ekran yatayda kilitlidir, kayıt telefonda durur.

- `main` dalına her gönderimde uygulama GitHub Actions'ta derlenip denetlenir, TestFlight'a bir şey gitmez.
- Yükleme Rushpaca reposundan yapılır, çünkü Apple hesap anahtarları orada: **Actions > Taş Fırın TestFlight > Run workflow > yukle**. Notlar `ios/TestFlight-notlar.txt` dosyasından alınır, mağaza incelemesine gönderilmez.
- Paket kimliği: `com.canart99.tasfirin`.
