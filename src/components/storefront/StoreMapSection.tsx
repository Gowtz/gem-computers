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
      <div className="mx-auto max-w-[1380px] overflow-hidden rounded-[24px] border border-[#161B20]/10 bg-[#F6F7F8]">
        <div className="flex flex-col justify-between gap-3 border-b border-[#161B20]/8 bg-white px-6 py-4 sm:flex-row sm:items-center sm:px-8">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#F6F7F8] text-[#2D74DA]">
              <MapPin className="h-4 w-4" />
            </span>
            <div>
              <h2 className="text-sm font-semibold text-[#161B20] sm:text-base">
                Visit GEM COMPUTERS
              </h2>
              <p className="text-xs text-[#5C6773]">
                {BUSINESS_INFO.address}
              </p>
            </div>
          </div>

          <a
            href={BUSINESS_INFO.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 self-start rounded-full border border-[#161B20]/12 bg-[#F6F7F8] px-4 py-2 text-xs font-semibold text-[#161B20] transition-colors hover:border-[#2D74DA] hover:bg-white hover:text-[#2D74DA] sm:self-auto"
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
