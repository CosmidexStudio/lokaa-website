import { images, type SiteImage } from "./images";

/**
 * Collection content.
 *
 * These four collections are PLACEHOLDERS that set the tone and structure.
 * Replace titles, copy and imagery with LOKAA's real collections. The
 * shape is intentionally simple so it can later be backed by a CMS or a
 * commerce catalogue (e.g. add `products` to a collection) without
 * changing the pages.
 */

export type GalleryItem = {
  image: SiteImage;
  /** Short mood caption: describes the photograph, never a product. */
  caption: string;
};

export type Collection = {
  slug: string;
  title: string;
  /** One-line description used in listings. */
  summary: string;
  /** Longer introduction for the collection page. */
  intro: string[];
  /** A short pull-line shown large on the collection page. */
  statement: string;
  cover: SiteImage;
  secondary: SiteImage;
  gallery: GalleryItem[];
  /** Colour chapter for the collection page, drawn from LOKAA's knits. */
  tone: CollectionTone;
};

export type CollectionTone = "clay" | "forest" | "moss" | "night";

/** Tailwind classes per tone (kept as full strings so Tailwind can see them). */
export const toneStyles: Record<CollectionTone, { bg: string; accent: string }> = {
  clay: { bg: "bg-clay-deep", accent: "text-butter" },
  forest: { bg: "bg-forest-deep", accent: "text-sand" },
  moss: { bg: "bg-moss-deep", accent: "text-butter" },
  night: { bg: "bg-charcoal", accent: "text-butter" },
};

export const collections: Collection[] = [
  {
    slug: "everyday-essentials",
    tone: "clay",
    title: "Everyday Essentials",
    summary:
      "The quiet foundations of a wardrobe. Soft knits in easy shapes, made to be reached for again and again.",
    intro: [
      "Some pieces become part of your rhythm without you noticing. The sweater you pull on before the kettle boils. The knit that goes with everything and asks for nothing.",
      "Everyday Essentials gathers those pieces: honest shapes, calm colours and wool that feels as good on the hundredth wear as it did on the first.",
    ],
    statement: "The pieces you reach for without thinking.",
    cover: images.knitTrio,
    secondary: images.camelRib,
    gallery: [
      { image: images.pullingOn, caption: "Pulled on, first thing" },
      { image: images.beigeKnit, caption: "Fine gauge, up close" },
      { image: images.heldStack, caption: "Folded, ready" },
      { image: images.stairs, caption: "An unhurried afternoon" },
      { image: images.mustardTexture, caption: "Mustard, up close" },
    ],
  },
  {
    slug: "timeless-pieces",
    tone: "forest",
    title: "Timeless Pieces",
    summary:
      "Considered knits with a refined line. Designed to outlast the season and stay with you for years.",
    intro: [
      "Timeless is not about being plain. It is about proportion, finish and the feeling of a piece that simply looks right, today and years from now.",
      "This collection brings together LOKAA's more refined silhouettes: elegant necklines, clean lines and colours that sit easily with the rest of your life.",
    ],
    statement: "Made to stay with you, season after season.",
    cover: images.turtleneckPortrait,
    secondary: images.creamTurtleneck,
    gallery: [
      { image: images.creamTurtleneck, caption: "A clean, high neckline" },
      { image: images.mohairGlow, caption: "Soft light, softer wool" },
      { image: images.greyKnit, caption: "Quiet elegance" },
      { image: images.whiteKnit, caption: "Texture, in detail" },
      { image: images.stoneWall, caption: "Stone, sun and cream" },
    ],
  },
  {
    slug: "everyday-comfort",
    tone: "night",
    title: "Everyday Comfort",
    summary:
      "Relaxed, generous and warm. Knits for slow mornings, long evenings and everything in between.",
    intro: [
      "Comfort is a feeling before it is a fit. It is the weight of wool around your shoulders on a cold Kathmandu morning, and the ease of a piece you never want to take off.",
      "Everyday Comfort is our softest, most relaxed edit. It is made for staying in, going out, and all the ordinary moments that make up a life.",
    ],
    statement: "Warmth that feels like being at home.",
    cover: images.windowSeat,
    secondary: images.readingWindow,
    gallery: [
      { image: images.readingWindow, caption: "A window seat, a good book" },
      { image: images.morningCup, caption: "Slow mornings" },
      { image: images.sleeveReach, caption: "A sleeve, a gesture" },
      { image: images.autumnPink, caption: "Out among the leaves" },
      { image: images.creamSage, caption: "Cream and sage" },
    ],
  },
  {
    slug: "new-arrivals",
    tone: "moss",
    title: "New Arrivals",
    summary:
      "The latest pieces to arrive at LOKAA, fresh from the rail in Chabahil.",
    intro: [
      "Every new piece arrives with a little anticipation. A new colour, a new texture, a shape we couldn't wait to share.",
      "New Arrivals is where you'll find them first. For availability, sizes and colours, send us a message on Instagram and we'll gladly help.",
    ],
    statement: "Just arrived, and already a favourite.",
    cover: images.oliveSky,
    secondary: images.pampasRail,
    gallery: [
      { image: images.pampasRail, caption: "Fresh off the rail" },
      { image: images.brickWall, caption: "Open knit, easy layers" },
      { image: images.hangerBrown, caption: "A deeper, warmer tone" },
      { image: images.railClose, caption: "In the store" },
      { image: images.oliveAutumn, caption: "Colours of the season" },
    ],
  },
];

export function getCollection(slug: string) {
  return collections.find((c) => c.slug === slug);
}

export function getNextCollection(slug: string) {
  const i = collections.findIndex((c) => c.slug === slug);
  return collections[(i + 1) % collections.length];
}
