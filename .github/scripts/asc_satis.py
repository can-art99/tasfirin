"""Uygulama içi satın alınan görünüşleri App Store Connect'te kurar: ad, açıklama, fiyat, ülke, inceleme görseli. İNCELEMEYE GÖNDERMEZ. Tekrar çalıştırılabilir."""
import hashlib, json, os, sys, time, urllib.request
from asc_ortak import call, uygulama, Hata, BUNDLE
HAM = "https://raw.githubusercontent.com/can-art99/tasfirin/magaza-medya/"
URUN = json.load(open("ios/urunler.json"))
BOLUM = dict(paket="Paketler", tema="Dükkân", firin="Fırın", kurek="Kürek", kasa="Kasa", sepet="Sepet", sus="Masa süsü", kedi="Kedi")
NOT = "Cosmetic look only, no gameplay effect. On the start screen tap \"Mağaza\" (bottom left) > \"Görünüm\" tab > \"%s\". Tap the card to preview it in the shop, then tap the price button to buy. Non-consumable, restorable with \"Satın alımları geri yükle\"."
app = uygulama(BUNDLE)["id"]; sorun = 0
def tek(t, i): return {"data": {"type": t, "id": i}}
def dene(f, *a, **k):
    try: return call(*((f,) + a), **k)
    except Hata as e:
        if " 404" in str(e): return {}
        raise
# Uygulamanın satışa açık olduğu ülkeler. Uygulamada henüz seçilmediyse bütün ülkeler: ürün zaten yalnızca uygulamanın olduğu ülkede satılır.
try:
    av = call("GET", f"/apps/{app}/appAvailabilityV2")["data"]["id"]
    ulke = [x["relationships"]["territory"]["data"]["id"] for x in call("GET", f"/v2/appAvailabilities/{av}/territoryAvailabilities", limit=200, include="territory")["data"] if x["attributes"]["available"]]
except Hata as e:
    if " 404" not in str(e): raise
    ulke = []
if not ulke: ulke = [x["id"] for x in call("GET", "/territories", limit=200)["data"]]; print("Uygulamanın ülkeleri seçilmemiş, bütün ülkeler kullanılıyor")
print("Ülke sayısı", len(ulke))
var = {x["attributes"]["productId"]: x for x in call("GET", f"/apps/{app}/inAppPurchasesV2", limit=200)["data"]}
for u in URUN:
    kod, ad, acik, tl = u["kod"], u["ad"], u["acik"], u["tl"]; pid = f"{BUNDLE}.{kod}"; tur = BOLUM[u["tur"]]
    try:
        at = dict(name=ad, reviewNote=NOT % tur, familySharable=False)
        if pid in var: i = var[pid]["id"]; call("PATCH", f"/v2/inAppPurchases/{i}", {"data": {"type": "inAppPurchases", "id": i, "attributes": dict(name=ad, reviewNote=at["reviewNote"])}})
        else: i = call("POST", "/v2/inAppPurchases", {"data": {"type": "inAppPurchases", "attributes": dict(at, productId=pid, inAppPurchaseType="NON_CONSUMABLE"), "relationships": {"app": tek("apps", app)}}})["data"]["id"]
        for dl, ad_, ac_ in (("tr", ad, acik),):
          l = next((x for x in call("GET", f"/v2/inAppPurchases/{i}/inAppPurchaseLocalizations")["data"] if x["attributes"]["locale"] == dl), None)
          if not l: call("POST", "/inAppPurchaseLocalizations", {"data": {"type": "inAppPurchaseLocalizations", "attributes": dict(name=ad_, description=ac_, locale=dl), "relationships": {"inAppPurchaseV2": tek("inAppPurchases", i)}}})
          elif (l["attributes"]["name"], l["attributes"]["description"]) != (ad_, ac_): call("PATCH", f"/inAppPurchaseLocalizations/{l['id']}", {"data": {"type": "inAppPurchaseLocalizations", "id": l["id"], "attributes": dict(name=ad_, description=ac_)}})
        call("POST", "/inAppPurchaseAvailabilities", {"data": {"type": "inAppPurchaseAvailabilities", "attributes": {"availableInNewTerritories": False}, "relationships": {"inAppPurchase": tek("inAppPurchases", i), "availableTerritories": {"data": [{"type": "territories", "id": u} for u in ulke]}}}})
        N = call("GET", f"/v2/inAppPurchases/{i}/pricePoints", **{"filter[territory]": "TUR", "limit": 8000})["data"]
        n = min(N, key=lambda x: abs(float(x["attributes"]["customerPrice"]) - tl)); f = n["attributes"]["customerPrice"]
        call("POST", "/inAppPurchasePriceSchedules", {"data": {"type": "inAppPurchasePriceSchedules", "relationships": {"inAppPurchase": tek("inAppPurchases", i), "baseTerritory": tek("territories", "TUR"), "manualPrices": {"data": [{"type": "inAppPurchasePrices", "id": "${f}"}]}}},
             "included": [{"type": "inAppPurchasePrices", "id": "${f}", "attributes": {"startDate": None}, "relationships": {"inAppPurchaseV2": tek("inAppPurchases", i), "inAppPurchasePricePoint": tek("inAppPurchasePricePoints", n["id"])}}]})
        try: es = call("GET", f"/inAppPurchasePricePoints/{n['id']}/equalizations", **{"filter[territory]": "USA,DEU", "include": "territory"})["data"]; es = [x["attributes"]["customerPrice"] for x in es]
        except Hata: es = "?"
        d = f"TasFirin-Satis-{kod.replace('.', '-')}.jpg"; b = urllib.request.urlopen(HAM + d, timeout=60).read(); md = hashlib.md5(b).hexdigest()
        g = dene("GET", f"/v2/inAppPurchases/{i}/appStoreReviewScreenshot").get("data")
        if g and g["attributes"].get("sourceFileChecksum") != md: call("DELETE", f"/inAppPurchaseAppStoreReviewScreenshots/{g['id']}"); g = None
        if not g:
            g = call("POST", "/inAppPurchaseAppStoreReviewScreenshots", {"data": {"type": "inAppPurchaseAppStoreReviewScreenshots", "attributes": dict(fileName=d, fileSize=len(b)), "relationships": {"inAppPurchaseV2": tek("inAppPurchases", i)}}})["data"]
            for o in g["attributes"]["uploadOperations"]: urllib.request.urlopen(urllib.request.Request(o["url"], method=o["method"], data=b[o["offset"]:o["offset"] + o["length"]], headers={h["name"]: h["value"] for h in o["requestHeaders"]}), timeout=120).read()
            call("PATCH", f"/inAppPurchaseAppStoreReviewScreenshots/{g['id']}", {"data": {"type": "inAppPurchaseAppStoreReviewScreenshots", "id": g["id"], "attributes": dict(uploaded=True, sourceFileChecksum=md)}})
        print("TAMAM", kod, ad, f, "TL, ABD/Almanya:", es)
    except Exception as e: sorun += 1; print("SORUN", kod, str(e)[:700])
time.sleep(20)
for x in call("GET", f"/apps/{app}/inAppPurchasesV2", limit=200)["data"]: print("DURUM", x["attributes"]["productId"], x["attributes"]["state"])
sys.exit(bool(sorun))
