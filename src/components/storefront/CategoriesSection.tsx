"use client";

import React from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { CATEGORIES, ProductFilter } from "@/data/storefront";

interface CategoriesSectionProps {
  onSelectCategoryFilter: (filter: ProductFilter) => void;
}

export function CategoriesSection({
  onSelectCategoryFilter,
}: CategoriesSectionProps) {
  return (
    <section id="categories" className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-[1160px] px-6 sm:px-10">
        {/* Spacious Editorial Header */}
        <div className="max-w-2xl">
          <h2 className="text-3xl font-semibold tracking-[-0.03em] text-[#0A0A0C] sm:text-5xl">
            Everything we do,
            <br />
            designed to work together.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#6E6E73] sm:text-lg">
            From everyday laptops and bespoke workstations to precision repairs
            and surveillance.
          </p>
        </div>

        {/* Clean, Uncluttered Category Grid */}
        <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-3 lg:gap-10">
          {CATEGORIES.map((category) => (
            <a
              key={category.id}
              href={category.href}
              onClick={() => {
                if (category.filterKey) {
                  onSelectCategoryFilter(category.filterKey as ProductFilter);
                }
              }}
              className="group block focus:outline-none"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[24px] bg-[#F5F5F7] shadow-[0px_0px_0px_1px_rgba(0,0,0,0.04)]">
                <Image
                  src={category.image}
                  alt={category.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  loading="lazy"
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
              </div>

              <div className="mt-5 flex items-start justify-between gap-3">
                <div>
                  <h3 className="text-lg font-semibold tracking-tight text-[#0A0A0C] transition-colors group-hover:text-[#0071E3]">
                    {category.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#6E6E73]">
                    {category.description}
                  </p>
                </div>
                <ArrowUpRight className="mt-1 h-4 w-4 shrink-0 text-[#9A9AA0] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#0071E3]" />
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
