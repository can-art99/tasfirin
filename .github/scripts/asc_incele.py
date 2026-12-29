"""1.0'ı satılan bütün ürünlerle birlikte Apple incelemesine GÖNDERİR. Pakette eksik varsa göndermez, taslakta bırakır."""
import sys, time
from asc_ortak import call, uygulama, Hata, BUNDLE
BEKLENEN, SURUM = 35, "1.0"
SADECE_BAK = True  # yeniden göndermek için Erol Can'ın onayıyla False yapılır
if BUNDLE != "com.canart99.tasfirin": sys.exit("SORUN başka uygulama")
app = uygulama(BUNDLE)["id"]
v = next((x for x in call("GET", f"/apps/{app}/appStoreVersions", limit=20)["data"] if x["attributes"]["versionString"] == SURUM), None)
if not v: sys.exit("SORUN 1.0 sürümü yok")
a = v["attributes"]; print("DURUM sürüm", a["versionString"], a["appStoreState"], a.get("releaseType"))
o = call("GET", f"/apps/{app}", **{"fields[apps]": "contentRightsDeclaration"})["data"]["attributes"]; print("DURUM içerik hakkı kaydı", o)
if SADECE_BAK:
    say = {}
    for x in call("GET", f"/apps/{app}/inAppPurchasesV2", limit=200)["data"]: say[x["attributes"]["state"]] = say.get(x["attributes"]["state"], 0) + 1
    print("DURUM ürünler", say); print("DURUM paketler", [(r["attributes"]["state"], r["attributes"].get("submittedDate")) for r in call("GET", "/reviewSubmissions", limit=20, **{"filter[app]": app, "filter[platform]": "IOS"})["data"]]); sys.exit(0)
if a["appStoreState"] not in {"PREPARE_FOR_SUBMISSION", "READY_FOR_REVIEW", "DEVELOPER_REJECTED"}: sys.exit("SORUN sürüm gönderilecek durumda değil")
if a.get("releaseType") != "MANUAL": sys.exit("SORUN yayın elle değil")
call("PATCH", f"/apps/{app}", {"data": {"type": "apps", "id": app, "attributes": {"contentRightsDeclaration": "USES_THIRD_PARTY_CONTENT"}}})
print("TAMAM içerik hakkı", call("GET", f"/apps/{app}")["data"]["attributes"].get("contentRightsDeclaration"))

urun = call("GET", f"/apps/{app}/inAppPurchasesV2", limit=200)["data"]; say = {}
for x in urun: say[x["attributes"]["state"]] = say.get(x["attributes"]["state"], 0) + 1
print("DURUM ürünler", len(urun), say)
if len(urun) != BEKLENEN: sys.exit("SORUN ürün sayısı beklenenden farklı")
sur = {}
for x in urun:
    d = call("GET", f"/v2/inAppPurchases/{x['id']}/versions", limit=20)["data"]
    if not sur: print("DURUM örnek ürün sürümü", [(y["type"], y["attributes"]) for y in d])
    y = [y for y in d if y["attributes"].get("state") in ("PREPARE_FOR_SUBMISSION", "READY_FOR_REVIEW", "READY_TO_SUBMIT", "DEVELOPER_REJECTED")]
    if len(y) != 1: sys.exit(f"SORUN {x['attributes']['productId']} için gönderilecek sürüm belirsiz: {[z['attributes'].get('state') for z in d]}")
    sur[y[0]["id"]] = x["attributes"]["productId"]
print("TAMAM ürün sürümleri", len(sur))

acik = [r for r in call("GET", "/reviewSubmissions", limit=20, **{"filter[app]": app, "filter[platform]": "IOS"})["data"] if r["attributes"]["state"] not in ("COMPLETE", "CANCELING")]
print("DURUM açık paketler", [r["attributes"]["state"] for r in acik])
if any(r["attributes"]["state"] != "READY_FOR_REVIEW" for r in acik) or len(acik) > 1: sys.exit("SORUN zaten süren bir gönderim var")
p = acik[0] if acik else call("POST", "/reviewSubmissions", {"data": {"type": "reviewSubmissions", "attributes": {"platform": "IOS"}, "relationships": {"app": {"data": {"type": "apps", "id": app}}}}})["data"]
def icinde():
    d = call("GET", f"/reviewSubmissions/{p['id']}/items", limit=200, include="appStoreVersion,inAppPurchaseVersion")["data"]; s = set()
    for i in d:
        r = [(k, q["data"]["id"]) for k, q in i.get("relationships", {}).items() if isinstance(q.get("data"), dict) and k in ("appStoreVersion", "inAppPurchaseVersion")]
        if len(r) != 1: sys.exit("SORUN pakette tanınmayan bir öğe var")
        s.add(r[0])
    return s
var = icinde(); istenen = {("appStoreVersion", v["id"])} | {("inAppPurchaseVersion", i) for i in sur}
if var - istenen: sys.exit("SORUN pakette beklenmeyen öğe var")
hata = 0
for k, i in sorted(istenen - var):
    try: call("POST", "/reviewSubmissionItems", {"data": {"type": "reviewSubmissionItems", "relationships": {"reviewSubmission": {"data": {"type": "reviewSubmissions", "id": p["id"]}}, k: {"data": {"type": k + "s", "id": i}}}}})
    except Hata as e:
        hata += 1; print("SORUN", sur.get(i, "sürüm"), str(e).replace("\n", " "))
        if hata >= 4: break
var = icinde(); print("DURUM pakette", len(var), "/", len(istenen))
if hata or var != istenen: sys.exit("SORUN paket tam değil, GÖNDERİLMEDİ")
call("PATCH", f"/reviewSubmissions/{p['id']}", {"data": {"type": "reviewSubmissions", "id": p["id"], "attributes": {"submitted": True}}})
time.sleep(8)
print("TAMAM gönderildi", call("GET", f"/reviewSubmissions/{p['id']}")["data"]["attributes"]["state"])
print("DURUM sürüm", call("GET", f"/appStoreVersions/{v['id']}")["data"]["attributes"]["appStoreState"])
say = {}
for x in call("GET", f"/apps/{app}/inAppPurchasesV2", limit=200)["data"]: say[x["attributes"]["state"]] = say.get(x["attributes"]["state"], 0) + 1
print("DURUM ürünler", say)
