import crypto from "node:crypto";
import { NextResponse } from "next/server";
import { getCurrentAdmin } from "@/lib/auth";
import { getDb } from "@/db";
import * as schema from "@/db/schema";
import { isDatabaseConfigured, isR2Configured } from "@/lib/env";
import {
  ALLOWED_IMAGE_MIME_TYPES,
  MAX_SERVER_UPLOAD_BYTES,
  optimizeProductImage,
} from "@/lib/image-optimize";
import { uploadToR2 } from "@/lib/r2";

export async function POST(request: Request) {
  // 1. Authorization check
  const admin = await getCurrentAdmin();
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  // 2. Service configuration check
  if (!isDatabaseConfigured() || !isR2Configured()) {
    return NextResponse.json(
      {
        error:
          "Storage or database is not configured yet. Add real DATABASE_URL and R2_* credentials in .env.local.",
      },
      { status: 503 }
    );
  }

  try {
    const formData = await request.formData();
    const file = formData.get("file");
    const altTextRaw = formData.get("altText");
    const altText =
      typeof altTextRaw === "string" ? altTextRaw.trim().slice(0, 160) : "";

    if (!(file instanceof File)) {
      return NextResponse.json(
        { error: "Please attach an image file." },
        { status: 400 }
      );
    }

    if (!ALLOWED_IMAGE_MIME_TYPES.has(file.type)) {
      return NextResponse.json(
        {
          error:
            "Unsupported file type. Upload JPG, PNG, WebP, or AVIF images (SVG is blocked for security).",
        },
        { status: 400 }
      );
    }

    if (file.size === 0 || file.size > MAX_SERVER_UPLOAD_BYTES) {
      return NextResponse.json(
        {
          error:
            "Image exceeds the 4.2 MB upload limit. Please let the browser pre-resize or pick a smaller file.",
        },
        { status: 413 }
      );
    }

    const originalSizeHeader = formData.get("originalSizeBytes");
    const reportedOriginalBytes =
      typeof originalSizeHeader === "string" && Number.isFinite(Number(originalSizeHeader))
        ? Math.max(file.size, Math.round(Number(originalSizeHeader)))
        : file.size;

    const rawBuffer = Buffer.from(await file.arrayBuffer());

    // 3. Validate & optimize through sharp into full + thumb WebP variants
    const optimized = await optimizeProductImage(rawBuffer);

    // 4. Upload both immutable WebP variants to Cloudflare R2
    const fileUuid = crypto.randomUUID();
    const r2KeyFull = `products/staging/${fileUuid}-full.webp`;
    const r2KeyThumb = `products/staging/${fileUuid}-thumb.webp`;

    const [fullUploaded, thumbUploaded] = await Promise.all([
      uploadToR2({
        key: r2KeyFull,
        body: optimized.full.buffer,
        contentType: optimized.mimeType,
      }),
      uploadToR2({
        key: r2KeyThumb,
        body: optimized.thumb.buffer,
        contentType: optimized.mimeType,
      }),
    ]);

    // 5. Record staging image metadata in Neon PostgreSQL
    const db = getDb();
    const [imageRow] = await db
      .insert(schema.productImages)
      .values({
        productId: null,
        r2Key: fullUploaded.key,
        r2ThumbKey: thumbUploaded.key,
        url: fullUploaded.url,
        thumbUrl: thumbUploaded.url,
        altText,
        width: optimized.full.width,
        height: optimized.full.height,
        sizeBytes: optimized.full.sizeBytes,
        originalSizeBytes: reportedOriginalBytes,
        mimeType: optimized.mimeType,
        sortOrder: 0,
      })
      .returning();

    return NextResponse.json(
      {
        id: imageRow.id,
        url: imageRow.url,
        thumbUrl: imageRow.thumbUrl,
        width: imageRow.width,
        height: imageRow.height,
        sizeBytes: imageRow.sizeBytes,
        thumbSizeBytes: optimized.thumb.sizeBytes,
        originalSizeBytes: imageRow.originalSizeBytes,
      },
      { status: 201 }
    );
  } catch (err) {
    console.error("Upload optimization error:", err);
    const message =
      err instanceof Error ? err.message : "Failed to optimize and upload image.";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
