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
    <footer className="border-t border-black/[0.06] bg-[#F5F5F7] py-16 sm:py-20">
      <div className="mx-auto max-w-[1160px] px-6 sm:px-10">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand */}
          <div className="lg:col-span-4">
            <BrandLogo size="sm" tone="dark" />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-[#6E6E73]">
              {BUSINESS_INFO.description}
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {BUSINESS_INFO.socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full bg-white px-3.5 py-1.5 text-xs font-medium text-[#0A0A0C] shadow-[0px_0px_0px_1px_rgba(0,0,0,0.05)] transition-colors hover:text-[#0071E3]"
                >
                  {s.label}
                </a>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold text-[#0A0A0C]">Navigation</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#6E6E73]">
              {NAV_ITEMS.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    onClick={() => handleLink(item.filterKey)}
                    className="transition-colors hover:text-[#0A0A0C]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Solutions */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold text-[#0A0A0C]">
              Solutions & Services
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#6E6E73]">
              <li>
                <a
                  href="#products"
                  onClick={() => handleLink("Laptops")}
                  className="transition-colors hover:text-[#0A0A0C]"
                >
                  Laptop Sales & Service
                </a>
              </li>
              <li>
                <a
                  href="#custom-builds"
                  className="transition-colors hover:text-[#0A0A0C]"
                >
                  Custom Gaming & Studio PCs
                </a>
              </li>
              <li>
                <a
                  href="#repairs"
                  className="transition-colors hover:text-[#0A0A0C]"
                >
                  Hardware Repairs & Upgrades
                </a>
              </li>
              <li>
                <a
                  href="#security-networking"
                  className="transition-colors hover:text-[#0A0A0C]"
                >
                  CCTV Cameras & Installation
                </a>
              </li>
              <li>
                <a
                  href="#security-networking"
                  className="transition-colors hover:text-[#0A0A0C]"
                >
                  Routers, Switches & Wi-Fi
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold text-[#0A0A0C]">
              Customer Support
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-[#6E6E73]">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#0071E3]" />
                <a
                  href={BUSINESS_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-[#0A0A0C]"
                >
                  {BUSINESS_INFO.address}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#0071E3]" />
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="transition-colors hover:text-[#0A0A0C]"
                >
                  {BUSINESS_INFO.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <MessageCircle className="h-4 w-4 shrink-0 text-[#08A85B]" />
                <a
                  href={BUSINESS_INFO.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-[#0A0A0C]"
                >
                  WhatsApp Support
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#0071E3]" />
                <a
                  href={`mailto:${BUSINESS_INFO.email}`}
                  className="transition-colors hover:text-[#0A0A0C]"
                >
                  {BUSINESS_INFO.email}
                </a>
              </li>
            </ul>

            <button
              type="button"
              onClick={() => onOpenQuoteModal("General Support")}
              className="mt-5 inline-flex items-center rounded-full bg-[#0A0A0C] px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#222226]"
            >
              Book Consultation
            </button>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-3 border-t border-black/[0.06] pt-6 text-xs text-[#6E6E73] sm:flex-row sm:items-center">
          <p>© 2026 {BUSINESS_INFO.name}. All rights reserved.</p>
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
