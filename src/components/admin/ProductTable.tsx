"use client";

import React, { useMemo, useState, useTransition } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  AlertTriangle,
  CheckCircle2,
  Eye,
  EyeOff,
  LayoutGrid,
  List,
  Loader2,
  Package,
  Pencil,
  Plus,
  Search,
  Tag,
  Trash2,
  X,
} from "lucide-react";
import type { CategoryRow, ProductRow } from "@/db/schema";
import {
  deleteProductAction,
  toggleProductPublishAction,
} from "@/actions/products";
import {
  createCategoryAction,
  deleteCategoryAction,
} from "@/actions/categories";
import { formatInrFromPaise } from "@/lib/validators/product";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { cn } from "@/lib/utils";

interface ProductTableProps {
  products: ProductRow[];
  categories: CategoryRow[];
  isConfigured: boolean;
  initialCategory?: string;
}

function getStockBarPct(qty: number): number {
  if (qty <= 0) return 0;
  return Math.min(100, Math.max(12, qty * 10));
}

function getStatusMeta(row: ProductRow): {
  label: string;
  variant: "success" | "warning" | "secondary";
  bar: string;
} {
  if (!row.isPublished) {
    return {
      label: "Hidden",
      variant: "secondary",
      bar: "bg-adm-muted-fg/50",
    };
  }
  if (row.stockQty <= 2) {
    return {
      label: row.stockQty <= 0 ? "Out of stock" : "Low stock",
      variant: "warning",
      bar: "bg-amber-500",
    };
  }
  return {
    label: "Live",
    variant: "success",
    bar: "bg-[#16a34a]",
  };
}

export function ProductTable({
  products,
  categories,
  isConfigured,
  initialCategory,
}: ProductTableProps) {
  const router = useRouter();
  const categoryNames = useMemo(
    () => categories.map((c) => c.name),
    [categories]
  );

  const [query, setQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState<string>(
    initialCategory && categoryNames.includes(initialCategory)
      ? initialCategory
      : "All"
  );
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [pendingId, setPendingId] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [, startTransition] = useTransition();

  const [catModalOpen, setCatModalOpen] = useState(false);
  const [newCatName, setNewCatName] = useState("");
  const [catBusy, setCatBusy] = useState(false);
  const [catDeletingId, setCatDeletingId] = useState<string | null>(null);
  const [catError, setCatError] = useState<string | null>(null);

  const productCountByCategory = useMemo(() => {
    const counts = new Map<string, number>();
    for (const p of products) {
      counts.set(p.category, (counts.get(p.category) ?? 0) + 1);
    }
    return counts;
  }, [products]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return products.filter((p) => {
      if (categoryFilter !== "All" && p.category !== categoryFilter) {
        return false;
      }
      if (!q) return true;
      return (
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.slug.toLowerCase().includes(q) ||
        (p.sku ?? "").toLowerCase().includes(q)
      );
    });
  }, [products, query, categoryFilter]);

  const publishedCount = products.filter((p) => p.isPublished).length;
  const lowStockCount = products.filter((p) => p.stockQty <= 2).length;
  const readyCount = products.filter(
    (p) => p.isPublished && p.stockQty > 0
  ).length;
  const readyPct =
    products.length > 0 ? Math.round((readyCount / products.length) * 100) : 0;

  const handleTogglePublish = async (row: ProductRow) => {
    setFeedback(null);
    setPendingId(row.id);
    const result = await toggleProductPublishAction(row.id, !row.isPublished);
    setPendingId(null);
    if (!result.ok) {
      setFeedback(result.error || "Failed to update publish status.");
      return;
    }
    startTransition(() => router.refresh());
  };

  const handleDelete = async (row: ProductRow) => {
    if (!window.confirm(`Delete "${row.name}" and its R2 image?`)) return;
    setFeedback(null);
    setPendingId(row.id);
    const result = await deleteProductAction(row.id);
    setPendingId(null);
    if (!result.ok) {
      setFeedback(result.error || "Failed to delete product.");
      return;
    }
    startTransition(() => router.refresh());
  };

  const handleCreateCategory = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCatName.trim()) return;
    setCatError(null);
    setCatBusy(true);
    const result = await createCategoryAction(newCatName);
    setCatBusy(false);
    if (!result.ok) {
      setCatError(result.error || "Failed to create category.");
      return;
    }
    setNewCatName("");
    startTransition(() => router.refresh());
  };

  const handleDeleteCategory = async (cat: CategoryRow) => {
    setCatError(null);
    setCatDeletingId(cat.id);
    const result = await deleteCategoryAction(cat.id);
    setCatDeletingId(null);
    if (!result.ok) {
      setCatError(result.error || "Failed to delete category.");
      return;
    }
    if (categoryFilter === cat.name) setCategoryFilter("All");
    startTransition(() => router.refresh());
  };

  return (
    <div className="space-y-6">
      {/* KPI Overview Cards (shadcn 4-column stat strip) */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card className="p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-adm-muted-fg">
              Total products
            </span>
            <Package className="h-4 w-4 text-adm-muted-fg" />
          </div>
          <p className="mt-2 text-2xl font-bold tracking-tight text-adm-fg tabular-nums">
            {products.length}
          </p>
          <p className="mt-1 text-xs text-adm-muted-fg">
            {categories.length} categories
          </p>
        </Card>

        <Card className="p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-adm-muted-fg">
              Published live
            </span>
            <Eye className="h-4 w-4 text-adm-muted-fg" />
          </div>
          <p className="mt-2 text-2xl font-bold tracking-tight text-adm-fg tabular-nums">
            {publishedCount}
          </p>
          <p className="mt-1 text-xs text-[#16a34a]">Visible on storefront</p>
        </Card>

        <Card className="p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-adm-muted-fg">
              Low / zero stock
            </span>
            <AlertTriangle className="h-4 w-4 text-adm-muted-fg" />
          </div>
          <p className="mt-2 text-2xl font-bold tracking-tight text-adm-fg tabular-nums">
            {lowStockCount}
          </p>
          <p className="mt-1 text-xs text-adm-muted-fg">2 units or fewer</p>
        </Card>

        <Card className="p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-adm-muted-fg">
              Stocked &amp; live
            </span>
            <CheckCircle2 className="h-4 w-4 text-adm-muted-fg" />
          </div>
          <p className="mt-2 text-2xl font-bold tracking-tight text-adm-fg tabular-nums">
            {readyCount}/{products.length}
          </p>
          <p className="mt-1 text-xs text-adm-muted-fg">
            {readyPct}% ready ratio
          </p>
        </Card>
      </div>

      {!isConfigured && (
        <div className="rounded-lg border border-amber-500/25 bg-amber-500/10 px-4 py-3 text-xs text-amber-600">
          Database credentials are still placeholders in <code>.env.local</code>.
          Add real Neon + R2 + Google credentials and run{" "}
          <code>npm run db:push</code> &amp; <code>npm run db:seed</code>.
        </div>
      )}

      {feedback && (
        <div className="rounded-lg border border-red-500/25 bg-red-500/10 px-4 py-3 text-xs font-medium text-red-500">
          {feedback}
        </div>
      )}

      {/* Toolbar */}
      <div className="space-y-4">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-base font-semibold tracking-tight text-adm-fg">
              Products
            </h2>
            <p className="text-xs text-adm-muted-fg">
              Showing {filtered.length} of {products.length} catalog items.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="relative flex-1 sm:w-[220px] sm:flex-none">
              <Search className="pointer-events-none absolute top-1/2 left-2.5 h-3.5 w-3.5 -translate-y-1/2 text-adm-muted-fg" />
              <Input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Filter products..."
                className="pl-8 text-xs"
              />
            </div>

            <div className="w-[155px]">
              <Select
                aria-label="Filter by category"
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                className="text-xs"
              >
                <option value="All">All categories</option>
                {categoryNames.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </Select>
            </div>

            <Button
              type="button"
              variant="outline"
              size="default"
              onClick={() => {
                setCatError(null);
                setCatModalOpen(true);
              }}
              className="text-xs"
            >
              <Tag className="h-3.5 w-3.5" />
              <span>Categories</span>
            </Button>

            <div className="inline-flex h-9 items-center rounded-md border border-adm-border bg-adm-muted p-0.5">
              <button
                type="button"
                onClick={() => setViewMode("grid")}
                aria-label="Grid view"
                aria-pressed={viewMode === "grid"}
                className={cn(
                  "inline-flex h-full items-center gap-1.5 rounded-sm px-2.5 text-xs font-medium transition-colors",
                  viewMode === "grid"
                    ? "bg-adm-bg text-adm-fg shadow-xs"
                    : "text-adm-muted-fg hover:text-adm-fg"
                )}
              >
                <LayoutGrid className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Grid</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode("list")}
                aria-label="List view"
                aria-pressed={viewMode === "list"}
                className={cn(
                  "inline-flex h-full items-center gap-1.5 rounded-sm px-2.5 text-xs font-medium transition-colors",
                  viewMode === "list"
                    ? "bg-adm-bg text-adm-fg shadow-xs"
                    : "text-adm-muted-fg hover:text-adm-fg"
                )}
              >
                <List className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">List</span>
              </button>
            </div>
          </div>
        </div>

        {/* Empty State */}
        {filtered.length === 0 ? (
          <Card className="flex flex-col items-center justify-center px-6 py-16 text-center">
            <div className="flex h-11 w-11 items-center justify-center rounded-lg border border-adm-border bg-adm-muted text-adm-muted-fg">
              <Package className="h-5 w-5" />
            </div>
            <p className="mt-4 text-sm font-semibold text-adm-fg">
              No products found
            </p>
            <p className="mt-1 text-xs text-adm-muted-fg">
              {products.length === 0
                ? "Add your first product to populate the storefront."
                : "Try clearing your search or choosing another category."}
            </p>
          </Card>
        ) : viewMode === "grid" ? (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filtered.map((row) => {
              const busy = pendingId === row.id;
              const status = getStatusMeta(row);
              const pct = getStockBarPct(row.stockQty);
              const priceText =
                row.pricePaise !== null
                  ? formatInrFromPaise(row.pricePaise)
                  : row.priceLabel || "Price on Request";

              return (
                <Card
                  key={row.id}
                  className="group flex flex-col justify-between overflow-hidden transition-colors hover:border-adm-ring/30"
                >
                  <div>
                    <Link
                      href={`/admin/products/${row.id}`}
                      className="relative block aspect-[4/3] w-full overflow-hidden border-b border-adm-border bg-adm-muted"
                    >
                      {row.primaryThumbUrl || row.primaryImageUrl ? (
                        /* eslint-disable-next-line @next/next/no-img-element */
                        <img
                          src={
                            row.primaryThumbUrl || row.primaryImageUrl || ""
                          }
                          alt={row.name}
                          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                        />
                      ) : (
                        <div className="flex h-full w-full flex-col items-center justify-center gap-1 text-adm-muted-fg">
                          <Package className="h-6 w-6 stroke-[1.5]" />
                          <span className="text-[11px] font-medium">
                            No image
                          </span>
                        </div>
                      )}
                    </Link>

                    <div className="p-4 pb-0">
                      <div className="flex items-center justify-between gap-2">
                        <button
                          type="button"
                          disabled={busy}
                          onClick={() => handleTogglePublish(row)}
                          title="Toggle visibility"
                          className="disabled:opacity-50"
                        >
                          <Badge variant={status.variant}>{status.label}</Badge>
                        </button>
                        <span className="truncate text-[11px] font-medium text-adm-muted-fg">
                          {row.category}
                        </span>
                      </div>

                      <Link
                        href={`/admin/products/${row.id}`}
                        className="mt-2.5 block truncate text-sm font-semibold tracking-tight text-adm-fg hover:underline"
                      >
                        {row.name}
                      </Link>
                      <p className="mt-0.5 truncate text-xs text-adm-muted-fg">
                        {priceText}
                      </p>
                    </div>
                  </div>

                  <div className="space-y-3 p-4 pt-3">
                    <div>
                      <div className="flex items-center justify-between text-[11px] text-adm-muted-fg">
                        <span>Stock</span>
                        <span className="font-medium text-adm-fg tabular-nums">
                          {row.stockQty} {row.stockQty === 1 ? "unit" : "units"}
                        </span>
                      </div>
                      <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-adm-muted">
                        <div
                          className={cn(
                            "h-full rounded-full transition-all",
                            status.bar
                          )}
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>

                    <div className="flex items-center gap-2 border-t border-adm-border pt-3">
                      <Link
                        href={`/admin/products/${row.id}`}
                        className="inline-flex h-8 flex-1 items-center justify-center gap-1.5 rounded-md border border-adm-input bg-adm-bg text-xs font-medium text-adm-fg transition-colors hover:bg-adm-muted"
                      >
                        <Pencil className="h-3 w-3" />
                        <span>Edit</span>
                      </Link>
                      <Button
                        type="button"
                        variant="outline"
                        size="icon"
                        disabled={busy}
                        onClick={() => handleDelete(row)}
                        aria-label={`Delete ${row.name}`}
                        className="hover:border-red-500/40 hover:bg-red-500/10 hover:text-red-500"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </Button>
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>
        ) : (
          <Card className="overflow-hidden">
            <Table>
              <TableHeader>
                <TableRow className="hover:bg-transparent">
                  <TableHead className="pl-5">Product</TableHead>
                  <TableHead>Category</TableHead>
                  <TableHead>Price</TableHead>
                  <TableHead>Stock</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="pr-5 text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filtered.map((row) => {
                  const busy = pendingId === row.id;
                  const status = getStatusMeta(row);
                  const priceText =
                    row.pricePaise !== null
                      ? formatInrFromPaise(row.pricePaise)
                      : row.priceLabel || "Price on Request";
                  return (
                    <TableRow key={row.id}>
                      <TableCell className="pl-5">
                        <div className="flex items-center gap-3">
                          <div className="h-10 w-14 shrink-0 overflow-hidden rounded-md border border-adm-border bg-adm-muted">
                            {row.primaryThumbUrl || row.primaryImageUrl ? (
                              /* eslint-disable-next-line @next/next/no-img-element */
                              <img
                                src={
                                  row.primaryThumbUrl ||
                                  row.primaryImageUrl ||
                                  ""
                                }
                                alt={row.name}
                                className="h-full w-full object-cover"
                              />
                            ) : (
                              <div className="flex h-full w-full items-center justify-center text-adm-muted-fg">
                                <Package className="h-4 w-4" />
                              </div>
                            )}
                          </div>
                          <div className="min-w-0">
                            <Link
                              href={`/admin/products/${row.id}`}
                              className="block truncate text-sm font-medium text-adm-fg hover:underline"
                            >
                              {row.name}
                            </Link>
                            <p className="truncate font-mono text-[11px] text-adm-muted-fg">
                              {row.sku ? `${row.sku} · ` : ""}
                              {row.slug}
                            </p>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell className="text-xs font-medium text-adm-fg">
                        {row.category}
                      </TableCell>
                      <TableCell className="text-xs font-medium text-adm-fg">
                        {priceText}
                      </TableCell>
                      <TableCell>
                        <p className="text-xs font-medium text-adm-fg tabular-nums">
                          {row.stockQty}
                        </p>
                        <p className="text-[11px] text-adm-muted-fg">
                          {row.availability}
                        </p>
                      </TableCell>
                      <TableCell>
                        <button
                          type="button"
                          disabled={busy}
                          onClick={() => handleTogglePublish(row)}
                          className="disabled:opacity-50"
                        >
                          <Badge variant={status.variant}>
                            {row.isPublished ? (
                              <Eye className="h-3 w-3" />
                            ) : (
                              <EyeOff className="h-3 w-3" />
                            )}
                            <span>{status.label}</span>
                          </Badge>
                        </button>
                      </TableCell>
                      <TableCell className="pr-5">
                        <div className="flex items-center justify-end gap-1.5">
                          <Link
                            href={`/admin/products/${row.id}`}
                            aria-label={`Edit ${row.name}`}
                            className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-adm-input bg-adm-bg text-adm-fg hover:bg-adm-muted"
                          >
                            <Pencil className="h-3.5 w-3.5" />
                          </Link>
                          <Button
                            type="button"
                            variant="outline"
                            size="icon"
                            disabled={busy}
                            onClick={() => handleDelete(row)}
                            aria-label={`Delete ${row.name}`}
                            className="hover:border-red-500/40 hover:bg-red-500/10 hover:text-red-500"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </Card>
        )}
      </div>

      {/* Categories Dialog */}
      {catModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-[1px]"
          onClick={() => setCatModalOpen(false)}
        >
          <Card
            className="w-full max-w-md overflow-hidden shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-adm-border px-5 py-4">
              <div>
                <h3 className="text-sm font-semibold text-adm-fg">
                  Manage categories
                </h3>
                <p className="mt-0.5 text-xs text-adm-muted-fg">
                  Add or remove product categories synced to the storefront.
                </p>
              </div>
              <Button
                type="button"
                variant="ghost"
                size="icon"
                aria-label="Close categories dialog"
                onClick={() => setCatModalOpen(false)}
              >
                <X className="h-4 w-4" />
              </Button>
            </div>

            <div className="space-y-4 p-5">
              <form
                onSubmit={handleCreateCategory}
                className="flex items-center gap-2"
              >
                <Input
                  value={newCatName}
                  onChange={(e) => setNewCatName(e.target.value)}
                  placeholder="New category name (e.g. Storage)"
                  className="text-xs"
                />
                <Button
                  type="submit"
                  size="default"
                  disabled={catBusy || !newCatName.trim()}
                  className="text-xs"
                >
                  {catBusy ? (
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                  ) : (
                    <Plus className="h-3.5 w-3.5" />
                  )}
                  <span>Add</span>
                </Button>
              </form>

              {catError && (
                <div className="rounded-md border border-red-500/25 bg-red-500/10 px-3 py-2 text-xs text-red-500">
                  {catError}
                </div>
              )}

              <ul className="max-h-72 divide-y divide-adm-border overflow-y-auto rounded-lg border border-adm-border">
                {categories.map((cat) => {
                  const count = productCountByCategory.get(cat.name) ?? 0;
                  const deleting = catDeletingId === cat.id;
                  return (
                    <li
                      key={cat.id}
                      className="flex items-center justify-between gap-3 px-4 py-2.5"
                    >
                      <div className="min-w-0">
                        <p className="truncate text-sm font-medium text-adm-fg">
                          {cat.name}
                        </p>
                        <p className="text-[11px] text-adm-muted-fg">
                          {count} {count === 1 ? "product" : "products"}
                        </p>
                      </div>
                      <Button
                        type="button"
                        variant="outline"
                        size="icon"
                        disabled={deleting}
                        onClick={() => handleDeleteCategory(cat)}
                        aria-label={`Delete category ${cat.name}`}
                        className="hover:border-red-500/40 hover:bg-red-500/10 hover:text-red-500"
                      >
                        {deleting ? (
                          <Loader2 className="h-3.5 w-3.5 animate-spin" />
                        ) : (
                          <Trash2 className="h-3.5 w-3.5" />
                        )}
                      </Button>
                    </li>
                  );
                })}
                {categories.length === 0 && (
                  <li className="px-4 py-6 text-center text-xs text-adm-muted-fg">
                    No categories yet. Add one above.
                  </li>
                )}
              </ul>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
}
