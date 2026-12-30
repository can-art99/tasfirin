"""TestFlight dış test grubu, davet linki ve beta kontrolü. App Store gönderimine dokunmaz.
Kayıtlar herkese açık: davet linki yalnızca şifreli yazdırılır, iletişim bilgisi yazdırılmaz."""
import base64, sys
from cryptography.hazmat.primitives import hashes, serialization
from cryptography.hazmat.primitives.asymmetric import padding
from asc_ortak import call, uygulama, Hata, BUNDLE
GRUP, SINIR, SURUM = "Davetliler", 50, "1.0"
ANAHTAR = """-----BEGIN PUBLIC KEY-----
MIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8AMIIBCgKCAQEAlK7GGShmipk8uc0EnZC6
KCVBUUf7biskVVZ0h9LMukHtDsajyqoKiwZxHIPKSBuJEZQY+q5pNxePzN5YD6Kk
pglD7Xn65GAtlS4Ftj/KB5R+6YfVeFRZPwM5cHdExaQnCSMrv6j5MxCqSVDksMOn
y5sqouzQkK6vSS6fjLrPu8JKPDCjsHHXUf/Jw/2Q+XIit7gHP/3eTYDC19nRzeTY
yW5OBKJsxrqmy/DCEFUHIkUwbguS2UdplcYjiEj0PesVs2gPmXrAoqWawTlvP5AL
VfLO+goLN0z0RCPusnyd1iwMAe+o6wPrgifLOPBsEUHa79b2Vyep6W8qjbX2jnt+
wwIDAQAB
-----END PUBLIC KEY-----
"""
if BUNDLE != "com.canart99.tasfirin": sys.exit("SORUN başka uygulama")
app = uygulama(BUNDLE)["id"]
b = call("GET", "/builds", limit=1, sort="-uploadedDate", **{"filter[app]": app, "filter[processingState]": "VALID", "filter[expired]": "false"})["data"][0]
print("DURUM derleme", b["attributes"]["version"], "şifreleme beyanı", b["attributes"].get("usesNonExemptEncryption"))

v = next(x for x in call("GET", f"/apps/{app}/appStoreVersions", limit=20)["data"] if x["attributes"]["versionString"] == SURUM)
k = call("GET", f"/appStoreVersions/{v['id']}/appStoreReviewDetail")["data"]["attributes"]
d = call("GET", f"/apps/{app}/betaAppReviewDetail")["data"]
try: call("PATCH", f"/betaAppReviewDetails/{d['id']}", {"data": {"type": "betaAppReviewDetails", "id": d["id"], "attributes": {**{a: k[a] for a in ("contactFirstName", "contactLastName", "contactPhone", "contactEmail")}, "demoAccountRequired": False, "notes": k.get("notes")}}})
except Hata: sys.exit("SORUN beta iletişim bilgisi kabul edilmedi")
print("TAMAM beta iletişim bilgisi")
o = {"description": "Taş Fırın, bir mahalle fırınını işlettiğin oyun. Hamura şekil ver, odun ateşinde pişir, müşterilerine sat.", "feedbackEmail": "tursucuerolcan2@gmail.com", "privacyPolicyUrl": "https://can-art99.github.io/tasfirin/gizlilik.html"}
l = next((x for x in call("GET", f"/apps/{app}/betaAppLocalizations", limit=50)["data"] if x["attributes"]["locale"] == "tr"), None)
if l: call("PATCH", f"/betaAppLocalizations/{l['id']}", {"data": {"type": "betaAppLocalizations", "id": l["id"], "attributes": o}})
else: call("POST", "/betaAppLocalizations", {"data": {"type": "betaAppLocalizations", "attributes": {"locale": "tr", **o}, "relationships": {"app": {"data": {"type": "apps", "id": app}}}}})
print("TAMAM beta tanıtımı")

g = next((x for x in call("GET", f"/apps/{app}/betaGroups", limit=50)["data"] if x["attributes"]["name"] == GRUP and not x["attributes"].get("isInternalGroup")), None)
if not g: g = call("POST", "/betaGroups", {"data": {"type": "betaGroups", "attributes": {"name": GRUP}, "relationships": {"app": {"data": {"type": "apps", "id": app}}}}})["data"]
if b["id"] not in {x["id"] for x in call("GET", f"/betaGroups/{g['id']}/builds", limit=50)["data"]}:
    call("POST", f"/betaGroups/{g['id']}/relationships/builds", {"data": [{"type": "builds", "id": b["id"]}]})
print("TAMAM grup ve derleme")
try: s = call("GET", f"/builds/{b['id']}/betaAppReviewSubmission").get("data")
except Hata as e:
    if " 404" not in str(e): raise
    s = None
if not s: s = call("POST", "/betaAppReviewSubmissions", {"data": {"type": "betaAppReviewSubmissions", "relationships": {"build": {"data": {"type": "builds", "id": b["id"]}}}}})["data"]
print("TAMAM beta kontrolü", s["attributes"].get("betaReviewState"))
try: call("PATCH", f"/betaGroups/{g['id']}", {"data": {"type": "betaGroups", "id": g["id"], "attributes": {"publicLinkEnabled": True, "publicLinkLimitEnabled": True, "publicLinkLimit": SINIR, "feedbackEnabled": True}}})
except Hata as e: print("SORUN link", e)
a = call("GET", f"/betaGroups/{g['id']}")["data"]["attributes"]
print("DURUM link açık", a.get("publicLinkEnabled"), "sınır", a.get("publicLinkLimitEnabled"), a.get("publicLinkLimit"))
if a.get("publicLink"):
    c = serialization.load_pem_public_key(ANAHTAR.encode()).encrypt(a["publicLink"].encode(), padding.OAEP(padding.MGF1(hashes.SHA256()), hashes.SHA256(), None))
    print("SIFRELI", base64.b64encode(c).decode())
print("DURUM mağaza sürümü", call("GET", f"/appStoreVersions/{v['id']}")["data"]["attributes"]["appStoreState"])
print("DURUM dış test", call("GET", f"/builds/{b['id']}/buildBetaDetail")["data"]["attributes"].get("externalBuildState"))
