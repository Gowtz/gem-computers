"use client";

import React from "react";
import { ArrowUpRight, MapPin } from "lucide-react";
import { BUSINESS_INFO } from "@/data/storefront";

export function StoreMapSection() {
  return (
    <section id="location" className="bg-white pt-6 pb-20 sm:pb-28">
      <div className="mx-auto max-w-[1160px] px-6 sm:px-10">
        <div className="overflow-hidden rounded-[28px] bg-[#F5F5F7] shadow-[0px_0px_0px_1px_rgba(0,0,0,0.04)]">
          <div className="flex flex-col justify-between gap-4 border-b border-black/[0.06] bg-white px-6 py-5 sm:flex-row sm:items-center sm:px-8">
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#F5F5F7] text-[#0071E3]">
                <MapPin className="h-4 w-4" />
              </span>
              <div>
                <h2 className="text-sm font-semibold text-[#0A0A0C] sm:text-base">
                  Visit GEM COMPUTERS
                </h2>
                <p className="text-xs text-[#6E6E73]">
                  {BUSINESS_INFO.address}
                </p>
              </div>
            </div>

            <a
              href={BUSINESS_INFO.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 self-start rounded-full bg-[#F5F5F7] px-4 py-2 text-xs font-semibold text-[#0A0A0C] transition-colors hover:bg-[#ECECEF] sm:self-auto"
            >
              <span>Open in Google Maps</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>

          <iframe
            src={BUSINESS_INFO.googleMapsEmbedUrl}
            title="GEM COMPUTERS Store Location Map"
            width="100%"
            height="420"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="strict-origin-when-cross-origin"
            className="block h-[320px] w-full sm:h-[400px] lg:h-[440px]"
          />
        </div>
      </div>
    </section>
  );
}
