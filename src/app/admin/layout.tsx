import type { Metadata } from "next";
import React, { Suspense } from "react";
import { AdminShell } from "@/components/admin/AdminShell";
import { AdminThemeProvider } from "@/components/admin/AdminThemeProvider";
import { requireAdminPage } from "@/lib/auth";

export const metadata: Metadata = {
  title: {
    default: "Inventory Admin",
    template: "%s | Gem Computers Admin",
  },
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: {
      index: false,
      follow: false,
    },
  },
};

async function AuthenticatedAdminFrame({
  children,
}: {
  children: React.ReactNode;
}) {
  const admin = await requireAdminPage();
  return <AdminShell admin={admin}>{children}</AdminShell>;
}

function AdminLayoutSkeleton() {
  return (
    <div className="flex min-h-screen w-full bg-adm-subtle">
      {/* Sidebar skeleton */}
      <aside className="hidden h-screen w-[248px] shrink-0 border-r border-adm-border bg-adm-bg p-4 lg:flex lg:flex-col lg:justify-between">
        <div className="space-y-6">
          <div className="h-8 w-36 animate-pulse rounded-md bg-adm-muted" />
          <div className="space-y-2">
            <div className="h-9 w-full animate-pulse rounded-md bg-adm-muted" />
            <div className="h-9 w-full animate-pulse rounded-md bg-adm-muted" />
            <div className="h-9 w-4/5 animate-pulse rounded-md bg-adm-muted" />
          </div>
        </div>
        <div className="space-y-3 border-t border-adm-border pt-3">
          <div className="h-7 w-full animate-pulse rounded-md bg-adm-muted" />
          <div className="h-20 w-full animate-pulse rounded-lg bg-adm-muted" />
        </div>
      </aside>

      {/* Main workspace skeleton */}
      <div className="flex min-w-0 flex-1 flex-col">
        <div className="h-14 border-b border-adm-border bg-adm-bg px-6 py-3">
          <div className="mx-auto flex max-w-[1440px] items-center justify-between">
            <div className="h-5 w-24 animate-pulse rounded bg-adm-muted" />
            <div className="flex gap-2">
              <div className="h-8 w-20 animate-pulse rounded-md bg-adm-muted" />
              <div className="h-8 w-28 animate-pulse rounded-md bg-adm-muted" />
            </div>
          </div>
        </div>
        <div className="mx-auto w-full max-w-[1440px] space-y-6 p-4 sm:p-6">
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
      </div>
    </div>
  );
}

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <AdminThemeProvider>
      <Suspense fallback={<AdminLayoutSkeleton />}>
        <AuthenticatedAdminFrame>{children}</AuthenticatedAdminFrame>
      </Suspense>
    </AdminThemeProvider>
  );
}
