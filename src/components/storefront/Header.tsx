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

  const handleNavClick = (filterKey?: string) => {
    if (filterKey) {
      onSelectProductFilter(filterKey as ProductFilter);
    }
    setMobileOpen(false);
    setSearchOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 w-full">
      {/* Top Utility Bar */}
      <div className="border-b border-white/[0.06] bg-[#0B0C0E] px-4 py-2 text-xs text-[#A5A9AF] sm:px-6 lg:px-10">
        <div className="mx-auto flex max-w-[1380px] items-center justify-between gap-4">
          <p className="truncate font-normal tracking-wide text-[#A5A9AF]">
            {BUSINESS_INFO.announcement}
          </p>
          <div className="hidden items-center gap-4 md:flex shrink-0">
            <a
              href={BUSINESS_INFO.phoneHref}
              className="inline-flex items-center gap-1.5 text-[#A5A9AF] transition-colors hover:text-white"
            >
              <Phone className="h-3 w-3 text-[#27D0D8]" />
              <span>{BUSINESS_INFO.phoneDisplay}</span>
            </a>
            <span className="h-3 w-px bg-white/15" />
            <button
              type="button"
              onClick={() => onOpenQuoteModal("General Enquiry")}
              className="text-[#A5A9AF] transition-colors hover:text-[#27D0D8]"
            >
              Request Quote
            </button>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div
        className={`transition-all duration-300 ${
          scrolled
            ? "border-b border-white/[0.08] bg-[#101112]/95 shadow-[0_8px_32px_rgba(0,0,0,0.45)] backdrop-blur-md"
            : "border-b border-white/[0.05] bg-[#101112]/90 backdrop-blur-md"
        }`}
      >
        <div className="mx-auto flex h-16 max-w-[1380px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-10">
          {/* Logo */}
          <a
            href="#hero"
            aria-label="Gem Computers Home"
            className="flex items-center text-left transition-opacity hover:opacity-90 shrink-0"
          >
            <BrandLogo size="md" tone="light" />
          </a>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden items-center gap-1 lg:flex"
            onMouseLeave={() => setHoveredNav(null)}
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onMouseEnter={() => setHoveredNav(item.label)}
                onClick={() => handleNavClick(item.filterKey)}
                className="relative px-3.5 py-2 text-[13.5px] font-medium text-white/75 transition-colors hover:text-white"
              >
                {hoveredNav === item.label && (
                  <motion.span
                    layoutId="nav-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    className="absolute inset-0 -z-10 rounded-full bg-white/[0.08]"
                  />
                )}
                {item.label}
              </a>
            ))}
          </nav>

          {/* Utility Icons: Search, Account/Contact, Enquiry Bag */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={() => setSearchOpen((prev) => !prev)}
              aria-label="Toggle product search"
              className="flex h-9 w-9 items-center justify-center rounded-full text-white/75 transition-colors hover:bg-white/[0.08] hover:text-white"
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
              className="hidden h-9 w-9 items-center justify-center rounded-full text-white/75 transition-colors hover:bg-white/[0.08] hover:text-white sm:flex"
            >
              <User className="h-[18px] w-[18px]" />
            </button>

            <button
              type="button"
              onClick={onOpenEnquiryDrawer}
              aria-label="Open enquiry list"
              className="relative flex h-9 items-center gap-1.5 rounded-full border border-white/[0.08] bg-white/[0.06] px-3 text-xs font-medium text-white transition-colors hover:bg-white/[0.12]"
            >
              <ShoppingBag className="h-4 w-4 text-[#27D0D8]" />
              <span className="hidden sm:inline">Enquiry</span>
              {enquiryCount > 0 && (
                <span className="flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#2D74DA] px-1 text-[10px] font-semibold text-white">
                  {enquiryCount}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              className="flex h-9 w-9 items-center justify-center rounded-full text-white transition-colors hover:bg-white/[0.08] lg:hidden"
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
              className="overflow-hidden border-t border-white/[0.08] bg-[#141619]"
            >
              <div className="mx-auto max-w-[1380px] px-4 py-3.5 sm:px-6 lg:px-10">
                <div className="relative flex items-center">
                  <Search className="pointer-events-none absolute left-3.5 h-4 w-4 text-[#A5A9AF]" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search laptops, custom PCs, GPUs, CCTV cameras, routers..."
                    autoFocus
                    className="w-full rounded-xl border border-white/[0.1] bg-[#1A1C1F] py-2.5 pl-10 pr-4 text-sm text-white placeholder:text-[#A5A9AF]/70 focus:border-[#27D0D8] focus:outline-none"
                  />
                </div>
                {searchQuery.trim().length > 0 && (
                  <div className="mt-2.5 grid gap-1.5 sm:grid-cols-2 lg:grid-cols-3">
                    {searchResults.length > 0 ? (
                      searchResults.map((product) => (
                        <a
                          key={product.id}
                          href="#products"
                          onClick={() => {
                            onSelectProductFilter(product.category);
                            setSearchOpen(false);
                            setSearchQuery("");
                          }}
                          className="flex items-center justify-between rounded-lg border border-white/[0.06] bg-[#1A1C1F] px-3.5 py-2.5 text-left text-sm transition-colors hover:bg-white/[0.06]"
                        >
                          <div>
                            <p className="font-medium text-white">
                              {product.name}
                            </p>
                            <p className="text-xs text-[#A5A9AF]">
                              {product.categoryLabel}
                            </p>
                          </div>
                          <ArrowUpRight className="h-4 w-4 text-[#A5A9AF]" />
                        </a>
                      ))
                    ) : (
                      <p className="py-2 text-xs text-[#A5A9AF]">
                        No matching items found.{" "}
                        <button
                          type="button"
                          onClick={() => {
                            setSearchOpen(false);
                            onOpenQuoteModal(searchQuery);
                          }}
                          className="font-medium text-[#27D0D8] underline"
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
              className="overflow-hidden border-t border-white/[0.08] bg-[#121417] lg:hidden"
            >
              <div className="flex flex-col gap-1 px-4 py-4 sm:px-6">
                {NAV_ITEMS.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    onClick={() => handleNavClick(item.filterKey)}
                    className="flex items-center justify-between rounded-xl px-3 py-2.5 text-left text-sm font-medium text-white/90 transition-colors hover:bg-white/[0.06] hover:text-white"
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight className="h-4 w-4 text-[#A5A9AF]" />
                  </a>
                ))}
                <div className="mt-3 flex gap-2 border-t border-white/[0.08] pt-3">
                  <a
                    href={BUSINESS_INFO.phoneHref}
                    className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-white/[0.15] py-2.5 text-xs font-medium text-white"
                  >
                    <Phone className="h-3.5 w-3.5 text-[#27D0D8]" />
                    Call Us
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setMobileOpen(false);
                      onOpenQuoteModal("General Enquiry");
                    }}
                    className="flex-1 rounded-xl bg-white py-2.5 text-xs font-semibold text-[#101112]"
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
