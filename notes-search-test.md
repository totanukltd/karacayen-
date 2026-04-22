# Arama Testi Sonuçları

- "bardak" araması: 32 ürün bulundu - ARAMA ÇALIŞIYOR!
- Ürünler İngilizce isimlerle gösteriliyor (EN dil seçili)
- Stok bilgisi gösteriliyor
- Fiyatlar gösteriliyor
- Resimler "Görsel Yakında" placeholder gösteriyor (muhasebeden resim gelmemiş)
- Arama dev server'da çalışıyor, published sitede de çalışıyor olmalı

Sorun: Kullanıcı belki Türkçe isimle aradı ama EN dilinde olduğu için sonuç gelmedi?
Hayır - kod hem nameTr hem nameEn'de arıyor: or(like(nameTr, '%search%'), like(nameEn, '%search%'))
