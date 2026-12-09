"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import { ArrowRight, MessageSquare } from "lucide-react";
import { ensureGsapRegistered, gsap } from "@/lib/gsap";
import { useReducedMotion } from "@/hooks/useReducedMotion";

interface HeroSectionProps {
  onOpenQuoteModal: (subject?: string) => void;
}

export function HeroSection({ onOpenQuoteModal }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const bgGlowRef = useRef<HTMLDivElement>(null);
  const copyWrapRef = useRef<HTMLDivElement>(null);
  const visualWrapRef = useRef<HTMLDivElement>(null);
  const pcTiltRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number | null>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    ensureGsapRegistered();
    if (reducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      if (bgGlowRef.current) {
        gsap.fromTo(
          bgGlowRef.current,
          { opacity: 0 },
          { opacity: 1, duration: 1.0, ease: "power2.out" }
        );
      }

      gsap.from(".hero-reveal", {
        y: 24,
        opacity: 0,
        duration: 0.75,
        stagger: 0.08,
        ease: "power3.out",
        clearProps: "transform",
      });

      if (visualWrapRef.current) {
        gsap.fromTo(
          visualWrapRef.current,
          { y: 32, opacity: 0, scale: 0.96 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.9,
            delay: 0.12,
            ease: "power3.out",
          }
        );
      }

      const scrollTimeline = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 1,
        },
      });

      if (visualWrapRef.current) {
        scrollTimeline.to(
          visualWrapRef.current,
          {
            y: -32,
            scale: 0.95,
            ease: "none",
          },
          0
        );
      }

      if (copyWrapRef.current) {
        scrollTimeline.to(
          copyWrapRef.current,
          {
            y: -22,
            opacity: 0.85,
            ease: "none",
          },
          0
        );
      }

      if (bgGlowRef.current) {
        scrollTimeline.to(
          bgGlowRef.current,
          {
            y: -20,
            scale: 1.06,
            opacity: 0.75,
            ease: "none",
          },
          0
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reducedMotion || e.pointerType !== "mouse" || !pcTiltRef.current) {
      return;
    }
    const rect = e.currentTarget.getBoundingClientRect();
    const normX = (e.clientX - rect.left) / rect.width - 0.5;
    const normY = (e.clientY - rect.top) / rect.height - 0.5;
    const rotateY = normX * 6;
    const rotateX = -normY * 4;

    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => {
      if (pcTiltRef.current) {
        pcTiltRef.current.style.transform = `rotateX(${rotateX.toFixed(
          2
        )}deg) rotateY(${rotateY.toFixed(2)}deg) scale(1.02)`;
      }
    });
  };

  const handlePointerLeave = () => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    if (pcTiltRef.current) {
      pcTiltRef.current.style.transform = "rotateX(0deg) rotateY(0deg) scale(1)";
    }
  };

  return (
    <section
      id="hero"
      ref={sectionRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative flex min-h-[560px] w-full items-center overflow-hidden bg-[#0B0C0E] py-12 sm:min-h-[620px] sm:py-16 lg:min-h-[680px] lg:py-20"
    >
      {/* Subtle Studio Radial Lighting Behind PC */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
      >
        <div
          ref={bgGlowRef}
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 55% 60% at 72% 50%, rgba(45,116,218,0.18) 0%, rgba(39,208,216,0.06) 38%, rgba(16,17,18,0.4) 68%, #0B0C0E 100%)",
          }}
        />
        <div
          className="absolute inset-0 opacity-[0.025]"
          style={{
            backgroundImage:
              "radial-gradient(rgba(255,255,255,0.9) 1px, transparent 1px)",
            backgroundSize: "24px 24px",
          }}
        />
      </div>

      {/* Full-Width Aligned Content Grid */}
      <div className="relative z-10 mx-auto w-full max-w-[1380px] px-4 sm:px-6 lg:px-10">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Left Copy Column */}
          <div
            ref={copyWrapRef}
            className="flex flex-col items-center text-center lg:col-span-6 lg:items-start lg:text-left"
          >
            <span className="hero-reveal inline-flex items-center gap-2 rounded-full border border-white/[0.12] bg-[#1A1C1F]/85 px-3.5 py-1.5 text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#A5A9AF] backdrop-blur-md sm:text-[11px]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#27D0D8]" />
              GEM COMPUTERS · TECHNOLOGY SOLUTIONS
            </span>

            <h1 className="hero-reveal mt-5 text-4xl font-semibold tracking-[-0.035em] text-white sm:mt-6 sm:text-5xl lg:text-[62px] lg:leading-[1.04]">
              Everything Tech.
              <br />
              <span className="text-[#2D74DA]">Under One Roof.</span>
            </h1>

            <p className="hero-reveal mt-4 max-w-md text-sm leading-relaxed text-[#A5A9AF] sm:mt-5 sm:text-base lg:text-[17px]">
              From laptops and custom PCs to expert repairs, CCTV and networking
              solutions — everything your technology needs, in one place.
            </p>

            <div className="hero-reveal mt-7 flex flex-wrap items-center justify-center gap-3.5 sm:mt-8 lg:justify-start">
              <a
                href="#categories"
                className="group inline-flex items-center gap-2.5 rounded-full bg-[#2D74DA] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_10px_30px_rgba(45,116,218,0.28)] transition-all duration-300 hover:scale-[1.02] hover:bg-[#3A82E8]"
              >
                <span>Explore Our Services</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
              </a>

              <button
                type="button"
                onClick={() => onOpenQuoteModal("Hardware or Service Enquiry")}
                className="inline-flex items-center gap-2 rounded-full border border-white/[0.16] bg-[#1A1C1F]/80 px-6 py-3.5 text-sm font-medium text-white backdrop-blur-md transition-all duration-300 hover:border-white/35 hover:bg-[#22252A]"
              >
                <MessageSquare className="h-4 w-4 text-[#27D0D8]" />
                <span>Contact Us</span>
              </button>
            </div>
          </div>

          {/* Right Transparent PC Tower Visual */}
          <div
            ref={visualWrapRef}
            className="relative flex items-center justify-center lg:col-span-6"
            style={{ perspective: "1400px" }}
          >
            {/* Soft Ambient Studio Halo Behind PC */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 scale-110 rounded-full blur-3xl"
              style={{
                background:
                  "radial-gradient(circle at 52% 48%, rgba(45,116,218,0.22) 0%, rgba(39,208,216,0.08) 40%, transparent 72%)",
              }}
            />

            <div
              ref={pcTiltRef}
              className="relative aspect-square w-full max-w-[440px] sm:max-w-[500px] lg:max-w-[560px]"
              style={{
                transform: "rotateX(0deg) rotateY(0deg) scale(1)",
                transition: "transform 380ms cubic-bezier(0.22, 1, 0.36, 1)",
                willChange: "transform",
              }}
            >
              {/* Soft Mask Fading Base & Lower Edges Into #0B0C0E */}
              <div
                className="relative h-full w-full"
                style={{
                  maskImage:
                    "linear-gradient(to top, transparent 2%, rgba(0,0,0,0.5) 11%, rgba(0,0,0,0.95) 24%, black 38%, black 100%)",
                  WebkitMaskImage:
                    "linear-gradient(to top, transparent 2%, rgba(0,0,0,0.5) 11%, rgba(0,0,0,0.95) 24%, black 38%, black 100%)",
                }}
              >
                <Image
                  src="/images/hero-pc.png"
                  alt="Custom dark tempered-glass gaming and workstation PC tower"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 560px"
                  className="object-contain drop-shadow-[0_32px_65px_rgba(0,0,0,0.9)]"
                />
              </div>

              {/* Subtle Ground Contact Shadow */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-[12%] bottom-[6%] h-10 rounded-full blur-xl"
                style={{
                  background:
                    "radial-gradient(ellipse at center, rgba(0,0,0,0.95) 0%, rgba(11,12,14,0.6) 60%, transparent 85%)",
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
