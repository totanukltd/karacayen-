import mysql from 'mysql2/promise';
const conn = await mysql.createConnection(process.env.DATABASE_URL);
await conn.execute('UPDATE collectionBanners SET linkUrl = ? WHERE id = 5', ['/kategori/kahvalti-takimlari-1']);
console.log('Kahvaltı Takımları link düzeltildi: /kategori/kahvalti-takimlari-1');
const [rows] = await conn.execute('SELECT id, titleTr, linkUrl FROM collectionBanners ORDER BY sortOrder');
console.log(JSON.stringify(rows, null, 2));
await conn.end();
