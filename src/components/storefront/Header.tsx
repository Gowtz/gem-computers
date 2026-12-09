"use client";

import React, { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Menu,
  X,
  Search,
  User,
  ShoppingBag,
  ArrowUpRight,
  Phone,
} from "lucide-react";
import {
  BUSINESS_INFO,
  FEATURED_PRODUCTS,
  NAV_ITEMS,
  ProductFilter,
} from "@/data/storefront";
import { useLenis } from "@/hooks/useLenis";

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
  const { scrollTo } = useLenis();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [hoveredNav, setHoveredNav] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => {
      const next = window.scrollY > 24;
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

  const handleNavClick = (href: string, filterKey?: string) => {
    if (filterKey) {
      onSelectProductFilter(filterKey as ProductFilter);
    }
    setMobileOpen(false);
    setSearchOpen(false);
    scrollTo(href, -88);
  };

  return (
    <header className="sticky top-0 z-40 w-full">
      {/* Top Utility Bar */}
      <div className="border-b border-[#20252A]/8 bg-[#20252A] px-4 py-2 text-xs text-white/90 sm:px-6 lg:px-10">
        <div className="mx-auto flex max-w-[1380px] items-center justify-between gap-4">
          <p className="truncate font-normal tracking-wide text-white/85">
            {BUSINESS_INFO.announcement}
          </p>
          <div className="hidden items-center gap-4 md:flex shrink-0">
            <a
              href={BUSINESS_INFO.phoneHref}
              className="inline-flex items-center gap-1.5 text-white/80 transition-colors hover:text-white"
            >
              <Phone className="h-3 w-3 text-[#83BFC1]" />
              <span>{BUSINESS_INFO.phoneDisplay}</span>
            </a>
            <span className="h-3 w-px bg-white/20" />
            <button
              type="button"
              onClick={() => onOpenQuoteModal("General Enquiry")}
              className="text-white/85 transition-colors hover:text-[#83BFC1]"
            >
              Request Quote
            </button>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div
        className={`transition-colors duration-200 ${
          scrolled
            ? "border-b border-[#20252A]/10 bg-white shadow-sm"
            : "border-b border-[#20252A]/6 bg-white"
        }`}
      >
        <div className="mx-auto flex h-16 max-w-[1380px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-10">
          {/* Logo */}
          <button
            type="button"
            onClick={() => scrollTo("#hero", 0)}
            className="flex items-center gap-2.5 text-left group shrink-0"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#20252A] text-white transition-transform duration-300 group-hover:scale-105">
              <span className="h-2.5 w-2.5 rounded-xs bg-[#83BFC1]" />
            </span>
            <span className="text-[17px] font-semibold tracking-tight text-[#20252A]">
              {BUSINESS_INFO.name}
            </span>
          </button>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden items-center gap-1 lg:flex"
            onMouseLeave={() => setHoveredNav(null)}
          >
            {NAV_ITEMS.map((item) => (
              <button
                key={item.label}
                type="button"
                onMouseEnter={() => setHoveredNav(item.label)}
                onClick={() => handleNavClick(item.href, item.filterKey)}
                className="relative px-3.5 py-2 text-[13.5px] font-medium text-[#20252A]/85 transition-colors hover:text-[#20252A]"
              >
                {hoveredNav === item.label && (
                  <motion.span
                    layoutId="nav-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    className="absolute inset-0 -z-10 rounded-full bg-[#F5F5F3]"
                  />
                )}
                {item.label}
              </button>
            ))}
          </nav>

          {/* Utility Icons: Search, Account/Contact, Enquiry Bag */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={() => setSearchOpen((prev) => !prev)}
              aria-label="Toggle product search"
              className="flex h-9 w-9 items-center justify-center rounded-full text-[#20252A]/80 transition-colors hover:bg-[#F5F5F3] hover:text-[#20252A]"
            >
              {searchOpen ? (
                <X className="h-[18px] w-[18px]" />
              ) : (
                <Search className="h-[18px] w-[18px]" />
              )}
            </button>

            <button
              type="button"
              onClick={() => onOpenQuoteModal("Account & Support")}
              aria-label="Contact or account enquiry"
              className="hidden h-9 w-9 items-center justify-center rounded-full text-[#20252A]/80 transition-colors hover:bg-[#F5F5F3] hover:text-[#20252A] sm:flex"
            >
              <User className="h-[18px] w-[18px]" />
            </button>

            <button
              type="button"
              onClick={onOpenEnquiryDrawer}
              aria-label="Open enquiry list"
              className="relative flex h-9 items-center gap-1.5 rounded-full bg-[#F5F5F3] px-3 text-xs font-medium text-[#20252A] transition-colors hover:bg-[#EAEAE6]"
            >
              <ShoppingBag className="h-4 w-4" />
              <span className="hidden sm:inline">Enquiry</span>
              {enquiryCount > 0 && (
                <span className="flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#4779DB] px-1 text-[10px] font-semibold text-white">
                  {enquiryCount}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              className="flex h-9 w-9 items-center justify-center rounded-full text-[#20252A] transition-colors hover:bg-[#F5F5F3] lg:hidden"
            >
              {mobileOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>

        {/* Expandable Search Bar */}
        <AnimatePresence>
          {searchOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.22 }}
              className="overflow-hidden border-t border-[#20252A]/8 bg-[#F7F7F5]"
            >
              <div className="mx-auto max-w-[1380px] px-4 py-3.5 sm:px-6 lg:px-10">
                <div className="relative flex items-center">
                  <Search className="pointer-events-none absolute left-3.5 h-4 w-4 text-[#68747C]" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search laptops, custom PCs, GPUs, CCTV cameras, routers..."
                    autoFocus
                    className="w-full rounded-xl border border-[#20252A]/12 bg-white py-2.5 pl-10 pr-4 text-sm text-[#20252A] placeholder:text-[#68747C] focus:border-[#4779DB] focus:outline-none"
                  />
                </div>
                {searchQuery.trim().length > 0 && (
                  <div className="mt-2.5 grid gap-1.5 sm:grid-cols-2 lg:grid-cols-3">
                    {searchResults.length > 0 ? (
                      searchResults.map((product) => (
                        <button
                          key={product.id}
                          type="button"
                          onClick={() => {
                            onSelectProductFilter(product.category);
                            setSearchOpen(false);
                            setSearchQuery("");
                            scrollTo("#products", -88);
                          }}
                          className="flex items-center justify-between rounded-lg bg-white px-3.5 py-2.5 text-left text-sm transition-colors hover:bg-[#EAEAE6]/60"
                        >
                          <div>
                            <p className="font-medium text-[#20252A]">
                              {product.name}
                            </p>
                            <p className="text-xs text-[#68747C]">
                              {product.categoryLabel}
                            </p>
                          </div>
                          <ArrowUpRight className="h-4 w-4 text-[#68747C]" />
                        </button>
                      ))
                    ) : (
                      <p className="py-2 text-xs text-[#68747C]">
                        No matching items found.{" "}
                        <button
                          type="button"
                          onClick={() => {
                            setSearchOpen(false);
                            onOpenQuoteModal(searchQuery);
                          }}
                          className="font-medium text-[#4779DB] underline"
                        >
                          Request a custom quote for &ldquo;{searchQuery}&rdquo;
                        </button>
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
              transition={{ duration: 0.25 }}
              className="overflow-hidden border-t border-[#20252A]/8 bg-white lg:hidden"
            >
              <div className="flex flex-col gap-1 px-4 py-4 sm:px-6">
                {NAV_ITEMS.map((item) => (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => handleNavClick(item.href, item.filterKey)}
                    className="flex items-center justify-between rounded-xl px-3 py-2.5 text-left text-sm font-medium text-[#20252A] transition-colors hover:bg-[#F5F5F3]"
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight className="h-4 w-4 text-[#68747C]" />
                  </button>
                ))}
                <div className="mt-3 flex gap-2 border-t border-[#20252A]/8 pt-3">
                  <a
                    href={BUSINESS_INFO.phoneHref}
                    className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-[#20252A]/15 py-2.5 text-xs font-medium text-[#20252A]"
                  >
                    <Phone className="h-3.5 w-3.5" />
                    Call Us
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setMobileOpen(false);
                      onOpenQuoteModal("General Enquiry");
                    }}
                    className="flex-1 rounded-xl bg-[#20252A] py-2.5 text-xs font-medium text-white"
                  >
                    Request Quote
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
