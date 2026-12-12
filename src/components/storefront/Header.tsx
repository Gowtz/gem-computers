"use client";

import React, { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, Search, ShoppingBag, ArrowUpRight, Phone } from "lucide-react";
import {
  BUSINESS_INFO,
  FEATURED_PRODUCTS,
  NAV_ITEMS,
  ProductFilter,
} from "@/data/storefront";
import { BrandLogo } from "@/components/storefront/BrandLogo";

interface HeaderProps {
  enquiryCount: number;
  onOpenEnquiryDrawer: () => void;
  onOpenQuoteModal: (subject?: string) => void;
  onSelectProductFilter: (filter: ProductFilter) => void;
}

export function Header({
  enquiryCount,
  onOpenEnquiryDrawer,
  onOpenQuoteModal,
  onSelectProductFilter,
}: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    const onScroll = () => {
      const next = window.scrollY > 16;
      setScrolled((prev) => (prev === next ? prev : next));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    return FEATURED_PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.categoryLabel.toLowerCase().includes(q) ||
        p.shortSpec.toLowerCase().includes(q)
    ).slice(0, 5);
  }, [searchQuery]);

  const handleNavClick = (filterKey?: string) => {
    if (filterKey) {
      onSelectProductFilter(filterKey as ProductFilter);
    }
    setMobileOpen(false);
    setSearchOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-300 ${
        scrolled
          ? "border-b border-black/[0.06] bg-white/85 backdrop-blur-xl"
          : "bg-white/95 backdrop-blur-md"
      }`}
    >
      <div className="mx-auto flex h-18 max-w-[1160px] items-center justify-between gap-6 px-6 sm:px-10">
        <a
          href="#hero"
          aria-label="Gem Computers Home"
          className="flex shrink-0 items-center transition-opacity hover:opacity-80"
        >
          <BrandLogo size="sm" tone="dark" />
        </a>

        {/* Calm Desktop Navigation */}
        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-7 lg:flex"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={() => handleNavClick(item.filterKey)}
              className="text-[14px] font-medium text-[#6E6E73] transition-colors hover:text-[#0A0A0C]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => setSearchOpen((prev) => !prev)}
            aria-label="Toggle product search"
            className="flex h-9 w-9 items-center justify-center rounded-full bg-[#F5F5F7] text-[#0A0A0C] transition-colors hover:bg-[#ECECEF]"
          >
            {searchOpen ? (
              <X className="h-4 w-4" />
            ) : (
              <Search className="h-4 w-4" />
            )}
          </button>

          <button
            type="button"
            onClick={onOpenEnquiryDrawer}
            aria-label={`Open enquiry list (${enquiryCount} items)`}
            className="relative flex h-9 items-center gap-2 rounded-full bg-[#F5F5F7] px-3.5 text-xs font-medium text-[#0A0A0C] transition-colors hover:bg-[#ECECEF]"
          >
            <ShoppingBag className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Enquiry</span>
            {enquiryCount > 0 && (
              <span className="inline-flex h-4 min-w-4 items-center justify-center rounded-full bg-[#0071E3] px-1 text-[10px] font-semibold text-white">
                {enquiryCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => onOpenQuoteModal("General Enquiry")}
            className="hidden rounded-full bg-[#0A0A0C] px-4 py-2 text-xs font-semibold text-white transition-transform active:scale-97 hover:bg-[#222226] sm:inline-flex"
          >
            Get Quote
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
            className="flex h-9 w-9 items-center justify-center rounded-full bg-[#F5F5F7] text-[#0A0A0C] lg:hidden"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" />
            ) : (
              <Menu className="h-4 w-4" />
            )}
          </button>
        </div>
      </div>

      {/* Search Bar */}
      <AnimatePresence>
        {searchOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden border-t border-black/[0.06] bg-white"
          >
            <div className="mx-auto max-w-[1160px] px-6 py-4 sm:px-10">
              <div className="flex items-center gap-3 rounded-2xl bg-[#F5F5F7] px-4 py-3">
                <Search className="h-4 w-4 text-[#6E6E73]" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search laptops, workstations, GPUs, CCTV, or routers..."
                  autoFocus
                  className="w-full bg-transparent text-sm text-[#0A0A0C] placeholder:text-[#9A9AA0] focus:outline-none"
                />
              </div>

              {searchQuery.trim() !== "" && (
                <div className="mt-3 divide-y divide-black/[0.05] rounded-2xl bg-[#F5F5F7] px-2">
                  {searchResults.length > 0 ? (
                    searchResults.map((item) => (
                      <a
                        key={item.id}
                        href="#products"
                        onClick={() => handleNavClick(item.category)}
                        className="flex items-center justify-between px-3 py-3 text-sm transition-colors hover:opacity-75"
                      >
                        <div>
                          <p className="font-medium text-[#0A0A0C]">
                            {item.name}
                          </p>
                          <p className="text-xs text-[#6E6E73]">
                            {item.categoryLabel}
                          </p>
                        </div>
                        <span className="text-xs font-medium text-[#0071E3]">
                          {item.availability}
                        </span>
                      </a>
                    ))
                  ) : (
                    <p className="px-3 py-3 text-xs text-[#6E6E73]">
                      No matching hardware found. Try &ldquo;laptop&rdquo;,
                      &ldquo;GPU&rdquo;, &ldquo;CCTV&rdquo;, or &ldquo;router&rdquo;.
                    </p>
                  )}
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="overflow-hidden border-t border-black/[0.06] bg-white lg:hidden"
          >
            <nav
              aria-label="Mobile Navigation"
              className="mx-auto flex max-w-[1160px] flex-col divide-y divide-black/[0.05] px-6 py-2 sm:px-10"
            >
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={() => handleNavClick(item.filterKey)}
                  className="flex items-center justify-between py-3.5 text-sm font-medium text-[#0A0A0C]"
                >
                  <span>{item.label}</span>
                  <ArrowUpRight className="h-4 w-4 text-[#6E6E73]" />
                </a>
              ))}
              <div className="flex items-center justify-between gap-3 py-4">
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="inline-flex items-center gap-2 text-xs font-medium text-[#6E6E73]"
                >
                  <Phone className="h-3.5 w-3.5 text-[#0071E3]" />
                  <span>{BUSINESS_INFO.phoneDisplay}</span>
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenQuoteModal("General Enquiry");
                  }}
                  className="rounded-full bg-[#0A0A0C] px-4 py-2 text-xs font-semibold text-white"
                >
                  Request Quote
                </button>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
