"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { CUSTOM_BUILD_SPECS } from "@/data/storefront";
import { ensureGsapRegistered, gsap } from "@/lib/gsap";
import { useReducedMotion } from "@/hooks/useReducedMotion";

interface CustomBuildSectionProps {
  onOpenQuoteModal: (subject?: string) => void;
}

export function CustomBuildSection({
  onOpenQuoteModal,
}: CustomBuildSectionProps) {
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
      id="custom-builds"
      ref={sectionRef}
      className="bg-[#F5F5F7] py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1160px] px-6 sm:px-10">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Copy & Clean Spec List */}
          <div className="lg:col-span-6">
            <h2 className="text-3xl font-semibold tracking-[-0.03em] text-[#0A0A0C] sm:text-5xl lg:leading-[1.08]">
              Built Around
              <br />
              Your Performance.
            </h2>

            <p className="mt-5 max-w-[44ch] text-base leading-relaxed text-[#6E6E73] sm:text-lg">
              Custom-built PCs designed for gaming, 3D rendering, AI workflows,
              and quiet studio productivity.
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {CUSTOM_BUILD_SPECS.map((spec) => (
                <div
                  key={spec.label}
                  className="rounded-2xl bg-white p-4 shadow-[0px_0px_0px_1px_rgba(0,0,0,0.04)]"
                >
                  <p className="text-xs font-medium text-[#6E6E73]">
                    {spec.label}
                  </p>
                  <p className="mt-1 text-sm font-semibold text-[#0A0A0C]">
                    {spec.value}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onOpenQuoteModal("Custom PC Build Request")}
                className="group inline-flex items-center gap-2 rounded-full bg-[#0A0A0C] px-6 py-3.5 text-sm font-semibold text-white transition-all active:scale-97 hover:bg-[#222226]"
              >
                <span>Request a Custom Build</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </button>
              <span className="text-xs text-[#6E6E73]">
                Configurable sample tiers
              </span>
            </div>
          </div>

          {/* Right Custom PC Photography */}
          <div className="lg:col-span-6">
            <div
              ref={imageWrapRef}
              className="relative aspect-[4/3] w-full overflow-hidden rounded-[28px] bg-[#111317] shadow-[0_2.8px_2.2px_rgba(0,0,0,0.034),0_12.5px_10px_rgba(0,0,0,0.06),0_41.8px_33.4px_rgba(0,0,0,0.09)]"
            >
              <Image
                src="/images/categories/custom-pc.webp"
                alt="Custom-built matte-black and brushed aluminum workstation PC tower"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                loading="lazy"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
