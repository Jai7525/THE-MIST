"use client";

import React from "react";
import Image from "next/image";
import { urlFor } from "@/sanity/lib/image";
import { LOCAL_CAMPAIGN_MEDIA_MAP } from "@/lib/local-media-map";
import { PendingMediaFallback } from "./PendingMediaFallback";

export interface SanityImageAsset {
  _type?: "image";
  asset?: {
    _ref?: string;
    _type?: "reference";
  };
  alt?: string;
  hotspot?: {
    x?: number;
    y?: number;
  };
}

interface SanityMediaProps {
  image?: SanityImageAsset | null;
  fallbackFilename: string;
  alt: string;
  aspectRatioClass?: string;
  sizes?: string;
  priority?: boolean;
  tone?: "stone" | "obsidian";
  className?: string;
  width?: number;
  height?: number;
  focalPoint?: string;
}

/**
 * Renders a Sanity-hosted image via @sanity/image-url when available,
 * or falls back to PendingMediaFallback per ASSET_MANIFEST.md Section 4.
 */
export function SanityMedia({
  image,
  fallbackFilename,
  alt,
  aspectRatioClass = "aspect-[3/4]",
  sizes = "(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw",
  priority = false,
  tone = "stone",
  className = "",
  width = 1200,
  height = 1600,
  focalPoint,
}: SanityMediaProps) {
  const builder = urlFor(image);
  const sanityUrl = builder
    ? builder.width(width).height(height).fit("crop").quality(85).url()
    : null;
  const imageUrl = sanityUrl ?? LOCAL_CAMPAIGN_MEDIA_MAP[fallbackFilename] ?? null;

  if (!imageUrl) {
    return (
      <PendingMediaFallback
        filename={fallbackFilename}
        aspectRatioClass={aspectRatioClass}
        tone={tone}
        label={alt}
      />
    );
  }

  const objectPosition =
    image?.hotspot?.x !== undefined && image?.hotspot?.y !== undefined
      ? `${Math.round(image.hotspot.x * 100)}% ${Math.round(image.hotspot.y * 100)}%`
      : focalPoint ?? "center center";

  return (
    <div className={`relative w-full overflow-hidden ${aspectRatioClass} ${className}`}>
      <Image
        src={imageUrl}
        alt={image?.alt || alt}
        fill
        sizes={sizes}
        priority={priority}
        className="object-cover"
        style={{ objectPosition }}
      />
    </div>
  );
}
