"use client";

import React, { useMemo } from "react";
import Image from "next/image";
import { Check, Package, Plus } from "lucide-react";
import {
  ProductFilter,
  ProductItem,
} from "@/data/storefront";

interface ProductsSectionProps {
  products: ProductItem[];
  categories: string[];
  activeFilter: ProductFilter;
  onFilterChange: (filter: ProductFilter) => void;
  onViewDetails: (product: ProductItem) => void;
  onEnquireProduct: (product: ProductItem) => void;
  enquiryIds: string[];
}

export function ProductsSection({
  products,
  categories,
  activeFilter,
  onFilterChange,
  onViewDetails,
  onEnquireProduct,
  enquiryIds,
}: ProductsSectionProps) {
  const filterTabs = useMemo(() => {
    const unique = new Set<string>(categories);
    for (const p of products) {
      if (p.category) unique.add(p.category);
    }
    return ["All", ...Array.from(unique)];
  }, [categories, products]);

  const filteredProducts = useMemo(() => {
    if (activeFilter === "All") return products;
    return products.filter((p) => p.category === activeFilter);
  }, [products, activeFilter]);

  return (
    <section id="products" className="bg-[#F5F5F7] py-20 sm:py-28">
      <div className="mx-auto max-w-[1160px] px-6 sm:px-10">
        {/* Header + Pill Filter Bar */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <h2 className="text-3xl font-semibold tracking-[-0.03em] text-[#0A0A0C] sm:text-5xl">
              Featured Hardware
            </h2>
            <p className="mt-3 text-base text-[#6E6E73]">
              Ready-to-deploy systems, components, and peripherals.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter products by category"
            className="flex flex-wrap gap-2"
          >
            {filterTabs.map((filter) => {
              const active = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => onFilterChange(filter)}
                  className={`rounded-full px-4 py-2 text-xs font-medium transition-all ${
                    active
                      ? "bg-[#0A0A0C] text-white"
                      : "bg-white text-[#6E6E73] hover:text-[#0A0A0C]"
                  }`}
                >
                  {filter}
                </button>
              );
            })}
          </div>
        </div>

        {/* Spacious Product Grid */}
        <div className="mt-12 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProducts.map((product) => {
            const isAdded = enquiryIds.includes(product.id);
            return (
              <article
                key={product.id}
                className="group flex flex-col justify-between overflow-hidden rounded-[24px] bg-white p-6 shadow-[0px_0px_0px_1px_rgba(0,0,0,0.04),0px_6px_16px_-4px_rgba(0,0,0,0.05)] transition-shadow hover:shadow-[0px_0px_0px_1px_rgba(0,0,0,0.06),0px_16px_32px_-8px_rgba(0,0,0,0.08)]"
              >
                <div>
                  <button
                    type="button"
                    onClick={() => onViewDetails(product)}
                    className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-[#F5F5F7] focus:outline-none"
                  >
                    {product.image ? (
                      <Image
                        src={product.image}
                        alt={product.name}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        loading="lazy"
                        className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                      />
                    ) : (
                      <div className="flex h-full w-full flex-col items-center justify-center gap-1.5 text-[#9A9AA0]">
                        <Package className="h-8 w-8 stroke-[1.5]" />
                        <span className="text-[11px] font-medium">No image</span>
                      </div>
                    )}
                  </button>

                  <div className="mt-5">
                    <div className="flex items-center justify-between gap-2 text-xs text-[#6E6E73]">
                      <span>{product.categoryLabel}</span>
                      <span className="font-medium text-[#08A85B]">
                        {product.availability}
                      </span>
                    </div>

                    <h3 className="mt-1.5 text-lg font-semibold tracking-tight text-[#0A0A0C]">
                      {product.name}
                    </h3>

                    <p className="mt-1.5 text-sm leading-relaxed text-[#6E6E73]">
                      {product.shortSpec}
                    </p>
                  </div>
                </div>

                <div className="mt-6 flex items-center justify-between gap-3 border-t border-black/[0.06] pt-4">
                  <span className="text-xs font-medium text-[#0A0A0C]">
                    {product.pricePlaceholder}
                  </span>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onViewDetails(product)}
                      className="rounded-full bg-[#F5F5F7] px-3.5 py-2 text-xs font-medium text-[#0A0A0C] transition-colors hover:bg-[#ECECEF]"
                    >
                      Specs
                    </button>

                    <button
                      type="button"
                      onClick={() => onEnquireProduct(product)}
                      aria-pressed={isAdded}
                      className={`inline-flex items-center gap-1 rounded-full px-3.5 py-2 text-xs font-semibold transition-colors ${
                        isAdded
                          ? "bg-[#08A85B]/15 text-[#08A85B]"
                          : "bg-[#0A0A0C] text-white hover:bg-[#222226]"
                      }`}
                    >
                      {isAdded ? (
                        <>
                          <Check className="h-3.5 w-3.5" />
                          <span>Added</span>
                        </>
                      ) : (
                        <>
                          <Plus className="h-3.5 w-3.5" />
                          <span>Enquire</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
