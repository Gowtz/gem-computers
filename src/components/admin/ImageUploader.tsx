"use client";

import React, { useRef, useState } from "react";
import { CheckCircle2, ImagePlus, Loader2, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export interface UploadedImageInfo {
  id: string;
  url: string;
  thumbUrl: string;
  width: number;
  height: number;
  sizeBytes: number;
  originalSizeBytes: number;
}

interface ImageUploaderProps {
  value: UploadedImageInfo | null;
  productName?: string;
  onChange: (next: UploadedImageInfo | null, removedExisting: boolean) => void;
}

const ALLOWED_TYPES = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/avif",
]);

const MAX_RAW_BYTES = 15 * 1024 * 1024;
const PRE_RESIZE_THRESHOLD_BYTES = 3 * 1024 * 1024;
const PRE_RESIZE_MAX_DIM = 2000;

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

async function prepareFileForUpload(file: File): Promise<File> {
  const bitmap = await createImageBitmap(file);
  const needsResize =
    file.size > PRE_RESIZE_THRESHOLD_BYTES ||
    bitmap.width > PRE_RESIZE_MAX_DIM ||
    bitmap.height > PRE_RESIZE_MAX_DIM;

  if (!needsResize) {
    bitmap.close();
    return file;
  }

  const scale = Math.min(
    1,
    PRE_RESIZE_MAX_DIM / Math.max(bitmap.width, bitmap.height)
  );
  const targetWidth = Math.max(1, Math.round(bitmap.width * scale));
  const targetHeight = Math.max(1, Math.round(bitmap.height * scale));

  const canvas = document.createElement("canvas");
  canvas.width = targetWidth;
  canvas.height = targetHeight;
  const ctx = canvas.getContext("2d");
  if (!ctx) {
    bitmap.close();
    return file;
  }
  ctx.drawImage(bitmap, 0, 0, targetWidth, targetHeight);
  bitmap.close();

  const blob = await new Promise<Blob | null>((resolve) =>
    canvas.toBlob(resolve, "image/webp", 0.9)
  );

  if (!blob) return file;
  const safeName = file.name.replace(/\.[^.]+$/, "") || "product-image";
  return new File([blob], `${safeName}.webp`, { type: "image/webp" });
}

export function ImageUploader({
  value,
  productName,
  onChange,
}: ImageUploaderProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragActive, setDragActive] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [localPreview, setLocalPreview] = useState<string | null>(null);

  const handleFile = async (file: File) => {
    setError(null);

    if (!ALLOWED_TYPES.has(file.type)) {
      setError(
        "Unsupported file type. Upload JPG, PNG, WebP, or AVIF (SVG is not allowed)."
      );
      return;
    }

    if (file.size > MAX_RAW_BYTES) {
      setError("File is larger than 15 MB. Choose a smaller image.");
      return;
    }

    const previewUrl = URL.createObjectURL(file);
    setLocalPreview(previewUrl);
    setUploading(true);

    try {
      const prepared = await prepareFileForUpload(file);
      const formData = new FormData();
      formData.append("file", prepared);
      formData.append("originalSizeBytes", String(file.size));
      if (productName) formData.append("altText", productName);

      const response = await fetch("/api/admin/uploads", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || "Upload failed.");
      }

      onChange(
        {
          id: data.id,
          url: data.url,
          thumbUrl: data.thumbUrl,
          width: data.width,
          height: data.height,
          sizeBytes: data.sizeBytes,
          originalSizeBytes: data.originalSizeBytes,
        },
        false
      );
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to optimize and upload."
      );
    } finally {
      URL.revokeObjectURL(previewUrl);
      setLocalPreview(null);
      setUploading(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  };

  const displaySrc = localPreview || value?.url || null;
  const savedPct =
    value && value.originalSizeBytes > value.sizeBytes
      ? Math.round(
          ((value.originalSizeBytes - value.sizeBytes) /
            value.originalSizeBytes) *
            100
        )
      : 0;

  return (
    <div className="space-y-3">
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setDragActive(true);
        }}
        onDragLeave={() => setDragActive(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragActive(false);
          const dropped = e.dataTransfer.files?.[0];
          if (dropped) void handleFile(dropped);
        }}
        className={cn(
          "relative overflow-hidden rounded-lg border border-dashed transition-colors",
          dragActive
            ? "border-adm-ring bg-adm-muted"
            : "border-adm-border bg-adm-muted/40"
        )}
      >
        {displaySrc ? (
          <div className="relative aspect-[4/3] w-full">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={displaySrc}
              alt={productName || "Product preview"}
              className={cn(
                "h-full w-full object-cover transition-opacity",
                uploading ? "opacity-40" : "opacity-100"
              )}
            />

            {uploading && (
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-adm-bg/75 backdrop-blur-xs">
                <Loader2 className="h-5 w-5 animate-spin text-adm-fg" />
                <span className="text-xs font-medium text-adm-fg">
                  Optimizing to WebP…
                </span>
              </div>
            )}

            {!uploading && (
              <div className="absolute right-2.5 bottom-2.5 flex items-center gap-1.5">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => inputRef.current?.click()}
                  className="bg-adm-bg/95 backdrop-blur-xs"
                >
                  Replace
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  size="icon"
                  onClick={() => onChange(null, true)}
                  aria-label="Remove product image"
                  className="bg-adm-bg/95 hover:border-red-500/40 hover:bg-red-500/10 hover:text-red-500"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </Button>
              </div>
            )}
          </div>
        ) : (
          <button
            type="button"
            disabled={uploading}
            onClick={() => inputRef.current?.click()}
            className="flex aspect-[4/3] w-full flex-col items-center justify-center gap-2 p-6 text-center transition-colors hover:bg-adm-muted/70"
          >
            {uploading ? (
              <Loader2 className="h-5 w-5 animate-spin text-adm-fg" />
            ) : (
              <div className="flex h-10 w-10 items-center justify-center rounded-md border border-adm-border bg-adm-bg text-adm-muted-fg shadow-xs">
                <ImagePlus className="h-4 w-4" />
              </div>
            )}
            <div>
              <p className="text-xs font-medium text-adm-fg">
                {uploading ? "Optimizing image…" : "Click or drop image here"}
              </p>
              <p className="mt-0.5 text-[11px] text-adm-muted-fg">
                JPG, PNG, WebP, or AVIF (auto-optimized to WebP)
              </p>
            </div>
          </button>
        )}

        <input
          ref={inputRef}
          type="file"
          accept="image/jpeg,image/png,image/webp,image/avif"
          className="hidden"
          onChange={(e) => {
            const selected = e.target.files?.[0];
            if (selected) void handleFile(selected);
          }}
        />
      </div>

      {value && !uploading && (
        <div className="flex items-center gap-2 rounded-md border border-emerald-500/25 bg-emerald-500/10 px-3 py-2 text-xs text-emerald-600">
          <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
          <span className="truncate">
            {value.width}×{value.height} WebP · {formatBytes(value.sizeBytes)}
            {savedPct > 0
              ? ` (from ${formatBytes(value.originalSizeBytes)}, -${savedPct}%)`
              : ""}
          </span>
        </div>
      )}

      {error && <p className="text-xs text-red-500">{error}</p>}
    </div>
  );
}
