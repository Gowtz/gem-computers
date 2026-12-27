import "server-only";
import { neon } from "@neondatabase/serverless";
import { drizzle, type NeonHttpDatabase } from "drizzle-orm/neon-http";
import * as schema from "./schema";
import { isDatabaseConfigured } from "@/lib/env";

let cachedDb: NeonHttpDatabase<typeof schema> | null = null;

export function getDb(): NeonHttpDatabase<typeof schema> {
  if (!isDatabaseConfigured()) {
    throw new Error(
      "Neon PostgreSQL is not configured. Set real DATABASE_URL credentials in .env.local or Vercel Environment Variables."
    );
  }
  if (!cachedDb) {
    const sql = neon(process.env.DATABASE_URL!);
    cachedDb = drizzle(sql, { schema });
  }
  return cachedDb;
}
