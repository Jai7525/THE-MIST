import { createClient } from "next-sanity";

export const sanityConfig = {
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "",
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || "production",
  apiVersion: "2024-12-01",
  useCdn: process.env.NODE_ENV === "production",
};

export const isSanityConfigured = Boolean(sanityConfig.projectId);

export const sanityClient = isSanityConfigured
  ? createClient(sanityConfig)
  : null;

/**
 * Safe GROQ fetch helper that returns `fallback` when Sanity env vars
 * are not configured or when a query fails.
 */
export async function safeSanityFetch<T>(
  query: string,
  params: Record<string, unknown> = {},
  fallback: T
): Promise<T> {
  if (!sanityClient) {
    return fallback;
  }
  try {
    const result = await sanityClient.fetch<T>(query, params);
    return result ?? fallback;
  } catch {
    return fallback;
  }
}
