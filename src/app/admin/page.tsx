import { Suspense } from "react";
import { ProductTable } from "@/components/admin/ProductTable";
import { requireAdminPage } from "@/lib/auth";
import { isDatabaseConfigured } from "@/lib/env";
import { getAdminCategories, getAdminProducts } from "@/lib/products";

interface AdminDashboardPageProps {
  searchParams: Promise<{ cat?: string }>;
}

async function AdminDashboardContent({
  searchParams,
}: AdminDashboardPageProps) {
  await requireAdminPage();
  const params = await searchParams;
  const configured = isDatabaseConfigured();
  const [products, categories] = configured
    ? await Promise.all([getAdminProducts(), getAdminCategories()])
    : [[], []];

  return (
    <ProductTable
      key={params.cat ?? "all"}
      products={products}
      categories={categories}
      isConfigured={configured}
      initialCategory={params.cat}
    />
  );
}

export default function AdminDashboardPage(props: AdminDashboardPageProps) {
  return (
    <Suspense
      fallback={
        <div className="space-y-6">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="h-24 animate-pulse rounded-xl border border-adm-border bg-adm-muted/60" />
            <div className="h-24 animate-pulse rounded-xl border border-adm-border bg-adm-muted/60" />
            <div className="h-24 animate-pulse rounded-xl border border-adm-border bg-adm-muted/60" />
            <div className="h-24 animate-pulse rounded-xl border border-adm-border bg-adm-muted/60" />
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            <div className="h-64 animate-pulse rounded-xl border border-adm-border bg-adm-muted/60" />
            <div className="h-64 animate-pulse rounded-xl border border-adm-border bg-adm-muted/60" />
            <div className="h-64 animate-pulse rounded-xl border border-adm-border bg-adm-muted/60" />
            <div className="h-64 animate-pulse rounded-xl border border-adm-border bg-adm-muted/60" />
          </div>
        </div>
      }
    >
      <AdminDashboardContent searchParams={props.searchParams} />
    </Suspense>
  );
}
