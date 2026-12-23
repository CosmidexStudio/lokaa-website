import { images, type SiteImage } from "./images";

/**
 * LOKAA's collection: the pieces actually photographed, each in the
 * colours it is made in. Names and copy are easy to change here; every
 * page (home grid, collection page, product pages, sitemap) reads from
 * this file.
 *
 * LOKAA has confirmed that every piece here is 100% merino wool, and that
 * its knitwear is machine knitted. Everything else in `shape` lists only what the photographs show.
 * Prices and sizes are never shown here: they are shared on Instagram.
 */

export type GalleryItem = {
  image: SiteImage;
  /** Short mood caption describing the photograph. */
  caption: string;
};

export type Colourway = {
  /** URL-safe id, also used as the page hash (e.g. /collections/wrap-blouse#mustard). */
  id: string;
  name: string;
  /** Swatch colour sampled from the photographs. */
  swatch: string;
  /** Photos of this colour: the first is the main one and shows the whole piece. */
  images: SiteImage[];
};

/** Colour chapter behind a piece, chosen to set off its main photograph. */
export type Tone = "butter" | "clay" | "moss" | "sand" | "forest";

export type Product = {
  slug: string;
  name: string;
  /** One line used on cards and in listings. */
  tagline: string;
  /** Short introduction on the product page. */
  intro: string[];
  /** Pull-line shown large on the product page. */
  statement: string;
  /** Confirmed by LOKAA. Remove it from a piece if that ever stops being true. */
  fabric: string;
  /** What you can see in the photos. */
  shape: string[];
  /** Width / height of this piece's photos, so they are shown uncropped. */
  photoRatio: string;
  tone: Tone;
  colourways: Colourway[];
  /** Worn-in-life photography for the product page, if there is any. */
  gallery: GalleryItem[];
};

const MERINO = "100% merino wool";

export const products: Product[] = [
  {
    slug: "wrap-blouse",
    name: "Wrap Blouse",
    tagline: "A soft knit blouse that wraps at the front and ties at the back.",
    intro: [
      "The wrap crosses neatly at the front and is finished with a bow at the back, so it sits close without feeling tight.",
      "Wear it with tailored trousers or your favourite jeans: it is made for ordinary days that deserve a little more care.",
    ],
    statement: "Wrapped, tied, and ready for the day.",
    fabric: MERINO,
    shape: ["Wrap-front V neckline", "Ties in a bow at the back", "Ribbed cuffs and hem"],
    photoRatio: "1 / 1",
    tone: "butter",
    colourways: [
      {
        id: "red",
        name: "Red",
        swatch: "#8e1b28",
        images: [
          images.wrapTopRedFront,
          images.wrapTopRedBackTie,
          images.wrapTopRedNeckline,
          images.wrapTopRedCuff,
          images.wrapTopRedFrontPocket,
          images.aiRedFlatlay,
        ],
      },
      {
        id: "mustard",
        name: "Mustard",
        swatch: "#cf9420",
        images: [
          images.wrapTopMustardFrontPocket,
          images.wrapTopMustardBackTie,
          images.wrapTopMustardFront,
          images.wrapTopMustardCuff,
        ],
      },
    ],
    gallery: [
      { image: images.wrapTopRedSip, caption: "Slow mornings" },
      { image: images.aiStack, caption: "Two colours, one shape" },
      { image: images.wrapTopRedCoffee, caption: "A warm cup, close" },
    ],
  },
  {
    slug: "batwing-sweater",
    name: "Batwing Sweater",
    tagline: "A relaxed knit with a wide neckline and generous, wide sleeves.",
    intro: [
      "Cut loose through the body with dropped shoulders and wide sleeves, it moves with you and drapes softly as you go.",
      "Throw it on over a turtleneck when the evenings turn cool, or wear it on its own with jeans.",
    ],
    statement: "Room to move, and nothing to fuss over.",
    fabric: MERINO,
    shape: ["Wide boat neckline", "Dropped shoulders and wide sleeves", "Relaxed, easy fit"],
    photoRatio: "3 / 4",
    tone: "clay",
    colourways: [
      {
        id: "charcoal",
        name: "Charcoal",
        swatch: "#33363b",
        images: [images.batwingCharcoalBrick, images.batwingCharcoalClose],
      },
      {
        id: "oat",
        name: "Oat",
        swatch: "#d3cab8",
        images: [images.batwingOatGarden, images.batwingOatClose, images.batwingOatStreet],
      },
    ],
    gallery: [
      { image: images.batwingOatStreetHero, caption: "An evening walk" },
      { image: images.batwingCharcoalClose, caption: "Wide sleeves, deep charcoal" },
    ],
  },
  {
    slug: "v-neck-cardigan",
    name: "V-Neck Cardigan",
    tagline: "A button-front cardigan with a deep V neckline and ribbed edges.",
    intro: [
      "The neckline sits low enough to show a collar, a necklace or a layer underneath, and five brown buttons close the front.",
      "Button it up as a sweater, or leave it open over whatever you are already wearing.",
    ],
    statement: "The one you reach for on the way out.",
    fabric: MERINO,
    shape: ["Deep V neckline", "Five brown buttons", "Ribbed cuffs, hem and front edge"],
    photoRatio: "1 / 1",
    tone: "moss",
    colourways: [
      {
        id: "olive",
        name: "Olive",
        swatch: "#35321f",
        images: [
          images.cardiganOliveFront,
          images.cardiganOliveBack,
          images.cardiganOliveNeckline,
          images.cardiganOliveButton,
          images.cardiganOliveCuff,
          images.cardiganOliveHem,
        ],
      },
    ],
    gallery: [],
  },
  {
    slug: "round-neck-cardigan",
    name: "Round-Neck Cardigan",
    tagline: "A clean, simple cardigan with a round neckline and brown buttons.",
    intro: [
      "Six buttons run from the neckline to the hem, with softly rolled edges in place of heavy ribbing.",
      "Wear it closed on its own, or open over a shirt when the day warms up.",
    ],
    statement: "Simple, down to the last button.",
    fabric: MERINO,
    shape: ["Round neckline with a rolled edge", "Six brown buttons", "Ribbed cuffs, plain hem"],
    photoRatio: "4 / 5",
    tone: "sand",
    colourways: [
      {
        id: "grey",
        name: "Grey",
        swatch: "#858585",
        images: [
          images.cardiganGreyFront,
          images.cardiganGreyBack,
          images.cardiganGreyNeckline,
          images.cardiganGreyCuff,
          images.cardiganGreyHem,
        ],
      },
    ],
    gallery: [],
  },
  {
    slug: "collared-sweater",
    name: "Collared Sweater",
    tagline: "A long-sleeved knit with a soft collar and two buttons.",
    intro: [
      "It has the neatness of a collar and the comfort of a sweater, with a short two-button opening at the neck.",
      "Smart enough for work, and easy enough for the rest of the day.",
    ],
    statement: "A collar, without the stiffness.",
    fabric: MERINO,
    shape: ["Soft knitted collar", "Two-button opening", "Ribbed cuffs and hem"],
    photoRatio: "3 / 4",
    tone: "forest",
    colourways: [
      {
        id: "caramel",
        name: "Caramel",
        swatch: "#7a4a24",
        images: [
          images.collaredCaramelFront,
          images.collaredCaramelBack,
          images.collaredCaramelCollar,
          images.collaredCaramelCuff,
        ],
      },
      {
        id: "slate",
        name: "Slate",
        swatch: "#3b4049",
        images: [images.collaredSlateFront, images.collaredSlateShoulder, images.collaredSlateCuff],
      },
    ],
    gallery: [],
  },
];

export function getProduct(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

/** Every other piece, starting with the one that comes next. */
export function getOtherProducts(slug: string): Product[] {
  const i = products.findIndex((p) => p.slug === slug);
  return [...products.slice(i + 1), ...products.slice(0, i)];
}

/** Full class names per tone, so Tailwind can see them. */
export const toneStyles: Record<Tone, { bg: string; text: string; accent: string; dark: boolean }> = {
  butter: { bg: "bg-butter", text: "text-forest-deep", accent: "text-clay-deep", dark: false },
  clay: { bg: "bg-clay-deep", text: "text-ivory", accent: "text-butter", dark: true },
  moss: { bg: "bg-moss-deep", text: "text-ivory", accent: "text-butter", dark: true },
  sand: { bg: "bg-linen", text: "text-forest-deep", accent: "text-clay-deep", dark: false },
  forest: { bg: "bg-forest-deep", text: "text-ivory", accent: "text-butter", dark: true },
};
