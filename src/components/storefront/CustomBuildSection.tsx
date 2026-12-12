"use client";

import React from "react";
import Image from "next/image";
import { ArrowUpRight, CheckCircle2, Cpu, Fan, HardDrive, Zap } from "lucide-react";

interface CustomBuildSectionProps {
  onOpenQuoteModal: (subject?: string) => void;
}

export function CustomBuildSection({
  onOpenQuoteModal,
}: CustomBuildSectionProps) {
  return (
    <section
      id="custom-builds"
      className="bg-[#06070A] py-20 text-white sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1160px] px-6 sm:px-10">
        {/* Top Editorial Header */}
        <div className="max-w-2xl">
          <h2 className="text-4xl font-semibold tracking-[-0.035em] text-white sm:text-5xl lg:text-[56px] lg:leading-[1.06]">
            Everything you&apos;ve ever wanted
            <br />
            in a custom PC—and more.
          </h2>
          <p className="mt-5 text-base leading-relaxed text-white/65 sm:text-lg">
            From component selection and clean cable routing to thermal tuning
            and sustained load testing, every build is engineered around your
            exact gaming or studio workload.
          </p>
        </div>

        {/* Flighty Dark Bento Grid */}
        <div className="mt-12 grid gap-5 lg:grid-cols-2">
          {/* Card 1: Full-Width Top Hero Bento */}
          <div className="relative overflow-hidden rounded-[28px] border border-white/10 bg-gradient-to-br from-[#12151C] via-[#0B0D12] to-[#08090D] p-7 sm:p-10 lg:col-span-2 lg:p-12">
            <div className="grid items-center gap-8 lg:grid-cols-12">
              <div className="flex flex-col justify-between lg:col-span-5">
                <h3 className="text-2xl font-semibold tracking-[-0.025em] text-white sm:text-3xl lg:text-[34px] lg:leading-[1.12]">
                  Built around your
                  <br />
                  exact performance.
                </h3>

                <div className="mt-8 lg:mt-16">
                  <p className="max-w-[38ch] text-sm leading-relaxed text-white/65">
                    Every custom tower is assembled to order with matched
                    components, clean airflow paths, and zero bloatware.
                  </p>
                  <button
                    type="button"
                    onClick={() => onOpenQuoteModal("Custom PC Build Request")}
                    className="mt-5 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-xs font-semibold text-[#0A0A0C] transition-colors hover:bg-[#F5F5F7] sm:text-sm"
                  >
                    <span>Request a Custom Build</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* Right Custom PC Visual + Glowing Callout */}
              <div className="relative lg:col-span-7">
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-white/10 bg-[#07080B]">
                  <Image
                    src="/images/categories/custom-pc.webp"
                    alt="Custom-built matte-black and brushed aluminum workstation PC tower"
                    fill
                    sizes="(max-width: 1024px) 100vw, 58vw"
                    loading="lazy"
                    className="object-cover"
                  />
                </div>

                {/* Overlapping Flighty-Style Glowing Status Callout */}
                <div className="mt-4 rounded-2xl border border-[#3B82F6]/40 bg-[#0D111A]/95 px-4 py-3 shadow-[0_0_32px_rgba(59,130,246,0.22)] backdrop-blur-md sm:absolute sm:right-4 sm:bottom-4 sm:mt-0 sm:max-w-xs">
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#60A5FA]">
                    <Cpu className="h-3.5 w-3.5" />
                    <span>Custom Build · Stress-Tested</span>
                  </div>
                  <p className="mt-0.5 text-[11px] text-white/70">
                    Thermal &amp; acoustic curve verified before handover.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Card 2: Processor & Graphics (Cool Slate/Blue Glow) */}
          <div className="relative flex flex-col justify-between overflow-hidden rounded-[28px] border border-white/10 bg-gradient-to-b from-[#101622] to-[#090B10] p-7 sm:p-9">
            <p className="text-sm leading-relaxed text-white/65 sm:text-[15px]">
              <strong className="font-semibold text-white">
                Processor &amp; Graphics.
              </strong>{" "}
              Configurable multi-core CPUs paired with discrete workstation or
              gaming GPUs for 3D rendering, AI workflows, and high-refresh play.
            </p>

            <div className="relative mt-8 aspect-[16/10] w-full overflow-hidden rounded-2xl border border-white/10 bg-[#07080B]">
              <Image
                src="/images/products/gaming-gpu.webp"
                alt="Discrete GeForce RTX graphics hardware"
                fill
                sizes="(max-width: 1024px) 100vw, 45vw"
                loading="lazy"
                className="object-cover"
              />
              <div className="absolute bottom-3 left-3 inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#090B10]/90 px-3 py-1.5 text-[11px] font-medium text-white backdrop-blur-xs">
                <Zap className="h-3 w-3 text-[#60A5FA]" />
                <span>Gaming &amp; Workstation Tiers</span>
              </div>
            </div>
          </div>

          {/* Card 3: Memory & NVMe Storage (Deep Indigo/Violet Glow) */}
          <div className="relative flex flex-col justify-between overflow-hidden rounded-[28px] border border-white/10 bg-gradient-to-b from-[#171A38] via-[#101224] to-[#090A10] p-7 sm:p-9">
            <p className="text-sm leading-relaxed text-white/65 sm:text-[15px]">
              <strong className="font-semibold text-white">
                Memory &amp; NVMe Storage.
              </strong>{" "}
              High-speed dual-channel DDR5 and Gen4/Gen5 NVMe drives for instant
              boot times, large project loads, and zero bottlenecks.
            </p>

            <div className="mt-8 rounded-2xl border border-white/10 bg-[#0A0C14]/90 p-5">
              <div className="flex items-center justify-between text-xs text-white/60">
                <span>Architecture</span>
                <HardDrive className="h-4 w-4 text-[#818CF8]" />
              </div>

              <div className="mt-4 space-y-3">
                <div className="rounded-xl bg-white/[0.06] p-3">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-white">
                      Dual-Channel DDR5
                    </span>
                    <span className="text-[#818CF8]">Configurable</span>
                  </div>
                  <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                    <div className="h-full w-4/5 rounded-full bg-[#818CF8]" />
                  </div>
                </div>

                <div className="rounded-xl bg-white/[0.06] p-3">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-white">
                      Gen4 / Gen5 NVMe SSD
                    </span>
                    <span className="text-[#38BDF8]">Expandable</span>
                  </div>
                  <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                    <div className="h-full w-full rounded-full bg-[#38BDF8]" />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Card 4: Thermal & Acoustic Tuning (Warm Amber Glow) */}
          <div className="relative flex flex-col justify-between overflow-hidden rounded-[28px] border border-white/10 bg-gradient-to-b from-[#3A1E0C] via-[#1B100A] to-[#090A0D] p-7 sm:p-9">
            <p className="text-sm leading-relaxed text-white/70 sm:text-[15px]">
              <strong className="font-semibold text-white">
                Thermal &amp; Acoustic Tuning.
              </strong>{" "}
              Airflow-balanced chassis layouts and custom fan curves keep
              temperatures controlled under sustained workloads without loud fan
              noise.
            </p>

            <div className="mt-8 rounded-2xl border border-white/10 bg-[#0B0908]/90 p-5">
              <div className="flex items-center justify-between text-xs text-white/60">
                <span>Cooling Profile</span>
                <Fan className="h-4 w-4 text-[#FB923C]" />
              </div>

              <div className="mt-4 grid grid-cols-2 gap-3">
                <div className="rounded-xl bg-white/[0.06] p-3.5">
                  <p className="text-[11px] text-white/55">Idle Acoustics</p>
                  <p className="mt-1 text-base font-semibold text-white">
                    Whisper Quiet
                  </p>
                </div>
                <div className="rounded-xl bg-white/[0.06] p-3.5">
                  <p className="text-[11px] text-white/55">Airflow Path</p>
                  <p className="mt-1 text-base font-semibold text-[#FB923C]">
                    Intake → Exhaust
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Card 5: Clean Routing & QA (Deep Emerald Glow) */}
          <div className="relative flex flex-col justify-between overflow-hidden rounded-[28px] border border-white/10 bg-gradient-to-b from-[#0C261D] via-[#091512] to-[#080A0C] p-7 sm:p-9">
            <p className="text-sm leading-relaxed text-white/70 sm:text-[15px]">
              <strong className="font-semibold text-white">
                Clean Cable Routing &amp; QA.
              </strong>{" "}
              Every build is neatly routed behind the motherboard tray, BIOS
              updated, and stress-tested before you pick it up.
            </p>

            <div className="mt-8 rounded-2xl border border-white/10 bg-[#080D0B]/90 p-5">
              <div className="space-y-2.5">
                {[
                  "Clean concealed PSU & fan cable routing",
                  "Latest BIOS & chipset driver configuration",
                  "Sustained CPU & GPU stability verification",
                ].map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-2.5 rounded-xl bg-white/[0.05] px-3.5 py-2.5 text-xs text-white/90"
                  >
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#34D399]" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
