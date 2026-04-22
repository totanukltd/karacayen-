import mysql from 'mysql2/promise';
import fs from 'fs';

const conn = await mysql.createConnection(process.env.DATABASE_URL);
const sql = fs.readFileSync('drizzle/0008_cuddly_jackal.sql', 'utf8');
await conn.execute(sql);
console.log('Migration applied successfully');

// Seed initial 3 collection banners
const banners = [
  { titleTr: 'Tencere Takımları', titleEn: 'Cookware Sets', linkUrl: '/kategori/pisirme-grubu', sortOrder: 1 },
  { titleTr: 'Çatal Kaşık Bıçak Takımları', titleEn: 'Cutlery Sets', linkUrl: '/kategori/catal-kasik-bicak-ve-takimlar', sortOrder: 2 },
  { titleTr: 'Kahvaltı Takımları', titleEn: 'Breakfast Sets', linkUrl: '/kategori/kahvalti-takimlari', sortOrder: 3 },
];

for (const b of banners) {
  await conn.execute(
    'INSERT INTO collectionBanners (titleTr, titleEn, linkUrl, sortOrder, isActive) VALUES (?, ?, ?, ?, true)',
    [b.titleTr, b.titleEn, b.linkUrl, b.sortOrder]
  );
}
console.log('Seeded 3 collection banners');
await conn.end();
