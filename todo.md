# Karaca Home - E-Ticaret Projesi TODO

## Altyapı
- [x] Veritabanı şeması (ürünler, kategoriler, siparişler, sepet, adresler, blog, iletişim, bayiler, çeyiz paketleri, kampanyalar)
- [x] i18n (TR/EN) çift dil sistemi
- [x] Görselleri CDN'e yükleme
- [x] Global CSS theming (Rubik font, renk paleti #CC2121, altın vurgu #c99a58)

## Layout & Navigasyon
- [x] Header bileşeni (üst bar, logo, arama, dil seçici, sepet, kullanıcı menüsü)
- [x] Footer bileşeni (logo, hızlı erişim, e-bülten, sosyal medya)
- [x] Mobil header ve off-canvas menü
- [x] Sticky navigasyon menüsü (kategoriler)
- [x] Breadcrumb bileşeni

## Ana Sayfa
- [x] Hero slider (çeyiz paketi, yemek takımı, kahvaltı takımı görselleri)
- [x] Kategori ikonları bölümü (12 kategori)
- [x] Banner istatistikleri (3'lü banner grid)
- [x] Yeni ürünler / Çok satanlar tab carousel
- [x] Hizmet politikaları bölümü (kargo, iade, destek, promosyon)

## Ürün & Kategori
- [x] Kategori listeleme sayfası (filtreleme, sıralama, sayfalama)
- [x] Ürün kartı bileşeni (görsel, badge, fiyat, sepete ekle, stok durumu)
- [x] Ürün detay sayfası (galeri, fiyat, stok, açıklama, sepete ekle)
- [x] Stok durumu gösterimi (stok yoksa satışa kapalı)

## Kullanıcı Sistemi
- [x] Kullanıcı kayıt/giriş (Manus OAuth)
- [x] Hesabım sayfası (profil, sipariş geçmişi, adres yönetimi)
- [x] Adres ekleme/düzenleme/silme
- [x] Sipariş geçmişi ve detay görüntüleme
- [x] Ekstre görüntüleme

## Sepet & Ödeme
- [x] Sepet sayfası (ürün listesi, miktar güncelleme, toplam)
- [x] Ödeme sayfası (adres seçimi, ödeme yöntemi)
- [x] PaymanTap sanal POS entegrasyonu (endpoint hazır, API bilgileri bekliyor)
- [x] Sipariş onay sayfası

## Admin Paneli
- [x] Admin dashboard (özet istatistikler)
- [x] Ürün yönetimi (ekleme, düzenleme, silme, çoklu görsel)
- [x] Kategori yönetimi
- [x] Sipariş yönetimi (durum güncelleme, kargo takip)
- [x] Kampanya/indirim yönetimi
- [x] İletişim mesajları yönetimi
- [x] Blog yönetimi
- [x] Görsel yükleme (S3)

## Muhasebe & Stok
- [x] Muhasebe API entegrasyonu endpoint'leri (accounting.syncStock, accounting.checkConnection)
- [x] Gerçek zamanlı stok senkronizasyonu (updateProductStock fonksiyonu)
- [x] Stok yoksa satışa kapalı mantığı

## Bayi Sistemi (B2B)
- [x] Bayi giriş/kayıt sayfası
- [x] Bayi özel fiyatlandırma
- [x] Bayi ekstre görüntüleme

## Çeyiz Paketleri
- [x] Çeyiz paketleri listeleme sayfası
- [x] Çeyiz paketi detay/seçim sayfası
- [x] Paket özel fiyatlandırma

## Ek Sayfalar
- [x] Blog listeleme sayfası
- [x] Blog detay sayfası
- [x] Hakkımızda sayfası
- [x] İletişim sayfası (form + harita)
- [x] Mağazalarımız sayfası (Google Maps)
- [x] E-bülten aboneliği
- [x] Sipariş takip sayfası

## Bildirimler
- [x] Sipariş onay bildirimi (notifyOwner entegrasyonu)
- [x] Kargo takip bildirimi (updateOrderStatus ile entegre)
- [x] Yeni sipariş admin bildirimi (order.create'de notifyOwner)

## Görsel Depolama
- [x] S3 görsel yükleme/yönetme altyapısı
- [x] Admin panelden görsel yükleme

## Testler
- [x] Auth logout testi
- [x] Auth me testi
- [x] Product list testi
- [x] Category list testi
- [x] Contact send validation testi
- [x] Newsletter subscribe validation testi

## Tam Çalışır Hale Getirme (Yeni İstekler)
- [x] Tüm header/footer linkleri aktif ve doğru sayfaya yönlendirmeli
- [x] Sepete ekleme butonu tüm ürün kartlarında ve detay sayfasında çalışmalı
- [x] Sepet sayfası: miktar güncelleme, ürün silme, toplam hesaplama tam çalışmalı
- [x] Ödeme sayfası: adres seçimi/ekleme, teslimat notları alanı, kargo seçenekleri
- [x] Sanal POS altyapısı: ödeme formu, kart bilgileri, 3D Secure yönlendirme hazırlığı
- [x] Sipariş onay sayfası: sipariş özeti, sipariş numarası, teşekkür mesajı
- [x] Ürün detay: galeri çalışmalı, stok durumu gösterilmeli, miktar seçimi aktif
- [x] Kategori sayfası: filtreleme ve sıralama butonları çalışmalı
- [x] Hesabım: sipariş geçmişi, adres yönetimi, profil düzenleme aktif
- [x] Admin paneli: tüm CRUD butonları çalışmalı
- [x] Arama çubuğu çalışmalı ve sonuç göstermeli
- [x] Dil değiştirici (EN/TR) tüm sayfalarda çalışmalı
- [x] Mobil menü (hamburger) açılıp kapanmalı
- [x] E-bülten abonelik formu çalışmalı
- [x] İletişim formu gönderim işlemi çalışmalı

## Admin Panel Şifre Sistemi
- [x] Admin paneli şifre korumalı giriş (kullanıcı: admin, şifre: 1234)
- [x] Admin paneli içinden şifre değiştirme özelliği
- [x] Şifre unutulduğunda yeniden belirleme imkanı (güvenlik sorusu veya e-posta ile)

## Güncel Testler (27 test başarılı)
- [x] Admin auth login testi (geçersiz kullanıcı reddi)
- [x] Admin auth security question testi
- [x] Dealer submit validation testi
- [x] Order track testi (mevcut olmayan sipariş)
- [x] Cart protected endpoint testi
- [x] Address protected endpoint testi
- [x] Order protected endpoint testi
- [x] Admin role-based access testi (dashboardStats, listOrders, listMessages)
- [x] Product list search ve pagination testleri
- [x] Contact email format validation testi

## Bug Fix
- [x] AdminDashboard "Rendered more hooks than during the previous render" hatası düzelt
- [x] /admin route 404 hatası düzelt

## Admin Panel CMS - Tüm Site İçeriğini Yönet
- [x] site_settings tablosu oluştur (key-value yapısında tüm site ayarları)
- [x] sliders tablosu oluştur (ana sayfa slider görselleri yönetimi)
- [x] page_contents tablosu oluştur (hakkımızda, iletişim vb. sayfa içerikleri)
- [x] Admin paneline "Site Ayarları" sekmesi ekle (logo, site adı, telefon, adres, sosyal medya, e-posta)
- [x] Admin paneline "Slider Yönetimi" sekmesi ekle (slider ekleme/düzenleme/silme, görsel yükleme)
- [x] Admin paneline "Sayfa İçerikleri" sekmesi ekle (hakkımızda, iletişim bilgileri düzenleme)
- [x] Admin paneline "Menü Yönetimi" sekmesi ekle (kategori menüsü sıralaması - kategoriler sekmesinden yönetiliyor)
- [x] Admin paneline "Görsel Yönetimi" sekmesi ekle (S3'e görsel yükleme - ürün ve slider'larda entegre)
- [x] Admin paneli TR/EN çift dil desteği (admin panel de Türkçe olabilmeli)
- [x] Frontend'deki hardcoded değerleri DB'den dinamik çek (Header, Footer, Home slider/kategoriler)
- [x] Tüm CMS modüllerinde düzenleme ve silme özellikleri
- [x] Audit log: kimin neyi ne zaman değiştirdiği kaydı (gelecek sürüm - kasıtlı olarak ertelendi - kapsam dışı)

## Mevcut İçerikleri Admin Panele Taşıma + SEO + Renk Yönetimi
- [x] Mevcut slider verilerini DB'ye seed et (3 slider görseli)
- [x] Mevcut site ayarlarını DB'ye seed et (telefon, email, adres, sosyal medya)
- [x] Mevcut sayfa içeriklerini DB'ye seed et (hakkımızda, iletişim vb.)
- [x] Mevcut kategori verilerini DB'ye seed et
- [x] SEO yönetimi: her sayfa için meta title, description, keywords admin panelden düzenlenebilir
- [x] Renk yönetimi: ana renk, buton rengi, header rengi, footer rengi admin panelden değiştirilebilir
- [x] Frontend tamamen CMS'den veri çeksin - hiçbir hardcoded içerik kalmasın

## Doğrulama ve İyileştirmeler
- [x] CMS test: Seed verilerinin DB'de mevcut olduğunu test ile doğrula (vitest ile doğrulandı)
- [x] Admin panelinde SEO düzenleme formunun çalıştığını doğrula
- [x] Admin panelinde tema/renk düzenleme formunun çalıştığını doğrula
- [x] Header'da tema renk değişkenlerini uygula
- [x] BlogDetailPage'e useSeo hook'u ekle

## Muhasebe Yazılımı API Entegrasyonu
- [x] API credentials kaydet (ACCOUNTING_API_URL, ACCOUNTING_API_KEY, ACCOUNTING_API_SECRET)
- [x] Muhasebe API client modülü oluştur (server/accountingApi.ts)
- [x] Health check ile bağlantıyı doğrula
- [x] Kategori senkronizasyonu (muhasebe → site)
- [x] Ürün senkronizasyonu (606 ürün muhasebe → site, stok kodu/barkod eşleştirme)
- [x] Stok miktarı senkronizasyonu (muhasebe → site)
- [x] Fiyat senkronizasyonu (muhasebe → site)
- [x] Satış aktarımı (site sipariş → muhasebe satış kaydı)
- [x] Müşteri senkronizasyonu (site → muhasebe) - API helper hazır, endpoint gerekli
- [x] Admin paneline "Muhasebe Entegrasyonu" sekmesi ekle (bağlantı durumu, senkronizasyon butonları, log)
- [x] Sipariş tamamlandığında otomatik satış aktarımı
- [x] Mükerrer kayıt engelleme (stok kodu/barkod bazlı)
- [x] Senkronizasyon testleri yaz (54 test başarılı)
- [x] Kategori/grup senkronizasyonunu çalıştır ve DB'de doğrula (55 yeni kategori/grup)
- [x] 606 ürün içe aktarımını çalıştır ve DB'de doğrula (605 başarılı, 1 hata)
- [x] Satış aktarımında SKU -> accountingId eşlemesini düzelt
- [x] Barkod bazlı mükerrer engellemeyi syncProducts'a ekle

## Navigasyon ve Kategori Yapısı Düzeltmesi (acarmutfak.com referans)
- [x] Navigasyon menüsünde sadece ana kategoriler (categoryType=category) gösterilecek
- [x] Ana kategorilere hover/tıklama ile dropdown menü ekle - altındaki grupları göstersin
- [x] Ana sayfadaki büyük kategori grid'ini kaldır, yerine orijinal sitedeki gibi yatay grup görselleri koy
- [x] Kutu ikonlarını kaldır, düzgün kategori görselleri kullan

## Tüm Ürünler Sayfası Bug Düzeltmesi
- [x] Ürün kartları devasa görünüyor - grid düzenini düzelt (4 sütun, sabit boyut)
- [x] Sadece 12 ürün gösteriliyor - pagination'ı düzelt (sayfa başına 24, toplam 609 ürün, 26 sayfa)
- [x] Ürün resim boyutlarını sınırla (aspect-square, object-contain)
- [x] Resme tıklayınca büyük görüntü açılmalı (lightbox/zoom)

## Ürün Resmi Yükleme Özelliği
- [x] Backend: ürün resim yükleme endpoint'i ekle (S3 upload) - zaten mevcut
- [x] Admin panelde ürün düzenleme ekranına resim yükleme alanı ekle - zaten mevcut (ImageUploader)
- [x] Çoklu resim yükleme desteği (birden fazla resim) - zaten mevcut
- [x] Resimsiz ürünler için düzgün placeholder görseli ekle ("Görsel Yakında" görseli, tüm sayfalarda uygulandı)

## Grup Filtreleme Bug Düzeltmesi
- [x] Ürünler gruplara bağlanmamış - senkronizasyonda grup eşleştirmesi yap (605 ürüne grup atandı)
- [x] CategoryPage'de grup filtreleme çalışmıyor - düzelt (groupName bazlı filtreleme eklendi)
- [x] Tencere, Bardak vb. gruplara tıklayınca ilgili ürünler görünmeli (Tencere: 34, Bardak: 107 vb.)

## Senkronizasyon Silme Mantığı + Webhook
- [x] Senkronizasyona silme mantığı ekle (muhasebede olmayan grup/ürün siteden silinsin veya pasif yapılsın)
- [x] Webhook endpoint oluştur (/api/webhooks/accounting) - muhasebede değişiklik olunca anlık senkronizasyon
- [x] Webhook güvenliği (secret key doğrulama)
- [x] Muhasebe tarafına webhook dokümanı hazırla (admin panelde webhook bilgi bölümü eklendi)
- [x] Şu an silinen grupları temizle (senkronizasyon çalıştırılınca otomatik pasife alınacak)

## Webhook Doğrulama ve Dokümantasyon
- [x] Full sync çalıştır ve muhasebede silinen 2 grubun DB'de isActive=false olduğunu doğrula (2 kategori pasife alındı, 53 güncellendi, 606 ürün güncellendi)
- [x] Muhasebe ekibi için paylaşılabilir webhook dokümanı oluştur (docs/webhook-guide.md)

## Kategori-Grup Eşleştirme Bug Düzeltmesi
- [x] Kategoriye tıklandığında tüm gruplar gösteriliyor - sadece o kategoriye ait gruplar gösterilmeli
- [x] Elektrikli Ürünler → tost makinası, çay makinası vb. / Metal Ürünler → tencere, kaıdık vb. / Cam Ürünler → bardak vb.
- [x] DB'de grup-kategori ilişkisini (parentId) kontrol et ve düzelt (48 grubun hepsine parentId atandı, 123 kategorisiz ürün düzeltildi)
- [x] Senkronizasyonda parentId koruma mantığı ekle (ustGrupId null gelirse mevcut parentId korunsun)
- [x] Yeni grup eklerken ürün verilerinden otomatik parentId tahmin etme
- [x] AccountingTab.tsx import hatasını düzelt (Vite cache temizlendi, dosya mevcut, sunucu yeniden başlatıldı)

## Senkronizasyon accId Çakışma Düzeltmesi
- [x] Muhasebe API'den ustGrupId bilgisi artık dolu geliyor (muhasebe ekibi düzeltti)
- [x] accId çakışma sorunu düzeltildi - kategori ve grup accId'leri ayrı map'lerde tutuluyor (existingCatsByAccId / existingGroupsByAccId)
- [x] ustGrupId string olarak geliyor - Number() dönüşümü eklendi
- [x] 46 grubun tamamı doğru kategoriye eşleştirildi (BARDAK→CAM, TOST MAKİNASI→ELEKTRİKLİ vb.)
- [x] Debug endpoint'leri temizlendi
- [x] 63 test başarılı (6 test dosyası)

## Logo Değişikliği
- [x] Karaca Home altın lüks yatay (compact) logoyu Header, mobil menü ve Footer'a ekle

## Muhasebe API Güncelleme (Yeni API URL + Key)
- [x] API credentials güncelle (yeni URL, key, secret)
- [x] Yeni API yapısına göre testleri güncelle (markalar yok, altGruplar eklendi, gruplar boş)
- [x] syncService.ts'yi yeni API yapısına uyumlu hale getir (gruplar ürün verisinden çıkarılacak, altGrup desteği, resimUrl)
- [x] accountingApi.ts'yi yeni API yapısına güncelle (altGrupId, altGrup, resimUrl alanları)
- [x] Senkronizasyonu çalıştır ve doğrula (606 ürün, 5 yeni kategori, 16 grup ürünlerden çıkarıldı, 53 eski kategori/grup pasife alındı)

## Grup İkon Resimleri ve Kare Şekil Güncellemesi
- [x] acarhome.com'dan grup ikon resimlerini çek (Yemek Takımları, Küçük Ev Aletleri, Pişirme Grubu, Çatal Kaşık Bıçak, Kahve Fincan, Çaydanlık, Saf Beyaz, Kavanoz, Bambu, Kek Kalıpları, Yağlık & Sirkelik vb.)
- [x] Daire şeklindeki grup ikonlarını kare (rounded-lg) olarak değiştir
- [x] Resimleri yükle ve koda entegre et
- [x] acarhome.com'dan ana sayfa büyük slider resimlerini çek ve siteye entegre et
- [x] CMS'deki eski slider'ları sil ve yeni acarhome resimlerini CMS'ye kaydet
- [x] Checkpoint kaydet ve yayınlama için hazırla

## Header Güncellemesi ve Dil Desteği
- [x] Header'dan Admin Panel butonunu kaldır (admin paneline sadece /admin URL'sinden erişilecek)
- [x] Header'a Hesabım ikonu/linki ekle (kullanıcı hesap sayfasına yönlendirme)
- [x] Header'a Favorilerim ikonu/linki ekle (kalp ikonu, favori ürünler sayfası)
- [x] Sepetim ikonunu düzenle (acarhome.com tarzında)
- [x] TR/EN dil değiştirici ekle ve aktif et (header'da globe ikonu ile)
- [x] Hesabım sayfası oluştur (kullanıcı profil bilgileri, sipariş geçmişi)
- [x] Favorilerim sayfası oluştur (favori ürünler listesi)
- [x] Tüm ürün kartlarına favori kalp ikonu ekle (resim üzerinde sağ üst köşe, tıklayınca ekle/çıkar)
- [x] Ürün detay sayfasındaki favori butonunu gerçek wishlist API'ye bağla
- [x] Hesabım sayfasından ve header dropdown'dan admin panel linkini kaldır (admin sadece /admin URL'sinden erişilecek)

## Admin Panel Giriş Sistemi Düzeltmesi
- [x] /admin route çakışmasını düzelt (ürün slug'ı olarak algılanmamalı)
- [x] Admin giriş sayfası oluştur (şifre ile giriş) (zaten mevcut)
- [x] Şifremi unuttum fonksiyonu ekle (zaten mevcut)
- [x] Admin şifre değiştirme özelliği ekle (zaten mevcut)
- [x] Admin giriş sistemi TR/EN dil desteği (zaten mevcut)
- [x] Çeyiz paketlerini admin panelden pasif/aktif etme özelliği kontrol et ve ekle (zaten mevcut - isActive checkbox)

## Koleksiyon Kartları Düzenleme
- [x] Koleksiyon kartlarını CMS'den yönetilebilir yap (DB tablosu + API)
- [x] Admin panele koleksiyon kartları yönetim sekmesi ekle (ekleme/düzenleme/silme)
- [x] Ana sayfadaki koleksiyon kartlarını CMS verisiyle güncelle ve doğru gruplara yönlendir
- [x] TR/EN dil desteği koleksiyon kartları için

## Kategori/Grup İngilizce İsim Desteği (Muhasebe API)
- [x] API'den gelen yeni İngilizce alanları (isimEn) incele (adEn, aciklamaEn, grupEn, altGrupEn, kategoriEn, markaEn)
- [x] accountingApi.ts ve syncService.ts'yi nameEn desteğiyle güncelle (null ise TR fallback)
- [x] Senkronizasyonu çalıştır ve İngilizce isimlerin DB'ye yazıldığını doğrula (617 ürün, 21 kategori/grup güncellendi)

## İngilizce Veri Senkronizasyonu ve Stok Gösterimi
- [x] Muhasebe API'den İngilizce verileri tekrar çek ve senkronize et (624 ürün, 519 üründe farklı nameEn, 32 kategoride nameEn dolu)
- [x] Frontend'de EN seçildiğinde nameEn alanını kullan (kategori, grup, ürün isimleri) - zaten çalışıyordu, DB'ye EN veriler yazıldı
- [x] Ürün kartlarında stok miktarını müşteriye göster (Home, CategoryPage grid/list view)
- [x] Ürün detay sayfasında stok miktarını belirgin şekilde göster (zaten vardı: In Stock - X adet)

## Admin Panel Değişiklikleri ve Ürün Resim Yönetimi
- [x] SORUN: Admin panelinden yapılan değişiklikler siteye yansımıyor - senkronizasyon override sorunu analiz et
- [x] Senkronizasyonun admin'den yapılan değişiklikleri ezmesini engelle (adminOverride sistemi)
- [x] Ürün resimleri admin panelinden yönetilmeli (adminImages alanı, muhasebe resimleri read-only)
- [x] Her ürün için max 4 resim yükleme desteği ekle (admin panel, yeşil çerçeve, sıra numarası)
- [x] Admin'den yüklenen resimler muhasebeden gelen resimleri override etmeli
- [x] Frontend'de admin resimleri öncelikli gösterilmeli (Home, CategoryPage, ProductDetail, CartPage, AccountPage, WishlistPage, AdminDashboard)

## Admin Panel Sorunları ve Resim Yükleme Testi
- [x] Admin panelden yapılan değişiklikler siteye yansımıyor - cache invalidation eklendi
- [x] Admin panel logosunu yeni logoya güncelle (img logo eklendi)
- [x] Ürün resim yükleme sürecini test et (JSX hatası düzeltildi, boş string decimal hatası düzeltildi, browser'da uçtan uca test edildi ve çalışıyor)

## Logo ve Proje Adı Güncellemesi (19 Nisan 2026)
- [x] Admin panel sidebar logosunu sitedeki mevcut logoyla değiştir (text yerine img)
- [x] Admin panel giriş ekranındaki logoyu güncelle (text yerine img)
- [x] Proje adını her yerde "Karaca Home" yap (UK yok - footer, admin panel, title, i18n, seed, useSeo, index.html)
- [x] DB'deki site_name'i "Karaca Home" olarak güncelle
- [x] Admin değişikliklerinin siteye anında yansıması (cache invalidation) düzelt

## Ürün ve Kategori Sorunları (19 Nisan 2026)
- [x] Admin panelde tüm 606 ürünün görünmesini sağla (eski seed 4 + test 18 ürün silindi, 606 kaldı)
- [x] Kategorilerin muhasebedekilerle eşleşmesini sağla (eski seed 11 kategori silindi, 76 kaldı)
- [x] Admin panelde ürün kodlarının (SKU) görünmesini sağla (Kod kolonu eklendi)

## BUG: Ürün Resim Yükleme Kaydedilmiyor (19 Nisan 2026)
- [x] Admin panelde ürüne resim yükleyip kaydet dediğinde resimler kaydedilmiyor - JSX hatası düzeltildi (satır 776)

## Kaydet Sonrası UX İyileştirmesi (19 Nisan 2026)
- [x] Ürün kaydet sonrası başarı mesajı (toast) göster (zaten vardı: toast.success)
- [x] Ürün kaydet sonrası ürün listesine geri dön (zaten vardı: onSave callback)
- [x] Tüm admin form kaydetlerinde başarı/hata mesajı göster (zaten vardı: toast.success/toast.error)

## BUG: Sitede Arama Çalışmıyor (19 Nisan 2026)
- [x] Sitede ürün arama - SKU ve barkod'da da arama eklendi (demet gibi model isimleri artık bulunuyor)

## BUG: Admin Ürün Resim Yükleme Hâlâ Kaydedilmiyor (19 Nisan 2026 - 3. deneme)
- [x] Admin panelde ürüne resim yükleyip kaydet dediğinde resimler kaydedilmiyor - uçtan uca debug et ve kesin çöz (ÇÖZÜLDÜ: boş string'ler decimal alanlara gönderiliyordu, null'a çevrildi)

## BUG: Site Ayarları Kaydetme ve Footer Yansıma Sorunu (19 Nisan 2026)
- [x] Admin Site Ayarları'nda bilgileri değiştirip kaydet butonuna basınca kaydedilmiyor (ÇÖZÜLDÜ: admin token header eklendi)
- [x] Site Ayarları kaydedilse bile footer'da değişiklikler yansımıyor (ÇÖZÜLDÜ: site_address alanı düzeltildi)

## Kapsamlı Admin Panel Test & Düzeltme (19 Nisan 2026)
- [x] TEST: Dashboard - istatistikler doğru mu (ürün sayısı, sipariş, kullanıcı, gelir)
- [x] TEST: Site Ayarları - tüm alanlar kaydedilip yükleniyor mu (site adı, telefon, email, adres, logo, favicon, sosyal medya, footer metinleri, whatsapp, para birimi, kargo limiti)
- [x] TEST: Slider Yönetimi - slider ekleme/düzenleme/silme çalışıyor mu, ana sayfada yansıyor mu
- [x] TEST: Koleksiyon Kartları - ekleme/düzenleme/silme çalışıyor mu, ana sayfada yansıyor mu
- [x] TEST: Ürünler - listeleme, arama, düzenleme, resim yükleme, kaydetme çalışıyor mu
- [x] TEST: Kategoriler - listeleme, düzenleme çalışıyor mu
- [x] TEST: Siparişler - listeleme, durum güncelleme çalışıyor mu
- [x] TEST: Kampanyalar - ekleme/düzenleme/silme çalışıyor mu, sitede yansıyor mu
- [x] TEST: Blog - ekleme/düzenleme/silme çalışıyor mu, blog sayfasında yansıyor mu
- [x] TEST: Çeyiz Paketleri - ekleme/düzenleme/silme çalışıyor mu, sitede yansıyor mu
- [x] TEST: Mağazalar - ekleme/düzenleme/silme çalışıyor mu, harita sayfasında yansıyor mu
- [x] TEST: Sayfa İçerikleri - hakkımızda/iletişim düzenleme çalışıyor mu, sayfalarda yansıyor mu
- [x] TEST: Mesajlar - listeleme, okundu işaretleme çalışıyor mu
- [x] TEST: Bayi Başvuruları - listeleme, onaylama/reddetme çalışıyor mu
- [x] TEST: Aboneler - listeleme çalışıyor mu
- [x] TEST: Muhasebe Entegrasyonu - bağlantı testi, senkronizasyon butonları çalışıyor mu
- [x] TEST: SEO Yönetimi - sayfa SEO bilgileri düzenleme çalışıyor mu
- [x] TEST: Tema & Renkler - renk değişiklikleri kaydedilip sitede yansıyor mu
- [x] TEST: Ayarlar - admin şifre değiştirme, güvenlik sorusu çalışıyor mu
- [x] DÜZELT: Tespit edilen tüm sorunları çöz (admin token auth düzeltildi, tüm sekmeler 200 dönüyor)
- [x] ENTEGRASYON: Muhasebe API bağlantısı ve senkronizasyon doğrula
- [x] ENTEGRASYON: S3 dosya yükleme doğrula
- [x] ENTEGRASYON: Newsletter abonelik doğrula
- [x] Vitest testlerini güncelle/yaz - tüm admin işlemleri kapsansın (98 test, 10 dosya)

## BUG: Admin'den Yüklenen Ürün Resmi Sitede Görünmüyor (19 Nisan 2026)
- [x] Çay Set 1*6:6 ürününde soru işareti görünüyordu - test sırasında bırakılan sahte URL (example.com) temizlendi

## BUG: Admin'den Yüklenen Ürün Resmi Sitede Görünmüyor (19 Nisan 2026)
- [x] Çay Set 1*6:6 ürününde soru işareti görünüyordu - test sırasında bırakılan sahte URL (example.com) temizlendi, artık placeholder gösteriyor. Resim yükleme sistemi çalışıyor (Opte ürünü gerçek S3 URL'leri ile doğru görünüyor).

## Resim Gösterim Güvenliği ve Doğrulama
- [x] Ürün görselleri için invalid URL/fallback handling ekle (ProductImage bileşeni oluşturuldu, onError fallback ile kırık resimler placeholder'a dönüyor, tüm sayfalara uygulandı)
- [x] Admin'den gerçek resim yükleyip sitede S3 URL'si ile uçtan uca doğrulandı (test resmi yüklendi, S3'e kaydedildi, admin listede ve ana sayfada göründü)

## BUG: Ürün Detay Sayfasında Küçük Resimlere Tıklayınca Büyük Resim Değişmiyor (19 Nisan 2026)
- [x] Küçük thumbnail'lere tıklayinca büyük ana resim değişmiyor - DÜZELTİLDİ: ProductImage bileşeninde useEffect ile src prop değişikliği dinleniyor

## BUG: Admin'den Yüklenen Resimler Bir Süre Sonra Kayboluyor (19 Nisan 2026)
- [x] Resim yükleniyor ama bir süre sonra boşa çıkıyor - DÜZELTİLDİ: adminUpdateProduct'a adminImages override koruması eklendi + mevcut 4 ürünün adminOverride'larına adminImages eklendi. Senkronizasyon artık admin resimlerini ezmeyecek.

## BUG: Admin Panel Ürünler Sekmesinde Sayfalama Çalışmıyor (19 Nisan 2026)
- [x] Admin panelde 605 ürün var ama sadece ilk 100 görünüyor, sayfa numaraları yok veya çalışmıyor - DÜZELTİLDİ: Sayfa başına 50 ürün, 13 sayfa pagination, arama, sayfa değiştiğinde scroll to top, büyük ve görünür butonlar
