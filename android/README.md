# Taş Fırın · Android

Paket adı `com.canart99.tasfirin`. Oyun dosyaları derleme sırasında doğrudan depodan alınır. İnternet izni gerekmez. Kayıtlar cihazdaki WebView depolamasındadır. Test paketinin kimliği .debug ile biter ve kayıtları ayrıdır.

## Derleme

JDK 17, Android SDK 36 ve Gradle 8.11.1 ile depo kökünde `gradle -p android assembleDebug bundleRelease` çalıştırın. Actions aynı işlemi yapar ve paketlerdeki temel dosyaları kaynaklarıyla karşılaştırır.

- TasFirin-test.apk doğrudan cihazda denenebilir. Farklı çalıştırmalarda geçici debug imzası değişebilir. Test uygulamasını kaldırmak yerel ilerlemeyi siler.
- TasFirin-unsigned.aab imzasız ara çıktıdır. Play'e yüklemeyin.
- İmzalı sürüm için kalıcı yükleme anahtarını güvenli bir yerde yedekleyin. GitHub Actions secrets bölümünde TASFIRIN_UPLOAD_BASE64 (JKS dosyasının Base64 değeri), TASFIRIN_STORE_PASSWORD, TASFIRIN_KEY_ALIAS ve TASFIRIN_KEY_PASSWORD tanımlayın. Anahtarları depoya eklemeyin.
- Birleştirmeden sonra Actions altında Tas Firin Android akışını main üzerinde elle başlatın. TasFirin-play.aab çıktısını Play Console dahili test sürümünde kullanın. Otomatik gönderim yoktur. Yeni sürüm kodu için akışı yeniden başlatın, eski çalışmayı tekrar denemek aynı kodu kullanır.

## Cihaz kontrolü

Uçak modunda açılışı, ilk müşteri siparişini, hamur sürüklemeyi ve sesleri kontrol edin. Arka plana geçip geri dönün. Gün sonrasında kapatıp yeniden açarak kaydı doğrulayın. Çentikli telefon ve tablette iki yatay yönü de deneyin. iOS titreşim köprüsü Android'de etkin değildir.

## Türkçe mağaza taslağı

**Taş Fırın**

Hamuru şekillendir, pideleri pişir ve mahallenin fırınını işlet.

Fırının kepengini aç ve ilk müşterini karşıla. Siparişi dinle, hamura şekil ver, susamını serp ve küreği hazırla. Pideyi tam kıvamında çıkarıp müşterine teslim et. Gün sonunda kazancına bak ve ertesi gün için fırınını geliştir.
