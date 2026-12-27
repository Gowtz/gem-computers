import { Suspense } from "react";
import { ProductForm } from "@/components/admin/ProductForm";
import { requireAdminPage } from "@/lib/auth";
import { getAdminCategories } from "@/lib/products";
import { PRODUCT_CATEGORIES } from "@/lib/validators/product";

async function NewProductContent() {
  await requireAdminPage();
  const categoryRows = await getAdminCategories();
  const categories =
    categoryRows.length > 0
      ? categoryRows.map((c) => c.name)
      : [...PRODUCT_CATEGORIES];

  return <ProductForm mode="create" categories={categories} />;
}

export default function NewProductPage() {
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
      <NewProductContent />
    </Suspense>
  );
}
