"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import { ArrowRight, MessageSquare } from "lucide-react";
import { ensureGsapRegistered, gsap } from "@/lib/gsap";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { useLenis } from "@/hooks/useLenis";

interface HeroSectionProps {
  onOpenQuoteModal: (subject?: string) => void;
}

export function HeroSection({ onOpenQuoteModal }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const visualWrapRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const rafRef = useRef<number | null>(null);
  const reducedMotion = useReducedMotion();
  const { scrollTo } = useLenis();

  useEffect(() => {
    ensureGsapRegistered();
    if (reducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from(".hero-stagger", {
        y: 22,
        opacity: 0,
        duration: 0.65,
        stagger: 0.08,
        ease: "power3.out",
        clearProps: "transform",
      });

      if (visualWrapRef.current) {
        gsap.fromTo(
          visualWrapRef.current,
          { y: 16, opacity: 0, scale: 0.98 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.75,
            ease: "power3.out",
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reducedMotion || !imgRef.current) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 10;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 10;
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => {
      if (imgRef.current) {
        imgRef.current.style.transform = `scale(1.03) translate3d(${-x}px, ${-y}px, 0)`;
      }
    });
  };

  const handleMouseLeave = () => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    if (imgRef.current) {
      imgRef.current.style.transform = "scale(1.03) translate3d(0px, 0px, 0)";
    }
  };

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative overflow-hidden px-4 pt-6 pb-10 sm:px-6 sm:pt-8 sm:pb-14 lg:px-10 lg:pt-10 lg:pb-16"
    >
      <div className="mx-auto max-w-[1380px] overflow-hidden rounded-[24px] bg-[#F5F5F3] px-6 py-10 sm:px-10 sm:py-14 lg:rounded-[28px] lg:px-14 lg:py-14">
        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Left Copy */}
          <div className="lg:col-span-6 xl:col-span-5">
            <span className="hero-stagger inline-flex items-center gap-2 rounded-full border border-[#20252A]/10 bg-white px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#68747C]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#4779DB]" />
              Hardware · Builds · Security · Networks
            </span>

            <h1 className="hero-stagger mt-6 text-4xl font-semibold tracking-[-0.03em] text-[#20252A] sm:text-5xl lg:text-[56px] lg:leading-[1.06]">
              Everything Tech.
              <br />
              All in One Place.
            </h1>

            <p className="hero-stagger mt-5 max-w-md text-base leading-relaxed text-[#68747C] sm:text-[17px]">
              From powerful computers and custom PC builds to repairs, CCTV and
              networking solutions.
            </p>

            <div className="hero-stagger mt-8 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={() => scrollTo("#products", -88)}
                className="group inline-flex items-center gap-2.5 rounded-full bg-[#20252A] px-6 py-3.5 text-sm font-medium text-white transition-colors hover:bg-[#4779DB]"
              >
                <span>Explore Our Collection</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </button>

              <button
                type="button"
                onClick={() => onOpenQuoteModal("Hardware or Service Enquiry")}
                className="inline-flex items-center gap-2 rounded-full border border-[#20252A]/15 bg-white px-5 py-3.5 text-sm font-medium text-[#20252A] transition-colors hover:border-[#20252A]/35"
              >
                <MessageSquare className="h-4 w-4 text-[#4779DB]" />
                <span>Request a Quote</span>
              </button>
            </div>
          </div>

          {/* Right Editorial Product Photo */}
          <div className="relative lg:col-span-6 xl:col-span-7">
            <div
              ref={visualWrapRef}
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              className="relative aspect-[4/3] w-full overflow-hidden rounded-[20px] bg-[#EAEAE6] shadow-[0_20px_50px_rgba(32,37,42,0.12)]"
            >
              <Image
                ref={imgRef}
                src="/images/categories/laptops-computers.webp"
                alt="Sleek pro laptop and studio desktop display on minimalist desk"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 58vw"
                style={{
                  transform: "scale(1.03) translate3d(0px, 0px, 0)",
                  transition: "transform 300ms cubic-bezier(0.22, 1, 0.36, 1)",
                  willChange: "transform",
                }}
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
