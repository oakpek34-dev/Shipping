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

## Araştırma (docs/arastirma/) — 2. tur, sayfalar doğrudan okundu (2026-12-10)
Raporlar: `shipstation-features.md`, `shipstation-ux-pain-points.md` (her birinin başında "Doğrulama durumu" bölümü var).

Okunabilenler: shipstation.com/pricing, shipstation.com/partners (484 kayıt), docs.shipstation.com, developers.whatnot.com, Shopify App Store (51 yorum), Trustpilot (112 yorum), Capterra (43 yorum), community.shipstation.com (29 konu).
OKUNAMAYANLAR: help.shipstation.com (Cloudflare bot kontrolü, 403), G2 (403), Reddit (giriş duvarı / 403). Bunlardan hiçbir şey okunmadı.

ShipStation ABD fiyatları (aylık, shipstation.com/pricing, 2026-12-10'da okundu):
- 50 gönderi: Starter $14.99 / Standard $29.99 / Premium $349.99
- 500: $39.99 / $89.99 / $449.99
- 1.000: $79.99 / $149.99 / $599.99
- 5.000: $174.99 / $249.99 / $799.99
- 10.000: Starter yok / $449.99 / $1,099.99
- Kullanıcı: 3 / 10 / 15. Yıllık ödemede %20 indirim, 30 gün deneme.
- Starter'da OLMAYANLAR: kendi kargo hesabını bağlama, API, sipariş birleştirme/bölme, telefon desteği, iade portalı, markalı takip sayfası, stok senkronu, kullanıcı yetkileri.

ShipStation'da olmayan kanallar (484 kayıtlık iş ortağı dizininde yok; dizin pazarlama listesi olduğu için güçlü kanıt ama kesin kanıt değil):
Whatnot, Target Plus, Macy's, Best Buy US, Lowe's, Poshmark, Mercari, Depop, Grailed, StockX, Vinted, Kickstarter, Facebook/Instagram Shops, Ankorstore, Lazada, Shopee.
Destekledikleri: Amazon, eBay, Etsy, Walmart, TikTok Shop, Temu, SHEIN, Wayfair, Michaels, Newegg, BackerKit. Faire: dizinde yok, belirsiz.

Whatnot Seller API (developers.whatnot.com): REST v2, 29 Ekim 2026'dan beri genel kullanımda. Sipariş listeleme/çekme, `POST /shipments/add_tracking_code` ile takip numarası yazma, webhook var. Erişim: satıcının geliştirici panelinden kişisel erişim anahtarı veya uygulamalar için OAuth. DİKKAT: alıcı ve adres alanları, Whatnot uygulamayı onaylamadıkça boş geliyor; onay süreci belgelenmemiş.

Şikâyet sıralaması (183 kodlanmış şikâyet; örneklem bilerek düşük puanlı yorumlara ağırlıklı; sayılar ±birkaç):
1. Desteğe ulaşılamaması / çözüm üretmemesi: 90
2. Fatura (kargo düzeltme ücretleri, iptal, çift tahsilat, cüzdan, iade): 54
3. Fiyat ve özelliklerin üst plana kilitlenmesi: 31
4. Arayüz karmaşıklığı / yeni sürüm: 24
5. Düzeltilmeyen bilinen hatalar: 23
6. Senkron hataları, takılan içe aktarmalar, kesintiler: 18 (gecikme kanıtı 4-6 saat)
7. Giriş sorunları, hesap kilitlenmesi: 13
8. Yazdırma / ShipStation Connect: 12
9. Kargo hesabı bağlantı sorunları: 10; uluslararası gümrük belgeleri: 10
Hız, otomasyon, toplu işlem, mobil, stok: kanıtları çoğunlukla 2021-2024, öncelikleri düşürüldü.
Puanlar: Trustpilot 3.5 (741 yorum), Capterra 4.6 (974 yorum).

Ürün için çıkarımlar (araştırmacının yorumu, kanıt değil):
ulaşılabilir destek; gönderi bazında ücret düzeltme defteri; satın almadan önce hacimsel ağırlık/ek ücret uyarısı; kendi kendine iptal ve otomatik iade; kendi kargo hesabı + API + birleştirme/bölme her planda; görünür senkron durumu; girişin gönderimi engellememesi; kargo bağlantı sağlık kontrolü; yardımcı uygulamasız yazdırma.

Hâlâ doğrulanmamış: yardım merkezindeki tam mağaza listesi (~131), otomasyon kural ölçütleri ve sınırları, toplu işlem sınırı, "Free Plan" şartları, 2026 kesinti zaman çizelgesi (yalnızca üçüncü taraf kaynak).

## Ortam (2026-12-10 güncellemesi)
- Kullanıcı "Default" bulut ortamının ağ erişimini kısıtsız ("unrestricted") yaptı. Doğrulandı.
- Erişim denemesi (curl): help.shipstation.com ve apps.shopify.com açılıyor; api.easypost.com erişilebilir (401 = anahtar gerekli); www.shipstation.com, G2, Trustpilot, Reddit basit isteklere 403 veriyor (bot koruması), gerçek tarayıcıyla denenecek.
- Araştırma sayfaların kendisi okunarak yeniden yapıldı ve tamamlandı (yukarıdaki bölüm).
- GitHub: kullanıcı `oakpek34-dev/Shipping` deposunu açtı (boştu); ilk gönderim `main` dalına yapıldı.

## Kullanıcı geri bildirimi (2026-12-10)
- Kullanıcı ilk ekran görüntülerini beğenmedi: "iyi değil, hatta daha kötü gibi" (kullanmadan emin olamadığını da söyledi). Mevcut arayüz yeniden tasarlanacak.
- İstek: ShipStation'ı, sahibi olan şirketin (Auctane) diğer ürünlerini ve benzer diğer siteleri arayüz/kullanım açısından iyice incele; ortak noktaları çıkar; hepsinden iyisini yap.
- Karar: Whatnot hesabı yok → önce Shopify bağlantısı. Ama Shopify'dan ÖNCE arayüz araştırması ve yeniden tasarım yapılacak.
- Açık soru: Shopify için hangi mağaza bağlanacak (ortam ayarlarında `smile-art-design.myshopify.com` görünüyordu; kullanıcı henüz doğrulamadı).
- Devam eden iş: 3 arka plan araştırması (Auctane ailesi; Shippo/Pirate Ship/Easyship/Sendcloud; Veeqo/Ordoro/ShipHero/Rollo/Shopify Shipping). Raporlar `docs/arastirma/arayuz-*.md`, rakip ekran görüntüleri `docs/arastirma/rakip-ekranlari/`.

## Sıradaki adımlar
1. Whatnot bağlantısı (API artık açık; adres alanları için Whatnot uygulama onayı gerekiyor, kullanıcı başvurmalı).
2. Shopify bağlantısı (otomatik sipariş çekme + takip numarasını geri yazma).
3. Toplu etiket (çoklu seçim) ve klavye kısayolları.
4. EasyPost'u gerçek test anahtarıyla doğrulamak.
5. Otomasyon kuralları (VE/VEYA, ürün satırı koşulu, "neden" açıklaması).
6. Abonelik/ödeme (Stripe) ve herkese açık fiyat sayfası.

## Kullanıcıdan beklenen kararlar
- Ürün adı ve alan adı.
- Hangi "ShipStation'da olmayan" kanallar öncelikli.
- EasyPost mu Shippo mu (ya da ikisi).
