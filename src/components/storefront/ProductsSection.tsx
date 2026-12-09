"use client";

import React, { useEffect, useMemo, useRef } from "react";
import Image from "next/image";
import { ArrowUpRight, Check, Plus } from "lucide-react";
import {
  FEATURED_PRODUCTS,
  PRODUCT_FILTERS,
  ProductFilter,
  ProductItem,
} from "@/data/storefront";
import { ensureGsapRegistered, gsap } from "@/lib/gsap";
import { useReducedMotion } from "@/hooks/useReducedMotion";

interface ProductsSectionProps {
  activeFilter: ProductFilter;
  onFilterChange: (filter: ProductFilter) => void;
  onViewDetails: (product: ProductItem) => void;
  onEnquireProduct: (product: ProductItem) => void;
  enquiryIds: string[];
}

export function ProductsSection({
  activeFilter,
  onFilterChange,
  onViewDetails,
  onEnquireProduct,
  enquiryIds,
}: ProductsSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();

  const filteredProducts = useMemo(() => {
    if (activeFilter === "All") return FEATURED_PRODUCTS;
    return FEATURED_PRODUCTS.filter((p) => p.category === activeFilter);
  }, [activeFilter]);

  useEffect(() => {
    ensureGsapRegistered();
    if (reducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from(".products-heading", {
        y: 20,
        opacity: 0,
        duration: 0.7,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 82%",
          once: true,
        },
      });

      gsap.from(".product-card", {
        y: 28,
        opacity: 0,
        duration: 0.65,
        stagger: 0.07,
        ease: "power3.out",
        clearProps: "transform",
        scrollTrigger: {
          trigger: ".products-grid",
          start: "top 84%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="products"
      ref={sectionRef}
      className="px-4 py-12 sm:px-6 sm:py-16 lg:px-10 lg:py-20"
    >
      <div className="mx-auto max-w-[1380px]">
        {/* Header + Filter Pills */}
        <div className="products-heading flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-[#4779DB]">
              Featured Hardware
            </p>
            <h2 className="mt-2 text-3xl font-semibold tracking-[-0.025em] text-[#20252A] sm:text-4xl">
              Popular Products
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter products by category"
            className="flex flex-wrap gap-2"
          >
            {PRODUCT_FILTERS.map((filter) => {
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
                      ? "bg-[#20252A] text-white shadow-xs"
                      : "bg-[#F5F5F3] text-[#68747C] hover:bg-[#EAEAE6] hover:text-[#20252A]"
                  }`}
                >
                  {filter}
                </button>
              );
            })}
          </div>
        </div>

        {/* Product Grid */}
        <div className="products-grid mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {filteredProducts.map((product) => {
            const isAdded = enquiryIds.includes(product.id);
            return (
              <article
                key={product.id}
                className="product-card group flex flex-col overflow-hidden rounded-[20px] border border-[#20252A]/6 bg-[#F5F5F3] transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-md"
              >
                {/* Product Image Area */}
                <button
                  type="button"
                  onClick={() => onViewDetails(product)}
                  className="relative aspect-[4/3] w-full overflow-hidden bg-[#F5F5F3] p-5 focus:outline-none"
                >
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    loading="lazy"
                    className="object-contain p-4 transition-transform duration-500 ease-out group-hover:scale-106"
                  />
                  <span className="absolute top-3.5 left-3.5 rounded-full bg-white/95 px-2.5 py-1 text-[10.5px] font-medium text-[#68747C] shadow-2xs">
                    {product.availability}
                  </span>
                </button>

                {/* Product Details */}
                <div className="flex flex-1 flex-col justify-between p-5 pt-3">
                  <div>
                    <p className="text-[11px] font-medium uppercase tracking-wider text-[#68747C]">
                      {product.categoryLabel}
                    </p>
                    <h3 className="mt-1 text-base font-semibold tracking-tight text-[#20252A]">
                      {product.name}
                    </h3>
                    <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[#68747C]">
                      {product.shortSpec}
                    </p>
                  </div>

                  <div className="mt-4 border-t border-[#20252A]/8 pt-3.5">
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="text-sm font-semibold text-[#20252A]">
                        {product.pricePlaceholder}
                      </span>
                      {product.originalPricePlaceholder && (
                        <span className="text-[11px] text-[#68747C] line-through">
                          {product.originalPricePlaceholder}
                        </span>
                      )}
                    </div>

                    <div className="mt-3.5 flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => onViewDetails(product)}
                        className="inline-flex flex-1 items-center justify-center gap-1 rounded-full border border-[#20252A]/14 bg-white py-2 text-xs font-medium text-[#20252A] transition-colors hover:border-[#20252A]/35"
                      >
                        <span>View Details</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </button>

                      <button
                        type="button"
                        onClick={() => onEnquireProduct(product)}
                        className={`inline-flex items-center justify-center gap-1 rounded-full px-3.5 py-2 text-xs font-medium transition-colors ${
                          isAdded
                            ? "bg-[#83BFC1]/25 text-[#20252A]"
                            : "bg-[#20252A] text-white hover:bg-[#4779DB]"
                        }`}
                      >
                        {isAdded ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-[#4779DB]" />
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
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
