"use client";

import React from "react";

interface BrandLogoProps {
  size?: "sm" | "md";
  showWordmark?: boolean;
  tone?: "dark" | "light";
}

/**
 * Faithful vector mark of the Gem Computers emblem:
 * C-shaped gradient arc surrounding a faceted diamond with circuit traces.
 */
export function BrandLogo({
  size = "md",
  showWordmark = true,
  tone = "dark",
}: BrandLogoProps) {
  const iconSize = size === "sm" ? 32 : 38;
  const uid = React.useId().replace(/:/g, "");

  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      <svg
        width={iconSize}
        height={iconSize}
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <defs>
          <linearGradient
            id={`gem-arc-${uid}`}
            x1="15"
            y1="15"
            x2="82"
            y2="88"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#2D74DA" />
            <stop offset="32%" stopColor="#27D0D8" />
            <stop offset="68%" stopColor="#26A66B" />
            <stop offset="100%" stopColor="#5CCB5F" />
          </linearGradient>
          <linearGradient
            id={`gem-fill-${uid}`}
            x1="22"
            y1="26"
            x2="82"
            y2="78"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#2C73D2" />
            <stop offset="45%" stopColor="#2CC9B8" />
            <stop offset="78%" stopColor="#65D18E" />
            <stop offset="100%" stopColor="#E6EEF2" />
          </linearGradient>
        </defs>

        {/* Outer C-Arc */}
        <path
          d="M77.5 28.5C70.6 19.8 59.9 14.2 47.9 14.2C27.2 14.2 10.5 30.9 10.5 51.6C10.5 72.3 27.2 89 47.9 89C60.6 89 71.8 82.7 78.6 73.1"
          stroke={`url(#gem-arc-${uid})`}
          strokeWidth="8.5"
          strokeLinecap="butt"
        />

        {/* Diamond Silhouette */}
        <polygon
          points="36,28 67,28 81,43 51.5,80 22,43"
          fill={`url(#gem-fill-${uid})`}
          stroke={tone === "light" ? "#FFFFFF" : "#182026"}
          strokeWidth="1.8"
          strokeLinejoin="round"
        />

        {/* Diamond Facet Lines */}
        <path
          d="M22 43H81M36 28L39 43L51.5 80M67 28L64 43L51.5 80M36 28L51.5 43L67 28"
          stroke={tone === "light" ? "#FFFFFF" : "#182026"}
          strokeWidth="1.6"
          strokeLinejoin="round"
        />

        {/* Circuit Traces & Nodes inside Diamond */}
        <g
          stroke={tone === "light" ? "#FFFFFF" : "#141A1F"}
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M51.5 43V69" />
          <path d="M45 47V57L49 61" />
          <path d="M58 47V56L54 60" />
          <path d="M33 43L37 37" />
          <path d="M70 43L67 36" />
          <circle
            cx="51.5"
            cy="69"
            r="1.9"
            fill={tone === "light" ? "#FFFFFF" : "#141A1F"}
          />
          <circle
            cx="45"
            cy="47"
            r="1.7"
            fill={tone === "light" ? "#FFFFFF" : "#141A1F"}
          />
          <circle
            cx="58"
            cy="47"
            r="1.7"
            fill={tone === "light" ? "#FFFFFF" : "#141A1F"}
          />
          <circle
            cx="37"
            cy="37"
            r="1.7"
            fill={tone === "light" ? "#FFFFFF" : "#141A1F"}
          />
          <circle
            cx="67"
            cy="36"
            r="1.7"
            fill={tone === "light" ? "#FFFFFF" : "#141A1F"}
          />
        </g>
      </svg>

      {showWordmark && (
        <span className="flex items-baseline gap-1 text-[16px] font-bold tracking-[0.04em] uppercase sm:text-[17px]">
          <span className="text-[#2D74DA]">GEM</span>
          <span
            className={
              tone === "light" ? "text-white" : "text-[#161B20]"
            }
          >
            COMPUTERS
          </span>
        </span>
      )}
    </span>
  );
}
