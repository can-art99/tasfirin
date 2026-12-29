"""Yayın ayarları: kategori, yaş sınırı, ülke (Türkiye), fiyat (ücretsiz), telif, inceleme iletişimi, video kapağı.
İncelemeye GÖNDERMEZ. İletişim bilgisi öbür oyunun kaydından kopyalanır, kayıtlara yazdırılmaz."""
import hashlib, os, sys, time, urllib.request
from asc_ortak import call, uygulama, Hata, BUNDLE
ACIK = {"PREPARE_FOR_SUBMISSION", "DEVELOPER_REJECTED", "REJECTED", "METADATA_REJECTED", "INVALID_BINARY"}
if BUNDLE != "com.canart99.tasfirin": sys.exit("SORUN başka uygulama")
app = uygulama(BUNDLE)["id"]
v = next(x for x in call("GET", f"/apps/{app}/appStoreVersions", limit=20)["data"] if x["attributes"]["appStoreState"] in ACIK)
bilgi = next(i for i in call("GET", f"/apps/{app}/appInfos")["data"] if (i["attributes"].get("state") or i["attributes"].get("appStoreState")) in ACIK)
def adim(ad, f):
    try: print("TAMAM", ad, f() or "")
    except Hata as e: print("SORUN", ad, str(e).replace("\n", " "))
    except Exception as e: print("SORUN", ad, type(e).__name__)
kat = lambda k: {"data": {"type": "appCategories", "id": k}}
adim("kategori", lambda: call("PATCH", f"/appInfos/{bilgi['id']}", {"data": {"type": "appInfos", "id": bilgi["id"], "relationships": {"primaryCategory": kat("GAMES"), "primarySubcategoryOne": kat("GAMES_SIMULATION"), "primarySubcategoryTwo": kat("GAMES_CASUAL")}}}) and None)
adim("telif", lambda: call("PATCH", f"/appStoreVersions/{v['id']}", {"data": {"type": "appStoreVersions", "id": v["id"], "attributes": {"copyright": "2026 Erol Can Turşucu"}}}) and None)

def yas():
    d = call("GET", f"/appInfos/{bilgi['id']}/ageRatingDeclaration")["data"]; o = d["attributes"]; print("DURUM yaş alanları", sorted(o))
    evet = {"advertising", "gambling", "healthOrWellnessTopics", "lootBox", "messagingAndChat", "parentalControls", "ageAssurance", "unrestrictedWebAccess", "userGeneratedContent", "datingAndRelationships", "sharedLocation", "socialMedia", "socialMediaAgeRestricted"}
    atla = {"kidsAgeBand", "ageRatingOverride", "ageRatingOverrideV2", "koreaAgeRatingOverride", "developerAgeRatingInfoUrl", "gracRatingClassificationNumber"}
    yeni = {k: (False if k in evet else "NONE") for k in o if k not in atla}
    call("PATCH", f"/ageRatingDeclarations/{d['id']}", {"data": {"type": "ageRatingDeclarations", "id": d["id"], "attributes": yeni}})
    return call("GET", f"/appInfos/{bilgi['id']}")["data"]["attributes"].get("appStoreAgeRating")
adim("yaş sınırı", yas)

def ulke():
    try:
        av = call("GET", f"/apps/{app}/appAvailabilityV2")["data"]; ac = [x for x in call("GET", f"/v2/appAvailabilities/{av['id']}/territoryAvailabilities", limit=200)["data"] if x["attributes"]["available"]]
        return f"zaten seçilmiş, açık ülke {len(ac)}"
    except Hata as e:
        if " 404" not in str(e): raise
    t = [x["id"] for x in call("GET", "/territories", limit=200)["data"]]
    call("POST", "/v2/appAvailabilities", {"data": {"type": "appAvailabilities", "attributes": {"availableInNewTerritories": False}, "relationships": {"app": {"data": {"type": "apps", "id": app}},
        "territoryAvailabilities": {"data": [{"type": "territoryAvailabilities", "id": "${%s}" % x} for x in t]}}},
        "included": [{"type": "territoryAvailabilities", "id": "${%s}" % x, "attributes": {"available": x == "TUR"}, "relationships": {"territory": {"data": {"type": "territories", "id": x}}}} for x in t]})
    av = call("GET", f"/apps/{app}/appAvailabilityV2")["data"]
    return [x["relationships"]["territory"]["data"]["id"] for x in call("GET", f"/v2/appAvailabilities/{av['id']}/territoryAvailabilities", limit=200, include="territory")["data"] if x["attributes"]["available"]]
adim("ülke", ulke)

def fiyat():
    def oku():
        try:
            r = call("GET", f"/appPriceSchedules/{app}/manualPrices", include="appPricePoint,territory", limit=50)
            return [i["attributes"].get("customerPrice") for i in r.get("included", []) if i["type"] == "appPricePoints"]
        except Hata as e:
            if " 404" in str(e): return []
            raise
    if (p := oku()): return p
    n = next(x for x in call("GET", f"/apps/{app}/appPricePoints", limit=200, **{"filter[territory]": "TUR"})["data"] if float(x["attributes"]["customerPrice"]) == 0)
    call("POST", "/appPriceSchedules", {"data": {"type": "appPriceSchedules", "relationships": {"app": {"data": {"type": "apps", "id": app}}, "baseTerritory": {"data": {"type": "territories", "id": "TUR"}}, "manualPrices": {"data": [{"type": "appPrices", "id": "${f}"}]}}},
        "included": [{"type": "appPrices", "id": "${f}", "attributes": {"startDate": None}, "relationships": {"appPricePoint": {"data": {"type": "appPricePoints", "id": n["id"]}}}}]})
    return oku()
adim("fiyat", fiyat)

def iletisim():
    o = uygulama(os.environ["ORNEK_BUNDLE"])["id"]; k = None
    for x in call("GET", f"/apps/{o}/appStoreVersions", limit=20)["data"]:
        try: d = (call("GET", f"/appStoreVersions/{x['id']}/appStoreReviewDetail").get("data") or {}).get("attributes") or {}
        except Hata: continue
        if d.get("contactEmail") and d.get("contactPhone"): k = {a: d[a] for a in ("contactFirstName", "contactLastName", "contactPhone", "contactEmail")}; break
    if not k: raise Hata("öbür kayıtta iletişim bilgisi yok")
    r = call("GET", f"/appStoreVersions/{v['id']}/appStoreReviewDetail")["data"]
    if not r["attributes"].get("contactEmail"):
        try: call("PATCH", f"/appStoreReviewDetails/{r['id']}", {"data": {"type": "appStoreReviewDetails", "id": r["id"], "attributes": k}})
        except Hata: raise Hata("iletişim bilgisi kabul edilmedi")
    return "dolu"
adim("inceleme iletişimi", iletisim)

EK = ["Tas-Firin-inceleme.mp4"]  # Apple tek ek kabul ediyor
def ekler():
    """İnceleme ekibinin gördüğü Attachment alanı. Yalnızca adı "Tas-Firin" ile başlayan dosyayı yeniler, başka dosyaya dokunmaz."""
    r = call("GET", f"/appStoreVersions/{v['id']}/appStoreReviewDetail")["data"]["id"]
    var = call("GET", f"/appStoreReviewDetails/{r}/appStoreReviewAttachments", limit=20)["data"]
    for ad in EK:
        veri = urllib.request.urlopen("https://raw.githubusercontent.com/can-art99/tasfirin/magaza-medya/" + ad, timeout=180).read()
        ozet = hashlib.md5(veri).hexdigest(); ayni = [x for x in var if x["attributes"]["fileName"].startswith("Tas-Firin")]
        if any(x["attributes"]["fileName"] == ad and x["attributes"].get("sourceFileChecksum") == ozet and (x["attributes"].get("assetDeliveryState") or {}).get("state") == "COMPLETE" for x in ayni): continue
        for x in ayni: call("DELETE", f"/appStoreReviewAttachments/{x['id']}")
        x = call("POST", "/appStoreReviewAttachments", {"data": {"type": "appStoreReviewAttachments", "attributes": {"fileName": ad, "fileSize": len(veri)}, "relationships": {"appStoreReviewDetail": {"data": {"type": "appStoreReviewDetails", "id": r}}}}})["data"]
        for o in x["attributes"]["uploadOperations"]:
            urllib.request.urlopen(urllib.request.Request(o["url"], method=o["method"], data=veri[o["offset"]:o["offset"] + o["length"]], headers={h["name"]: h["value"] for h in o["requestHeaders"]}), timeout=300).read()
        call("PATCH", f"/appStoreReviewAttachments/{x['id']}", {"data": {"type": "appStoreReviewAttachments", "id": x["id"], "attributes": {"uploaded": True, "sourceFileChecksum": ozet}}})
    son = time.time() + 300
    while True:
        d = [(x["attributes"]["fileName"], (x["attributes"].get("assetDeliveryState") or {}).get("state")) for x in call("GET", f"/appStoreReviewDetails/{r}/appStoreReviewAttachments", limit=20)["data"]]
        if all(s in ("COMPLETE", "FAILED") for _, s in d) or time.time() > son: return d
        time.sleep(10)
adim("inceleme ekleri", ekler)

def kapak():
    for l in call("GET", f"/appStoreVersions/{v['id']}/appStoreVersionLocalizations")["data"]:
        for s in call("GET", f"/appStoreVersionLocalizations/{l['id']}/appPreviewSets")["data"]:
            for p in call("GET", f"/appPreviewSets/{s['id']}/appPreviews")["data"]:
                a = p["attributes"]; print("DURUM video", (a.get("videoDeliveryState") or {}).get("state"))
                call("PATCH", f"/appPreviews/{p['id']}", {"data": {"type": "appPreviews", "id": p["id"], "attributes": {"previewFrameTimeCode": "00:00:12:00"}}})
                return call("GET", f"/appPreviews/{p['id']}")["data"]["attributes"].get("previewFrameTimeCode")
adim("video kapağı", kapak)
def derleme():
    l = [x for x in call("GET", "/builds", limit=20, sort="-uploadedDate", **{"filter[app]": app, "filter[processingState]": "VALID"})["data"] if not x["attributes"].get("expired")]
    if not l: raise Hata("uygun derleme yok")
    m = call("GET", f"/builds/{l[0]['id']}/preReleaseVersion")["data"]["attributes"]["version"]; print("DURUM derlemenin sürüm adı", m, "sayfadaki", v["attributes"]["versionString"])
    if m != v["attributes"]["versionString"]: call("PATCH", f"/appStoreVersions/{v['id']}", {"data": {"type": "appStoreVersions", "id": v["id"], "attributes": {"versionString": m}}})
    call("PATCH", f"/appStoreVersions/{v['id']}/relationships/build", {"data": {"type": "builds", "id": l[0]["id"]}})
    return l[0]["attributes"]["version"]
adim("derleme bağlandı", derleme)
b = call("GET", f"/appStoreVersions/{v['id']}/build").get("data"); print("DURUM bağlı derleme", b and b["attributes"].get("version"), "sürüm", call("GET", f"/appStoreVersions/{v['id']}")["data"]["attributes"]["versionString"])
print("DURUM içerik hakkı", call("GET", f"/apps/{app}")["data"]["attributes"].get("contentRightsDeclaration"))
