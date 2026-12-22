/**
 * Image registry.
 *
 * Every photograph on the site is referenced from here, so replacing a photo
 * is a one-file change: drop the new file into /public/images and update
 * `src` and `alt`.
 *
 * LOKAA's own product photography lives in /public/images/products (graded
 * and resized from the originals). A photo used as a page's link preview also
 * needs a 1200×630 crop with the same name in /public/images/og. Files named
 * ai-* are garment-only images generated from the real product photos and
 * checked against them (colour, wrap direction, hem, cuffs) before use.
 *
 * The only photographs that are not LOKAA's are the landscapes and the sheep,
 * free-licence images from Unsplash (https://unsplash.com/license). No stock
 * photo of clothing is used.
 */

export type SiteImage = {
  src: string;
  alt: string;
  /** CSS object-position, used to keep the subject in frame when cropped. */
  focus?: string;
};

// Source capped at 3200px wide (enough for full-bleed on high-DPI screens);
// next/image then serves resized AVIF/WebP.
const unsplash = (id: string) => `https://images.unsplash.com/${id}?w=3200&q=85&fm=jpg`;
const product = (name: string) => `/images/products/${name}.jpg`;

export const images = {
  // LOKAA product photography
  batwingOatStreetHero: {
    src: product("batwing-oat-street-hero"),
    alt: "A woman in an oat knit with wide cuffed sleeves on a city street at sunset",
    focus: "50% 30%",
  },
  wrapTopRedFront: {
    src: product("wrap-top-red-front"),
    alt: "A woman in a red wrap-front knit top and black trousers against a warm plain backdrop",
    focus: "50% 40%",
  },
  wrapTopRedFrontPocket: {
    src: product("wrap-top-red-front-pocket"),
    alt: "A woman in a red wrap-front knit top standing with one hand in her pocket",
    focus: "50% 40%",
  },
  wrapTopRedFrontHand: {
    src: product("wrap-top-red-front-hand"),
    alt: "A woman in a red wrap-front knit top with a hand resting at her pocket",
    focus: "50% 40%",
  },
  wrapTopRedBackTie: {
    src: product("wrap-top-red-back-tie"),
    alt: "The back of a red wrap knit top, tied in a bow at the waist",
    focus: "50% 45%",
  },
  wrapTopRedNeckline: {
    src: product("wrap-top-red-neckline"),
    alt: "Close view of the crossover V neckline of a red knit top",
    focus: "50% 45%",
  },
  wrapTopRedCuff: {
    src: product("wrap-top-red-cuff"),
    alt: "A hand at the ribbed cuff of a red knit sleeve",
    focus: "50% 50%",
  },
  wrapTopRedCoffee: {
    src: product("wrap-top-red-coffee"),
    alt: "A woman in a red wrap knit top seated outdoors, holding a cup of milk tea in her lap",
    focus: "50% 70%",
  },
  wrapTopRedSip: {
    src: product("wrap-top-red-sip"),
    alt: "A woman in a red wrap knit top sipping tea in a courtyard with marigolds behind her",
    focus: "50% 35%",
  },
  aiRedFlatlay: {
    src: product("ai-red-flatlay"),
    alt: "A red wrap-front knit top folded on a linen cloth on an oak surface",
    focus: "50% 45%",
  },
  aiStack: {
    src: product("ai-stack"),
    alt: "A folded mustard knit top stacked on a red one on an oak bench in window light",
    focus: "50% 55%",
  },
  wrapTopMustardFront: {
    src: product("wrap-top-mustard-front"),
    alt: "A woman in a mustard wrap-front knit top and jeans against a warm plain backdrop",
    focus: "50% 40%",
  },
  wrapTopMustardFrontPocket: {
    src: product("wrap-top-mustard-front-pocket"),
    alt: "A woman in a mustard wrap-front knit top standing with one hand in her jeans pocket",
    focus: "50% 40%",
  },
  wrapTopMustardBackTie: {
    src: product("wrap-top-mustard-back-tie"),
    alt: "The back of a mustard wrap knit top, tied in a bow at the waist",
    focus: "50% 45%",
  },
  wrapTopMustardCuff: {
    src: product("wrap-top-mustard-cuff"),
    alt: "Close view of the ribbed cuff and hem of a mustard knit",
    focus: "50% 50%",
  },
  batwingCharcoalBrick: {
    src: product("batwing-charcoal-brick"),
    alt: "A woman in a charcoal knit with wide flared sleeves, arms crossed, beside a brick wall",
    focus: "50% 35%",
  },
  batwingCharcoalClose: {
    src: product("batwing-charcoal-close"),
    alt: "Close view of a charcoal knit with a wide boat neckline and a flared sleeve",
    focus: "50% 40%",
  },
  batwingOatClose: {
    src: product("batwing-oat-close"),
    alt: "Close view of a soft oat knit with a boat neckline, worn with jeans",
    focus: "50% 35%",
  },
  batwingOatGarden: {
    src: product("batwing-oat-garden"),
    alt: "A woman in an oat knit with wide sleeves and jeans beside potted plants",
    focus: "50% 40%",
  },
  batwingOatStreet: {
    src: product("batwing-oat-street"),
    alt: "A woman in an oat knit with wide cuffed sleeves on a city street at sunset",
    focus: "50% 30%",
  },
  cardiganOliveFront: {
    src: product("cardigan-olive-front"),
    alt: "A dark olive V-neck cardigan with five brown buttons on a dress form, worn with a gold necklace",
    focus: "50% 50%",
  },
  cardiganOliveBack: {
    src: product("cardigan-olive-back"),
    alt: "The back of a dark olive cardigan on a dress form",
    focus: "50% 50%",
  },
  cardiganOliveNeckline: {
    src: product("cardigan-olive-neckline"),
    alt: "Close view of the V neckline of an olive cardigan with a gold necklace",
    focus: "50% 50%",
  },
  cardiganOliveButton: {
    src: product("cardigan-olive-button"),
    alt: "A brown button at the neckline of an olive cardigan",
    focus: "50% 50%",
  },
  cardiganOliveCuff: {
    src: product("cardigan-olive-cuff"),
    alt: "The ribbed cuff of an olive cardigan beside small white flowers",
    focus: "50% 50%",
  },
  cardiganOliveHem: {
    src: product("cardigan-olive-hem"),
    alt: "The ribbed hem of an olive cardigan",
    focus: "50% 50%",
  },
  cardiganGreyFront: {
    src: product("cardigan-grey-front"),
    alt: "A grey round-neck cardigan with six brown buttons, laid flat",
    focus: "50% 50%",
  },
  cardiganGreyBack: {
    src: product("cardigan-grey-back"),
    alt: "The back of a grey round-neck cardigan, laid flat",
    focus: "50% 50%",
  },
  cardiganGreyNeckline: {
    src: product("cardigan-grey-neckline"),
    alt: "The round neckline, LOKAA label and buttons of a grey cardigan",
    focus: "50% 40%",
  },
  cardiganGreyCuff: {
    src: product("cardigan-grey-cuff"),
    alt: "The sleeve and ribbed cuff of a grey cardigan",
    focus: "50% 60%",
  },
  cardiganGreyHem: {
    src: product("cardigan-grey-hem"),
    alt: "The lower buttons, hem and cuff of a grey cardigan",
    focus: "50% 50%",
  },
  collaredCaramelFront: {
    src: product("collared-caramel-front"),
    alt: "A caramel collared sweater with two buttons on a dress form in the LOKAA store",
    focus: "50% 45%",
  },
  collaredCaramelBack: {
    src: product("collared-caramel-back"),
    alt: "The back of a caramel collared sweater, with more knits on a rail behind it",
    focus: "50% 50%",
  },
  collaredCaramelCollar: {
    src: product("collared-caramel-collar"),
    alt: "Close view of the soft collar and buttons of a caramel sweater",
    focus: "50% 40%",
  },
  collaredCaramelCuff: {
    src: product("collared-caramel-cuff"),
    alt: "A hand holding the ribbed cuff of a caramel sweater",
    focus: "50% 50%",
  },
  collaredSlateFront: {
    src: product("collared-slate-front"),
    alt: "A slate collared sweater with two brown buttons on a wooden hanger",
    focus: "50% 55%",
  },
  collaredSlateShoulder: {
    src: product("collared-slate-shoulder"),
    alt: "Close view of the shoulder seam of a slate sweater",
    focus: "50% 50%",
  },
  collaredSlateCuff: {
    src: product("collared-slate-cuff"),
    alt: "A hand holding the ribbed cuff of a slate sweater",
    focus: "50% 50%",
  },

  // Landscapes and sheep (Unsplash)
  sheepMist: {
    src: unsplash("photo-1598883785173-a6a938f95c8c"),
    alt: "Sheep grazing on a hillside in morning mist",
    focus: "50% 70%",
  },
  himalaya: {
    src: unsplash("photo-1518002054494-3a6f94352e9d"),
    alt: "Snow-capped Himalayan peaks above a hillside village in Nepal",
    focus: "50% 40%",
  },
  kathmanduValley: {
    src: unsplash("photo-1605640840605-14ac1855827b"),
    alt: "Boudhanath stupa among the rooftops of Kathmandu in warm evening light",
    focus: "45% 55%",
  },
} satisfies Record<string, SiteImage>;

export type ImageKey = keyof typeof images;
