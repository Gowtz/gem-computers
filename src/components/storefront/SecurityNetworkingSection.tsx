"use client";

import React from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

interface SecurityNetworkingSectionProps {
  onOpenQuoteModal: (subject?: string) => void;
}

export function SecurityNetworkingSection({
  onOpenQuoteModal,
}: SecurityNetworkingSectionProps) {
  return (
    <section id="security-networking" className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-[1160px] px-6 sm:px-10">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-semibold tracking-[-0.03em] text-[#0A0A0C] sm:text-5xl">
            Stay Connected.
            <br />
            Stay Protected.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#6E6E73] sm:text-lg">
            End-to-end surveillance and reliable wired or wireless networking
            for homes, offices, and commercial spaces.
          </p>
        </div>

        <div className="mt-14 grid gap-10 md:grid-cols-2">
          {/* CCTV & Surveillance */}
          <div className="group">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[24px] bg-[#F5F5F7] shadow-[0px_0px_0px_1px_rgba(0,0,0,0.04)]">
              <Image
                src="/images/categories/cctv.webp"
                alt="Professional CCTV cameras and surveillance installation"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                loading="lazy"
                className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
              />
            </div>

            <div className="mt-6">
              <h3 className="text-2xl font-semibold tracking-tight text-[#0A0A0C]">
                CCTV Cameras & Installation
              </h3>
              <p className="mt-2 max-w-[46ch] text-sm leading-relaxed text-[#6E6E73] sm:text-base">
                HD and 4K IP cameras, NVR storage, clean concealed cabling, and
                mobile viewing setup tailored for homes and offices.
              </p>
              <button
                type="button"
                onClick={() =>
                  onOpenQuoteModal("CCTV & Surveillance Installation")
                }
                className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#0071E3] transition-opacity hover:opacity-75"
              >
                <span>Request Surveillance Quote</span>
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Networking Solutions */}
          <div className="group">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[24px] bg-[#F5F5F7] shadow-[0px_0px_0px_1px_rgba(0,0,0,0.04)]">
              <Image
                src="/images/categories/networking.webp"
                alt="Enterprise routers, switches, and structured networking hardware"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                loading="lazy"
                className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
              />
            </div>

            <div className="mt-6">
              <h3 className="text-2xl font-semibold tracking-tight text-[#0A0A0C]">
                Routers, Switches & Wi-Fi Systems
              </h3>
              <p className="mt-2 max-w-[46ch] text-sm leading-relaxed text-[#6E6E73] sm:text-base">
                Multi-gigabit routers, PoE switches, seamless mesh Wi-Fi
                coverage, and structured rack cabling built for zero dead zones.
              </p>
              <button
                type="button"
                onClick={() => onOpenQuoteModal("Networking & Wi-Fi Setup")}
                className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#0071E3] transition-opacity hover:opacity-75"
              >
                <span>Plan Your Network</span>
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
