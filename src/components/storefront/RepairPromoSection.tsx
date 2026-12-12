"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { REPAIR_HIGHLIGHTS } from "@/data/storefront";
import { ensureGsapRegistered, gsap } from "@/lib/gsap";
import { useReducedMotion } from "@/hooks/useReducedMotion";

interface RepairPromoSectionProps {
  onOpenQuoteModal: (subject?: string) => void;
}

export function RepairPromoSection({
  onOpenQuoteModal,
}: RepairPromoSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const imageWrapRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    ensureGsapRegistered();
    if (reducedMotion || !sectionRef.current || !imageWrapRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        imageWrapRef.current,
        { y: 24 },
        {
          y: -18,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 1,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="repairs"
      ref={sectionRef}
      className="bg-white py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1160px] px-6 sm:px-10">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Photography */}
          <div className="lg:col-span-6">
            <div
              ref={imageWrapRef}
              className="relative aspect-[4/3] w-full overflow-hidden rounded-[28px] bg-[#F5F5F7] shadow-[0_2.8px_2.2px_rgba(0,0,0,0.028),0_12.5px_10px_rgba(0,0,0,0.045),0_41.8px_33.4px_rgba(0,0,0,0.065)]"
            >
              <Image
                src="/images/banners/repair-promo.webp"
                alt="Precision laptop and desktop hardware repair"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                loading="lazy"
                className="object-cover"
              />
            </div>
          </div>

          {/* Right Service Details */}
          <div className="lg:col-span-6">
            <h2 className="text-3xl font-semibold tracking-[-0.03em] text-[#0A0A0C] sm:text-5xl lg:leading-[1.08]">
              Your Tech
              <br />
              Deserves Better.
            </h2>

            <p className="mt-5 max-w-[44ch] text-base leading-relaxed text-[#6E6E73] sm:text-lg">
              Expert repairs, SSD and memory upgrades, and reliable diagnostics
              for laptops and desktops.
            </p>

            <ul className="mt-8 space-y-3.5">
              {REPAIR_HIGHLIGHTS.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-sm text-[#0A0A0C] sm:text-[15px]"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#08A85B]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-9">
              <button
                type="button"
                onClick={() => onOpenQuoteModal("Repair & Diagnostics Service")}
                className="group inline-flex items-center gap-2 rounded-full bg-[#0A0A0C] px-6 py-3.5 text-sm font-semibold text-white transition-all active:scale-97 hover:bg-[#222226]"
              >
                <span>Book a Diagnostic</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
