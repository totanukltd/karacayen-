import { drizzle } from "drizzle-orm/mysql2";
import { sql } from "drizzle-orm";

const db = drizzle(process.env.DATABASE_URL);

const query = `CREATE TABLE IF NOT EXISTS wishlist (
  id int AUTO_INCREMENT NOT NULL,
  userId int NOT NULL,
  productId int NOT NULL,
  createdAt timestamp NOT NULL DEFAULT (now()),
  CONSTRAINT wishlist_id PRIMARY KEY(id),
  UNIQUE KEY wishlist_user_product (userId, productId)
)`;

await db.execute(sql.raw(query));
console.log("Wishlist table created successfully");
process.exit(0);
