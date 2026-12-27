/**
 * One-time seed script:
 *   1. Seeds initial owner Google email(s) from ADMIN_SEED_EMAILS into admin_users
 *   2. Optimizes the 8 existing images in public/images/products/*.webp
 *   3. Uploads full + thumb WebP variants to Cloudflare R2
 *   4. Upserts the 8 FEATURED_PRODUCTS rows into Neon PostgreSQL
 *
 * Run only AFTER filling real credentials in .env.local and pushing the schema:
 *   npm run db:push
 *   npm run db:seed
 */
import fs from "node:fs/promises";
import path from "node:path";
import crypto from "node:crypto";
import sharp from "sharp";
import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import { eq } from "drizzle-orm";
import { S3Client, PutObjectCommand } from "@aws-sdk/client-s3";
import * as schema from "../src/db/schema";
import { FEATURED_PRODUCTS } from "../src/data/storefront";

async function main() {
  const dbUrl = process.env.DATABASE_URL;
  const r2Account = process.env.R2_ACCOUNT_ID;
  const r2Key = process.env.R2_ACCESS_KEY_ID;
  const r2Secret = process.env.R2_SECRET_ACCESS_KEY;
  const r2Bucket = process.env.R2_BUCKET_NAME;
  const r2Public = (process.env.R2_PUBLIC_URL ?? "").replace(/\/+$/, "");

  if (!dbUrl || dbUrl.includes("dummy")) {
    throw new Error("Set a real DATABASE_URL in .env.local before running db:seed.");
  }
  if (!r2Account || !r2Key || !r2Secret || !r2Bucket || !r2Public || r2Key.includes("dummy")) {
    throw new Error("Set real R2_* credentials in .env.local before running db:seed.");
  }

  const db = drizzle(neon(dbUrl), { schema });
  const r2 = new S3Client({
    region: "auto",
    endpoint: `https://${r2Account}.r2.cloudflarestorage.com`,
    credentials: { accessKeyId: r2Key, secretAccessKey: r2Secret },
  });

  // 1. Seed owner admin emails
  const seedEmails = (process.env.ADMIN_SEED_EMAILS ?? "")
    .split(",")
    .map((e) => e.trim().toLowerCase())
    .filter((e) => e.length > 0 && !e.endsWith("@example.com"));

  for (const email of seedEmails) {
    await db
      .insert(schema.adminUsers)
      .values({ email, role: "owner", active: true, name: "Owner" })
      .onConflictDoNothing({ target: schema.adminUsers.email });
    console.log(`Seeded owner email: ${email}`);
  }

  // 1b. Seed default product categories
  const defaultCategories = [
    { name: "Laptops", slug: "laptops", sortOrder: 0 },
    { name: "Desktops", slug: "desktops", sortOrder: 1 },
    { name: "Components", slug: "components", sortOrder: 2 },
    { name: "Peripherals", slug: "peripherals", sortOrder: 3 },
    { name: "Networking & CCTV", slug: "networking-cctv", sortOrder: 4 },
  ];
  for (const cat of defaultCategories) {
    await db
      .insert(schema.categories)
      .values(cat)
      .onConflictDoNothing({ target: schema.categories.name });
  }

  // 2. Upload images & upsert products
  for (let i = 0; i < FEATURED_PRODUCTS.length; i++) {
    const item = FEATURED_PRODUCTS[i];
    const existing = await db
      .select()
      .from(schema.products)
      .where(eq(schema.products.slug, item.id))
      .limit(1);

    if (existing.length > 0) {
      console.log(`Skipping existing product: ${item.id}`);
      continue;
    }

    const filePath = path.join(process.cwd(), "public", item.image.replace(/^\/+/, ""));
    const raw = await fs.readFile(filePath);
    const id = crypto.randomUUID();
    const r2KeyFull = `products/seed/${item.id}-${id}-full.webp`;
    const r2KeyThumb = `products/seed/${item.id}-${id}-thumb.webp`;

    const full = await sharp(raw)
      .rotate()
      .resize({ width: 1200, height: 900, fit: "inside", withoutEnlargement: true })
      .webp({ quality: 82, effort: 5 })
      .toBuffer({ resolveWithObject: true });

    const thumb = await sharp(raw)
      .rotate()
      .resize({ width: 480, height: 360, fit: "inside", withoutEnlargement: true })
      .webp({ quality: 78, effort: 5 })
      .toBuffer({ resolveWithObject: true });

    await Promise.all([
      r2.send(
        new PutObjectCommand({
          Bucket: r2Bucket,
          Key: r2KeyFull,
          Body: full.data,
          ContentType: "image/webp",
          CacheControl: "public, max-age=31536000, immutable",
        })
      ),
      r2.send(
        new PutObjectCommand({
          Bucket: r2Bucket,
          Key: r2KeyThumb,
          Body: thumb.data,
          ContentType: "image/webp",
          CacheControl: "public, max-age=31536000, immutable",
        })
      ),
    ]);

    const fullUrl = `${r2Public}/${r2KeyFull}`;
    const thumbUrl = `${r2Public}/${r2KeyThumb}`;

    const [created] = await db
      .insert(schema.products)
      .values({
        slug: item.id,
        name: item.name,
        category: item.category,
        categoryLabel: item.categoryLabel,
        shortSpec: item.shortSpec,
        highlights: item.highlights,
        pricePaise: null,
        mrpPaise: null,
        priceLabel: item.pricePlaceholder,
        stockQty: 0,
        availability: item.availability,
        isPublished: true,
        isFeatured: true,
        sortOrder: i,
        primaryImageUrl: fullUrl,
        primaryThumbUrl: thumbUrl,
      })
      .returning({ id: schema.products.id });

    await db.insert(schema.productImages).values({
      productId: created.id,
      r2Key: r2KeyFull,
      r2ThumbKey: r2KeyThumb,
      url: fullUrl,
      thumbUrl,
      altText: item.name,
      width: full.info.width,
      height: full.info.height,
      sizeBytes: full.info.size,
      originalSizeBytes: raw.byteLength,
      mimeType: "image/webp",
      sortOrder: 0,
    });

    console.log(`Seeded product: ${item.name} -> ${fullUrl}`);
  }

  console.log("Seed completed.");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
