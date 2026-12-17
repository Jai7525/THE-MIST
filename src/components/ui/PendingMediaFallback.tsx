import React from "react";

interface PendingMediaFallbackProps {
  filename: string;
  aspectRatioClass?: string;
  tone?: "stone" | "obsidian";
  label?: string;
}

/**
 * Renders a branded, aspect-ratio-preserving fallback surface for pending
 * Sanity/Higgsfield media slots per ASSET_MANIFEST.md Section 4.
 */
export function PendingMediaFallback({
  filename,
  aspectRatioClass = "aspect-[3/4]",
  tone = "stone",
  label,
}: PendingMediaFallbackProps) {
  const surfaceClass =
    tone === "obsidian"
      ? "bg-obsidian text-porcelain/70 border-stone/20"
      : "bg-stone/40 text-obsidian/70 border-stone";

  return (
    <div
      className={`relative w-full overflow-hidden border ${aspectRatioClass} ${surfaceClass} flex flex-col items-center justify-center p-6 text-center`}
      role="img"
      aria-label={label ?? `Pending media asset: ${filename}`}
    >
      <span className="font-serif text-lg tracking-wide uppercase">
        THE MIST
      </span>
      {process.env.NODE_ENV !== "production" && (
        <span className="mt-2 font-sans text-[11px] tracking-[0.15em] uppercase opacity-75">
          [PENDING: {filename}]
        </span>
      )}
    </div>
  );
}
