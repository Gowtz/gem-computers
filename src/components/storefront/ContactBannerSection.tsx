"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import { ArrowRight, MessageCircle } from "lucide-react";
import { BUSINESS_INFO } from "@/data/storefront";
import { ensureGsapRegistered, gsap } from "@/lib/gsap";
import { useReducedMotion } from "@/hooks/useReducedMotion";

interface ContactBannerSectionProps {
  onOpenQuoteModal: (subject?: string) => void;
}

export function ContactBannerSection({
  onOpenQuoteModal,
}: ContactBannerSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    ensureGsapRegistered();
    if (reducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from(".contact-banner-reveal", {
        y: 22,
        opacity: 0,
        duration: 0.65,
        stagger: 0.08,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 85%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="px-4 py-10 sm:px-6 sm:py-14 lg:px-10 lg:py-16"
    >
      <div className="relative mx-auto max-w-[1380px] overflow-hidden rounded-[24px] bg-[#20252A] lg:rounded-[28px]">
        {/* Background Hardware Image */}
        <div className="absolute inset-0 opacity-65">
          <Image
            src="/images/banners/contact-banner.webp"
            alt="Gem Computers modern workstation and hardware studio"
            fill
            sizes="100vw"
            loading="lazy"
            className="object-cover"
          />
        </div>

        {/* Contrast Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#161A1E]/95 via-[#161A1E]/78 to-[#161A1E]/35" />

        {/* Content */}
        <div className="relative px-6 py-14 sm:px-12 sm:py-20 lg:px-16 lg:py-24">
          <div className="max-w-xl">
            <span className="contact-banner-reveal inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/8 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#83BFC1]">
              Get in Touch
            </span>

            <h2 className="contact-banner-reveal mt-5 text-3xl font-semibold tracking-[-0.025em] text-white sm:text-4xl lg:text-[46px] lg:leading-[1.08]">
              Let&apos;s Get Your Tech Sorted.
            </h2>

            <p className="contact-banner-reveal mt-4 text-base leading-relaxed text-white/80">
              Looking for a new computer, a repair or a complete networking
              solution? Get in touch with our team.
            </p>

            <div className="contact-banner-reveal mt-8 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={() => onOpenQuoteModal("General Consultation")}
                className="group inline-flex items-center gap-2.5 rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-[#20252A] transition-all hover:bg-[#4779DB] hover:text-white"
              >
                <span>Contact Us</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </button>

              <a
                href={BUSINESS_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-6 py-3.5 text-sm font-medium text-white backdrop-blur-xs transition-colors hover:bg-[#83BFC1] hover:border-[#83BFC1] hover:text-[#161A1E]"
              >
                <MessageCircle className="h-4 w-4" />
                <span>WhatsApp Us</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
