"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import { ArrowRight, MapPin } from "lucide-react";
import { ensureGsapRegistered, gsap } from "@/lib/gsap";
import { useReducedMotion } from "@/hooks/useReducedMotion";

interface HeroSectionProps {
  onOpenQuoteModal: (subject?: string) => void;
}

export function HeroSection({ onOpenQuoteModal }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    ensureGsapRegistered();
    if (reducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from(".hero-fade", {
        y: 22,
        opacity: 0,
        duration: 0.75,
        stagger: 0.08,
        ease: "power3.out",
        clearProps: "transform",
      });

      if (stageRef.current) {
        gsap.to(stageRef.current, {
          y: -24,
          scale: 0.98,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "bottom top",
            scrub: 1,
          },
        });
      }

      gsap.to(".hero-float-left", {
        x: -18,
        y: -14,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 1,
        },
      });

      gsap.to(".hero-float-right", {
        x: 18,
        y: -18,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 1,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative overflow-hidden bg-white pt-16 pb-24 sm:pt-24 sm:pb-32 lg:pt-28 lg:pb-36"
    >
      <div className="mx-auto max-w-[1160px] px-6 sm:px-10">
        {/* Centered Editorial Headline */}
        <div className="mx-auto max-w-3xl text-center">
          <h1 className="hero-fade text-5xl font-semibold tracking-[-0.04em] text-[#0A0A0C] sm:text-6xl lg:text-[72px] lg:leading-[1.03]">
            Everything Tech.
            <br />
            All in One Place.
          </h1>

          <p className="hero-fade mx-auto mt-6 max-w-[48ch] text-lg leading-relaxed text-[#6E6E73] sm:text-xl">
            Laptops, custom workstations, precision repairs, and security
            systems — unified under one roof in Bengaluru.
          </p>

          <div className="hero-fade mt-9 flex flex-wrap items-center justify-center gap-3.5">
            <a
              href="#products"
              className="group inline-flex items-center gap-2 rounded-full bg-[#0A0A0C] px-7 py-3.5 text-sm font-semibold text-white transition-all active:scale-97 hover:bg-[#222226]"
            >
              <span>Explore Hardware</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </a>

            <button
              type="button"
              onClick={() => onOpenQuoteModal("Hardware or Service Enquiry")}
              className="inline-flex items-center gap-2 rounded-full bg-[#F5F5F7] px-7 py-3.5 text-sm font-semibold text-[#0A0A0C] transition-colors active:scale-97 hover:bg-[#ECECEF]"
            >
              <span>Request Quote</span>
            </button>
          </div>
        </div>

        {/* Flighty-Style Centered Product Stage with Floating Status Pills */}
        <div className="hero-fade relative mx-auto mt-16 max-w-4xl sm:mt-20">
          {/* Floating Pill Top-Left */}
          <div className="hero-float-left pointer-events-none absolute -top-4 left-2 z-10 hidden items-center gap-2.5 rounded-2xl bg-white px-4 py-2.5 shadow-[0px_0px_0px_1px_rgba(0,0,0,0.06),0px_12px_24px_-6px_rgba(0,0,0,0.08)] md:inline-flex">
            <span className="h-2 w-2 rounded-full bg-[#08A85B]" />
            <span className="text-xs font-semibold text-[#0A0A0C]">
              Custom PC Builds
            </span>
            <span className="text-xs text-[#6E6E73]">Gaming & Studio</span>
          </div>

          {/* Floating Pill Top-Right */}
          <div className="hero-float-right pointer-events-none absolute top-10 -right-2 z-10 hidden items-center gap-2.5 rounded-2xl bg-white px-4 py-2.5 shadow-[0px_0px_0px_1px_rgba(0,0,0,0.06),0px_12px_24px_-6px_rgba(0,0,0,0.08)] md:inline-flex">
            <span className="h-2 w-2 rounded-full bg-[#0071E3]" />
            <span className="text-xs font-semibold text-[#0A0A0C]">
              Board-Level Repair
            </span>
            <span className="text-xs text-[#6E6E73]">Laptops & Desktops</span>
          </div>

          {/* Floating Pill Bottom-Left */}
          <div className="hero-float-left pointer-events-none absolute bottom-10 -left-2 z-10 hidden items-center gap-2.5 rounded-2xl bg-white px-4 py-2.5 shadow-[0px_0px_0px_1px_rgba(0,0,0,0.06),0px_12px_24px_-6px_rgba(0,0,0,0.08)] md:inline-flex">
            <span className="h-2 w-2 rounded-full bg-[#0EA5E9]" />
            <span className="text-xs font-semibold text-[#0A0A0C]">
              4K CCTV & Wi-Fi
            </span>
            <span className="text-xs text-[#6E6E73]">Home & Office</span>
          </div>

          {/* Floating Pill Bottom-Right */}
          <div className="hero-float-right pointer-events-none absolute -bottom-4 right-4 z-10 hidden items-center gap-2 rounded-2xl bg-white px-4 py-2.5 shadow-[0px_0px_0px_1px_rgba(0,0,0,0.06),0px_12px_24px_-6px_rgba(0,0,0,0.08)] md:inline-flex">
            <MapPin className="h-3.5 w-3.5 text-[#0A0A0C]" />
            <span className="text-xs font-semibold text-[#0A0A0C]">
              Bengaluru Storefront
            </span>
          </div>

          {/* Centered Hardware Showcase (no background box) */}
          <div ref={stageRef} className="relative mx-auto">
            <div className="relative mx-auto aspect-[16/10] max-w-2xl">
              <Image
                src="/images/hero-pc.png"
                alt="Custom-built desktop PC workstation at Gem Computers"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 768px"
                className="object-contain drop-shadow-[0_32px_48px_rgba(0,0,0,0.14)]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
