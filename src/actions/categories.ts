"use server";

import { updateTag } from "next/cache";
import { eq, sql } from "drizzle-orm";
import { getDb } from "@/db";
import * as schema from "@/db/schema";
import { requireAdminAction } from "@/lib/auth";
import {
  categoryFormSchema,
  slugifyProductName,
} from "@/lib/validators/product";
import type { ActionResult } from "./products";

export async function createCategoryAction(
  rawName: string
): Promise<ActionResult<{ id: string; name: string; slug: string }>> {
  try {
    await requireAdminAction();
    const parsed = categoryFormSchema.safeParse({ name: rawName });
    if (!parsed.success) {
      return {
        ok: false,
        error: parsed.error.issues[0]?.message || "Invalid category name.",
      };
    }

    const name = parsed.data.name;
    const slug = slugifyProductName(name);
    if (!slug) {
      return { ok: false, error: "Category name must include letters or numbers." };
    }

    const db = getDb();
    const existing = await db
      .select({ id: schema.categories.id })
      .from(schema.categories)
      .where(sql`lower(${schema.categories.name}) = lower(${name})`)
      .limit(1);

    if (existing.length > 0) {
      return { ok: false, error: "That category already exists." };
    }

    const [{ maxSort }] = await db
      .select({
        maxSort: sql<number>`coalesce(max(${schema.categories.sortOrder}), -1)::int`,
      })
      .from(schema.categories);

    const [created] = await db
      .insert(schema.categories)
      .values({
        name,
        slug,
        sortOrder: maxSort + 1,
      })
      .returning({
        id: schema.categories.id,
        name: schema.categories.name,
        slug: schema.categories.slug,
      });

    updateTag("categories");
    updateTag("products");
    return { ok: true, data: created };
  } catch (err) {
    return {
      ok: false,
      error:
        err instanceof Error && err.message.includes("unique")
          ? "That category already exists."
          : err instanceof Error
            ? err.message
            : "Failed to create category.",
    };
  }
}

export async function deleteCategoryAction(id: string): Promise<ActionResult> {
  try {
    await requireAdminAction();
    const db = getDb();

    const [cat] = await db
      .select()
      .from(schema.categories)
      .where(eq(schema.categories.id, id))
      .limit(1);

    if (!cat) {
      return { ok: false, error: "Category not found." };
    }

    const [{ productCount }] = await db
      .select({
        productCount: sql<number>`count(*)::int`,
      })
      .from(schema.products)
      .where(eq(schema.products.category, cat.name));

    if (productCount > 0) {
      return {
        ok: false,
        error: `Cannot delete "${cat.name}" while ${productCount} ${
          productCount === 1 ? "product uses" : "products use"
        } it. Reassign or delete those products first.`,
      };
    }

    await db.delete(schema.categories).where(eq(schema.categories.id, id));
    updateTag("categories");
    updateTag("products");
    return { ok: true };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : "Failed to delete category.",
    };
  }
}
