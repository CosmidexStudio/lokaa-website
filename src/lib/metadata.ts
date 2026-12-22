import type { Metadata } from "next";

import type { SiteImage } from "@/content/images";
import { site } from "@/lib/site";

const OG_WIDTH = 1200;
const OG_HEIGHT = 630;

/**
 * A 1200×630 link-preview image (WhatsApp, Facebook, Messenger, X, etc.).
 *
 * Unsplash placeholders are cropped by Unsplash itself around the image's
 * focus point and served as a light JPEG. LOKAA's own photos use the
 * matching 1200×630 crop in /public/images/og (made absolute by
 * metadataBase).
 */
export function previewImage(image: SiteImage) {
  let url = image.src;

  if (url.startsWith("https://images.unsplash.com/")) {
    const [x = "50%", y = "50%"] = (image.focus ?? "50% 50%").split(" ");
    const fp = (v: string) => String(Math.min(Math.max(parseFloat(v) / 100, 0), 1));
    const base = url.split("?")[0];
    const params = new URLSearchParams({
      w: String(OG_WIDTH),
      h: String(OG_HEIGHT),
      fit: "crop",
      crop: "focalpoint",
      "fp-x": fp(x),
      "fp-y": fp(y),
      q: "80",
      fm: "jpg",
    });
    url = `${base}?${params}`;
  } else if (url.startsWith("/images/products/")) {
    url = url.replace("/images/products/", "/images/og/");
  }

  return { url, width: OG_WIDTH, height: OG_HEIGHT, alt: image.alt, type: "image/jpeg" };
}

/**
 * Complete metadata for one page. Next.js replaces (does not merge) the
 * openGraph and twitter objects from the root layout, so every page sets
 * all of the fields here.
 */
export function pageMetadata({
  title,
  description,
  path,
  image,
}: {
  /** Page title; omit on the home page to use the root default. */
  title?: string;
  description: string;
  /** Route path, e.g. "/collections". */
  path: string;
  image: SiteImage;
}): Metadata {
  const fullTitle = title ? `${title} | ${site.name}` : `${site.name} | ${site.tagline}`;
  const preview = previewImage(image);

  return {
    ...(title ? { title } : {}),
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: site.name,
      locale: "en_US",
      url: path,
      title: fullTitle,
      description,
      images: [preview],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [preview],
    },
  };
}
