import Foundation
import StoreKit
import UIKit

/// Görünüşlerin satın alınması. Apple'ın StoreKit'i kullanılır: ödeme ve kart Apple'dadır, oyun yalnızca neyin alındığını öğrenir.
/// Sunucu yoktur; haklar her açılışta Apple'ın telefondaki imzalı kaydından okunur, internetsiz de çalışır.
@MainActor
final class Magaza {
    /// Satılan her şeyin kodu, ios/urunler.json içinden okunur (araclar/urunler.mjs yazar).
    static let kodlar: [String] = {
        struct Urun: Decodable { let kod: String }
        guard let yol = Bundle.main.url(forResource: "urunler", withExtension: "json"), let veri = try? Data(contentsOf: yol),
              let liste = try? JSONDecoder().decode([Urun].self, from: veri) else { return [] }
        return liste.map { "com.canart99.tasfirin." + $0.kod }
    }()

    private var urunler: [String: Product] = [:]
    private var dinleyici: Task<Void, Never>?
    /// Alınanlar değişince (onay geldi, iade edildi, başka telefonda alındı) çağrılır.
    var hakDegisti: (([String]) -> Void)?

    init() {
        dinleyici = Task { [weak self] in
            for await sonuc in Transaction.updates {
                if case .verified(let islem) = sonuc { await islem.finish() }
                guard let self else { return }
                self.hakDegisti?(await self.haklar())
            }
        }
    }

    deinit { dinleyici?.cancel() }

    /// Şu an geçerli satın alımlar. İade edilenler listede olmaz.
    func haklar() async -> [String] {
        var liste: [String] = []
        for await sonuc in Transaction.currentEntitlements {
            if case .verified(let islem) = sonuc, islem.revocationDate == nil, Self.kodlar.contains(islem.productID) { liste.append(islem.productID) }
        }
        return liste.sorted()
    }

    /// Ürün kodu ve telefonun ülkesine göre yazılmış fiyat.
    func fiyatlar() async -> [[String]] {
        if urunler.count < Self.kodlar.count, let gelen = try? await Product.products(for: Self.kodlar) {
            for u in gelen { urunler[u.id] = u }
        }
        return Self.kodlar.compactMap { k in urunler[k].map { [k, $0.displayPrice] } }
    }

    func al(_ kod: String) async -> String {
        if urunler[kod] == nil { _ = await fiyatlar() }
        guard let urun = urunler[kod] else { return "hata" }
        do {
            switch try await urun.purchase() {
            case .success(.verified(let islem)):
                await islem.finish()
                return "oldu"
            case .success(.unverified): return "hata"
            case .userCancelled: return "vazgecti"
            case .pending: return "bekliyor"
            @unknown default: return "hata"
            }
        } catch StoreKitError.userCancelled { return "vazgecti" } catch { return "hata" }
    }

    /// Apple'ın kod ekranı. Kodu Apple denetler, oyun yalnızca yeni bir hak gelip gelmediğine bakar.
    func kodGir(_ sahne: UIWindowScene?) async -> String {
        guard #available(iOS 16.3, *), let sahne else { return "kodhata" }
        let once = await haklar()
        do { try await AppStore.presentOfferCodeRedeemSheet(in: sahne) } catch { return "kodhata" }
        for _ in 0..<4 {
            if await haklar() != once { return "kodoldu" }
            try? await Task.sleep(nanoseconds: 700_000_000)
        }
        return "kod"
    }

    func geriYukle() async -> String {
        do { try await AppStore.sync() } catch StoreKitError.userCancelled { return "vazgecti" } catch { return "hata" }
        return await haklar().isEmpty ? "geriyok" : "geri"
    }
}
