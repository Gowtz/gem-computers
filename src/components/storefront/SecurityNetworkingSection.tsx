"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import { ArrowUpRight, Shield, Wifi } from "lucide-react";
import { ensureGsapRegistered, gsap } from "@/lib/gsap";
import { useReducedMotion } from "@/hooks/useReducedMotion";

interface SecurityNetworkingSectionProps {
  onOpenQuoteModal: (subject?: string) => void;
}

export function SecurityNetworkingSection({
  onOpenQuoteModal,
}: SecurityNetworkingSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    ensureGsapRegistered();
    if (reducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from(".secnet-card", {
        y: 30,
        opacity: 0,
        duration: 0.75,
        stagger: 0.14,
        ease: "power3.out",
        clearProps: "transform",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="security-networking"
      ref={sectionRef}
      className="px-4 py-12 sm:px-6 sm:py-16 lg:px-10 lg:py-20"
    >
      <div className="mx-auto max-w-[1380px]">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-[#2D74DA]">
              Infrastructure & Security
            </p>
            <h2 className="mt-2 text-3xl font-semibold tracking-[-0.025em] text-[#161B20] sm:text-4xl">
              Stay Connected. Stay Protected.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#5C6773]">
            End-to-end surveillance and reliable wired or wireless networking
            for homes, offices, and commercial spaces.
          </p>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {/* Left: CCTV & Surveillance */}
          <div className="secnet-card group overflow-hidden rounded-[22px] border border-[#161B20]/8 bg-[#F6F7F8]">
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#ECEFF2]">
              <Image
                src="/images/categories/cctv.webp"
                alt="Professional CCTV cameras and surveillance installation"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                loading="lazy"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
            </div>
            <div className="p-6 sm:p-8">
              <div className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-1 text-xs font-medium text-[#161B20]">
                <Shield className="h-3.5 w-3.5 text-[#2D74DA]" />
                <span>CCTV & Surveillance</span>
              </div>
              <h3 className="mt-4 text-2xl font-semibold tracking-tight text-[#161B20]">
                CCTV Cameras & Installation
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#5C6773]">
                HD & 4K IP cameras, NVR storage, clean concealed cabling, and
                mobile viewing setup tailored for homes, retail, and offices.
              </p>
              <button
                type="button"
                onClick={() => onOpenQuoteModal("CCTV & Surveillance Solution")}
                className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#161B20] transition-colors hover:text-[#2D74DA]"
              >
                <span>Learn More</span>
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Right: Networking & Connectivity */}
          <div className="secnet-card group overflow-hidden rounded-[22px] border border-[#161B20]/8 bg-[#F6F7F8]">
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#ECEFF2]">
              <Image
                src="/images/categories/networking.webp"
                alt="Routers, switches, and structured network installation"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                loading="lazy"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
            </div>
            <div className="p-6 sm:p-8">
              <div className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-1 text-xs font-medium text-[#161B20]">
                <Wifi className="h-3.5 w-3.5 text-[#2D74DA]" />
                <span>Networking & IT</span>
              </div>
              <h3 className="mt-4 text-2xl font-semibold tracking-tight text-[#161B20]">
                Routers, Switches & Wi-Fi Solutions
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#5C6773]">
                Multi-room Wi-Fi mesh, managed PoE switches, structured LAN
                cabling, and ongoing office IT infrastructure maintenance.
              </p>
              <button
                type="button"
                onClick={() => onOpenQuoteModal("Networking & Wi-Fi Solution")}
                className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#161B20] transition-colors hover:text-[#2D74DA]"
              >
                <span>Learn More</span>
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
