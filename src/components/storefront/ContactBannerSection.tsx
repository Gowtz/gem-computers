"use client";

import React from "react";
import Image from "next/image";
import { ArrowRight, MessageCircle } from "lucide-react";
import { BUSINESS_INFO } from "@/data/storefront";

interface ContactBannerSectionProps {
  onOpenQuoteModal: (subject?: string) => void;
}

const LINEUP_ITEMS = [
  {
    src: "/images/lineup/cctv.png",
    alt: "4K PoE CCTV Camera",
    size: "h-16 w-16 sm:h-20 sm:w-20 lg:h-24 lg:w-24",
  },
  {
    src: "/images/lineup/keyboard.png",
    alt: "75% Aluminum Mechanical Keyboard",
    size: "h-16 w-28 sm:h-20 sm:w-36 lg:h-24 lg:w-44",
  },
  {
    src: "/images/lineup/laptop.png",
    alt: "Executive Aluminum Laptop",
    size: "h-44 w-52 sm:h-60 sm:w-72 lg:h-72 lg:w-80",
  },
  {
    src: "/images/lineup/monitor.png",
    alt: "27-inch 4K IPS Studio Monitor",
    size: "h-32 w-40 sm:h-44 sm:w-52 lg:h-52 lg:w-64",
  },
  {
    src: "/images/hero-pc.png",
    alt: "Custom Desktop Workstation PC",
    size: "h-24 w-24 sm:h-32 sm:w-32 lg:h-40 lg:w-40",
  },
];

export function ContactBannerSection({
  onOpenQuoteModal,
}: ContactBannerSectionProps) {
  return (
    <section id="contact" className="bg-white py-20 sm:py-28 lg:py-32">
      <div className="mx-auto max-w-[1160px] px-6 sm:px-10">
        {/* Centered Flighty-Style Closing CTA */}
        <div className="mx-auto max-w-xl text-center">
          <h2 className="text-3xl font-semibold tracking-[-0.035em] text-[#0A0A0C] sm:text-5xl">
            Let&apos;s get your tech sorted.
          </h2>

          <p className="mt-4 text-sm leading-relaxed text-[#6E6E73] sm:text-base">
            We&apos;ll handle the hardware, custom builds, repairs, and setup.
            Visit our Bengaluru storefront or message us directly.
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => onOpenQuoteModal("General Consultation")}
              className="group inline-flex items-center gap-2 rounded-full bg-[#0A0A0C] px-6 py-3 text-xs font-semibold text-white transition-all active:scale-97 hover:bg-[#222226] sm:text-sm"
            >
              <span>Get in Touch</span>
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
            </button>

            <a
              href={BUSINESS_INFO.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#F5F5F7] px-6 py-3 text-xs font-semibold text-[#0A0A0C] transition-colors hover:bg-[#ECECEF] sm:text-sm"
            >
              <MessageCircle className="h-3.5 w-3.5 text-[#08A85B]" />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>

        {/* Centered Isolated PNG Hardware Lineup */}
        <div className="mt-14 flex flex-wrap items-center justify-center gap-4 sm:mt-20 sm:flex-nowrap sm:gap-5 lg:gap-7">
          {LINEUP_ITEMS.map((item) => (
            <div
              key={item.alt}
              className={`relative shrink-0 transition-transform duration-300 hover:-translate-y-1.5 ${item.size}`}
            >
              <Image
                src={item.src}
                alt={item.alt}
                fill
                sizes="(max-width: 640px) 180px, 280px"
                loading="lazy"
                className="object-contain drop-shadow-[0_18px_28px_rgba(0,0,0,0.14)]"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
