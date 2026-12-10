# Proje notları (Türkçe tutulur, her önemli adımda güncellenir)

Son güncelleme: 2026-12-10

## Proje
- Amaç: ShipStation'a rakip, ABD odaklı, çok kanallı kargo/etiket platformu. Kullanıcı hem kendi kullanacak hem abonelikle satacak.
- Kullanıcının hedefi: ShipStation'dan çok daha kullanışlı ve kullanıcı dostu olması; ShipStation'da olmayan satış kanallarını desteklemesi.
- Pazar: şimdilik sadece Amerika.
- Çalışma adı: "Outbound" (geçici; `src/lib/app.ts` içindeki `APP_NAME` ile tek yerden değişir). Kullanıcı henüz isim seçmedi.
- Arayüz dili: İngilizce (ABD'li satıcılar için). Kullanıcıyla sohbet ve notlar Türkçe.

## Hesaplar / platformlar
- Henüz gerçek bir mağaza, kargo hesabı veya alan adı bağlanmadı. Bağlandığında buraya platform + mağaza adı + hangi e-posta ile olduğu yazılacak (şifre/anahtar yazılmaz).
- GitHub deposu: `oakpek34-dev/Shipping` (https://github.com/oakpek34-dev/Shipping), dal: `main`. 2026-12-10'da bağlandı; kod ve notlar buraya gönderiliyor.

## Teknik kararlar
- Next.js 16.5.1 (App Router, `cacheComponents: true`), React 19, TypeScript, Tailwind 4.
  - Bu sürümde oturum okuyan her bileşen `<Suspense>` içinde olmalı; `middleware` yerine `src/proxy.ts`.
- Veritabanı: PostgreSQL + Prisma 6.19.3 (Prisma 8 aday sürümdü, bilerek 6'ya sabitlendi).
- Kimlik doğrulama: e-posta + şifre (bcrypt), oturum çerezi `sp_session`, token veritabanında SHA-256 özetiyle.
- Çok kiracılı yapı: her sorgu `organizationId` ile sınırlı (`requireCtx()`).
- Kanal/kargo kimlik bilgileri AES-256-GCM ile şifreli saklanır (`APP_ENCRYPTION_KEY`, `.env` içinde, git'e girmez).
- Para kuruş (cent), ağırlık ons (oz) olarak tutulur.
- Eklenti mimarisi: yeni satış kanalı = `src/lib/channels/` altında bir dosya; yeni kargo sağlayıcı = `src/lib/carriers/` altında bir dosya.

## Yapılanlar (2026-12-10)
- Kayıt / giriş / çıkış.
- Siparişler: durum sekmeleri, arama (sipariş no, isim, e-posta, SKU), bekletme / iptal / geri alma.
- Sipariş detayı: ağırlık/ölçü, bağlı tüm kargo hesaplarından fiyat karşılaştırma ("Cheapest"/"Fastest"), etiket satın alma, etiket iptali.
- Çift tıklamada iki etiket alınmasını önleyen kilit.
- Etiket yazdırma sayfası 4×6 inç, tarayıcıdan doğrudan (yardımcı masaüstü uygulaması gerekmez).
- Gönderiler listesi ve toplam etiket harcaması.
- Satış kanalları: CSV içe aktarma (her kanal için ayrı ad; aynı dosya iki kez yüklenince kopya oluşmaz), 12 örnek sipariş.
- Kargo: "Demo carrier" (örnek etiket, geçerli posta değil) her yeni hesapta hazır; EasyPost bağlantısı yazıldı.
- Ayarlar: gönderici adresi (yalnızca ABD).

## Test durumu
- Tarayıcı testi (Playwright) geçti: kayıt, doğrulama hataları, örnek sipariş, adres, arama, fiyatlar, etiket alma, iptal, CSV (2 kez), yanlış giriş, başka hesabın siparişine erişememe, mobil taşma yok, konsol hatası yok.
- `eslint`, `tsc`, `next build` temiz.
- TEST EDİLEMEDİ: EasyPost (bu ortamdan `api.easypost.com` adresine erişim yok ve API anahtarı yok). Kod yazıldı ama gerçek istekle doğrulanmadı.
- Yayında değil; sadece yerelde `localhost:3100` üzerinde çalıştırıldı.

## Araştırma (docs/arastirma/)
- `shipstation-features.md`, `shipstation-ux-pain-points.md`.
- Sınır: shipstation.com, G2, Capterra, Trustpilot, Reddit sayfaları bu ortamdan açılamadı; bulgular arama özetlerine dayanıyor, karar öncesi elle doğrulanmalı.
- ShipStation'ın desteklemediği görünen kanallar: Whatnot (Seller API önizlemede, başvuruyla), Target Plus, Poshmark, Mercari, Depop, Grailed, StockX, Vinted, Kickstarter. TikTok Shop, Temu, SHEIN, Faire, Wayfair, Michaels'ı destekliyor.
- En sık şikâyetler: fiyat artışları ve özelliklerin üst plana kilitlenmesi, destek, sipariş senkron gecikmesi, fatura/iptal sorunları, karmaşık arayüz, yazdırma yardımcı uygulaması.

## Ortam (2026-12-10 güncellemesi)
- Kullanıcı "Default" bulut ortamının ağ erişimini kısıtsız ("unrestricted") yaptı. Doğrulandı.
- Erişim denemesi (curl): help.shipstation.com ve apps.shopify.com açılıyor; api.easypost.com erişilebilir (401 = anahtar gerekli); www.shipstation.com, G2, Trustpilot, Reddit basit isteklere 403 veriyor (bot koruması), gerçek tarayıcıyla denenecek.
- Araştırma, sayfaların kendisi okunarak yeniden yapılıyor (iki arka plan görevi; raporlar `docs/arastirma/` içinde yerinde güncellenecek). Sonuç gelene kadar aşağıdaki araştırma bulguları "doğrulanmamış" sayılmalı.
- GitHub: kullanıcı `oakpek34-dev/Shipping` deposunu açtı (boştu); ilk gönderim `main` dalına yapıldı.

## Sıradaki adımlar
1. Doğrulanmış araştırma sonuçlarını `docs/arastirma/` içine almak ve bu notları güncellemek.
2. Shopify bağlantısı (otomatik sipariş çekme + takip numarasını geri yazma).
3. Toplu etiket (çoklu seçim) ve klavye kısayolları.
4. EasyPost'u gerçek test anahtarıyla doğrulamak.
5. Otomasyon kuralları (VE/VEYA, ürün satırı koşulu, "neden" açıklaması).
6. Abonelik/ödeme (Stripe) ve herkese açık fiyat sayfası.
7. Whatnot Seller API başvurusu (kullanıcı yapmalı).

## Kullanıcıdan beklenen kararlar
- Ürün adı ve alan adı.
- Hangi "ShipStation'da olmayan" kanallar öncelikli.
- EasyPost mu Shippo mu (ya da ikisi).
