import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { asc, desc, eq } from "drizzle-orm";
import { getDb } from "@/db";
import * as schema from "@/db/schema";
import { FEATURED_PRODUCTS, type ProductItem } from "@/data/storefront";
import { isDatabaseConfigured } from "./env";
import {
  formatInrFromPaise,
  PRODUCT_CATEGORIES,
} from "./validators/product";

function mapRowToProductItem(row: schema.ProductRow): ProductItem {
  const priceDisplay =
    row.pricePaise !== null && row.pricePaise !== undefined
      ? formatInrFromPaise(row.pricePaise)
      : row.priceLabel || "Price on Request";

  const mrpDisplay =
    row.mrpPaise !== null && row.mrpPaise !== undefined
      ? formatInrFromPaise(row.mrpPaise)
      : undefined;

  return {
    id: row.slug,
    name: row.name,
    category: row.category,
    categoryLabel: row.category,
    image: row.primaryImageUrl || "",
    pricePlaceholder: priceDisplay,
    originalPricePlaceholder: mrpDisplay,
    availability: row.availability,
    shortSpec: row.shortSpec,
    highlights: Array.isArray(row.highlights) ? row.highlights : [],
  };
}

/**
 * Cached list of category names for the public storefront filter bar.
 */
export async function getPublishedCategories(): Promise<string[]> {
  "use cache";
  cacheTag("categories");
  cacheLife("hours");

  if (!isDatabaseConfigured()) {
    return [...PRODUCT_CATEGORIES];
  }

  try {
    const db = getDb();
    const rows = await db
      .select({ name: schema.categories.name })
      .from(schema.categories)
      .orderBy(asc(schema.categories.sortOrder), asc(schema.categories.name));

    if (rows.length === 0) {
      return [...PRODUCT_CATEGORIES];
    }

    return rows.map((r) => r.name);
  } catch (err) {
    console.error("Failed to fetch categories; using static fallback:", err);
    return [...PRODUCT_CATEGORIES];
  }
}

export async function getAdminCategories(): Promise<schema.CategoryRow[]> {
  if (!isDatabaseConfigured()) {
    return [];
  }
  const db = getDb();
  return db
    .select()
    .from(schema.categories)
    .orderBy(asc(schema.categories.sortOrder), asc(schema.categories.name));
}

/**
 * Cached public storefront product loader.
 * Tagged with "products" so admin Server Actions can refresh immediately via updateTag("products").
 * Falls back cleanly to static FEATURED_PRODUCTS when DATABASE_URL is not yet configured.
 */
export async function getPublishedProducts(): Promise<ProductItem[]> {
  "use cache";
  cacheTag("products");
  cacheLife("hours");

  if (!isDatabaseConfigured()) {
    return FEATURED_PRODUCTS;
  }

  try {
    const db = getDb();
    const rows = await db
      .select()
      .from(schema.products)
      .where(eq(schema.products.isPublished, true))
      .orderBy(asc(schema.products.sortOrder), desc(schema.products.updatedAt));

    if (rows.length === 0) {
      return FEATURED_PRODUCTS;
    }

    return rows.map(mapRowToProductItem);
  } catch (err) {
    console.error("Failed to fetch published products; using static fallback:", err);
    return FEATURED_PRODUCTS;
  }
}

export async function getAdminProducts(): Promise<schema.ProductRow[]> {
  if (!isDatabaseConfigured()) {
    return [];
  }
  const db = getDb();
  return db
    .select()
    .from(schema.products)
    .orderBy(asc(schema.products.sortOrder), desc(schema.products.updatedAt));
}

export async function getAdminProductById(id: string): Promise<{
  product: schema.ProductRow;
  primaryImage: schema.ProductImageRow | null;
} | null> {
  if (!isDatabaseConfigured()) {
    return null;
  }
  const db = getDb();
  const [product] = await db
    .select()
    .from(schema.products)
    .where(eq(schema.products.id, id))
    .limit(1);

  if (!product) return null;

  const [primaryImage] = await db
    .select()
    .from(schema.productImages)
    .where(eq(schema.productImages.productId, product.id))
    .orderBy(asc(schema.productImages.sortOrder))
    .limit(1);

  return {
    product,
    primaryImage: primaryImage ?? null,
  };
}

export async function getAdminUsersList(): Promise<schema.AdminUserRow[]> {
  if (!isDatabaseConfigured()) {
    return [];
  }
  const db = getDb();
  return db
    .select()
    .from(schema.adminUsers)
    .orderBy(asc(schema.adminUsers.createdAt));
}
