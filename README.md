# Taş Fırın

Yatay oynanan mahalle fırını oyunu: hamura şekil ver, çizik at, susamla, küreğe diz, kömürlü fırına sür, rengine bakıp çıkar, sat ya da askıya as.

**Test sürümü:** https://can-art99.github.io/tasfirin/test/

## Çalışma düzeni

- Yenilikler önce `test/` klasörüne gelir ve telefonda denenir.
- Ana oyun (kök klasör) yalnızca onaydan sonra güncellenir. Şu an boş.

## Dosyalar (`test/js/`)

| Dosya | İçerik |
|---|---|
| `ayarlar.js` | Süreler, fiyatlar, pişme hızları, ses dosyası listesi |
| `temel.js` | Tuval, ölçek, yardımcılar |
| `ses.js` | Ses motoru |
| `oynanis.js` | Kurallar, dokunma, müşteriler |
| `cizim.js` | Ekmek, simit, kürek, kişiler |
| `arkaplan.js` | Fırın ve dükkân arka planı |
| `sahneler.js` | Ekranlar, göstergeler, ipuçları |
| `baslat.js` | Boyutlandırma ve oyun döngüsü |

Derleme adımı yok. Bir dosya değişince `test/index.html` içindeki `?v=` sayısı artırılır, yoksa telefon eski sürümü gösterebilir.
