"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import {
  ArrowRight,
  CheckCircle2,
  Cpu,
  HardDrive,
  Shield,
  Wifi,
  Wrench,
} from "lucide-react";
import { ensureGsapRegistered, gsap } from "@/lib/gsap";
import { useReducedMotion } from "@/hooks/useReducedMotion";

interface HeroSectionProps {
  onOpenQuoteModal: (subject?: string) => void;
}

const LEFT_CARDS = [
  {
    title: "Thermal Service · Complete",
    subtitle: "Deep cleaning & precision repasting",
    icon: CheckCircle2,
    iconBg: "bg-[#08A85B]/12 text-[#08A85B]",
    opacity: "opacity-45",
    offset: "translate-x-6",
  },
  {
    title: "Custom PC Build · Ready",
    subtitle: "Cable-routed & stress-tested rig",
    icon: Cpu,
    iconBg: "bg-[#0071E3]/12 text-[#0071E3]",
    opacity: "opacity-95",
    offset: "-translate-x-2",
  },
  {
    title: "NVMe & DDR5 · Upgraded",
    subtitle: "High-speed storage & memory boost",
    icon: HardDrive,
    iconBg: "bg-[#0EA5E9]/12 text-[#0EA5E9]",
    opacity: "opacity-60",
    offset: "translate-x-10",
  },
  {
    title: "Board Diagnostics · Verified",
    subtitle: "Power-rail & component inspection",
    icon: Wrench,
    iconBg: "bg-[#08A85B]/12 text-[#08A85B]",
    opacity: "opacity-90",
    offset: "translate-x-0",
  },
];

const RIGHT_CARDS = [
  {
    title: "Bengaluru Storefront",
    subtitle: "Mon – Sat · 9:30 AM – 8:00 PM",
    icon: CheckCircle2,
    iconBg: "bg-[#08A85B]/12 text-[#08A85B]",
    opacity: "opacity-45",
    offset: "-translate-x-6",
  },
  {
    title: "4K PoE CCTV · Online",
    subtitle: "NVR recording & mobile live view",
    icon: Shield,
    iconBg: "bg-[#0071E3]/12 text-[#0071E3]",
    opacity: "opacity-95",
    offset: "translate-x-2",
  },
  {
    title: "Mesh Wi-Fi · Configured",
    subtitle: "Routers, PoE switches & cabling",
    icon: Wifi,
    iconBg: "bg-[#0EA5E9]/12 text-[#0EA5E9]",
    opacity: "opacity-55",
    offset: "-translate-x-8",
  },
  {
    title: "Workstation · Tuned",
    subtitle: "Airflow & custom fan curve",
    icon: Cpu,
    iconBg: "bg-[#F59E0B]/15 text-[#D97706]",
    opacity: "opacity-85",
    offset: "translate-x-0",
  },
];

export function HeroSection({ onOpenQuoteModal }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const pcRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    ensureGsapRegistered();
    if (reducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from(".hero-fade", {
        y: 20,
        opacity: 0,
        duration: 0.75,
        stagger: 0.08,
        ease: "power3.out",
        clearProps: "transform",
      });

      if (pcRef.current) {
        gsap.to(pcRef.current, {
          y: -22,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "bottom top",
            scrub: 1,
          },
        });
      }

      gsap.to(".hero-cards-left", {
        x: -24,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 1,
        },
      });

      gsap.to(".hero-cards-right", {
        x: 24,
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
      className="relative overflow-hidden bg-white pt-14 pb-20 sm:pt-20 sm:pb-28 lg:pt-24 lg:pb-32"
    >
      <div className="mx-auto max-w-[1160px] px-5 sm:px-10">
        {/* Centered Editorial Headline */}
        <div className="mx-auto max-w-3xl text-center">
          <h1 className="hero-fade text-[38px] leading-[1.06] font-semibold tracking-[-0.04em] text-[#0A0A0C] sm:text-6xl lg:text-[72px] lg:leading-[1.03]">
            Everything Tech.
            <br />
            All in One Place.
          </h1>

          <p className="hero-fade mx-auto mt-5 max-w-[46ch] text-base leading-relaxed text-[#6E6E73] sm:mt-6 sm:text-xl">
            Laptops, custom workstations, precision repairs, and security
            systems — unified under one roof in Bengaluru.
          </p>

          <div className="hero-fade mt-8 flex flex-col items-center justify-center gap-3 sm:mt-9 sm:flex-row sm:gap-3.5">
            <a
              href="#products"
              className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#0A0A0C] px-7 py-3.5 text-sm font-semibold text-white transition-all active:scale-97 hover:bg-[#222226] sm:w-auto"
            >
              <span>Explore Hardware</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </a>

            <button
              type="button"
              onClick={() => onOpenQuoteModal("Hardware or Service Enquiry")}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#F5F5F7] px-7 py-3.5 text-sm font-semibold text-[#0A0A0C] transition-colors active:scale-97 hover:bg-[#ECECEF] sm:w-auto"
            >
              <span>Request Quote</span>
            </button>
          </div>
        </div>

        {/* Flighty-Style Centered PC with Flanking Fading Notification Cards */}
        <div className="hero-fade relative mx-auto mt-14 max-w-5xl sm:mt-20">
          {/* Flanking Cards Behind PC (Desktop / Tablet) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 hidden items-center justify-between md:flex"
          >
            {/* Left Stack */}
            <div className="hero-cards-left flex w-[34%] flex-col gap-5 pr-4 [mask-image:linear-gradient(to_right,transparent_0%,black_38%)]">
              {LEFT_CARDS.map((card) => {
                const Icon = card.icon;
                return (
                  <div
                    key={card.title}
                    className={`flex items-center gap-3 rounded-2xl bg-white px-4 py-3 shadow-[0px_0px_0px_1px_rgba(0,0,0,0.05),0px_8px_24px_-4px_rgba(0,0,0,0.06)] ${card.opacity} ${card.offset}`}
                  >
                    <span
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl ${card.iconBg}`}
                    >
                      <Icon className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-xs font-semibold text-[#0A0A0C]">
                        {card.title}
                      </p>
                      <p className="truncate text-[11px] text-[#6E6E73]">
                        {card.subtitle}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Right Stack */}
            <div className="hero-cards-right flex w-[34%] flex-col gap-5 pl-4 [mask-image:linear-gradient(to_left,transparent_0%,black_38%)]">
              {RIGHT_CARDS.map((card) => {
                const Icon = card.icon;
                return (
                  <div
                    key={card.title}
                    className={`flex items-center gap-3 rounded-2xl bg-white px-4 py-3 shadow-[0px_0px_0px_1px_rgba(0,0,0,0.05),0px_8px_24px_-4px_rgba(0,0,0,0.06)] ${card.opacity} ${card.offset}`}
                  >
                    <span
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl ${card.iconBg}`}
                    >
                      <Icon className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-xs font-semibold text-[#0A0A0C]">
                        {card.title}
                      </p>
                      <p className="truncate text-[11px] text-[#6E6E73]">
                        {card.subtitle}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Foreground Centered PC */}
          <div ref={pcRef} className="relative z-10 mx-auto max-w-[480px] sm:max-w-[560px]">
            <div className="relative aspect-[4/3] w-full">
              <Image
                src="/images/hero-pc.png"
                alt="Custom-built desktop PC workstation at Gem Computers"
                fill
                priority
                sizes="(max-width: 768px) 100vw, 560px"
                className="object-contain drop-shadow-[0_32px_56px_rgba(0,0,0,0.18)]"
              />
            </div>
          </div>

          {/* Mobile Capability Pills */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-2 md:hidden">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#F5F5F7] px-3.5 py-2 text-xs font-medium text-[#0A0A0C]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#08A85B]" />
              Custom PC Builds
            </span>
            <span className="inline-flex items-center gap-2 rounded-full bg-[#F5F5F7] px-3.5 py-2 text-xs font-medium text-[#0A0A0C]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#0071E3]" />
              Board-Level Repair
            </span>
            <span className="inline-flex items-center gap-2 rounded-full bg-[#F5F5F7] px-3.5 py-2 text-xs font-medium text-[#0A0A0C]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#0EA5E9]" />
              4K CCTV &amp; Wi-Fi
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
