"""App Store sayfasını doldurur: metin, altı görsel, tanıtım videosu. İncelemeye GÖNDERMEZ.
Fiyat, ülke ve yaş sınırına dokunmaz, yalnızca durumlarını yazar."""
import hashlib, os, re, sys, time, urllib.request
from asc_ortak import call, uygulama, Hata, BUNDLE

SITE, DIL = "https://can-art99.github.io/tasfirin/", "tr"
VIDEO = "https://raw.githubusercontent.com/can-art99/tasfirin/magaza-medya/Tas-Firin-tanitim.mp4"
ACIK = {"PREPARE_FOR_SUBMISSION", "DEVELOPER_REJECTED", "REJECTED", "METADATA_REJECTED", "INVALID_BINARY"}
s = open("magaza/metin.md").read()
tek = lambda k: re.search(rf"^{k}: (.+)$", s, re.M)[1].strip()
bolum = lambda k: re.search(rf"^## {k}\n(.*?)(?=^## |\Z)", s, re.M | re.S)[1].strip()

a = uygulama(BUNDLE)
if not a: sys.exit("SORUN uygulama kaydı yok")
app = a["id"]; print("DURUM ana dil", a["attributes"].get("primaryLocale"))
if a["attributes"]["bundleId"] != "com.canart99.tasfirin": sys.exit("SORUN başka uygulama")
hepsi = call("GET", f"/apps/{app}/appStoreVersions", limit=20)["data"]
for v in hepsi: print("DURUM sürüm", v["attributes"]["versionString"], v["attributes"]["appStoreState"])
v = next((v for v in hepsi if v["attributes"]["platform"] == "IOS" and v["attributes"]["appStoreState"] in ACIK), None)
if not v:
    if hepsi: sys.exit("SORUN düzenlenebilir sürüm yok")
    v = call("POST", "/appStoreVersions", {"data": {"type": "appStoreVersions", "attributes": {"platform": "IOS", "versionString": "1.0", "releaseType": "MANUAL"}, "relationships": {"app": {"data": {"type": "apps", "id": app}}}}})["data"]
elif v["attributes"].get("releaseType") != "MANUAL":
    call("PATCH", f"/appStoreVersions/{v['id']}", {"data": {"type": "appStoreVersions", "id": v["id"], "attributes": {"releaseType": "MANUAL"}}})

def dil(yol, tur, ebeveyn, eb_id, oz):
    l = next((x for x in call("GET", yol, limit=50)["data"] if x["attributes"]["locale"] == DIL), None)
    if l: return call("PATCH", f"/{tur}/{l['id']}", {"data": {"type": tur, "id": l["id"], "attributes": oz}})["data"]
    return call("POST", f"/{tur}", {"data": {"type": tur, "attributes": {"locale": DIL, **oz}, "relationships": {ebeveyn[0]: {"data": {"type": ebeveyn[1], "id": eb_id}}}}})["data"]

bilgi = next(i for i in call("GET", f"/apps/{app}/appInfos")["data"] if (i["attributes"].get("state") or i["attributes"].get("appStoreState")) in ACIK)
dil(f"/appInfos/{bilgi['id']}/appInfoLocalizations", "appInfoLocalizations", ("appInfo", "appInfos"), bilgi["id"],
    {"name": tek("Ad"), "subtitle": tek("Alt başlık"), "privacyPolicyUrl": SITE + "gizlilik.html"})
print("TAMAM ad, alt başlık, gizlilik bağlantısı")
loc = dil(f"/appStoreVersions/{v['id']}/appStoreVersionLocalizations", "appStoreVersionLocalizations", ("appStoreVersion", "appStoreVersions"), v["id"],
    {"description": bolum("Açıklama"), "keywords": tek("Anahtar kelimeler"), "promotionalText": bolum("Tanıtım metni"), "supportUrl": SITE + "destek.html"})
print("TAMAM açıklama, anahtar kelimeler, tanıtım metni, destek bağlantısı")
try:
    not_ = {"notes": bolum("İnceleme notu"), "demoAccountRequired": False}
    try: d = call("GET", f"/appStoreVersions/{v['id']}/appStoreReviewDetail").get("data")
    except Hata: d = None
    if d: call("PATCH", f"/appStoreReviewDetails/{d['id']}", {"data": {"type": "appStoreReviewDetails", "id": d["id"], "attributes": not_}})
    else: call("POST", "/appStoreReviewDetails", {"data": {"type": "appStoreReviewDetails", "attributes": not_, "relationships": {"appStoreVersion": {"data": {"type": "appStoreVersions", "id": v["id"]}}}}})
    print("TAMAM inceleme notu", "iletişim var" if d and d["attributes"].get("contactEmail") else "iletişim bilgisi boş")
except Hata as e: print("SORUN inceleme notu", e)

def parcala(ops, veri):
    for o in ops:
        r = urllib.request.Request(o["url"], method=o["method"], data=veri[o["offset"]:o["offset"] + o["length"]], headers={h["name"]: h["value"] for h in o["requestHeaders"]})
        urllib.request.urlopen(r, timeout=300).read()
def kume(kset, tur, alan, deger):
    k = next((x for x in call("GET", f"/appStoreVersionLocalizations/{loc['id']}/{kset}", limit=50)["data"] if x["attributes"][alan] == deger), None)
    return k or call("POST", f"/{kset}", {"data": {"type": kset, "attributes": {alan: deger}, "relationships": {"appStoreVersionLocalization": {"data": {"type": "appStoreVersionLocalizations", "id": loc["id"]}}}}})["data"]
def yukle(kset, tur, bag, k, dosyalar, ek={}):
    eski = call("GET", f"/{kset}/{k['id']}/{tur}", limit=20)["data"]
    yab = [x for x in eski if not x["attributes"]["fileName"].startswith("Tas-Firin")]
    if yab: sys.exit(f"SORUN {tur}: içinde bizim koymadığımız {len(yab)} dosya var, dokunulmadı")
    for x in eski: call("DELETE", f"/{tur}/{x['id']}")
    ids = []
    for ad, veri in dosyalar:
        x = call("POST", f"/{tur}", {"data": {"type": tur, "attributes": {"fileName": ad, "fileSize": len(veri), **ek}, "relationships": {bag: {"data": {"type": kset, "id": k["id"]}}}}})["data"]
        parcala(x["attributes"]["uploadOperations"], veri)
        call("PATCH", f"/{tur}/{x['id']}", {"data": {"type": tur, "id": x["id"], "attributes": {"uploaded": True, "sourceFileChecksum": hashlib.md5(veri).hexdigest()}}})
        ids.append(x["id"])
    return ids
def bekle(tur, ids, sn, alan):
    son = time.time() + sn
    while True:
        d = [call("GET", f"/{tur}/{i}")["data"]["attributes"].get(alan) or {} for i in ids]
        st = [x.get("state") for x in d]
        if all(x in ("COMPLETE", "FAILED") for x in st) or time.time() > son: return st, [x.get("errors") for x in d if x.get("errors")]
        time.sleep(10)

k = kume("appScreenshotSets", "appScreenshots", "screenshotDisplayType", "APP_IPHONE_67")
ids = yukle("appScreenshotSets", "appScreenshots", "appScreenshotSet", k, [(f"Tas-Firin-{i}.jpg", open(f"magaza/Tas-Firin-{i}.jpg", "rb").read()) for i in range(1, 7)])
call("PATCH", f"/appScreenshotSets/{k['id']}/relationships/appScreenshots", {"data": [{"type": "appScreenshots", "id": i} for i in ids]})
st, h = bekle("appScreenshots", ids, 240, "assetDeliveryState"); print("TAMAM" if set(st) == {"COMPLETE"} else "SORUN", "görseller", st, h)
video = urllib.request.urlopen(VIDEO, timeout=120).read()
k = kume("appPreviewSets", "appPreviews", "previewType", "IPHONE_67")
ids = yukle("appPreviewSets", "appPreviews", "appPreviewSet", k, [("Tas-Firin-tanitim.mp4", video)], {"mimeType": "video/mp4", "previewFrameTimeCode": "00:00:12:00"})
st, h = bekle("appPreviews", ids, 900, "assetDeliveryState"); x = call("GET", f"/appPreviews/{ids[0]}")["data"]["attributes"]
print("TAMAM" if st == ["COMPLETE"] else "SORUN", "video", st, h, x.get("videoDeliveryState"), "kapak", x.get("previewFrameTimeCode"))

def bak(ad, f):
    try: print("DURUM", ad, f())
    except Hata as e: print("DURUM", ad, "yok" if " 404" in str(e) else e)
bak("kategori", lambda: (call("GET", f"/appInfos/{bilgi['id']}/primaryCategory").get("data") or {}).get("id"))
bak("yaş sınırı", lambda: bilgi["attributes"].get("appStoreAgeRating"))
bak("ülke", lambda: bool(call("GET", f"/apps/{app}/appAvailabilityV2").get("data")))
bak("fiyat", lambda: bool(call("GET", f"/apps/{app}/appPriceSchedule").get("data")))
bak("bağlı derleme", lambda: bool(call("GET", f"/appStoreVersions/{v['id']}/build").get("data")))
bak("telif", lambda: bool(v["attributes"].get("copyright")))
