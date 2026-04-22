import mysql from "mysql2/promise";

const CDN = "https://d2xsxph8kpxj0f.cloudfront.net/310519663491201227/3ZPFAvSQi9Aqq3c5mQgdBJ";

const newSliders = [
  {
    titleTr: "Seramik Kaplama Tencere Seti",
    titleEn: "Ceramic Coated Cookware Set",
    subtitleTr: "Sağlıklı pişirme için en iyi seçim!",
    subtitleEn: "The best choice for healthy cooking!",
    image: `${CDN}/slide-01-tencere-seti_a4799b26.webp`,
    linkUrl: "/kategori/pisirme-grubu",
    sortOrder: 1,
    isActive: true,
  },
  {
    titleTr: "Çatal Kaşık Bıçak Takımı",
    titleEn: "Cutlery Set",
    subtitleTr: "Şık ve modern çatal kaşık bıçak takımları!",
    subtitleEn: "Elegant and modern cutlery sets!",
    image: `${CDN}/slide-02-ckb-takimi_de4030a8.webp`,
    linkUrl: "/kategori/catal-kasik-bicak-ve-takimlar",
    sortOrder: 2,
    isActive: true,
  },
  {
    titleTr: "Kahve Fincan Takımları",
    titleEn: "Coffee Cup Sets",
    subtitleTr: "Bir fincan kahvenin kırk yıllık hatırı var!",
    subtitleEn: "A cup of coffee, a lifetime of memories!",
    image: `${CDN}/slide-03-kahve-fincani_888fa47a.webp`,
    linkUrl: "/kategori/kahve-fincan-takimlari",
    sortOrder: 3,
    isActive: true,
  },
  {
    titleTr: "Çeyiz Setleri",
    titleEn: "Trousseau Sets",
    subtitleTr: "Hayalinizdeki çeyiz setleri burada!",
    subtitleEn: "Your dream trousseau sets are here!",
    image: `${CDN}/slide-04-ceyiz-seti_3da1a5d1.webp`,
    linkUrl: "/ceyiz-paketleri",
    sortOrder: 4,
    isActive: true,
  },
  {
    titleTr: "Emaye Serisi",
    titleEn: "Enamel Series",
    subtitleTr: "Rengarenk emaye ürünler mutfağınızda!",
    subtitleEn: "Colourful enamel products in your kitchen!",
    image: `${CDN}/slide-05-emaye-serisi_edd9cb79.webp`,
    linkUrl: "/kategori/pisirme-grubu",
    sortOrder: 5,
    isActive: true,
  },
  {
    titleTr: "Gold Tepsi Koleksiyonu",
    titleEn: "Gold Tray Collection",
    subtitleTr: "Zarif sunumlar için gold tepsi serisi!",
    subtitleEn: "Gold tray series for elegant presentations!",
    image: `${CDN}/slide-06-gold-tepsi_ba83a730.webp`,
    linkUrl: "/kategori/sofra-servis-sunum",
    sortOrder: 6,
    isActive: true,
  },
  {
    titleTr: "Kavanoz Setleri",
    titleEn: "Jar Sets",
    subtitleTr: "Mutfağınızı düzenleyin!",
    subtitleEn: "Organise your kitchen!",
    image: `${CDN}/slide-07-kavanoz_313212b8.webp`,
    linkUrl: "/kategori/saklma-duzenleme",
    sortOrder: 7,
    isActive: true,
  },
];

async function main() {
  const conn = await mysql.createConnection(process.env.DATABASE_URL);
  
  // Delete old sliders
  await conn.execute("DELETE FROM sliders");
  console.log("Eski slider'lar silindi");
  
  // Insert new sliders
  for (const s of newSliders) {
    await conn.execute(
      `INSERT INTO sliders (titleTr, titleEn, subtitleTr, subtitleEn, image, buttonLink, sortOrder, isActive) VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [s.titleTr, s.titleEn, s.subtitleTr, s.subtitleEn, s.image, s.linkUrl, s.sortOrder, s.isActive]
    );
    console.log(`Eklendi: ${s.titleTr}`);
  }
  
  // Verify
  const [rows] = await conn.execute("SELECT id, titleTr, image FROM sliders ORDER BY sortOrder");
  console.log(`\nToplam slider: ${rows.length}`);
  for (const r of rows) {
    console.log(`  ID:${r.id} - ${r.titleTr}`);
  }
  
  await conn.end();
}

main().catch(console.error);
