"use client";

import React from "react";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { BUSINESS_INFO, NAV_ITEMS, ProductFilter } from "@/data/storefront";
import { useLenis } from "@/hooks/useLenis";

interface FooterProps {
  onSelectProductFilter: (filter: ProductFilter) => void;
  onOpenQuoteModal: (subject?: string) => void;
}

export function Footer({
  onSelectProductFilter,
  onOpenQuoteModal,
}: FooterProps) {
  const { scrollTo } = useLenis();

  const handleLink = (href: string, filterKey?: string) => {
    if (filterKey) {
      onSelectProductFilter(filterKey as ProductFilter);
    }
    scrollTo(href, -88);
  };

  return (
    <footer className="border-t border-[#20252A]/8 bg-[#F7F7F5] px-6 pt-14 pb-10 sm:px-10 lg:px-14">
      <div className="mx-auto max-w-[1380px]">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#20252A] text-white">
                <span className="h-2.5 w-2.5 rounded-xs bg-[#83BFC1]" />
              </span>
              <span className="text-lg font-semibold tracking-tight text-[#20252A]">
                {BUSINESS_INFO.name}
              </span>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#68747C]">
              {BUSINESS_INFO.description}
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {BUSINESS_INFO.socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border border-[#20252A]/12 bg-white px-3.5 py-1.5 text-xs font-medium text-[#20252A] transition-colors hover:border-[#4779DB] hover:text-[#4779DB]"
                >
                  {s.label}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Navigation */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#20252A]">
              Navigation
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#68747C]">
              {NAV_ITEMS.map((item) => (
                <li key={item.label}>
                  <button
                    type="button"
                    onClick={() => handleLink(item.href, item.filterKey)}
                    className="transition-colors hover:text-[#20252A]"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#20252A]">
              Solutions & Services
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#68747C]">
              <li>
                <button
                  type="button"
                  onClick={() => handleLink("#products", "Laptops")}
                  className="transition-colors hover:text-[#20252A]"
                >
                  Laptop Sales & Service
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleLink("#custom-builds")}
                  className="transition-colors hover:text-[#20252A]"
                >
                  Custom Gaming & Studio PCs
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleLink("#repairs")}
                  className="transition-colors hover:text-[#20252A]"
                >
                  Hardware Repairs & Upgrades
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleLink("#security-networking")}
                  className="transition-colors hover:text-[#20252A]"
                >
                  CCTV Cameras & Installation
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleLink("#security-networking")}
                  className="transition-colors hover:text-[#20252A]"
                >
                  Routers, Switches & Wi-Fi
                </button>
              </li>
            </ul>
          </div>

          {/* Customer Support & Contact */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#20252A]">
              Customer Support
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-[#68747C]">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#4779DB]" />
                <a
                  href={BUSINESS_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-[#20252A]"
                >
                  {BUSINESS_INFO.address}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#4779DB]" />
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="transition-colors hover:text-[#20252A]"
                >
                  {BUSINESS_INFO.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <MessageCircle className="h-4 w-4 shrink-0 text-[#4779DB]" />
                <a
                  href={BUSINESS_INFO.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-[#20252A]"
                >
                  WhatsApp Support
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#4779DB]" />
                <a
                  href={`mailto:${BUSINESS_INFO.email}`}
                  className="transition-colors hover:text-[#20252A]"
                >
                  {BUSINESS_INFO.email}
                </a>
              </li>
            </ul>
            <button
              type="button"
              onClick={() => onOpenQuoteModal("General Support")}
              className="mt-5 inline-flex items-center rounded-full bg-[#20252A] px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-[#4779DB]"
            >
              Book Consultation
            </button>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-[#20252A]/10 pt-6 text-xs text-[#68747C] sm:flex-row sm:items-center">
          <p>
            © 2026 {BUSINESS_INFO.name}. All rights
            reserved.
          </p>
          <div className="flex flex-wrap gap-4">
            {BUSINESS_INFO.hours.map((h) => (
              <span key={h.days}>
                {h.days}: {h.time}
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
