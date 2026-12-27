import { Suspense } from "react";
import { notFound } from "next/navigation";
import { ProductForm } from "@/components/admin/ProductForm";
import { requireAdminPage } from "@/lib/auth";
import { getAdminCategories, getAdminProductById } from "@/lib/products";
import { PRODUCT_CATEGORIES } from "@/lib/validators/product";

interface EditProductPageProps {
  params: Promise<{ id: string }>;
}

async function EditProductContent({ params }: EditProductPageProps) {
  await requireAdminPage();
  const { id } = await params;

  const [result, categoryRows] = await Promise.all([
    getAdminProductById(id),
    getAdminCategories(),
  ]);
  if (!result) {
    notFound();
  }

  const { product, primaryImage } = result;
  const categories =
    categoryRows.length > 0
      ? categoryRows.map((c) => c.name)
      : [...PRODUCT_CATEGORIES];

  return (
    <ProductForm
      mode="edit"
      categories={categories}
      initial={{
        id: product.id,
        name: product.name,
        slug: product.slug,
        sku: product.sku ?? "",
        category: product.category,
        shortSpec: product.shortSpec,
        highlights: Array.isArray(product.highlights) ? product.highlights : [],
        priceMode: product.pricePaise !== null ? "numeric" : "request",
        priceInr:
          product.pricePaise !== null
            ? String(Math.round(product.pricePaise / 100))
            : "",
        mrpInr:
          product.mrpPaise !== null
            ? String(Math.round(product.mrpPaise / 100))
            : "",
        priceLabel: product.priceLabel ?? "Price on Request",
        stockQty: String(product.stockQty),
        availability: product.availability,
        isPublished: product.isPublished,
        isFeatured: product.isFeatured,
        sortOrder: String(product.sortOrder),
        image: primaryImage
          ? {
              id: primaryImage.id,
              url: primaryImage.url,
              thumbUrl: primaryImage.thumbUrl,
              width: primaryImage.width,
              height: primaryImage.height,
              sizeBytes: primaryImage.sizeBytes,
              originalSizeBytes: primaryImage.originalSizeBytes,
            }
          : null,
      }}
    />
  );
}

export default function EditProductPage(props: EditProductPageProps) {
  return (
    <Suspense
      fallback={
        <div className="space-y-6">
          <div className="h-10 w-48 animate-pulse rounded-md bg-adm-muted" />
          <div className="grid gap-6 lg:grid-cols-3">
            <div className="h-96 animate-pulse rounded-xl border border-adm-border bg-adm-muted/60 lg:col-span-2" />
            <div className="h-72 animate-pulse rounded-xl border border-adm-border bg-adm-muted/60" />
          </div>
        </div>
      }
    >
      <EditProductContent params={props.params} />
    </Suspense>
  );
}
