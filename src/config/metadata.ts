import type { Metadata } from "next";
import { IMAGE_BASE_PATH } from "./images";
import { SITE_NAME } from "./site";

/** Link preview shown on WhatsApp and social media. Source: design/og/og-image.html. */
const SHARE_IMAGE = {
  url: `${IMAGE_BASE_PATH}/og-image.png`,
  width: 1200,
  height: 630,
  alt: "CareLog — Catatan rapi, pengasuh terarah, hati tenang. Ilustrasi orang tua di kantor yang terhubung dengan pengasuh dan anak di rumah.",
};

/**
 * Builds a page's title, description and social preview tags.
 * Next merges `openGraph`/`twitter` shallowly, so every page needs the full set.
 */
export function pageMetadata(title: string, description: string): Metadata {
  return {
    title,
    description,
    openGraph: {
      title,
      description,
      siteName: SITE_NAME,
      locale: "id_ID",
      alternateLocale: ["en_US"],
      type: "website",
      images: [SHARE_IMAGE],
    },
    twitter: { card: "summary_large_image", title, description, images: [SHARE_IMAGE] },
  };
}
