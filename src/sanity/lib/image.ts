import createImageUrlBuilder from "@sanity/image-url";
import { sanityConfig, isSanityConfigured } from "./client";

type SanityImageSource = Parameters<
  ReturnType<typeof createImageUrlBuilder>["image"]
>[0];

const builder = isSanityConfigured
  ? createImageUrlBuilder({
      projectId: sanityConfig.projectId,
      dataset: sanityConfig.dataset,
    })
  : null;

export function urlFor(source: SanityImageSource | null | undefined) {
  if (!builder || !source) {
    return null;
  }
  return builder.image(source).auto("format");
}
