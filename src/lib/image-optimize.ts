import "server-only";
import sharp from "sharp";

export const ALLOWED_IMAGE_MIME_TYPES = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/avif",
]);

export const MAX_SERVER_UPLOAD_BYTES = 4.2 * 1024 * 1024; // Safe ceiling below Vercel 4.5 MB limit

export interface OptimizedImagePair {
  full: {
    buffer: Buffer;
    width: number;
    height: number;
    sizeBytes: number;
  };
  thumb: {
    buffer: Buffer;
    width: number;
    height: number;
    sizeBytes: number;
  };
  originalSizeBytes: number;
  mimeType: "image/webp";
}

/**
 * Decodes, auto-orients, strips EXIF/GPS metadata, and produces
 * standardized WebP full (max 1200x900) and thumb (max 480x360) buffers.
 */
export async function optimizeProductImage(
  inputBuffer: Buffer
): Promise<OptimizedImagePair> {
  const originalSizeBytes = inputBuffer.byteLength;

  // Validate image structure by reading metadata through sharp (rejects SVGs, HTML, corrupt payloads)
  const probe = sharp(inputBuffer, { limitInputPixels: 40_000_000 });
  const metadata = await probe.metadata();
  const allowedFormats = new Set(["jpeg", "png", "webp", "avif", "heif"]);

  if (!metadata.format || !allowedFormats.has(metadata.format)) {
    throw new Error(
      "Unsupported image format. Please upload a JPG, PNG, WebP, or AVIF image."
    );
  }

  const [fullResult, thumbResult] = await Promise.all([
    sharp(inputBuffer, { limitInputPixels: 40_000_000 })
      .rotate()
      .resize({
        width: 1200,
        height: 900,
        fit: "inside",
        withoutEnlargement: true,
      })
      .webp({ quality: 82, effort: 5 })
      .toBuffer({ resolveWithObject: true }),
    sharp(inputBuffer, { limitInputPixels: 40_000_000 })
      .rotate()
      .resize({
        width: 480,
        height: 360,
        fit: "inside",
        withoutEnlargement: true,
      })
      .webp({ quality: 78, effort: 5 })
      .toBuffer({ resolveWithObject: true }),
  ]);

  return {
    full: {
      buffer: fullResult.data,
      width: fullResult.info.width,
      height: fullResult.info.height,
      sizeBytes: fullResult.info.size,
    },
    thumb: {
      buffer: thumbResult.data,
      width: thumbResult.info.width,
      height: thumbResult.info.height,
      sizeBytes: thumbResult.info.size,
    },
    originalSizeBytes,
    mimeType: "image/webp",
  };
}
