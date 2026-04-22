import { getDb } from './server/db.ts';
import { sql } from 'drizzle-orm';

async function main() {
  const db = await getDb();
  const result = await db.execute(sql.raw("DESCRIBE products"));
  console.log("Products table columns:");
  // result could be array of arrays or array of objects
  if (Array.isArray(result) && result.length > 0) {
    if (Array.isArray(result[0])) {
      // array of arrays format
      for (const r of result[0]) {
        console.log(`  ${r.Field || r[0]} - ${r.Type || r[1]}`);
      }
    } else {
      // might be wrapped
      for (const r of result) {
        const keys = Object.keys(r);
        console.log(`  keys: ${keys.join(', ')} val: ${JSON.stringify(r).substring(0,100)}`);
      }
    }
  }
  // Try another approach
  const result2 = await db.execute(sql`SELECT column_name, data_type FROM information_schema.columns WHERE table_name = 'products' AND table_schema = DATABASE()`);
  console.log("\nVia information_schema:");
  if (Array.isArray(result2)) {
    for (const r of result2) {
      if (r.column_name || r.COLUMN_NAME) {
        console.log(`  ${r.column_name || r.COLUMN_NAME} (${r.data_type || r.DATA_TYPE})`);
      }
    }
  }
  process.exit(0);
}
main();
