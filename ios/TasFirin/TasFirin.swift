import AVFoundation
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

struct OyunGorunumu: UIViewRepresentable {
    func makeCoordinator() -> Koordinator { Koordinator() }

    func makeUIView(context: Context) -> WKWebView {
        let ayar = WKWebViewConfiguration()
        ayar.setURLSchemeHandler(DosyaSunucusu(), forURLScheme: "tasfirin")
        ayar.allowsInlineMediaPlayback = true
        ayar.mediaTypesRequiringUserActionForPlayback = []
        ayar.websiteDataStore = .default()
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

    final class Koordinator: NSObject, WKNavigationDelegate {
        weak var web: WKWebView?

        override init() {
            super.init()
            let merkez = NotificationCenter.default
            merkez.addObserver(forName: UIApplication.didBecomeActiveNotification, object: nil, queue: .main) { [weak self] _ in self?.sesiUyandir() }
            merkez.addObserver(forName: AVAudioSession.interruptionNotification, object: nil, queue: .main) { [weak self] not in
                guard let ham = not.userInfo?[AVAudioSessionInterruptionTypeKey] as? UInt,
                      AVAudioSession.InterruptionType(rawValue: ham) == .ended else { return }
                self?.sesiUyandir()
            }
        }

        private func sesiUyandir() {
            try? AVAudioSession.sharedInstance().setActive(true)
            web?.evaluateJavaScript("typeof Ses!=='undefined'&&Ses.acik&&Ses.devam();0", completionHandler: nil)
        }

        func ac(_ web: WKWebView) {
            guard let url = URL(string: "tasfirin://localhost/index.html") else { return }
            web.load(URLRequest(url: url))
        }

        // iOS belleği boşaltırsa oyun yeniden açılır, kayıt yerinde durur.
        func webViewWebContentProcessDidTerminate(_ webView: WKWebView) { ac(webView) }

        func webView(_ webView: WKWebView, decidePolicyFor navigationAction: WKNavigationAction,
                     decisionHandler: @escaping (WKNavigationActionPolicy) -> Void) {
            decisionHandler(navigationAction.request.url?.scheme == "tasfirin" ? .allow : .cancel)
        }
    }
}
