"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  ExternalLink,
  LayoutGrid,
  LogOut,
  Menu,
  Moon,
  Plus,
  RefreshCw,
  ShieldCheck,
  Store,
  Sun,
  X,
} from "lucide-react";
import { BrandLogo } from "@/components/storefront/BrandLogo";
import { useAdminTheme } from "@/components/admin/AdminThemeProvider";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { cn } from "@/lib/utils";
import { authClient } from "@/lib/auth-client";
import type { CurrentAdmin } from "@/lib/auth";

interface AdminShellProps {
  admin: CurrentAdmin;
  children: React.ReactNode;
}

function getPageTitle(pathname: string): string {
  if (pathname === "/admin") return "Inventory";
  if (pathname === "/admin/products/new") return "Add product";
  if (pathname.startsWith("/admin/products/")) return "Edit product";
  if (pathname.startsWith("/admin/admins")) return "Team & roles";
  return "Inventory";
}

export function AdminShell({ admin, children }: AdminShellProps) {
  const { theme, toggleTheme } = useAdminTheme();
  const isDark = theme === "dark";
  const pathname = usePathname();
  const router = useRouter();
  const [signingOut, setSigningOut] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [avatarFailed, setAvatarFailed] = useState(false);

  const handleSignOut = async () => {
    setSigningOut(true);
    try {
      await authClient.signOut();
    } finally {
      router.replace("/login");
      router.refresh();
    }
  };

  const handleRefresh = () => {
    setRefreshing(true);
    router.refresh();
    window.setTimeout(() => setRefreshing(false), 550);
  };

  const initials = (admin.name || admin.email)
    .split(/\s+|@/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");

  const navLinkClass = (active: boolean) =>
    cn(
      "flex items-center gap-2.5 rounded-md px-2.5 py-2 text-sm font-medium transition-colors",
      active
        ? "bg-adm-muted text-adm-fg"
        : "text-adm-muted-fg hover:bg-adm-muted/60 hover:text-adm-fg"
    );

  const sidebarContent = (
    <div className="flex h-full flex-col justify-between bg-adm-bg">
      <div className="flex min-h-0 flex-1 flex-col overflow-y-auto px-3 py-4">
        {/* Brand Row */}
        <div className="flex h-10 items-center justify-between px-2">
          <Link
            href="/admin"
            onClick={() => setMobileOpen(false)}
            className="shrink-0"
          >
            <BrandLogo size="sm" tone={isDark ? "light" : "dark"} />
          </Link>
          <Button
            type="button"
            variant="ghost"
            size="icon"
            onClick={() => setMobileOpen(false)}
            aria-label="Close sidebar"
            className="lg:hidden"
          >
            <X className="h-4 w-4" />
          </Button>
        </div>

        {/* Navigation */}
        <div className="mt-6 space-y-5 px-1">
          <div>
            <p className="mb-1.5 px-2.5 text-[11px] font-medium text-adm-muted-fg">
              Menu
            </p>
            <nav className="space-y-0.5" aria-label="Admin Navigation">
              <Link
                href="/admin"
                onClick={() => setMobileOpen(false)}
                className={navLinkClass(pathname === "/admin")}
              >
                <LayoutGrid className="h-4 w-4 shrink-0" />
                <span>Inventory</span>
              </Link>

              <Link
                href="/admin/products/new"
                onClick={() => setMobileOpen(false)}
                className={navLinkClass(pathname === "/admin/products/new")}
              >
                <Plus className="h-4 w-4 shrink-0" />
                <span>Add product</span>
              </Link>
            </nav>
          </div>

          <div>
            <p className="mb-1.5 px-2.5 text-[11px] font-medium text-adm-muted-fg">
              Workspace
            </p>
            <nav className="space-y-0.5">
              {(admin.role === "owner" || admin.role === "dev") && (
                <Link
                  href="/admin/admins"
                  onClick={() => setMobileOpen(false)}
                  className={navLinkClass(pathname.startsWith("/admin/admins"))}
                >
                  <ShieldCheck className="h-4 w-4 shrink-0" />
                  <span>Team &amp; roles</span>
                </Link>
              )}

              <Link
                href="/"
                target="_blank"
                className={cn(navLinkClass(false), "justify-between")}
              >
                <span className="flex items-center gap-2.5">
                  <Store className="h-4 w-4 shrink-0" />
                  <span>Storefront</span>
                </span>
                <ExternalLink className="h-3.5 w-3.5 opacity-60" />
              </Link>
            </nav>
          </div>
        </div>
      </div>

      {/* Bottom Theme Switch + Account Block */}
      <div className="space-y-3 border-t border-adm-border p-3">
        <div className="flex items-center justify-between rounded-md px-2 py-1.5">
          <span className="inline-flex items-center gap-2 text-xs font-medium text-adm-muted-fg">
            {isDark ? (
              <Moon className="h-3.5 w-3.5 text-adm-fg" />
            ) : (
              <Sun className="h-3.5 w-3.5 text-adm-fg" />
            )}
            <span>Dark mode</span>
          </span>
          <Switch
            checked={isDark}
            onCheckedChange={toggleTheme}
            aria-label="Toggle dark mode"
          />
        </div>

        <div className="rounded-lg border border-adm-border bg-adm-muted/40 p-2.5">
          <div className="flex items-center gap-2.5">
            {admin.image && !avatarFailed ? (
              /* eslint-disable-next-line @next/next/no-img-element */
              <img
                src={admin.image}
                alt={admin.name}
                referrerPolicy="no-referrer"
                onError={() => setAvatarFailed(true)}
                className="h-8 w-8 shrink-0 rounded-full border border-adm-border object-cover"
              />
            ) : (
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-adm-primary text-[11px] font-semibold text-adm-primary-fg">
                {initials || "GC"}
              </div>
            )}
            <div className="min-w-0 flex-1">
              <p className="truncate text-xs font-medium text-adm-fg">
                {admin.name}
              </p>
              <p className="truncate text-[11px] text-adm-muted-fg">
                {admin.email}
              </p>
            </div>
          </div>

          <div className="mt-2.5 flex items-center justify-between gap-2">
            <Badge
              variant={admin.role === "dev" ? "info" : "success"}
              className="uppercase tracking-wider text-[10px]"
            >
              {admin.role}
            </Badge>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={handleSignOut}
              disabled={signingOut}
              className="h-7 px-2.5 text-[11px]"
            >
              <LogOut className="h-3 w-3" />
              <span>Sign out</span>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="flex min-h-screen w-full bg-adm-subtle text-adm-fg">
      {/* Desktop Sidebar */}
      <aside className="sticky top-0 hidden h-screen w-[248px] shrink-0 border-r border-adm-border bg-adm-bg lg:block">
        {sidebarContent}
      </aside>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 flex lg:hidden"
          onClick={() => setMobileOpen(false)}
        >
          <div className="fixed inset-0 bg-black/50 backdrop-blur-[1px]" />
          <aside
            className="relative z-10 h-full w-[264px] border-r border-adm-border bg-adm-bg shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            {sidebarContent}
          </aside>
        </div>
      )}

      {/* Workspace Column */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 border-b border-adm-border bg-adm-bg/95 backdrop-blur-sm">
          <div className="mx-auto flex h-14 w-full max-w-[1440px] items-center justify-between gap-4 px-4 sm:px-6">
            <div className="flex min-w-0 items-center gap-2.5">
              <Button
                type="button"
                variant="outline"
                size="icon"
                onClick={() => setMobileOpen(true)}
                aria-label="Open navigation menu"
                className="lg:hidden"
              >
                <Menu className="h-4 w-4" />
              </Button>
              <h1 className="truncate text-sm font-semibold tracking-tight text-adm-fg sm:text-base">
                {getPageTitle(pathname)}
              </h1>
            </div>

            <div className="flex shrink-0 items-center gap-2">
              <Button
                type="button"
                variant="outline"
                size="icon"
                onClick={toggleTheme}
                aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
                className="lg:hidden"
              >
                {isDark ? (
                  <Sun className="h-4 w-4" />
                ) : (
                  <Moon className="h-4 w-4" />
                )}
              </Button>

              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={handleRefresh}
              >
                <RefreshCw
                  className={cn("h-3.5 w-3.5", refreshing && "animate-spin")}
                />
                <span className="hidden sm:inline">Refresh</span>
              </Button>

              <Link
                href="/admin/products/new"
                className="inline-flex h-8 shrink-0 items-center justify-center gap-1.5 rounded-md bg-adm-primary px-3 text-xs font-medium text-adm-primary-fg shadow-xs transition-opacity hover:opacity-90"
              >
                <Plus className="h-3.5 w-3.5" />
                <span>Add product</span>
              </Link>
            </div>
          </div>
        </header>

        <main className="mx-auto w-full max-w-[1440px] flex-1 p-4 sm:p-6">
          {children}
        </main>
      </div>
    </div>
  );
}
