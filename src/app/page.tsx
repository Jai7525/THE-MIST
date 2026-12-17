import React from "react";
import { safeSanityFetch } from "@/sanity/lib/client";
import { HOMEPAGE_QUERY, type HomepageData } from "@/sanity/lib/queries";
import { HOMEPAGE_FALLBACK_DATA } from "@/lib/homepage-fallback";
import { ShowroomHomeClient } from "@/components/sections/ShowroomHomeClient";

export default async function HomePage() {
  const cmsData = await safeSanityFetch<HomepageData>(
    HOMEPAGE_QUERY,
    {},
    HOMEPAGE_FALLBACK_DATA
  );

  const heroSection = cmsData.heroSection ?? HOMEPAGE_FALLBACK_DATA.heroSection;
  const runwayLooks = cmsData.runwayLooks?.length
    ? cmsData.runwayLooks
    : HOMEPAGE_FALLBACK_DATA.runwayLooks;

  return (
    <main className="min-h-screen bg-porcelain text-obsidian">
      <ShowroomHomeClient
        heroSection={heroSection}
        runwayLooks={runwayLooks}
      />
    </main>
  );
}
