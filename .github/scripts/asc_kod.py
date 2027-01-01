"""Hepsi bir arada için bedava teklif ve 500 tek kullanımlık kod. Tekrar çalışırsa yenisini üretmez, var olanı okur.
Kayıtlar herkese açık: kodlar yalnızca şifreli yazdırılır."""
import base64, sys, time, urllib.request
import jwt
from cryptography.fernet import Fernet
from cryptography.hazmat.primitives import hashes, serialization
from cryptography.hazmat.primitives.asymmetric import padding
from asc_ortak import call, uygulama, Hata, BUNDLE, KEY, ISSUER, P8, KOK
AD, SAYI, SON = "Ilk 25 hediye", 500, "2027-03-31"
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
ur = [x for x in call("GET", f"/apps/{app}/inAppPurchasesV2", limit=200)["data"] if x["attributes"]["productId"] == BUNDLE + ".paket.hepsi"]
if len(ur) != 1: sys.exit(f"SORUN ürün bulunamadı {len(ur)}")
u = ur[0]; print("DURUM ürün", u["attributes"]["name"], u["attributes"]["state"])
if u["attributes"]["state"] != "APPROVED": sys.exit("SORUN ürün onaylı değil")
t = next((x for x in call("GET", f"/v2/inAppPurchases/{u['id']}/offerCodes", limit=50)["data"] if x["attributes"]["name"] == AD), None)
if not t:
    f = [p for p in call("GET", f"/v2/inAppPurchases/{u['id']}/pricePoints", **{"filter[territory]": "TUR", "limit": 8000})["data"] if float(p["attributes"]["customerPrice"]) == 0]
    if len(f) != 1: sys.exit(f"SORUN bedava fiyat bulunamadı {len(f)}")
    t = call("POST", "/inAppPurchaseOfferCodes", {"data": {"type": "inAppPurchaseOfferCodes", "attributes": {"name": AD, "customerEligibilities": ["NON_SPENDER", "ACTIVE_SPENDER", "CHURNED_SPENDER"]},
        "relationships": {"inAppPurchase": {"data": {"type": "inAppPurchases", "id": u["id"]}}, "prices": {"data": [{"type": "inAppPurchaseOfferPrices", "id": "${f}"}]}}},
        "included": [{"type": "inAppPurchaseOfferPrices", "id": "${f}", "relationships": {"territory": {"data": {"type": "territories", "id": "TUR"}}, "pricePoint": {"data": {"type": "inAppPurchasePricePoints", "id": f[0]["id"]}}}}]})["data"]
    print("TAMAM teklif oluştu")
print("DURUM teklif", t["attributes"])
p = [x for x in call("GET", f"/inAppPurchaseOfferCodes/{t['id']}/oneTimeUseCodes", limit=50)["data"] if x["attributes"].get("environment") != "SANDBOX"]
if not p:
    p = [call("POST", "/inAppPurchaseOfferCodeOneTimeUseCodes", {"data": {"type": "inAppPurchaseOfferCodeOneTimeUseCodes", "attributes": {"numberOfCodes": SAYI, "expirationDate": SON, "environment": "PRODUCTION"},
        "relationships": {"offerCode": {"data": {"type": "inAppPurchaseOfferCodes", "id": t["id"]}}}}})["data"]]
    print("TAMAM kodlar istendi")
print("DURUM parti", len(p), p[0]["attributes"])
veri = b""
for _ in range(20):
    now = int(time.time()); j = jwt.encode({"iss": ISSUER, "iat": now, "exp": now + 600, "aud": "appstoreconnect-v1"}, open(P8).read(), algorithm="ES256", headers={"kid": KEY})
    try: veri = urllib.request.urlopen(urllib.request.Request(f"{KOK}/v1/inAppPurchaseOfferCodeOneTimeUseCodes/{p[0]['id']}/values", headers={"Authorization": "Bearer " + j, "Accept": "text/csv"}), timeout=60).read()
    except urllib.error.HTTPError as e: print("DURUM bekliyor", e.code)
    if veri.strip(): break
    time.sleep(15)
if not veri.strip(): sys.exit("SORUN kodlar henüz hazır değil")
k = Fernet.generate_key()
print("SIFRE_A", base64.b64encode(serialization.load_pem_public_key(ANAHTAR.encode()).encrypt(k, padding.OAEP(padding.MGF1(hashes.SHA256()), hashes.SHA256(), None))).decode())
s = Fernet(k).encrypt(veri).decode()
for i in range(0, len(s), 4000): print("SIFRE_B", s[i:i + 4000])
print("TAMAM satır", len(veri.decode().strip().splitlines()))
