"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { CATEGORIES, CategoryItem, ProductFilter } from "@/data/storefront";
import { ensureGsapRegistered, gsap } from "@/lib/gsap";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { useLenis } from "@/hooks/useLenis";

interface CategoriesSectionProps {
  onSelectCategoryFilter: (filter: ProductFilter) => void;
}

function CategoryCard({
  category,
  onClick,
}: {
  category: CategoryItem;
  onClick: () => void;
}) {
  const cardRef = useRef<HTMLButtonElement>(null);
  const rafRef = useRef<number | null>(null);
  const reducedMotion = useReducedMotion();

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (reducedMotion || !cardRef.current) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    const rx = -y * 3.5;
    const ry = x * 3.5;
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => {
      if (cardRef.current) {
        cardRef.current.style.transform = `perspective(1000px) rotateX(${rx}deg) rotateY(${ry}deg)`;
      }
    });
  };

  const handleMouseLeave = () => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    if (cardRef.current) {
      cardRef.current.style.transform = "perspective(1000px) rotateX(0deg) rotateY(0deg)";
    }
  };

  return (
    <button
      ref={cardRef}
      type="button"
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transition: "transform 260ms cubic-bezier(0.22, 1, 0.36, 1)",
      }}
      className="category-card group relative block aspect-[16/11] w-full overflow-hidden rounded-[20px] bg-[#EAEAE6] text-left shadow-xs focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4779DB]"
    >
      <div className="absolute inset-0 overflow-hidden">
        <Image
          src={category.image}
          alt={category.title}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          loading="lazy"
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
        />
      </div>

      {/* Editorial Dark Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#161A1E]/85 via-[#161A1E]/28 to-transparent" />

      {/* Content Overlay */}
      <div className="relative flex h-full flex-col justify-between p-6 sm:p-8">
        <div className="flex items-center justify-between">
          <span className="rounded-full bg-white/92 px-3 py-1 font-mono text-[11px] font-medium tracking-wider text-[#20252A]">
            {category.tag}
          </span>
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/92 text-[#20252A] transition-colors duration-200 group-hover:bg-[#4779DB] group-hover:text-white">
            <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </span>
        </div>

        <div className="transition-transform duration-300 ease-out group-hover:-translate-y-1">
          <h3 className="text-xl font-semibold tracking-tight text-white sm:text-2xl">
            {category.title}
          </h3>
          <p className="mt-1.5 max-w-md text-sm leading-relaxed text-white/80">
            {category.description}
          </p>
          <span className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#83BFC1]">
            Explore
            <ArrowUpRight className="h-3.5 w-3.5" />
          </span>
        </div>
      </div>
    </button>
  );
}

export function CategoriesSection({
  onSelectCategoryFilter,
}: CategoriesSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();
  const { scrollTo } = useLenis();

  useEffect(() => {
    ensureGsapRegistered();
    if (reducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from(".categories-heading", {
        y: 20,
        opacity: 0,
        duration: 0.6,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 85%",
          once: true,
        },
      });

      gsap.from(".category-card", {
        y: 28,
        opacity: 0,
        duration: 0.6,
        stagger: 0.08,
        ease: "power3.out",
        clearProps: "transform",
        scrollTrigger: {
          trigger: ".categories-grid",
          start: "top 85%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  const handleCategoryClick = (cat: CategoryItem) => {
    if (cat.filterKey) {
      onSelectCategoryFilter(cat.filterKey as ProductFilter);
    }
    scrollTo(cat.href, -88);
  };

  return (
    <section
      id="categories"
      ref={sectionRef}
      className="px-4 py-12 sm:px-6 sm:py-16 lg:px-10 lg:py-20"
    >
      <div className="mx-auto max-w-[1380px]">
        <div className="categories-heading flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-[#4779DB]">
              Complete Solutions
            </p>
            <h2 className="mt-2 text-3xl font-semibold tracking-[-0.025em] text-[#20252A] sm:text-4xl">
              Explore Our Solutions
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#68747C]">
            From everyday computing and custom-engineered workstations to
            surveillance, networking, and dependable repairs.
          </p>
        </div>

        <div className="categories-grid mt-8 grid gap-5 md:grid-cols-2 lg:gap-6">
          {CATEGORIES.map((category) => (
            <CategoryCard
              key={category.id}
              category={category}
              onClick={() => handleCategoryClick(category)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
