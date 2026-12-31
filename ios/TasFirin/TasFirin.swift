import AVFoundation
import CoreHaptics
import SwiftUI
import UIKit
import WebKit

@main
struct TasFirinApp: App {
    init() {
        // Telefon sessizdeyken oyun da susar, arkada çalan müziği kesmez.
        try? AVAudioSession.sharedInstance().setCategory(.ambient)
    }
    var body: some Scene {
        WindowGroup {
            OyunGorunumu()
                .ignoresSafeArea()
                .statusBarHidden(true)
                .persistentSystemOverlays(.hidden)
                .defersSystemGestures(on: .all)
        }
    }
}

/// Oyun dosyalarını uygulamanın içinden `tasfirin://localhost/` adresiyle sunar.
/// Böylece ses dosyaları ve kayıt, internet olmadan web sürümündeki gibi çalışır.
final class DosyaSunucusu: NSObject, WKURLSchemeHandler {
    private let turler = ["html": "text/html", "js": "text/javascript", "woff2": "font/woff2", "mp3": "audio/mpeg",
                          "m4a": "audio/mp4", "wav": "audio/wav", "png": "image/png"]

    func webView(_ webView: WKWebView, start task: WKURLSchemeTask) {
        guard let url = task.request.url, let kok = Bundle.main.resourceURL?.standardizedFileURL else { return }
        let yol = url.path.isEmpty || url.path == "/" ? "index.html" : String(url.path.dropFirst())
        let dosya = kok.appendingPathComponent(yol).standardizedFileURL
        let tur = turler[dosya.pathExtension.lowercased()]
        let veri = tur != nil && dosya.path.hasPrefix(kok.path + "/") ? try? Data(contentsOf: dosya) : nil
        let basliklar = ["Content-Type": tur ?? "text/plain", "Content-Length": String(veri?.count ?? 0), "Cache-Control": "no-store"]
        guard let yanit = HTTPURLResponse(url: url, statusCode: veri == nil ? 404 : 200, httpVersion: "HTTP/1.1", headerFields: basliklar) else { return }
        task.didReceive(yanit)
        task.didReceive(veri ?? Data())
        task.didFinish()
    }

    func webView(_ webView: WKWebView, stop task: WKURLSchemeTask) {}
}

/// Oyunun gönderdiği vuruşları titreşime çevirir. Desenler js/titresim.js içindedir.
final class Titresim: NSObject, WKScriptMessageHandler {
    private var motor: CHHapticEngine?
    private(set) var sayi = 0

    override init() {
        super.init()
        guard CHHapticEngine.capabilitiesForHardware().supportsHaptics else { return }
        motor = try? CHHapticEngine()
        motor?.playsHapticsOnly = true
        motor?.isAutoShutdownEnabled = true
        motor?.resetHandler = { [weak self] in try? self?.motor?.start() }
    }

    func userContentController(_ denetci: WKUserContentController, didReceive ileti: WKScriptMessage) {
        guard let vuruslar = ileti.body as? [[Double]] else { return }
        sayi += 1
        guard let motor else { return }
        let olaylar = vuruslar.filter { $0.count == 4 }.map { v in
            CHHapticEvent(eventType: v[1] > 0 ? .hapticContinuous : .hapticTransient,
                          parameters: [.init(parameterID: .hapticIntensity, value: Float(v[2])),
                                       .init(parameterID: .hapticSharpness, value: Float(v[3]))],
                          relativeTime: v[0], duration: v[1])
        }
        do {
            try motor.start()
            try motor.makePlayer(with: CHHapticPattern(events: olaylar, parameters: [])).start(atTime: CHHapticTimeImmediate)
        } catch {}
    }
}

struct OyunGorunumu: UIViewRepresentable {
    func makeCoordinator() -> Koordinator { Koordinator() }

    func makeUIView(context: Context) -> WKWebView {
        let ayar = WKWebViewConfiguration()
        ayar.setURLSchemeHandler(DosyaSunucusu(), forURLScheme: "tasfirin")
        ayar.allowsInlineMediaPlayback = true
        ayar.mediaTypesRequiringUserActionForPlayback = []
        ayar.websiteDataStore = .default()
        // Oyunun sesi dokunuş beklemeden açılabilsin.
        ayar.mediaTypesRequiringUserActionForPlayback = []
        ayar.allowsInlineMediaPlayback = true
        ayar.userContentController.add(context.coordinator.titresim, name: "titre")
        ayar.userContentController.add(context.coordinator, name: "satis")
        let web = WKWebView(frame: .zero, configuration: ayar)
        web.navigationDelegate = context.coordinator
        web.isOpaque = false
        web.backgroundColor = UIColor(red: 0.373, green: 0.624, blue: 0.612, alpha: 1)
        web.scrollView.contentInsetAdjustmentBehavior = .never
        web.scrollView.isScrollEnabled = false
        web.scrollView.bounces = false
        web.allowsLinkPreview = false
        context.coordinator.web = web
        context.coordinator.ac(web)
        return web
    }

    func updateUIView(_ web: WKWebView, context: Context) {}

    final class Koordinator: NSObject, WKNavigationDelegate, WKScriptMessageHandler {
        weak var web: WKWebView?
        let titresim = Titresim()
        private let magaza = Magaza()
        private var yonTakibi: NSKeyValueObservation?

        override init() {
            super.init()
            magaza.hakDegisti = { [weak self] l in self?.oyuna("Satis.hak(l)", ["l": l]) }
            let merkez = NotificationCenter.default
            UIDevice.current.beginGeneratingDeviceOrientationNotifications()
            merkez.addObserver(forName: UIDevice.orientationDidChangeNotification, object: nil, queue: .main) { [weak self] _ in
                for sure in [0.1, 0.8] { DispatchQueue.main.asyncAfter(deadline: .now() + sure) { self?.adaYaniBildir() } }
            }
            merkez.addObserver(forName: UIApplication.didBecomeActiveNotification, object: nil, queue: .main) { [weak self] _ in self?.sesiUyandir(); self?.adaYaniBildir() }
            merkez.addObserver(forName: AVAudioSession.interruptionNotification, object: nil, queue: .main) { [weak self] not in
                guard let ham = not.userInfo?[AVAudioSessionInterruptionTypeKey] as? UInt,
                      AVAudioSession.InterruptionType(rawValue: ham) == .ended else { return }
                self?.sesiUyandir()
            }
        }

        /// Oyundaki mağaza düğmeleri. Cevap yine oyuna, Satis nesnesine gider.
        func userContentController(_ denetci: WKUserContentController, didReceive ileti: WKScriptMessage) {
            guard ileti.name == "satis", let istek = ileti.body as? [String: Any] else { return }
            let kod = istek["kod"] as? String ?? ""
            Task { @MainActor in
                switch istek["is"] as? String {
                case "ac":
                    oyuna("Satis.hak(l)", ["l": await magaza.haklar()])
                    oyuna("Satis.urunler(l)", ["l": await magaza.fiyatlar()])
                case "urunler":
                    oyuna("Satis.urunler(l)", ["l": await magaza.fiyatlar()])
                case "kod":
                    let sonuc = await magaza.kodGir(web?.window?.windowScene)
                    oyuna("Satis.hak(l);Satis.sonuc(k,s)", ["l": await magaza.haklar(), "k": "", "s": sonuc])
                case "al", "geri":
                    let geri = istek["is"] as? String == "geri"
                    guard geri || Magaza.kodlar.contains(kod) else { return }
                    let sonuc = geri ? await magaza.geriYukle() : await magaza.al(kod)
                    var haklar = await magaza.haklar()
                    if sonuc == "oldu", !haklar.contains(kod) { haklar.append(kod) }
                    oyuna("Satis.hak(l);Satis.sonuc(k,s)", ["l": haklar, "k": kod, "s": sonuc])
                default: break
                }
            }
        }

        private func oyuna(_ js: String, _ veri: [String: Any]) {
            web?.callAsyncJavaScript(js, arguments: veri, in: nil, in: .page) { sonuc in
                if case .failure(let e) = sonuc { print("SATIS HATA", e) }
            }
        }

        // Dinamik ada ya da çentik ekranın hangi yanında, oyuna söyler. Kasalar ona göre kayar.
        private func adaYaniBildir() {
            guard let sahne = web?.window?.windowScene else { return }
            if yonTakibi == nil {
                yonTakibi = sahne.observe(\.effectiveGeometry) { [weak self] _, _ in DispatchQueue.main.async { self?.adaYaniBildir() } }
            }
            let yan = sahne.interfaceOrientation == .landscapeLeft ? "sag" : "sol"
            web?.evaluateJavaScript("window.adaYani='\(yan)';0", completionHandler: nil)
        }

        private func sesiUyandir() {
            try? AVAudioSession.sharedInstance().setActive(true)
            web?.evaluateJavaScript("typeof Ses!=='undefined'&&Ses.acik&&Ses.devam();0", completionHandler: nil)
        }

        func ac(_ web: WKWebView) {
            guard let url = URL(string: "tasfirin://localhost/index.html") else { return }
            web.load(URLRequest(url: url))
        }

        func webView(_ webView: WKWebView, didFinish navigation: WKNavigation!) {
            adaYaniBildir()
            #if DEBUG
            dene(webView)
            #endif
        }

        #if DEBUG
        // Simülatör denemesi: oyun açıldı mı, kayıt ve dosyalar çalışıyor mu, derleme kaydına yazar. Sonra ekranı ters çevirip adaya bakar.
        private func dene(_ webView: WKWebView) {
            DispatchQueue.main.asyncAfter(deadline: .now() + 6) {
                webView.window?.windowScene?.requestGeometryUpdate(.iOS(interfaceOrientations: .landscapeLeft)) { print("TERS HATA", $0) }
            }
            DispatchQueue.main.asyncAfter(deadline: .now() + 9) {
                webView.evaluateJavaScript("JSON.stringify({ADA,yan:window.adaYani,bant:Math.round(BANT.x),tahta:Math.round(TH.sol),aski:askiX()})") { v, _ in
                    print("TERS", v ?? "yok", "arayuz", webView.window?.windowScene?.interfaceOrientation.rawValue ?? -1); fflush(stdout)
                }
                webView.window?.windowScene?.requestGeometryUpdate(.iOS(interfaceOrientations: .landscapeRight))
            }
            DispatchQueue.main.asyncAfter(deadline: .now() + 14) {
                let js = """
                const once=localStorage.getItem('deneme');localStorage.setItem('deneme','1');
                const ses=await fetch('ses/README.md').then(r=>r.status).catch(e=>String(e));
                const yazi=await fetch('font/baloo-2-latin-wght-normal.woff2').then(async r=>r.status+'/'+(await r.arrayBuffer()).byteLength).catch(e=>String(e));
                const giris=G.ekran;dukkanAc(false);G.gor='firin';for(let i=0;i<90;i++)oyun.adim(1/30);ciz();
                const p=g0.getImageData(cv.width/2,cv.height/2,1,1).data;Ses.basla();await new Promise(r=>setTimeout(r,4000));const sesDurum={ac:Ses.ac?.state||'yok',yuklenen:Object.keys(Ses.buf).length,acik:Ses.acik};Titre.el=performance.now()/1000;Titre.cal('kurek');sakla();
                return JSON.stringify({giris,ekran:G.ekran,en:innerWidth,boy:innerHeight,rot,H,ada:ADA,centik:centik(),yan:window.adaYani,aski:askiX(),bant:Math.round(BANT.x),tahta:Math.round(TH.sol),pay:getComputedStyle(document.getElementById('guvenli')).padding,yaziTipi:document.fonts.check('800 30px "Baloo 2"'),ses,sesDurum,satis:[tlAcik(),Satis.durum,Object.keys(Satis.fiyat).length],yazi,piksel:[...p],kayit:(localStorage.getItem(KAYIT)||'').length,oncekiAcilis:once});
                """
                webView.callAsyncJavaScript(js, arguments: [:], in: nil, in: .page) { sonuc in
                    switch sonuc {
                    case .success(let v): print("DENEME", v, "arayuz", webView.window?.windowScene?.interfaceOrientation.rawValue ?? -1, "titresim", self.titresim.sayi); case .failure(let e): print("DENEME HATA", e)
                    }
                    fflush(stdout)
                }
            }
        }
        #endif

        // iOS belleği boşaltırsa oyun yeniden açılır, kayıt yerinde durur.
        func webViewWebContentProcessDidTerminate(_ webView: WKWebView) { ac(webView) }

        func webView(_ webView: WKWebView, decidePolicyFor navigationAction: WKNavigationAction,
                     decisionHandler: @escaping (WKNavigationActionPolicy) -> Void) {
            guard let adres = navigationAction.request.url, adres.scheme != "tasfirin" else { return decisionHandler(.allow) }
            decisionHandler(.cancel)
            // Gizlilik sayfasını Safari açar, oyun yerinde kalır.
            if adres.host == "can-art99.github.io" { UIApplication.shared.open(adres) }
        }
    }
}
