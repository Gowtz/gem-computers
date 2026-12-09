"use client";

import React from "react";
import { ArrowUpRight, MapPin } from "lucide-react";
import { BUSINESS_INFO } from "@/data/storefront";

export function StoreMapSection() {
  return (
    <section
      id="location"
      className="px-4 pt-2 pb-14 sm:px-6 sm:pb-16 lg:px-10 lg:pb-20"
    >
      <div className="mx-auto max-w-[1380px] overflow-hidden rounded-[24px] border border-[#20252A]/10 bg-[#F5F5F3]">
        <div className="flex flex-col justify-between gap-3 border-b border-[#20252A]/8 bg-white px-6 py-4 sm:flex-row sm:items-center sm:px-8">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#F5F5F3] text-[#4779DB]">
              <MapPin className="h-4 w-4" />
            </span>
            <div>
              <h2 className="text-sm font-semibold text-[#20252A] sm:text-base">
                Visit GEM COMPUTERS
              </h2>
              <p className="text-xs text-[#68747C]">
                {BUSINESS_INFO.address}
              </p>
            </div>
          </div>

          <a
            href={BUSINESS_INFO.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 self-start rounded-full border border-[#20252A]/12 bg-[#F5F5F3] px-4 py-2 text-xs font-semibold text-[#20252A] transition-colors hover:border-[#4779DB] hover:bg-white hover:text-[#4779DB] sm:self-auto"
          >
            <span>Open in Google Maps</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>

        <iframe
          src={BUSINESS_INFO.googleMapsEmbedUrl}
          title="GEM COMPUTERS Store Location Map"
          width="100%"
          height="440"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="strict-origin-when-cross-origin"
          className="block h-[340px] w-full sm:h-[420px] lg:h-[460px]"
        />
      </div>
    </section>
  );
}
