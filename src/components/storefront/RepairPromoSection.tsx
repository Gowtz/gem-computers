"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import { ArrowRight, CheckCircle2, Wrench } from "lucide-react";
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
  const imageRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    ensureGsapRegistered();
    if (reducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from(".repair-panel", {
        y: 30,
        opacity: 0,
        duration: 0.8,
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
      id="repairs"
      ref={sectionRef}
      className="px-4 py-10 sm:px-6 sm:py-14 lg:px-10 lg:py-16"
    >
      <div className="mx-auto max-w-[1380px] overflow-hidden rounded-[24px] bg-[#1E3A40] text-white lg:rounded-[28px]">
        <div className="grid items-center gap-8 p-6 sm:p-10 lg:grid-cols-12 lg:gap-12 lg:p-14">
          {/* Left Image Composition */}
          <div className="relative lg:col-span-6">
            <div
              ref={imageRef}
              className="relative aspect-[4/3] w-full overflow-hidden rounded-[20px] bg-[#14272B] shadow-lg"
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

            {/* Overlapping Service Badge */}
            <div className="repair-panel mt-4 inline-flex items-center gap-3 rounded-2xl border border-white/15 bg-[#152B30]/95 px-4 py-3 backdrop-blur-md sm:absolute sm:-right-4 sm:bottom-6 sm:mt-0">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#83BFC1]/20 text-[#83BFC1]">
                <Wrench className="h-4 w-4" />
              </span>
              <div>
                <p className="text-xs font-semibold text-white">
                  Hardware Diagnostics & Upgrades
                </p>
                <p className="text-[11px] text-white/70">
                  Laptops · Desktops · Workstations
                </p>
              </div>
            </div>
          </div>

          {/* Right Service Panel */}
          <div className="repair-panel lg:col-span-6 lg:pl-4">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#83BFC1]/35 bg-[#83BFC1]/12 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#83BFC1]">
              Service & Care
            </span>

            <h2 className="mt-5 text-3xl font-semibold tracking-[-0.025em] text-white sm:text-4xl lg:text-[42px] lg:leading-[1.12]">
              Your Tech Deserves Better.
            </h2>

            <p className="mt-4 max-w-lg text-base leading-relaxed text-white/80">
              Expert repairs, upgrades and reliable support for all your
              devices.
            </p>

            <ul className="mt-6 space-y-2.5">
              {REPAIR_HIGHLIGHTS.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm text-white/85"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#83BFC1]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8">
              <button
                type="button"
                onClick={() => onOpenQuoteModal("Book a Repair / Upgrade")}
                className="group inline-flex items-center gap-2.5 rounded-full bg-[#83BFC1] px-6 py-3.5 text-sm font-semibold text-[#16282C] transition-all hover:bg-white"
              >
                <span>Book a Repair</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
