/**
 * Illustrations that exist in /public/images. An ImageSlot whose file is listed
 * here renders the real image; anything else keeps the placeholder.
 * Add the file name after dropping the asset into /public/images.
 */
export const READY_IMAGES: ReadonlySet<string> = new Set([
  "onboarding-01-connect.webp",
  "onboarding-02-log.webp",
  "onboarding-03-trust.webp",
]);

export const IMAGE_BASE_PATH = "/images";
