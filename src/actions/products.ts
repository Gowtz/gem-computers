"use server";

import { updateTag } from "next/cache";
import { and, eq, ne } from "drizzle-orm";
import { getDb } from "@/db";
import * as schema from "@/db/schema";
import { requireAdminAction } from "@/lib/auth";
import { deleteFromR2 } from "@/lib/r2";
import {
  productFormSchema,
  type ProductFormInput,
} from "@/lib/validators/product";

export interface ActionResult<T = unknown> {
  ok: boolean;
  error?: string;
  data?: T;
}

function toPaise(mode: "numeric" | "request", inr?: number | null): number | null {
  if (mode !== "numeric" || inr === null || inr === undefined || Number.isNaN(inr)) {
    return null;
  }
  return Math.round(inr * 100);
}

export async function createProductAction(
  rawInput: ProductFormInput
): Promise<ActionResult<{ id: string }>> {
  try {
    const admin = await requireAdminAction();
    const parsed = productFormSchema.safeParse(rawInput);
    if (!parsed.success) {
      return {
        ok: false,
        error: parsed.error.issues[0]?.message || "Invalid product details.",
      };
    }

    const input = parsed.data;
    const db = getDb();

    let primaryImageUrl: string | null = null;
    let primaryThumbUrl: string | null = null;

    if (input.imageId) {
      const [img] = await db
        .select()
        .from(schema.productImages)
        .where(eq(schema.productImages.id, input.imageId))
        .limit(1);
      if (img) {
        primaryImageUrl = img.url;
        primaryThumbUrl = img.thumbUrl;
      }
    }

    const [created] = await db
      .insert(schema.products)
      .values({
        slug: input.slug,
        sku: input.sku,
        name: input.name,
        category: input.category,
        categoryLabel: input.category,
        shortSpec: input.shortSpec,
        highlights: input.highlights,
        pricePaise: toPaise(input.priceMode, input.priceInr),
        mrpPaise: toPaise(input.priceMode, input.mrpInr),
        priceLabel:
          input.priceMode === "request"
            ? input.priceLabel || "Price on Request"
            : null,
        stockQty: input.stockQty,
        availability: input.availability,
        isPublished: input.isPublished,
        isFeatured: input.isFeatured,
        sortOrder: input.sortOrder,
        primaryImageUrl,
        primaryThumbUrl,
        updatedBy: admin.id,
      })
      .returning({ id: schema.products.id });

    if (input.imageId) {
      await db
        .update(schema.productImages)
        .set({ productId: created.id, altText: input.name })
        .where(eq(schema.productImages.id, input.imageId));
    }

    await db.insert(schema.inventoryAuditLog).values({
      actorEmail: admin.email,
      action: "create",
      entityId: created.id,
      metadata: { name: input.name, slug: input.slug },
    });

    updateTag("products");
    return { ok: true, data: { id: created.id } };
  } catch (err) {
    console.error("createProductAction error:", err);
    const message =
      err instanceof Error && err.message.includes("unique")
        ? "A product with that slug or SKU already exists."
        : err instanceof Error
          ? err.message
          : "Failed to create product.";
    return { ok: false, error: message };
  }
}

export async function updateProductAction(
  id: string,
  rawInput: ProductFormInput
): Promise<ActionResult<{ id: string }>> {
  try {
    const admin = await requireAdminAction();
    const parsed = productFormSchema.safeParse(rawInput);
    if (!parsed.success) {
      return {
        ok: false,
        error: parsed.error.issues[0]?.message || "Invalid product details.",
      };
    }

    const input = parsed.data;
    const db = getDb();

    const [existing] = await db
      .select()
      .from(schema.products)
      .where(eq(schema.products.id, id))
      .limit(1);

    if (!existing) {
      return { ok: false, error: "Product not found." };
    }

    let primaryImageUrl = existing.primaryImageUrl;
    let primaryThumbUrl = existing.primaryThumbUrl;
    const keysToDelete: string[] = [];

    if (input.removeImage) {
      const oldImages = await db
        .select()
        .from(schema.productImages)
        .where(eq(schema.productImages.productId, id));
      for (const old of oldImages) {
        keysToDelete.push(old.r2Key, old.r2ThumbKey);
      }
      await db
        .delete(schema.productImages)
        .where(eq(schema.productImages.productId, id));
      primaryImageUrl = null;
      primaryThumbUrl = null;
    } else if (input.imageId) {
      const [newImg] = await db
        .select()
        .from(schema.productImages)
        .where(eq(schema.productImages.id, input.imageId))
        .limit(1);

      if (newImg && newImg.productId !== id) {
        const oldImages = await db
          .select()
          .from(schema.productImages)
          .where(
            and(
              eq(schema.productImages.productId, id),
              ne(schema.productImages.id, newImg.id)
            )
          );
        for (const old of oldImages) {
          keysToDelete.push(old.r2Key, old.r2ThumbKey);
        }
        await db
          .delete(schema.productImages)
          .where(
            and(
              eq(schema.productImages.productId, id),
              ne(schema.productImages.id, newImg.id)
            )
          );
        await db
          .update(schema.productImages)
          .set({ productId: id, altText: input.name })
          .where(eq(schema.productImages.id, newImg.id));

        primaryImageUrl = newImg.url;
        primaryThumbUrl = newImg.thumbUrl;
      }
    }

    await db
      .update(schema.products)
      .set({
        slug: input.slug,
        sku: input.sku,
        name: input.name,
        category: input.category,
        categoryLabel: input.category,
        shortSpec: input.shortSpec,
        highlights: input.highlights,
        pricePaise: toPaise(input.priceMode, input.priceInr),
        mrpPaise: toPaise(input.priceMode, input.mrpInr),
        priceLabel:
          input.priceMode === "request"
            ? input.priceLabel || "Price on Request"
            : null,
        stockQty: input.stockQty,
        availability: input.availability,
        isPublished: input.isPublished,
        isFeatured: input.isFeatured,
        sortOrder: input.sortOrder,
        primaryImageUrl,
        primaryThumbUrl,
        updatedBy: admin.id,
        updatedAt: new Date(),
      })
      .where(eq(schema.products.id, id));

    await db.insert(schema.inventoryAuditLog).values({
      actorEmail: admin.email,
      action: "update",
      entityId: id,
      metadata: { name: input.name, slug: input.slug },
    });

    // Clean up replaced R2 assets after DB update succeeds
    if (keysToDelete.length > 0) {
      await deleteFromR2(keysToDelete).catch((cleanupErr) =>
        console.error("Failed to delete old R2 objects:", cleanupErr)
      );
    }

    updateTag("products");
    return { ok: true, data: { id } };
  } catch (err) {
    console.error("updateProductAction error:", err);
    const message =
      err instanceof Error && err.message.includes("unique")
        ? "Another product already uses that slug or SKU."
        : err instanceof Error
          ? err.message
          : "Failed to update product.";
    return { ok: false, error: message };
  }
}

export async function toggleProductPublishAction(
  id: string,
  nextPublished: boolean
): Promise<ActionResult> {
  try {
    const admin = await requireAdminAction();
    const db = getDb();

    await db
      .update(schema.products)
      .set({
        isPublished: nextPublished,
        updatedBy: admin.id,
        updatedAt: new Date(),
      })
      .where(eq(schema.products.id, id));

    await db.insert(schema.inventoryAuditLog).values({
      actorEmail: admin.email,
      action: "toggle_publish",
      entityId: id,
      metadata: { isPublished: nextPublished },
    });

    updateTag("products");
    return { ok: true };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : "Failed to update visibility.",
    };
  }
}

export async function deleteProductAction(id: string): Promise<ActionResult> {
  try {
    const admin = await requireAdminAction();
    const db = getDb();

    const images = await db
      .select()
      .from(schema.productImages)
      .where(eq(schema.productImages.productId, id));

    const r2Keys = images.flatMap((img) => [img.r2Key, img.r2ThumbKey]);

    const [deleted] = await db
      .delete(schema.products)
      .where(eq(schema.products.id, id))
      .returning({ id: schema.products.id, name: schema.products.name });

    if (!deleted) {
      return { ok: false, error: "Product not found." };
    }

    await db.insert(schema.inventoryAuditLog).values({
      actorEmail: admin.email,
      action: "delete",
      entityId: id,
      metadata: { name: deleted.name },
    });

    if (r2Keys.length > 0) {
      await deleteFromR2(r2Keys).catch((cleanupErr) =>
        console.error("Failed to delete R2 objects after product deletion:", cleanupErr)
      );
    }

    updateTag("products");
    return { ok: true };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : "Failed to delete product.",
    };
  }
}
