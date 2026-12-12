"use client";

import React from "react";
import { ArrowUpRight, Star } from "lucide-react";
import { BUSINESS_INFO, TRUST_PILLARS } from "@/data/storefront";

export function WhyChooseUsSection() {
  return (
    <section id="why-us" className="bg-[#F5F5F7] py-20 sm:py-28">
      <div className="mx-auto max-w-[1160px] px-6 sm:px-10">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Summary */}
          <div className="lg:col-span-5">
            <h2 className="text-3xl font-semibold tracking-[-0.03em] text-[#0A0A0C] sm:text-5xl">
              Why Choose
              <br />
              Gem Computers
            </h2>
            <p className="mt-4 max-w-[38ch] text-base leading-relaxed text-[#6E6E73]">
              Honest diagnostics, genuine components, and practical technical
              guidance from one dedicated team.
            </p>

            <a
              href={BUSINESS_INFO.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-8 inline-flex items-center gap-3.5 rounded-2xl bg-white px-5 py-3.5 shadow-[0px_0px_0px_1px_rgba(0,0,0,0.04),0px_4px_12px_rgba(0,0,0,0.04)] transition-shadow hover:shadow-[0px_0px_0px_1px_rgba(0,0,0,0.08),0px_8px_20px_rgba(0,0,0,0.06)]"
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#F5F5F7] text-sm font-bold text-[#0071E3]">
                G
              </span>
              <div>
                <div className="flex items-center gap-0.5 text-[#F59E0B]">
                  {[0, 1, 2, 3, 4].map((idx) => (
                    <Star key={idx} className="h-3.5 w-3.5 fill-current" />
                  ))}
                </div>
                <p className="mt-0.5 text-xs font-semibold text-[#0A0A0C]">
                  {BUSINESS_INFO.googleRating.ctaLabel}
                </p>
              </div>
              <ArrowUpRight className="ml-1 h-4 w-4 text-[#9A9AA0] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#0A0A0C]" />
            </a>
          </div>

          {/* Right Clean List */}
          <div className="divide-y divide-black/[0.06] lg:col-span-7">
            {TRUST_PILLARS.map((pillar) => (
              <div key={pillar.id} className="py-6 first:pt-0 last:pb-0">
                <h3 className="text-lg font-semibold tracking-tight text-[#0A0A0C]">
                  {pillar.title}
                </h3>
                <p className="mt-1.5 max-w-[52ch] text-sm leading-relaxed text-[#6E6E73] sm:text-base">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
