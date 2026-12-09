"use client";

import React, { useEffect, useRef } from "react";
import {
  ArrowUpRight,
  Headset,
  ShieldCheck,
  Sliders,
  Star,
  Users,
  Wrench,
} from "lucide-react";
import {
  BUSINESS_INFO,
  TRUST_PILLARS,
  TrustPillar,
} from "@/data/storefront";
import { ensureGsapRegistered, gsap } from "@/lib/gsap";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const ICON_MAP: Record<
  TrustPillar["iconName"],
  React.ComponentType<{ className?: string }>
> = {
  Headset,
  ShieldCheck,
  Wrench,
  Sliders,
  Users,
};

export function WhyChooseUsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    ensureGsapRegistered();
    if (reducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from(".trust-card", {
        y: 16,
        opacity: 0,
        duration: 0.45,
        stagger: 0.05,
        ease: "power3.out",
        clearProps: "all",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 95%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="why-us"
      ref={sectionRef}
      className="w-full bg-[#F7F7F5] px-4 py-14 sm:px-6 sm:py-18 lg:px-10 lg:py-20"
    >
      <div className="mx-auto max-w-[1380px]">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div className="max-w-xl">
            <p className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-[#4779DB]">
              Our Approach
            </p>
            <h2 className="mt-2 text-3xl font-semibold tracking-[-0.025em] text-[#20252A] sm:text-4xl">
              Why Choose Us?
            </h2>
          </div>

          {/* Google Rating & Reviews Button */}
          <a
            href={BUSINESS_INFO.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-3.5 rounded-2xl border border-[#20252A]/10 bg-[#F5F5F3] px-4 py-3 transition-colors hover:border-[#4779DB]/40 hover:bg-white"
          >
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white text-sm font-bold shadow-2xs">
              <span className="text-[#4285F4]">G</span>
            </span>
            <div>
              <div className="flex items-center gap-0.5 text-[#F59E0B]">
                {[0, 1, 2, 3, 4].map((idx) => (
                  <Star key={idx} className="h-3.5 w-3.5 fill-current" />
                ))}
              </div>
              <p className="mt-0.5 flex items-center gap-1 text-xs font-medium text-[#20252A] group-hover:text-[#4779DB]">
                <span>{BUSINESS_INFO.googleRating.ctaLabel}</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </p>
            </div>
          </a>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {TRUST_PILLARS.map((pillar) => {
            const Icon = ICON_MAP[pillar.iconName];
            return (
              <div
                key={pillar.id}
                className="trust-card flex flex-col justify-between rounded-[20px] border border-[#20252A]/8 bg-white p-6 transition-shadow duration-300 hover:shadow-xs"
              >
                <div>
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F5F5F3] text-[#20252A]">
                    <Icon className="h-[18px] w-[18px] text-[#4779DB]" />
                  </span>
                  <h3 className="mt-5 text-base font-semibold tracking-tight text-[#20252A]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#68747C]">
                    {pillar.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
