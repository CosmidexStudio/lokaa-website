/**
 * Central brand + contact configuration.
 *
 * Anything marked PLACEHOLDER must be confirmed with LOKAA before launch.
 */

export const site = {
  name: "LOKAA",
  tagline: "Your world, your comfort, your story.",
  category: "Wool & Knitwear",
  description:
    "LOKAA is a wool and knitwear label from Kathmandu. Pure merino and cozy knits, crafted for comfort and elegance. Your world, your comfort, your story.",

  /**
   * Used for canonical URLs, sitemap and link previews. NEXT_PUBLIC_SITE_URL
   * wins (set it when a custom domain is added); on Vercel the project's
   * production domain is used automatically.
   */
  url:
    process.env.NEXT_PUBLIC_SITE_URL ??
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "http://localhost:3000"),

  location: {
    area: "Chabahil Ganeshthan",
    city: "Kathmandu",
    country: "Nepal",
    /**
     * Google Maps pin. Currently Shree Chandra Binayak (the Chabahil Ganesh
     * temple, i.e. Ganeshthan), as the store has no map listing yet.
     * REPLACE with the store's own listing once it exists.
     */
    mapQuery: "श्री चन्द्र विनायक मन्दिर, चाबहिल गणेस्थान",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=27.716698%2C85.3446699&query_place_id=ChIJHXrVD3oZ6zkRdF7FuLS0a1c",
    directionsUrl:
      "https://www.google.com/maps/dir/?api=1&destination=27.716698%2C85.3446699&destination_place_id=ChIJHXrVD3oZ6zkRdF7FuLS0a1c",
  },

  delivery: "Nationwide delivery across Nepal",
  ordering: "To order, send us a message on Instagram.",

  /** Opens a direct message to LOKAA in Instagram (app or web). */
  instagramDm: "https://ig.me/m/loka.a_np",

  instagram: {
    handle: "@loka.a_np",
    url: "https://www.instagram.com/loka.a_np/",
  },

  /**
   * Further social profiles. Add Facebook / TikTok etc. here when available;
   * every entry is rendered in the footer and on the contact page.
   */
  socials: [{ label: "Instagram", href: "https://www.instagram.com/loka.a_np/" }],

  copyrightYear: 2026,

  /**
   * The current photography is placeholder imagery (Unsplash) used to
   * establish the art direction. While true, a discreet note is shown in
   * the footer. Set to false once real LOKAA photography is in place.
   */
  placeholderImagery: true,
} as const;

export const navigation = [
  { label: "Home", href: "/" },
  { label: "Collections", href: "/collections" },
  { label: "Merino", href: "/merino" },
  { label: "Our Story", href: "/our-story" },
  { label: "Contact", href: "/contact" },
] as const;
