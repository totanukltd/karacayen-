import mysql from 'mysql2/promise';

const conn = await mysql.createConnection(process.env.DATABASE_URL);

// Mevcut durumu kontrol et
const [current] = await conn.execute('SELECT * FROM collectionBanners ORDER BY sortOrder');
console.log('Mevcut banner sayısı:', current.length);

// Tüm mevcut banner'ları sil
await conn.execute('DELETE FROM collectionBanners');
console.log('Eski banner\'lar silindi');

// Yeni 3 banner ekle: Yemek Takımları, Kahvaltı Takımları, Tencere Takımları
await conn.execute(
  'INSERT INTO collectionBanners (titleTr, titleEn, image, linkUrl, sortOrder, isActive) VALUES (?, ?, ?, ?, ?, true)',
  ['Yemek Takımları', 'Dinnerware Sets', 'https://d2xsxph8kpxj0f.cloudfront.net/310519663491201227/3ZPFAvSQi9Aqq3c5mQgdBJ/yemek-takimlari-banner_ea0e0f5a.jpeg', '/kategori/yemek-takimlari-1', 1]
);
console.log('Yemek Takımları eklendi');

await conn.execute(
  'INSERT INTO collectionBanners (titleTr, titleEn, image, linkUrl, sortOrder, isActive) VALUES (?, ?, ?, ?, ?, true)',
  ['Kahvaltı Takımları', 'Breakfast Sets', 'https://d2xsxph8kpxj0f.cloudfront.net/310519663491201227/3ZPFAvSQi9Aqq3c5mQgdBJ/kahvalti-takimlari-banner_57ac465f.jpeg', '/kategori/kahvalti-takimlari', 2]
);
console.log('Kahvaltı Takımları eklendi');

await conn.execute(
  'INSERT INTO collectionBanners (titleTr, titleEn, image, linkUrl, sortOrder, isActive) VALUES (?, ?, ?, ?, ?, true)',
  ['Tencere Takımları', 'Cookware Sets', 'https://d2xsxph8kpxj0f.cloudfront.net/310519663491201227/3ZPFAvSQi9Aqq3c5mQgdBJ/tencere-takimlari-banner_467a3a29.jpeg', '/kategori/pisirme-grubu', 3]
);
console.log('Tencere Takımları eklendi');

// Sonucu kontrol et
const [rows] = await conn.execute('SELECT * FROM collectionBanners ORDER BY sortOrder');
console.log('Güncel banner\'lar:', JSON.stringify(rows, null, 2));

await conn.end();
