"use client";

import React from "react";
import Image from "next/image";
import { ArrowUpRight, Bell, Camera, HardDrive, Shield, Wifi } from "lucide-react";

interface SecurityNetworkingSectionProps {
  onOpenQuoteModal: (subject?: string) => void;
}

export function SecurityNetworkingSection({
  onOpenQuoteModal,
}: SecurityNetworkingSectionProps) {
  return (
    <section id="security-networking" className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-[1160px] px-6 sm:px-10">
        {/* Flighty-Style Top Editorial Header */}
        <div className="max-w-2xl">
          <h2 className="text-4xl font-semibold tracking-[-0.035em] text-[#0A0A0C] sm:text-5xl lg:text-[56px] lg:leading-[1.05]">
            Monitor every angle
            <br />
            with complete clarity.
          </h2>
          <p className="mt-5 text-base leading-relaxed text-[#6E6E73] sm:text-lg">
            Whether it&apos;s a home, retail store, or multi-floor office, Gem
            Computers designs and installs 4K PoE CCTV systems with concealed
            cabling, NVR recording, and instant mobile viewing.
          </p>
        </div>

        {/* Flighty Passport-Style Large Rounded Showcase Card */}
        <div className="mt-10 overflow-hidden rounded-[28px] bg-[#F5F5F7] px-5 pt-8 pb-8 sm:mt-12 sm:rounded-[32px] sm:px-12 sm:pt-12 sm:pb-0 lg:px-14 lg:pt-0">
          <div className="grid items-stretch gap-8 sm:gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Copy Column (Top headline + Bottom description/CTA) */}
            <div className="flex flex-col justify-between lg:col-span-5 lg:py-14">
              <h3 className="text-2xl font-semibold tracking-[-0.025em] text-[#0A0A0C] sm:text-3xl lg:text-[32px] lg:leading-[1.15]">
                Smart surveillance,
                <br />
                built for peace of mind.
              </h3>

              <div className="mt-6 sm:mt-10 lg:mt-0">
                <p className="max-w-[36ch] text-sm leading-relaxed text-[#6E6E73] sm:text-[15px]">
                  Weather-sealed night-vision cameras, reliable NVR storage, and
                  clean installation—all accessible from your phone anytime.
                </p>
                <button
                  type="button"
                  onClick={() =>
                    onOpenQuoteModal("CCTV & Surveillance Installation")
                  }
                  className="mt-5 inline-flex items-center gap-1.5 rounded-full bg-[#0A0A0C] px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#222226]"
                >
                  <span>Request Surveillance Quote</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            {/* Right Staggered 2-Column Mobile UI Mockups (1-col on small phones, staggered 2-col on sm+) */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:col-span-7">
              {/* Left Device Column (pulled up slightly on sm+ to crop top) */}
              <div className="flex flex-col gap-4 sm:-mt-10 sm:gap-5">
                {/* Screen 1: Live Camera Feed */}
                <div className="rounded-[26px] border-[4px] border-[#1C1C1E] bg-[#0B0D12] p-4 text-white shadow-[0_18px_40px_rgba(0,0,0,0.16)]">
                  <div className="flex items-center justify-between text-[10px] text-white/60">
                    <span className="inline-flex items-center gap-1.5 font-medium text-white">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#08A85B]" />
                      LIVE
                    </span>
                    <span>4K PoE</span>
                  </div>

                  <div className="relative mt-3 aspect-[16/10] overflow-hidden rounded-xl bg-[#161922]">
                    <Image
                      src="/images/categories/cctv.webp"
                      alt="4K CCTV Camera Live View"
                      fill
                      sizes="240px"
                      loading="lazy"
                      className="object-cover opacity-90"
                    />
                  </div>

                  <div className="mt-3 flex items-center justify-between">
                    <div>
                      <p className="text-xs font-semibold">Main Entrance</p>
                      <p className="text-[10px] text-white/55">
                        Night Vision · Active
                      </p>
                    </div>
                    <Camera className="h-3.5 w-3.5 text-[#0EA5E9]" />
                  </div>
                </div>

                {/* Screen 2: Multi-Zone Coverage */}
                <div className="rounded-[26px] border-[4px] border-[#1C1C1E] bg-[#0B0D12] p-4 text-white shadow-[0_18px_40px_rgba(0,0,0,0.16)]">
                  <div className="flex items-center justify-between text-[10px] text-white/60">
                    <span>Camera Zones</span>
                    <Shield className="h-3 w-3 text-[#08A85B]" />
                  </div>

                  <p className="mt-2 text-lg font-semibold tracking-tight">
                    4 Channels
                  </p>
                  <p className="text-[10px] text-white/55">
                    Single-cable PoE &amp; NVR sync
                  </p>

                  <div className="mt-3 space-y-2">
                    {[
                      { name: "Zone 01 · Entry", status: "Recording" },
                      { name: "Zone 02 · Lobby", status: "Recording" },
                      { name: "Zone 03 · Perimeter", status: "Active" },
                    ].map((zone) => (
                      <div
                        key={zone.name}
                        className="flex items-center justify-between rounded-lg bg-white/[0.07] px-2.5 py-1.5 text-[10px]"
                      >
                        <span className="text-white/90">{zone.name}</span>
                        <span className="text-[#08A85B]">{zone.status}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right Device Column (pushed down slightly on sm+ to stagger & crop bottom) */}
              <div className="flex flex-col gap-4 sm:mt-8 sm:-mb-12 sm:gap-5">
                {/* Screen 3: NVR Storage & Playback */}
                <div className="rounded-[26px] border-[4px] border-[#1C1C1E] bg-[#0B0D12] p-4 text-white shadow-[0_18px_40px_rgba(0,0,0,0.16)]">
                  <div className="flex items-center justify-between text-[10px] text-white/60">
                    <span>NVR Storage</span>
                    <HardDrive className="h-3 w-3 text-[#0071E3]" />
                  </div>

                  <p className="mt-2 text-lg font-semibold tracking-tight">
                    24/7 Local NVR
                  </p>
                  <p className="text-[10px] text-white/55">
                    Continuous + event timeline
                  </p>

                  <div className="mt-3 space-y-1.5">
                    <div className="flex items-center justify-between rounded-full bg-[#0071E3]/25 px-2.5 py-1 text-[10px] text-[#7CC4FA]">
                      <span>Continuous Feed</span>
                      <span>HD / 4K</span>
                    </div>
                    <div className="flex items-center justify-between rounded-full bg-white/[0.08] px-2.5 py-1 text-[10px] text-white/75">
                      <span>Motion Clips</span>
                      <span>Indexed</span>
                    </div>
                  </div>
                </div>

                {/* Screen 4: Smart Motion & Mobile Alerts */}
                <div className="rounded-[26px] border-[4px] border-[#1C1C1E] bg-[#0B0D12] p-4 text-white shadow-[0_18px_40px_rgba(0,0,0,0.16)]">
                  <div className="flex items-center justify-between text-[10px] text-white/60">
                    <span>Mobile App</span>
                    <Bell className="h-3 w-3 text-[#0EA5E9]" />
                  </div>

                  <p className="mt-2 text-sm font-semibold">
                    Instant Motion Alerts
                  </p>
                  <p className="mt-0.5 text-[10px] leading-relaxed text-white/55">
                    Remote live view and playback on iOS &amp; Android.
                  </p>

                  <div className="relative mt-3 aspect-[16/9] overflow-hidden rounded-xl bg-[#161922]">
                    <Image
                      src="/images/products/cctv-camera.webp"
                      alt="4K PoE Turret CCTV Camera Hardware"
                      fill
                      sizes="240px"
                      loading="lazy"
                      className="object-contain p-2"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Networking Solutions Card (Clean companion block) */}
        <div className="mt-8 overflow-hidden rounded-[28px] bg-[#F5F5F7] p-8 sm:p-10 lg:p-12">
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#0071E3]">
                <Wifi className="h-4 w-4" />
                <span>Networking Solutions</span>
              </div>
              <h3 className="mt-2.5 text-2xl font-semibold tracking-tight text-[#0A0A0C] sm:text-3xl">
                Routers, Switches &amp; Wi-Fi Systems
              </h3>
              <p className="mt-2.5 max-w-[46ch] text-sm leading-relaxed text-[#6E6E73] sm:text-base">
                Multi-gigabit routers, PoE switches, seamless mesh Wi-Fi
                coverage, and structured rack cabling built for zero dead zones.
              </p>
              <button
                type="button"
                onClick={() => onOpenQuoteModal("Networking & Wi-Fi Setup")}
                className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#0071E3] transition-opacity hover:opacity-75"
              >
                <span>Plan Your Network</span>
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </div>

            <div className="lg:col-span-6">
              <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl bg-white shadow-[0px_0px_0px_1px_rgba(0,0,0,0.04)]">
                <Image
                  src="/images/categories/networking.webp"
                  alt="Enterprise routers, switches, and structured networking hardware"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  loading="lazy"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
