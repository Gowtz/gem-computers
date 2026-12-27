"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, Loader2, Plus, Trash2 } from "lucide-react";
import {
  createProductAction,
  deleteProductAction,
  updateProductAction,
} from "@/actions/products";
import { createCategoryAction } from "@/actions/categories";
import {
  AVAILABILITY_OPTIONS,
  slugifyProductName,
} from "@/lib/validators/product";
import {
  ImageUploader,
  type UploadedImageInfo,
} from "@/components/admin/ImageUploader";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";

export interface ProductFormInitialData {
  id: string;
  name: string;
  slug: string;
  sku: string;
  category: string;
  shortSpec: string;
  highlights: string[];
  priceMode: "numeric" | "request";
  priceInr: string;
  mrpInr: string;
  priceLabel: string;
  stockQty: string;
  availability: string;
  isPublished: boolean;
  isFeatured: boolean;
  sortOrder: string;
  image: UploadedImageInfo | null;
}

interface ProductFormProps {
  mode: "create" | "edit";
  categories: string[];
  initial?: ProductFormInitialData;
}

export function ProductForm({ mode, categories, initial }: ProductFormProps) {
  const router = useRouter();
  const [availableCategories, setAvailableCategories] = useState<string[]>(() => {
    const base = categories.length > 0 ? [...categories] : ["Laptops"];
    if (initial?.category && !base.includes(initial.category)) {
      base.push(initial.category);
    }
    return base;
  });
  const [name, setName] = useState(initial?.name ?? "");
  const [slug, setSlug] = useState(initial?.slug ?? "");
  const [slugTouched, setSlugTouched] = useState(mode === "edit");
  const [sku, setSku] = useState(initial?.sku ?? "");
  const [category, setCategory] = useState<string>(
    initial?.category ?? availableCategories[0] ?? "Laptops"
  );
  const [addingCategory, setAddingCategory] = useState(false);
  const [newCategoryName, setNewCategoryName] = useState("");
  const [creatingCategory, setCreatingCategory] = useState(false);
  const [categoryError, setCategoryError] = useState<string | null>(null);
  const [shortSpec, setShortSpec] = useState(initial?.shortSpec ?? "");
  const [highlights, setHighlights] = useState<string[]>(
    initial?.highlights && initial.highlights.length > 0
      ? initial.highlights
      : [""]
  );
  const [priceMode, setPriceMode] = useState<"numeric" | "request">(
    initial?.priceMode ?? "request"
  );
  const [priceInr, setPriceInr] = useState(initial?.priceInr ?? "");
  const [mrpInr, setMrpInr] = useState(initial?.mrpInr ?? "");
  const [priceLabel, setPriceLabel] = useState(
    initial?.priceLabel ?? "Price on Request"
  );
  const [stockQty, setStockQty] = useState(initial?.stockQty ?? "0");
  const [availability, setAvailability] = useState(
    initial?.availability ?? "In Stock"
  );
  const [isPublished, setIsPublished] = useState(initial?.isPublished ?? true);
  const [isFeatured, setIsFeatured] = useState(initial?.isFeatured ?? false);
  const [sortOrder, setSortOrder] = useState(initial?.sortOrder ?? "0");
  const [image, setImage] = useState<UploadedImageInfo | null>(
    initial?.image ?? null
  );
  const [removeImage, setRemoveImage] = useState(false);

  const [submitting, setSubmitting] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleNameChange = (next: string) => {
    setName(next);
    if (!slugTouched) {
      setSlug(slugifyProductName(next));
    }
  };

  const handleCreateCategory = async () => {
    const trimmed = newCategoryName.trim();
    if (!trimmed) return;
    setCategoryError(null);
    setCreatingCategory(true);
    const result = await createCategoryAction(trimmed);
    setCreatingCategory(false);
    if (!result.ok || !result.data) {
      setCategoryError(result.error || "Could not create category.");
      return;
    }
    const createdName = result.data.name;
    setAvailableCategories((prev) =>
      prev.includes(createdName) ? prev : [...prev, createdName]
    );
    setCategory(createdName);
    setNewCategoryName("");
    setAddingCategory(false);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    const payload = {
      name,
      slug,
      sku,
      category,
      shortSpec,
      highlights: highlights.map((h) => h.trim()).filter(Boolean),
      priceMode,
      priceInr:
        priceMode === "numeric" && priceInr.trim() !== ""
          ? Number(priceInr)
          : null,
      mrpInr:
        priceMode === "numeric" && mrpInr.trim() !== ""
          ? Number(mrpInr)
          : null,
      priceLabel: priceMode === "request" ? priceLabel : "",
      stockQty: Number.parseInt(stockQty || "0", 10) || 0,
      availability,
      isPublished,
      isFeatured,
      sortOrder: Number.parseInt(sortOrder || "0", 10) || 0,
      imageId: image?.id ?? null,
      removeImage,
    };

    try {
      const result =
        mode === "create"
          ? await createProductAction(payload)
          : await updateProductAction(initial!.id, payload);

      if (!result.ok) {
        setError(result.error || "Could not save product.");
        setSubmitting(false);
        return;
      }

      router.push("/admin");
      router.refresh();
    } catch {
      setError("Unexpected error while saving product.");
      setSubmitting(false);
    }
  };

  const handleDelete = async () => {
    if (!initial) return;
    if (!window.confirm(`Delete "${initial.name}" and its R2 image?`)) return;
    setDeleting(true);
    setError(null);
    const result = await deleteProductAction(initial.id);
    if (!result.ok) {
      setError(result.error || "Failed to delete product.");
      setDeleting(false);
      return;
    }
    router.push("/admin");
    router.refresh();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-1">
          <Link
            href="/admin"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-adm-muted-fg transition-colors hover:text-adm-fg"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to inventory</span>
          </Link>
          <h2 className="text-xl font-semibold tracking-tight text-adm-fg">
            {mode === "create" ? "Add product" : "Edit product"}
          </h2>
        </div>

        <div className="flex items-center gap-2">
          {mode === "edit" && (
            <Button
              type="button"
              variant="outline"
              onClick={handleDelete}
              disabled={deleting || submitting}
              className="hover:border-red-500/40 hover:bg-red-500/10 hover:text-red-500"
            >
              {deleting ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
              ) : (
                <Trash2 className="h-3.5 w-3.5" />
              )}
              <span>Delete</span>
            </Button>
          )}
          <Button type="submit" disabled={submitting || deleting}>
            {submitting && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
            <span>{mode === "create" ? "Create product" : "Save changes"}</span>
          </Button>
        </div>
      </div>

      {error && (
        <div
          role="alert"
          className="rounded-lg border border-red-500/25 bg-red-500/10 px-4 py-3 text-xs font-medium text-red-500"
        >
          {error}
        </div>
      )}

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>Product details</CardTitle>
              <CardDescription>
                Core information displayed on the storefront card.
              </CardDescription>
            </CardHeader>
            <CardContent className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5 sm:col-span-2">
                <Label htmlFor="prod-name">Product name *</Label>
                <Input
                  id="prod-name"
                  required
                  value={name}
                  onChange={(e) => handleNameChange(e.target.value)}
                  placeholder="e.g. Executive Aluminum Ultrabook"
                />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="prod-slug">URL slug *</Label>
                <Input
                  id="prod-slug"
                  required
                  value={slug}
                  onChange={(e) => {
                    setSlugTouched(true);
                    setSlug(slugifyProductName(e.target.value));
                  }}
                  placeholder="executive-aluminum-ultrabook"
                  className="font-mono text-xs"
                />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="prod-sku">SKU (optional)</Label>
                <Input
                  id="prod-sku"
                  value={sku}
                  onChange={(e) => setSku(e.target.value)}
                  placeholder="e.g. GEM-LAP-001"
                  className="font-mono text-xs"
                />
              </div>

              <div className="space-y-1.5 sm:col-span-2">
                <div className="flex items-center justify-between">
                  <Label htmlFor="prod-category">Category *</Label>
                  <button
                    type="button"
                    onClick={() => {
                      setCategoryError(null);
                      setAddingCategory((prev) => !prev);
                    }}
                    className="inline-flex items-center gap-1 text-xs font-medium text-adm-muted-fg hover:text-adm-fg"
                  >
                    <Plus className="h-3 w-3" />
                    <span>{addingCategory ? "Cancel" : "New category"}</span>
                  </button>
                </div>

                {addingCategory ? (
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-2">
                      <Input
                        value={newCategoryName}
                        onChange={(e) => setNewCategoryName(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === "Enter") {
                            e.preventDefault();
                            void handleCreateCategory();
                          }
                        }}
                        placeholder="e.g. Storage & SSDs"
                      />
                      <Button
                        type="button"
                        disabled={creatingCategory || !newCategoryName.trim()}
                        onClick={handleCreateCategory}
                      >
                        {creatingCategory && (
                          <Loader2 className="h-3.5 w-3.5 animate-spin" />
                        )}
                        <span>Add</span>
                      </Button>
                    </div>
                    {categoryError && (
                      <p className="text-xs text-red-500">{categoryError}</p>
                    )}
                  </div>
                ) : (
                  <Select
                    id="prod-category"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                  >
                    {availableCategories.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </Select>
                )}
              </div>

              <div className="space-y-1.5 sm:col-span-2">
                <Label htmlFor="prod-spec">Short specification *</Label>
                <Textarea
                  id="prod-spec"
                  required
                  rows={2}
                  value={shortSpec}
                  onChange={(e) => setShortSpec(e.target.value)}
                  placeholder="Concise one-line hardware summary shown on the storefront card."
                />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex-row items-center justify-between space-y-0">
              <div className="space-y-1">
                <CardTitle>Spec highlights</CardTitle>
                <CardDescription>
                  Key bullets shown in the quick-view modal.
                </CardDescription>
              </div>
              <Button
                type="button"
                variant="outline"
                size="sm"
                disabled={highlights.length >= 8}
                onClick={() => setHighlights((prev) => [...prev, ""])}
              >
                <Plus className="h-3.5 w-3.5" />
                <span>Add bullet</span>
              </Button>
            </CardHeader>
            <CardContent className="space-y-2">
              {highlights.map((item, idx) => (
                <div key={idx} className="flex items-center gap-2">
                  <Input
                    value={item}
                    onChange={(e) =>
                      setHighlights((prev) =>
                        prev.map((v, i) => (i === idx ? e.target.value : v))
                      )
                    }
                    placeholder={`Highlight ${idx + 1}`}
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    aria-label="Remove highlight"
                    onClick={() =>
                      setHighlights((prev) =>
                        prev.length === 1
                          ? [""]
                          : prev.filter((_, i) => i !== idx)
                      )
                    }
                    className="hover:text-red-500"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Pricing &amp; stock</CardTitle>
              <CardDescription>
                Choose numeric INR pricing or display a quote label.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="inline-flex rounded-md border border-adm-border bg-adm-muted p-0.5">
                <button
                  type="button"
                  onClick={() => setPriceMode("numeric")}
                  className={cn(
                    "rounded-sm px-3 py-1.5 text-xs font-medium transition-colors",
                    priceMode === "numeric"
                      ? "bg-adm-bg text-adm-fg shadow-xs"
                      : "text-adm-muted-fg hover:text-adm-fg"
                  )}
                >
                  INR Price
                </button>
                <button
                  type="button"
                  onClick={() => setPriceMode("request")}
                  className={cn(
                    "rounded-sm px-3 py-1.5 text-xs font-medium transition-colors",
                    priceMode === "request"
                      ? "bg-adm-bg text-adm-fg shadow-xs"
                      : "text-adm-muted-fg hover:text-adm-fg"
                  )}
                >
                  Price on request
                </button>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                {priceMode === "numeric" ? (
                  <>
                    <div className="space-y-1.5">
                      <Label htmlFor="prod-price">Selling price (₹)</Label>
                      <Input
                        id="prod-price"
                        type="number"
                        min="0"
                        step="1"
                        value={priceInr}
                        onChange={(e) => setPriceInr(e.target.value)}
                        placeholder="e.g. 64990"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <Label htmlFor="prod-mrp">MRP (₹, optional)</Label>
                      <Input
                        id="prod-mrp"
                        type="number"
                        min="0"
                        step="1"
                        value={mrpInr}
                        onChange={(e) => setMrpInr(e.target.value)}
                        placeholder="e.g. 74990"
                      />
                    </div>
                  </>
                ) : (
                  <div className="space-y-1.5 sm:col-span-2">
                    <Label htmlFor="prod-price-label">Display label</Label>
                    <Input
                      id="prod-price-label"
                      value={priceLabel}
                      onChange={(e) => setPriceLabel(e.target.value)}
                      placeholder="Price on Request"
                    />
                  </div>
                )}

                <div className="space-y-1.5">
                  <Label htmlFor="prod-stock">Stock quantity</Label>
                  <Input
                    id="prod-stock"
                    type="number"
                    min="0"
                    step="1"
                    value={stockQty}
                    onChange={(e) => setStockQty(e.target.value)}
                  />
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="prod-availability">Availability badge</Label>
                  <Select
                    id="prod-availability"
                    value={availability}
                    onChange={(e) => setAvailability(e.target.value)}
                  >
                    {AVAILABILITY_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </Select>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Product image</CardTitle>
              <CardDescription>
                Resized, EXIF-stripped, and stored as WebP on Cloudflare R2.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ImageUploader
                value={image}
                productName={name}
                onChange={(next, removed) => {
                  setImage(next);
                  setRemoveImage(removed);
                }}
              />
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Visibility</CardTitle>
              <CardDescription>
                Control how this item appears on the storefront.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between gap-3">
                <Label htmlFor="prod-published">Published live</Label>
                <Switch
                  id="prod-published"
                  checked={isPublished}
                  onCheckedChange={setIsPublished}
                />
              </div>

              <div className="flex items-center justify-between gap-3 border-t border-adm-border pt-4">
                <Label htmlFor="prod-featured">Featured item</Label>
                <Switch
                  id="prod-featured"
                  checked={isFeatured}
                  onCheckedChange={setIsFeatured}
                />
              </div>

              <div className="space-y-1.5 border-t border-adm-border pt-4">
                <Label htmlFor="prod-sort">Sort order</Label>
                <Input
                  id="prod-sort"
                  type="number"
                  min="0"
                  step="1"
                  value={sortOrder}
                  onChange={(e) => setSortOrder(e.target.value)}
                />
                <p className="text-[11px] text-adm-muted-fg">
                  Lower numbers appear first.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </form>
  );
}
