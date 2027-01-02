"""Yayındaki oyunun güncellemesini hazırlar ve Apple incelemesine GÖNDERİR. Yayın elle kalır. Eksik varsa göndermez."""
import hashlib, re, sys, time, urllib.request
from asc_ortak import call, uygulama, Hata, BUNDLE
SURUM, DERLEME, ONCEKI = "1.1", "1.25", "1.0.1"
YENI = "• Oyun artık İngilizce de oynanıyor. Dili giriş ekranında Ayarlar'ın sol üstünden değiştirebilirsin."
SITE, VIDEO = "https://can-art99.github.io/tasfirin/", "https://raw.githubusercontent.com/can-art99/tasfirin/magaza-medya/Tas-Firin-trailer-EN.mp4"
DILLER = ["en-US", "en-GB"]
m = open("magaza/metin-en.md").read()
tek = lambda k: re.search(rf"^{k}: (.+)$", m, re.M)[1].strip()
bolum = lambda k: re.search(rf"^## {k}\n(.*?)(?=^## |\Z)", m, re.M | re.S)[1].strip()
if BUNDLE != "com.canart99.tasfirin": sys.exit("SORUN başka uygulama")
app = uygulama(BUNDLE)["id"]
b = next((x for x in call("GET", "/builds", limit=10, sort="-uploadedDate", **{"filter[app]": app, "filter[processingState]": "VALID"})["data"] if x["attributes"]["version"] == DERLEME), None)
if not b: sys.exit("SORUN derleme yok")
if call("GET", f"/builds/{b['id']}/preReleaseVersion")["data"]["attributes"]["version"] != SURUM: sys.exit("SORUN derleme başka sürümün")
hepsi = call("GET", f"/apps/{app}/appStoreVersions", limit=20)["data"]
print("DURUM sürümler", [(x["attributes"]["versionString"], x["attributes"]["appStoreState"]) for x in hepsi])
if not any(x["attributes"]["versionString"] == ONCEKI and x["attributes"]["appStoreState"] in ("READY_FOR_SALE", "PROCESSING_FOR_APP_STORE", "PROCESSING_FOR_DISTRIBUTION") for x in hepsi): sys.exit("SORUN önceki sürüm daha yayınlanmamış")
v = next((x for x in hepsi if x["attributes"]["versionString"] == SURUM), None)
if v and v["attributes"]["appStoreState"] not in ("PREPARE_FOR_SUBMISSION", "READY_FOR_REVIEW", "DEVELOPER_REJECTED"): sys.exit("SORUN sürüm zaten gönderilmiş")
if not v:
    v = call("POST", "/appStoreVersions", {"data": {"type": "appStoreVersions", "attributes": {"platform": "IOS", "versionString": SURUM, "releaseType": "MANUAL"}, "relationships": {"app": {"data": {"type": "apps", "id": app}}}}})["data"]
    print("TAMAM sürüm açıldı"); time.sleep(5)
call("PATCH", f"/appStoreVersions/{v['id']}", {"data": {"type": "appStoreVersions", "id": v["id"], "attributes": {"releaseType": "MANUAL"}, "relationships": {"build": {"data": {"type": "builds", "id": b["id"]}}}}})
KAPALI = ("READY_FOR_SALE", "READY_FOR_DISTRIBUTION", "REPLACED_WITH_NEW_VERSION", "REPLACED_WITH_NEW_INFO", "ACCEPTED")
bilgi = [x for x in call("GET", f"/apps/{app}/appInfos")["data"] if (x["attributes"].get("state") or x["attributes"].get("appStoreState")) not in KAPALI]
if len(bilgi) != 1: sys.exit(f"SORUN düzenlenecek uygulama bilgisi {len(bilgi)}")
def dil(yol, tur, bag, tur2, eb, yer, oz):
    l = next((x for x in call("GET", yol, limit=50)["data"] if x["attributes"]["locale"] == yer), None)
    if l: return call("PATCH", f"/{tur}/{l['id']}", {"data": {"type": tur, "id": l["id"], "attributes": oz}})["data"]
    return call("POST", f"/{tur}", {"data": {"type": tur, "attributes": {"locale": yer, **oz}, "relationships": {bag: {"data": {"type": tur2, "id": eb}}}}})["data"]
def yukle(loc, kset, tur, bag, alan, deger, dosyalar, ek={}):
    k = next((x for x in call("GET", f"/appStoreVersionLocalizations/{loc}/{kset}", limit=50)["data"] if x["attributes"][alan] == deger), None) or call("POST", f"/{kset}", {"data": {"type": kset, "attributes": {alan: deger}, "relationships": {"appStoreVersionLocalization": {"data": {"type": "appStoreVersionLocalizations", "id": loc}}}}})["data"]
    eski = call("GET", f"/{kset}/{k['id']}/{tur}", limit=20)["data"]
    if any(not x["attributes"]["fileName"].startswith("Tas-Firin") for x in eski): sys.exit(f"SORUN {tur}: bizim koymadığımız dosya var")
    if [(x["attributes"]["fileName"], x["attributes"].get("sourceFileChecksum"), (x["attributes"].get("assetDeliveryState") or {}).get("state")) for x in eski] == [(ad, hashlib.md5(d).hexdigest(), "COMPLETE") for ad, d in dosyalar]: return [x["id"] for x in eski]
    for x in eski: call("DELETE", f"/{tur}/{x['id']}")
    ids = []
    for ad, d in dosyalar:
        x = call("POST", f"/{tur}", {"data": {"type": tur, "attributes": {"fileName": ad, "fileSize": len(d), **ek}, "relationships": {bag: {"data": {"type": kset, "id": k["id"]}}}}})["data"]
        for o in x["attributes"]["uploadOperations"]: urllib.request.urlopen(urllib.request.Request(o["url"], method=o["method"], data=d[o["offset"]:o["offset"] + o["length"]], headers={h["name"]: h["value"] for h in o["requestHeaders"]}), timeout=300).read()
        call("PATCH", f"/{tur}/{x['id']}", {"data": {"type": tur, "id": x["id"], "attributes": {"uploaded": True, "sourceFileChecksum": hashlib.md5(d).hexdigest()}}}); ids.append(x["id"])
    if tur == "appScreenshots": call("PATCH", f"/{kset}/{k['id']}/relationships/{tur}", {"data": [{"type": tur, "id": i} for i in ids]})
    return ids
def bekle(tur, ids, sn):
    bit = time.time() + sn
    while True:
        st = [(call("GET", f"/{tur}/{i}")["data"]["attributes"].get("assetDeliveryState") or {}).get("state") for i in ids]
        if all(x in ("COMPLETE", "FAILED") for x in st) or time.time() > bit: break
        time.sleep(10)
    print("DURUM", tur, st)
    if set(st) != {"COMPLETE"}: sys.exit(f"SORUN {tur} işlenmedi, GÖNDERİLMEDİ")
gor = [(f"Tas-Firin-EN-{i}.jpg", open(f"magaza/Tas-Firin-EN-{i}.jpg", "rb").read()) for i in range(1, 7)]
video = urllib.request.urlopen(VIDEO, timeout=120).read(); g, o = [], []
for y in DILLER:
    dil(f"/appInfos/{bilgi[0]['id']}/appInfoLocalizations", "appInfoLocalizations", "appInfo", "appInfos", bilgi[0]["id"], y, {"name": tek("Ad"), "subtitle": tek("Alt başlık"), "privacyPolicyUrl": SITE + "privacy.html"})
    l = dil(f"/appStoreVersions/{v['id']}/appStoreVersionLocalizations", "appStoreVersionLocalizations", "appStoreVersion", "appStoreVersions", v["id"], y, {"description": bolum("Açıklama"), "keywords": tek("Anahtar kelimeler"), "promotionalText": bolum("Tanıtım metni"), "supportUrl": SITE + "support.html", "whatsNew": bolum("Yenilikler")})
    g += yukle(l["id"], "appScreenshotSets", "appScreenshots", "appScreenshotSet", "screenshotDisplayType", "APP_IPHONE_67", gor)
    o += yukle(l["id"], "appPreviewSets", "appPreviews", "appPreviewSet", "previewType", "IPHONE_67", [("Tas-Firin-trailer-EN.mp4", video)], {"mimeType": "video/mp4", "previewFrameTimeCode": "00:00:12:00"})
    print("TAMAM sayfa", y)
bekle("appScreenshots", g, 400); bekle("appPreviews", o, 1200)
diller = call("GET", f"/appStoreVersions/{v['id']}/appStoreVersionLocalizations", limit=50)["data"]
for l in diller:
    if l["attributes"]["locale"] == "tr": call("PATCH", f"/appStoreVersionLocalizations/{l['id']}", {"data": {"type": "appStoreVersionLocalizations", "id": l["id"], "attributes": {"whatsNew": YENI}}})
    a = call("GET", f"/appStoreVersionLocalizations/{l['id']}")["data"]["attributes"]
    n = sum(len(call("GET", f"/appScreenshotSets/{x['id']}/appScreenshots", limit=20)["data"]) for x in call("GET", f"/appStoreVersionLocalizations/{l['id']}/appScreenshotSets", limit=20)["data"])
    w = sum(len(call("GET", f"/appPreviewSets/{x['id']}/appPreviews", limit=5)["data"]) for x in call("GET", f"/appStoreVersionLocalizations/{l['id']}/appPreviewSets", limit=20)["data"])
    print("DURUM dil", a["locale"], "açıklama", len(a.get("description") or ""), "yenilik", bool(a.get("whatsNew")), "görsel", n, "video", w)
    if not (a.get("description") and a.get("supportUrl") and a.get("whatsNew") and n == 6 and w == 1): sys.exit("SORUN mağaza sayfası eksik, GÖNDERİLMEDİ")
if {l["attributes"]["locale"] for l in diller} != {"tr", *DILLER}: sys.exit("SORUN diller beklenen gibi değil")
r = call("GET", f"/appStoreVersions/{v['id']}/appStoreReviewDetail").get("data")
if not r or not all(r["attributes"].get(x) for x in ("contactFirstName", "contactLastName", "contactPhone", "contactEmail")): sys.exit("SORUN inceleme iletişim bilgisi eksik")
call("PATCH", f"/appStoreReviewDetails/{r['id']}", {"data": {"type": "appStoreReviewDetails", "id": r["id"], "attributes": {"notes": bolum("İnceleme notu")}}})
print("TAMAM inceleme notu")
s = call("GET", f"/appStoreVersions/{v['id']}")["data"]["attributes"]; print("DURUM sürüm", s["versionString"], s["releaseType"], "derleme", call("GET", f"/appStoreVersions/{v['id']}/build")["data"]["attributes"]["version"])
if s["releaseType"] != "MANUAL": sys.exit("SORUN yayın elle değil")
acik = [x for x in call("GET", "/reviewSubmissions", limit=20, **{"filter[app]": app, "filter[platform]": "IOS"})["data"] if x["attributes"]["state"] not in ("COMPLETE", "CANCELING")]
if len(acik) > 1 or any(x["attributes"]["state"] != "READY_FOR_REVIEW" for x in acik): sys.exit("SORUN zaten süren bir gönderim var")
p = acik[0] if acik else call("POST", "/reviewSubmissions", {"data": {"type": "reviewSubmissions", "attributes": {"platform": "IOS"}, "relationships": {"app": {"data": {"type": "apps", "id": app}}}}})["data"]
def icinde(): return [(x.get("relationships", {}).get("appStoreVersion", {}).get("data") or {}).get("id") for x in call("GET", f"/reviewSubmissions/{p['id']}/items", limit=50, include="appStoreVersion")["data"]]
if not icinde(): call("POST", "/reviewSubmissionItems", {"data": {"type": "reviewSubmissionItems", "relationships": {"reviewSubmission": {"data": {"type": "reviewSubmissions", "id": p["id"]}}, "appStoreVersion": {"data": {"type": "appStoreVersions", "id": v["id"]}}}}})
if icinde() != [v["id"]]: sys.exit("SORUN paket beklenen gibi değil, GÖNDERİLMEDİ")
call("PATCH", f"/reviewSubmissions/{p['id']}", {"data": {"type": "reviewSubmissions", "id": p["id"], "attributes": {"submitted": True}}})
time.sleep(8)
print("TAMAM gönderildi", call("GET", f"/reviewSubmissions/{p['id']}")["data"]["attributes"]["state"])
print("DURUM sürümler", [(x["attributes"]["versionString"], x["attributes"]["appStoreState"]) for x in call("GET", f"/apps/{app}/appStoreVersions", limit=20)["data"]])
