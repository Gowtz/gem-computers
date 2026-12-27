import type { Metadata } from "next";
import Link from "next/link";
import { BrandLogo } from "@/components/storefront/BrandLogo";

export const metadata: Metadata = {
  title: "404 — Page Not Found",
  robots: {
    index: false,
    follow: false,
  },
};

export default function NotFound() {
  return (
    <main className="relative flex min-h-screen w-full flex-col justify-between overflow-hidden bg-[#0A0A0C] text-white">
      {/* Full-bleed cerulean CRT artwork with "Page Not Found" on screen */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/images/not-found-bg.webp"
        alt="Page not found"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-[64%_55%] select-none"
      />

      {/* Top subtle sky scrim & bottom seamless fade to #0A0A0C */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0A1320]/40 via-transparent to-[#0A0A0C]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[36%] bg-gradient-to-t from-[#0A0A0C] via-[#0A0A0C]/85 to-transparent"
      />

      {/* Top Bar — Emblem Left + Giant Translucent 404 Right */}
      <div className="relative z-10 flex items-start justify-between px-6 pt-6 sm:px-10 sm:pt-8">
        <Link
          href="/"
          aria-label="Gem Computers Home"
          className="opacity-75 transition-opacity hover:opacity-100"
        >
          <BrandLogo size="sm" showWordmark={false} tone="light" />
        </Link>

        {/* Monumental sky-blended 4Ø4 echoing the reference composition */}
        <div
          aria-hidden="true"
          className="select-none font-mono text-[clamp(5.5rem,18vw,13.5rem)] leading-[0.82] font-light tracking-[-0.06em]"
          style={{
            WebkitMaskImage:
              "linear-gradient(to bottom, rgba(0,0,0,0.92) 0%, rgba(0,0,0,0.52) 60%, rgba(0,0,0,0.08) 100%)",
            maskImage:
              "linear-gradient(to bottom, rgba(0,0,0,0.92) 0%, rgba(0,0,0,0.52) 60%, rgba(0,0,0,0.08) 100%)",
          }}
        >
          <span className="inline-flex items-center text-white/75">
            <span>4</span>
            <span className="relative mx-[0.02em] inline-block">
              <span>0</span>
              <span className="pointer-events-none absolute top-[14%] left-1/2 h-[72%] w-[0.045em] -translate-x-1/2 rotate-[28deg] rounded-full bg-white/80" />
            </span>
            <span>4</span>
          </span>
        </div>
      </div>

      {/* Bottom Obsidian Band — Centered Copy + 3-Column Micro-Footer */}
      <footer className="relative z-10 px-6 pb-7 sm:px-10 sm:pb-9">
        <p className="mx-auto max-w-xl text-center font-mono text-[13px] leading-relaxed tracking-[0.02em] text-white/80 sm:text-[14px]">
          We&apos;re sorry. We can&apos;t connect to that page right now.
        </p>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-white/[0.08] pt-5 font-mono text-[11.5px] text-white/50 sm:flex-row sm:text-[12px]">
          <Link
            href="/"
            className="transition-colors hover:text-white"
          >
            gemcomputers.in
          </Link>

          <p className="text-center">
            <Link
              href="/"
              className="font-medium text-white/85 underline decoration-[#0071E3] decoration-2 underline-offset-4 transition-colors hover:text-white"
            >
              Head home
            </Link>{" "}
            <span className="text-white/45">or enjoy the view?</span>
          </p>

          <span className="tracking-[0.04em] text-white/45">
            hardware · repairs · networking
          </span>
        </div>
      </footer>
    </main>
  );
}
