"use client";

import React, { useEffect, useRef } from "react";
import { Headset, ShieldCheck, Wrench, Sliders, Users } from "lucide-react";
import { TRUST_PILLARS, TrustPillar } from "@/data/storefront";
import { ensureGsapRegistered, gsap } from "@/lib/gsap";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const ICON_MAP: Record<TrustPillar["iconName"], React.ComponentType<{ className?: string }>> = {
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
        y: 22,
        opacity: 0,
        duration: 0.65,
        stagger: 0.08,
        ease: "power3.out",
        clearProps: "transform",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 82%",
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
      className="px-4 py-12 sm:px-6 sm:py-16 lg:px-10 lg:py-20"
    >
      <div className="mx-auto max-w-[1380px]">
        <div className="max-w-xl">
          <p className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-[#4779DB]">
            Our Approach
          </p>
          <h2 className="mt-2 text-3xl font-semibold tracking-[-0.025em] text-[#20252A] sm:text-4xl">
            Why Choose Us?
          </h2>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {TRUST_PILLARS.map((pillar) => {
            const Icon = ICON_MAP[pillar.iconName];
            return (
              <div
                key={pillar.id}
                className="trust-card flex flex-col justify-between rounded-[20px] border border-[#20252A]/8 bg-[#F5F5F3] p-6 transition-colors duration-300 hover:bg-white hover:shadow-xs"
              >
                <div>
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-[#20252A] shadow-2xs">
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
