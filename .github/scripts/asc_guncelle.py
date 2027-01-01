"""Yayındaki oyunun güncellemesini hazırlar ve Apple incelemesine GÖNDERİR. Yayın elle kalır. Eksik varsa göndermez."""
import sys, time
from asc_ortak import call, uygulama, Hata, BUNDLE
SURUM, DERLEME = "1.0.1", "1.24"
YENI = "• Mağaza'ya \"Kod gir\" düğmesi geldi. Hediye kodun varsa artık oyunun içinden kullanabilirsin."
NOT = "\n\nYeni / New in 1.0.1: Mağaza > Görünüm > Paketler > \"Kod gir\" opens Apple's own offer code redemption sheet (AppStore.presentOfferCodeRedeemSheet). No other changes."
if BUNDLE != "com.canart99.tasfirin": sys.exit("SORUN başka uygulama")
app = uygulama(BUNDLE)["id"]
b = next((x for x in call("GET", "/builds", limit=10, sort="-uploadedDate", **{"filter[app]": app, "filter[processingState]": "VALID"})["data"] if x["attributes"]["version"] == DERLEME), None)
if not b: sys.exit("SORUN derleme yok")
if call("GET", f"/builds/{b['id']}/preReleaseVersion")["data"]["attributes"]["version"] != SURUM: sys.exit("SORUN derleme başka sürümün")
hepsi = call("GET", f"/apps/{app}/appStoreVersions", limit=20)["data"]
print("DURUM sürümler", [(x["attributes"]["versionString"], x["attributes"]["appStoreState"]) for x in hepsi])
v = next((x for x in hepsi if x["attributes"]["versionString"] == SURUM), None)
if v and v["attributes"]["appStoreState"] not in ("PREPARE_FOR_SUBMISSION", "READY_FOR_REVIEW", "DEVELOPER_REJECTED"): sys.exit("SORUN sürüm zaten gönderilmiş")
if not v:
    v = call("POST", "/appStoreVersions", {"data": {"type": "appStoreVersions", "attributes": {"platform": "IOS", "versionString": SURUM, "releaseType": "MANUAL"}, "relationships": {"app": {"data": {"type": "apps", "id": app}}}}})["data"]
    print("TAMAM sürüm açıldı"); time.sleep(5)
call("PATCH", f"/appStoreVersions/{v['id']}", {"data": {"type": "appStoreVersions", "id": v["id"], "attributes": {"releaseType": "MANUAL"}, "relationships": {"build": {"data": {"type": "builds", "id": b["id"]}}}}})
dil = call("GET", f"/appStoreVersions/{v['id']}/appStoreVersionLocalizations", limit=50)["data"]
for l in dil:
    call("PATCH", f"/appStoreVersionLocalizations/{l['id']}", {"data": {"type": "appStoreVersionLocalizations", "id": l["id"], "attributes": {"whatsNew": YENI}}})
    a = call("GET", f"/appStoreVersionLocalizations/{l['id']}")["data"]["attributes"]
    g = sum(len(call("GET", f"/appScreenshotSets/{s['id']}/appScreenshots", limit=20)["data"]) for s in call("GET", f"/appStoreVersionLocalizations/{l['id']}/appScreenshotSets", limit=20)["data"])
    o = sum(len(call("GET", f"/appPreviewSets/{s['id']}/appPreviews", limit=5)["data"]) for s in call("GET", f"/appStoreVersionLocalizations/{l['id']}/appPreviewSets", limit=20)["data"])
    print("DURUM dil", a["locale"], "açıklama", len(a.get("description") or ""), "anahtar", bool(a.get("keywords")), "destek", bool(a.get("supportUrl")), "görsel", g, "video", o)
    if not a.get("description") or not a.get("supportUrl") or not g: sys.exit("SORUN mağaza sayfası eksik taşınmış")
if not dil: sys.exit("SORUN dil yok")
r = call("GET", f"/appStoreVersions/{v['id']}/appStoreReviewDetail").get("data")
if not r: sys.exit("SORUN inceleme iletişim bilgisi taşınmamış")
n = r["attributes"].get("notes") or ""
if "1.0.1:" not in n: call("PATCH", f"/appStoreReviewDetails/{r['id']}", {"data": {"type": "appStoreReviewDetails", "id": r["id"], "attributes": {"notes": n + NOT}}})
print("TAMAM inceleme notu, iletişim dolu:", all(r["attributes"].get(k) for k in ("contactFirstName", "contactLastName", "contactPhone", "contactEmail")))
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
