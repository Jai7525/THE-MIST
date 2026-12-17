import React from "react";

interface BrandLogoProps {
  size?: "sm" | "md" | "lg";
  showWordmark?: boolean;
  orientation?: "horizontal" | "stacked";
  className?: string;
  wordmarkClassName?: string;
}

const MARK_SIZES = {
  sm: 24,
  md: 32,
  lg: 44,
} as const;

/**
 * Minimal architectural SVG monogram & wordmark lockup for THE MIST.
 */
export function BrandLogo({
  size = "sm",
  showWordmark = true,
  orientation = "horizontal",
  className = "",
  wordmarkClassName = "",
}: BrandLogoProps) {
  const dim = MARK_SIZES[size];
  const isStacked = orientation === "stacked";

  return (
    <span
      className={`inline-flex items-center ${
        isStacked ? "flex-col gap-3 text-center" : "gap-3"
      } ${className}`}
    >
      <svg
        width={dim}
        height={dim}
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0 text-current"
      >
        {/* Architectural outer hairline frame */}
        <rect
          x="2"
          y="2"
          width="32"
          height="32"
          stroke="currentColor"
          strokeWidth="1.2"
        />
        {/* Top bar of T */}
        <path
          d="M9.5 11.5H26.5"
          stroke="currentColor"
          strokeWidth="1.35"
          strokeLinecap="square"
        />
        {/* Central spine of T descending between M pillars */}
        <path
          d="M18 11.5V26"
          stroke="currentColor"
          strokeWidth="1.35"
          strokeLinecap="square"
        />
        {/* Minimalist M architectural chevrons & vertical columns */}
        <path
          d="M10.5 26V16.5L18 22.5L25.5 16.5V26"
          stroke="currentColor"
          strokeWidth="1.25"
          strokeLinecap="square"
          strokeLinejoin="miter"
        />
        {/* Champagne mist horizon accent */}
        <path
          d="M7 28.5H29"
          stroke="#B7A07A"
          strokeWidth="0.9"
          strokeOpacity="0.85"
        />
      </svg>

      {showWordmark && (
        <span
          className={`font-serif font-normal uppercase ${
            size === "lg"
              ? "text-4xl tracking-[0.22em] sm:text-6xl lg:text-7xl"
              : size === "md"
              ? "text-2xl tracking-[0.18em]"
              : "text-xl tracking-[0.16em] sm:text-2xl"
          } ${wordmarkClassName}`}
        >
          THE MIST
        </span>
      )}
    </span>
  );
}
