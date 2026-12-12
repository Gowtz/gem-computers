"use client";

import React from "react";
import Image from "next/image";
import { ArrowRight, MessageCircle } from "lucide-react";
import { BUSINESS_INFO } from "@/data/storefront";

interface ContactBannerSectionProps {
  onOpenQuoteModal: (subject?: string) => void;
}

export function ContactBannerSection({
  onOpenQuoteModal,
}: ContactBannerSectionProps) {
  return (
    <section id="contact" className="bg-white pt-20 pb-10 sm:pt-28 sm:pb-12">
      <div className="mx-auto max-w-[1160px] px-6 sm:px-10">
        <div className="relative overflow-hidden rounded-[32px] bg-[#0A0A0C] p-10 text-white shadow-[0_2.8px_2.2px_rgba(0,0,0,0.034),0_12.5px_10px_rgba(0,0,0,0.06),0_41.8px_33.4px_rgba(0,0,0,0.09)] sm:p-16 lg:p-20">
          <div className="absolute inset-0 opacity-45">
            <Image
              src="/images/banners/contact-banner.webp"
              alt="Gem Computers modern workstation and hardware studio"
              fill
              sizes="100vw"
              loading="lazy"
              className="object-cover"
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-r from-[#0A0A0C] via-[#0A0A0C]/85 to-[#0A0A0C]/40" />

          <div className="relative max-w-xl">
            <h2 className="text-3xl font-semibold tracking-[-0.03em] text-white sm:text-5xl lg:leading-[1.08]">
              Let&apos;s Get Your
              <br />
              Tech Sorted.
            </h2>

            <p className="mt-4 max-w-[42ch] text-base leading-relaxed text-white/75 sm:text-lg">
              Looking for a new computer, a repair, or a complete networking
              solution? Talk directly with our team.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={() => onOpenQuoteModal("General Consultation")}
                className="group inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-[#0A0A0C] transition-all active:scale-97 hover:bg-[#F5F5F7]"
              >
                <span>Contact Us</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </button>

              <a
                href={BUSINESS_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-white/12 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur-md transition-colors hover:bg-white/20"
              >
                <MessageCircle className="h-4 w-4 text-[#08A85B]" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
