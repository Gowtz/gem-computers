"use client";

import React from "react";
import Image from "next/image";
import {
  AlertCircle,
  ArrowUpRight,
  BatteryCharging,
  CheckCircle2,
  Cpu,
  HardDrive,
  Search,
  Thermometer,
  Wrench,
} from "lucide-react";

interface RepairPromoSectionProps {
  onOpenQuoteModal: (subject?: string) => void;
}

export function RepairPromoSection({
  onOpenQuoteModal,
}: RepairPromoSectionProps) {
  return (
    <section id="repairs" className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-[1160px] px-6 sm:px-10">
        {/* Top Editorial Header */}
        <div className="max-w-2xl">
          <h2 className="text-4xl font-semibold tracking-[-0.035em] text-[#0A0A0C] sm:text-5xl lg:text-[56px] lg:leading-[1.06]">
            Know what&apos;s happening
            <br />
            inside your machine. Right now.
          </h2>
          <p className="mt-5 text-base leading-relaxed text-[#6E6E73] sm:text-lg">
            Component-level diagnostics, genuine part replacements, and thermal
            servicing for laptops, desktops, and workstations.
          </p>
        </div>

        {/* Flighty 1-over-2 Bento Grid */}
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {/* Top Full-Width Dark Card */}
          <div className="relative overflow-hidden rounded-[28px] bg-gradient-to-br from-[#07111E] via-[#0B1728] to-[#080B12] px-7 pt-9 text-white shadow-[0_20px_56px_rgba(0,0,0,0.14)] sm:px-12 sm:pt-12 md:col-span-2 lg:px-14">
            <div className="grid items-stretch gap-10 lg:grid-cols-12">
              {/* Left Copy */}
              <div className="flex flex-col justify-between pb-4 lg:col-span-5 lg:pb-12">
                <h3 className="text-2xl font-semibold tracking-[-0.025em] text-white sm:text-3xl lg:text-[32px] lg:leading-[1.15]">
                  Board-Level Hardware
                  <br />
                  Diagnostics
                </h3>

                <div className="mt-8 lg:mt-20">
                  <p className="max-w-[36ch] text-sm leading-relaxed text-white/70">
                    Every device goes through power-rail, thermal, and storage
                    inspection so you know exactly what needs attention before
                    any repair begins.
                  </p>
                  <button
                    type="button"
                    onClick={() =>
                      onOpenQuoteModal("Repair & Diagnostics Service")
                    }
                    className="mt-5 inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-xs font-semibold text-[#0A0A0C] transition-colors hover:bg-[#F5F5F7]"
                  >
                    <span>Book a Diagnostic</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              {/* Right Cropped Mobile Bench UI */}
              <div className="flex justify-center lg:col-span-7 lg:justify-end">
                <div className="w-full max-w-[380px] rounded-t-[32px] border-[5px] border-b-0 border-[#1E2430] bg-white p-5 text-[#0A0A0C] shadow-[0_-8px_40px_rgba(0,113,227,0.22)]">
                  <div className="flex items-center justify-between">
                    <span className="text-base font-semibold">Diagnostics</span>
                    <Wrench className="h-4 w-4 text-[#0071E3]" />
                  </div>

                  <div className="mt-3 flex items-center gap-2 rounded-xl bg-[#F5F5F7] px-3 py-2 text-xs text-[#6E6E73]">
                    <Search className="h-3.5 w-3.5" />
                    <span>Laptop · Desktop · Workstation</span>
                  </div>

                  <div className="mt-3 flex gap-1.5 text-[11px] font-medium">
                    <span className="rounded-full bg-[#0A0A0C] px-3 py-1 text-white">
                      All Checks
                    </span>
                    <span className="rounded-full bg-[#F5F5F7] px-3 py-1 text-[#6E6E73]">
                      Power
                    </span>
                    <span className="rounded-full bg-[#F5F5F7] px-3 py-1 text-[#6E6E73]">
                      Thermal
                    </span>
                  </div>

                  <div className="mt-4 space-y-2.5 border-t border-black/[0.06] pt-3.5">
                    {[
                      {
                        label: "Motherboard & Power Rail",
                        sub: "Voltage & short-circuit check",
                        status: "Active",
                        color: "bg-[#08A85B]",
                      },
                      {
                        label: "NVMe SSD & Memory",
                        sub: "Read/write & sector health",
                        status: "Verified",
                        color: "bg-[#0071E3]",
                      },
                      {
                        label: "Cooling & Fan Curve",
                        sub: "Sustained thermal load check",
                        status: "Tuned",
                        color: "bg-[#0EA5E9]",
                      },
                    ].map((row) => (
                      <div
                        key={row.label}
                        className="flex items-center justify-between rounded-xl bg-[#F5F5F7] px-3.5 py-2.5"
                      >
                        <div className="flex items-center gap-2.5">
                          <span
                            className={`h-2 w-2 rounded-full ${row.color}`}
                          />
                          <div>
                            <p className="text-xs font-semibold text-[#0A0A0C]">
                              {row.label}
                            </p>
                            <p className="text-[10px] text-[#6E6E73]">
                              {row.sub}
                            </p>
                          </div>
                        </div>
                        <span className="text-[10px] font-semibold text-[#0A0A0C]">
                          {row.status}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom-Left Light Card: Pinpoint Issues */}
          <div className="flex flex-col justify-between overflow-hidden rounded-[28px] bg-[#F5F5F7] px-7 pt-8 sm:px-9 sm:pt-10">
            <div>
              <h3 className="text-2xl font-semibold tracking-[-0.025em] text-[#0A0A0C] sm:text-[28px] sm:leading-[1.15]">
                Pinpoint What&apos;s
                <br />
                Slowing You Down
              </h3>
              <p className="mt-3 max-w-[38ch] text-sm leading-relaxed text-[#6E6E73]">
                From thermal throttling and failing drives to hinge, battery,
                and display faults—we isolate the root cause cleanly.
              </p>
            </div>

            <div className="mt-8 rounded-t-[24px] bg-white p-5 shadow-[0px_0px_0px_1px_rgba(0,0,0,0.04),0px_-8px_24px_rgba(0,0,0,0.04)]">
              <div className="flex items-center justify-between border-b border-black/[0.06] pb-3">
                <span className="text-xs font-semibold text-[#0A0A0C]">
                  Common Faults Serviced
                </span>
                <span className="text-[11px] font-medium text-[#08A85B]">
                  Bench Tested
                </span>
              </div>

              <div className="mt-3.5 space-y-3">
                <div className="flex items-start gap-3">
                  <Thermometer className="mt-0.5 h-4 w-4 shrink-0 text-[#EF4444]" />
                  <div>
                    <p className="text-xs font-semibold text-[#0A0A0C]">
                      Overheating &amp; Fan Noise
                    </p>
                    <p className="text-[11px] text-[#6E6E73]">
                      Deep heatsink cleaning &amp; fresh thermal repasting.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <BatteryCharging className="mt-0.5 h-4 w-4 shrink-0 text-[#F59E0B]" />
                  <div>
                    <p className="text-xs font-semibold text-[#0A0A0C]">
                      Battery, Charging &amp; Hinge Wear
                    </p>
                    <p className="text-[11px] text-[#6E6E73]">
                      Screen, hinge, keyboard &amp; battery replacement.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#0071E3]" />
                  <div>
                    <p className="text-xs font-semibold text-[#0A0A0C]">
                      No-Power &amp; Board Issues
                    </p>
                    <p className="text-[11px] text-[#6E6E73]">
                      Motherboard diagnostics &amp; power-rail troubleshooting.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom-Right Light Card: Performance & Thermal Upgrades */}
          <div className="flex flex-col justify-between overflow-hidden rounded-[28px] bg-[#F5F5F7] px-7 pt-8 pb-8 sm:px-9 sm:pt-10">
            <div>
              <h3 className="text-2xl font-semibold tracking-[-0.025em] text-[#0A0A0C] sm:text-[28px] sm:leading-[1.15]">
                Performance &amp;
                <br />
                Storage Upgrades
              </h3>
              <p className="mt-3 max-w-[38ch] text-sm leading-relaxed text-[#6E6E73]">
                Give your existing laptop or desktop a measurable speed boost
                with NVMe SSDs and high-speed memory.
              </p>
            </div>

            <div className="mt-7 space-y-4">
              <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl bg-white shadow-[0px_0px_0px_1px_rgba(0,0,0,0.04)]">
                <Image
                  src="/images/banners/repair-promo.webp"
                  alt="Precision laptop and desktop hardware repair and upgrade bench"
                  fill
                  sizes="(max-width: 768px) 100vw, 45vw"
                  loading="lazy"
                  className="object-cover"
                />
              </div>

              <div className="flex flex-wrap gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-[11px] font-semibold text-[#0A0A0C] shadow-[0px_0px_0px_1px_rgba(0,0,0,0.04)]">
                  <HardDrive className="h-3.5 w-3.5 text-[#0071E3]" />
                  NVMe SSD
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-[11px] font-semibold text-[#0A0A0C] shadow-[0px_0px_0px_1px_rgba(0,0,0,0.04)]">
                  <Cpu className="h-3.5 w-3.5 text-[#0071E3]" />
                  RAM Expansion
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-[11px] font-semibold text-[#0A0A0C] shadow-[0px_0px_0px_1px_rgba(0,0,0,0.04)]">
                  <CheckCircle2 className="h-3.5 w-3.5 text-[#08A85B]" />
                  Post-Repair QA
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
