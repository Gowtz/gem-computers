"use client";

import React from "react";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { BUSINESS_INFO, NAV_ITEMS, ProductFilter } from "@/data/storefront";
import { BrandLogo } from "@/components/storefront/BrandLogo";

interface FooterProps {
  onSelectProductFilter: (filter: ProductFilter) => void;
  onOpenQuoteModal: (subject?: string) => void;
}

export function Footer({
  onSelectProductFilter,
  onOpenQuoteModal,
}: FooterProps) {
  const handleLink = (filterKey?: string) => {
    if (filterKey) {
      onSelectProductFilter(filterKey as ProductFilter);
    }
  };

  return (
    <footer className="border-t border-[#161B20]/8 bg-[#F6F7F8] px-6 pt-14 pb-10 sm:px-10 lg:px-14">
      <div className="mx-auto max-w-[1380px]">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <BrandLogo size="md" />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#5C6773]">
              {BUSINESS_INFO.description}
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {BUSINESS_INFO.socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border border-[#161B20]/12 bg-white px-3.5 py-1.5 text-xs font-medium text-[#161B20] transition-colors hover:border-[#2D74DA] hover:text-[#2D74DA]"
                >
                  {s.label}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Navigation */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#161B20]">
              Navigation
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#5C6773]">
              {NAV_ITEMS.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    onClick={() => handleLink(item.filterKey)}
                    className="transition-colors hover:text-[#161B20]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#161B20]">
              Solutions & Services
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#5C6773]">
              <li>
                <a
                  href="#products"
                  onClick={() => handleLink("Laptops")}
                  className="transition-colors hover:text-[#161B20]"
                >
                  Laptop Sales & Service
                </a>
              </li>
              <li>
                <a
                  href="#custom-builds"
                  className="transition-colors hover:text-[#161B20]"
                >
                  Custom Gaming & Studio PCs
                </a>
              </li>
              <li>
                <a
                  href="#repairs"
                  className="transition-colors hover:text-[#161B20]"
                >
                  Hardware Repairs & Upgrades
                </a>
              </li>
              <li>
                <a
                  href="#security-networking"
                  className="transition-colors hover:text-[#161B20]"
                >
                  CCTV Cameras & Installation
                </a>
              </li>
              <li>
                <a
                  href="#security-networking"
                  className="transition-colors hover:text-[#161B20]"
                >
                  Routers, Switches & Wi-Fi
                </a>
              </li>
            </ul>
          </div>

          {/* Customer Support & Contact */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#161B20]">
              Customer Support
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-[#5C6773]">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#2D74DA]" />
                <a
                  href={BUSINESS_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-[#161B20]"
                >
                  {BUSINESS_INFO.address}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#2D74DA]" />
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="transition-colors hover:text-[#161B20]"
                >
                  {BUSINESS_INFO.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <MessageCircle className="h-4 w-4 shrink-0 text-[#2D74DA]" />
                <a
                  href={BUSINESS_INFO.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-[#161B20]"
                >
                  WhatsApp Support
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#2D74DA]" />
                <a
                  href={`mailto:${BUSINESS_INFO.email}`}
                  className="transition-colors hover:text-[#161B20]"
                >
                  {BUSINESS_INFO.email}
                </a>
              </li>
            </ul>
            <button
              type="button"
              onClick={() => onOpenQuoteModal("General Support")}
              className="mt-5 inline-flex items-center rounded-full bg-[#161B20] px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-[#2D74DA]"
            >
              Book Consultation
            </button>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-[#161B20]/10 pt-6 text-xs text-[#5C6773] sm:flex-row sm:items-center">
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
