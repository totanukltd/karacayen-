import { getDb } from './server/db.ts';
import { products } from './drizzle/schema.ts';
import { like, sql } from 'drizzle-orm';

async function main() {
  const db = await getDb();
  
  // 1. Çay Takımı ürünlerinin adminImages durumu
  console.log("=== ÇAY TAKIMI ÜRÜNLERİ ===");
  const cayRows = await db.select({ 
    id: products.id, nameTr: products.nameTr, 
    adminImages: products.adminImages, images: products.images 
  }).from(products).where(like(products.nameTr, '%Çay Takımı%')).limit(5);
  for (const r of cayRows) {
    console.log(`ID: ${r.id} | ${r.nameTr}`);
    console.log(`  adminImages: ${JSON.stringify(r.adminImages)}`);
    console.log(`  images (ilk 2): ${JSON.stringify((r.images || []).slice(0,2))}`);
  }

  // 2. adminImages dolu olan ürünler
  console.log("\n=== ADMINİMAGES DOLU ÜRÜNLER ===");
  const adminImgRows = await db.select({ 
    id: products.id, nameTr: products.nameTr, adminImages: products.adminImages 
  }).from(products).where(sql`JSON_LENGTH(${products.adminImages}) > 0`).limit(10);
  console.log(`Toplam adminImages dolu ürün: ${adminImgRows.length}`);
  for (const r of adminImgRows) {
    console.log(`  ID: ${r.id} | ${r.nameTr} | adminImages: ${JSON.stringify(r.adminImages)}`);
  }

  // 3. Arama testi - "bardak" kelimesi
  console.log("\n=== ARAMA TESTİ: 'bardak' ===");
  const searchRows = await db.select({ 
    id: products.id, nameTr: products.nameTr, nameEn: products.nameEn 
  }).from(products).where(like(products.nameTr, '%bardak%')).limit(5);
  console.log(`'bardak' araması: ${searchRows.length} sonuç`);
  for (const r of searchRows) {
    console.log(`  ID: ${r.id} | ${r.nameTr}`);
  }

  // 4. Toplam ürün sayısı
  const [total] = await db.select({ count: sql`COUNT(*)` }).from(products);
  console.log(`\nToplam ürün: ${total.count}`);
  
  process.exit(0);
}
main();
