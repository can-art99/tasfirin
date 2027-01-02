# Taş Fırın · Android

Paket adı `com.canart99.tasfirin`. Oyun dosyaları derleme sırasında doğrudan depodan alınır. İnternet izni gerekmez. Kayıtlar cihazdaki WebView depolamasındadır. Test paketinin kimliği .debug ile biter ve kayıtları ayrıdır.

## Derleme

JDK 17, Android SDK 36 ve Gradle 8.11.1 ile depo kökünde `gradle -p android assembleDebug bundleRelease` çalıştırın. Actions aynı işlemi yapar ve paketlerdeki temel dosyaları kaynaklarıyla karşılaştırır.

- TasFirin-test.apk doğrudan cihazda denenebilir. Farklı çalıştırmalarda geçici debug imzası değişebilir. Test uygulamasını kaldırmak yerel ilerlemeyi siler.
- TasFirin-unsigned.aab imzasız ara çıktıdır. Play'e yüklemeyin.
- İmzalama ayrı bir çalıştırıcıda TASFIRIN_UPLOAD_PEM_B64 sırrıyla yapılır. Bu kayıt özel anahtar ve sertifikayı içerir. Silmeyin ve depoya eklemeyin.
- TasFirin-Play çıktısındaki TasFirin.aab dosyasını Play Console'a yükleyin. tasfirin-upload.crt açık sertifikadır. SHA256SUMS dosyası bütünlük kontrolü içindir. Google Play'e otomatik gönderim yoktur.
- Her yeni çalıştırma sürüm kodunu artırır. Aynı çalışmayı yeniden denemek sürüm kodunu değiştirmez.

## Cihaz kontrolü

Uçak modunda açılışı, ilk müşteri siparişini, hamur sürüklemeyi ve sesleri kontrol edin. Arka plana geçip geri dönün. Gün sonrasında kapatıp yeniden açarak kaydı doğrulayın. Çentikli telefon ve tablette iki yatay yönü de deneyin. iOS titreşim köprüsü Android'de etkin değildir.

## Türkçe mağaza taslağı

**Taş Fırın**

Hamuru şekillendir, pideleri pişir ve mahallenin fırınını işlet.

Fırının kepengini aç ve ilk müşterini karşıla. Siparişi dinle, hamura şekil ver, susamını serp ve küreği hazırla. Pideyi tam kıvamında çıkarıp müşterine teslim et. Gün sonunda kazancına bak ve ertesi gün için fırınını geliştir.
