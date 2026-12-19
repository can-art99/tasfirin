# Taş Fırın

Mahalle fırınında ekmek, simit ve pide yap. Küreği fırına sür, pişen ürünleri müşterilere sat veya ekmeği askıya as. Telefonunu yatay tutarak oynayabilirsin.

[Oyunu aç](https://can-art99.github.io/tasfirin/) · [Doğrudan dükkâna gir](https://can-art99.github.io/tasfirin/?oyna=1)

Pideye tırnak atmak için parmağını hamurda çapraz kaydır. Ters yönde de çizgiler çekerek baklava deseni oluştur. Simit ve pideyi sade bırakabilir, susam veya çörekotu serpebilir ya da ikisini karıştırabilirsin. Miktarı sen belirlersin. Özel siparişlerde müşterinin isteğine dikkat et.

## Dosyalar (`js/`)

| Dosya | İçerik |
|---|---|
| `ayarlar.js` | Süreler, fiyatlar, pişme hızları, ses dosyası listesi |
| `temel.js` | Tuval, ölçek, yardımcılar |
| `ses.js` | Ses motoru |
| `ustalik.js` | Pideye tırnak atma, serpme ve özel siparişler |
| `oynanis.js` | Kurallar, dokunma, müşteriler |
| `cizim.js` | Ekmek, simit, kürek, kişiler |
| `pastel.js` | Tezgâh ve ürün çizimleri |
| `arkaplan.js` | Fırın ve dükkân arka planı |
| `sahneler.js` | Ekranlar, göstergeler, ipuçları |
| `baslat.js` | Boyutlandırma ve oyun döngüsü |

Derleme adımı yok. Bir dosya değişince `index.html` içindeki `?v=` sayısı artırılır, yoksa telefon eski sürümü gösterebilir.
