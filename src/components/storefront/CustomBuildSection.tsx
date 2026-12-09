"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import { ArrowRight, Cpu } from "lucide-react";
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
  const imageRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    ensureGsapRegistered();
    if (reducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from(".custom-build-reveal", {
        y: 28,
        opacity: 0,
        duration: 0.75,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          once: true,
        },
      });

      if (imageRef.current) {
        gsap.fromTo(
          imageRef.current,
          { y: 24, opacity: 0, scale: 0.98 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.75,
            ease: "power2.out",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 82%",
              once: true,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="custom-builds"
      ref={sectionRef}
      className="px-4 py-10 sm:px-6 sm:py-14 lg:px-10 lg:py-16"
    >
      <div className="mx-auto max-w-[1380px] overflow-hidden rounded-[24px] bg-[#20252A] text-white lg:rounded-[28px]">
        <div className="grid items-center gap-8 p-6 sm:p-10 lg:grid-cols-12 lg:gap-12 lg:p-14">
          {/* Left Copy & Editable Specs */}
          <div className="lg:col-span-6">
            <span className="custom-build-reveal inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/6 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#83BFC1]">
              <Cpu className="h-3.5 w-3.5" />
              Bespoke Systems
            </span>

            <h2 className="custom-build-reveal mt-5 text-3xl font-semibold tracking-[-0.025em] text-white sm:text-4xl lg:text-[44px] lg:leading-[1.1]">
              Built Around Your Performance.
            </h2>

            <p className="custom-build-reveal mt-4 max-w-lg text-base leading-relaxed text-white/75">
              Custom-built PCs designed around your gaming, creative and
              professional needs.
            </p>

            {/* Editable Specifications Grid */}
            <div className="custom-build-reveal mt-7 grid gap-3 sm:grid-cols-2">
              {CUSTOM_BUILD_SPECS.map((spec) => (
                <div
                  key={spec.label}
                  className="rounded-2xl border border-white/10 bg-white/[0.04] p-4"
                >
                  <p className="font-mono text-[10.5px] uppercase tracking-wider text-[#83BFC1]">
                    {spec.label}
                  </p>
                  <p className="mt-1 text-sm font-medium text-white/90">
                    {spec.value}
                  </p>
                </div>
              ))}
            </div>

            <div className="custom-build-reveal mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onOpenQuoteModal("Custom PC Build Request")}
                className="group inline-flex items-center gap-2.5 rounded-full bg-[#4779DB] px-6 py-3.5 text-sm font-medium text-white transition-all hover:bg-[#5c8be6]"
              >
                <span>Request a Custom Build</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </button>
              <span className="text-xs text-white/55">
                Specs shown are configurable sample tiers
              </span>
            </div>
          </div>

          {/* Right Custom PC Photography */}
          <div className="relative lg:col-span-6">
            <div
              ref={imageRef}
              className="relative aspect-[4/3] w-full overflow-hidden rounded-[20px] bg-[#161A1E] shadow-2xl"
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
