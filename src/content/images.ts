/**
 * Image registry.
 *
 * Every photograph on the site is referenced from here, so swapping the
 * placeholder imagery for real LOKAA photography is a one-file change:
 * drop the files into /public/images and replace `src` with e.g.
 * "/images/hero.jpg". Keep the `alt` text descriptive of the new photo.
 *
 * Current images are free-licence placeholders from Unsplash
 * (https://unsplash.com/license) chosen for art direction only. They do
 * not depict LOKAA garments.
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

export const images = {
  // People & everyday moments
  windowMorning: {
    src: unsplash("photo-1545386673-7723f55e5490"),
    alt: "A woman in a soft knit sweater holding a cup by a sunlit window",
    focus: "45% 40%",
  },
  windowSeat: {
    src: unsplash("photo-1515731625506-9b9071ac394f"),
    alt: "A woman in a chunky knit sitting on the floor beside tall windows",
    focus: "50% 45%",
  },
  morningCup: {
    src: unsplash("photo-1728931709763-18d368a084ee"),
    alt: "Hands wrapped around a ceramic cup, a cream knit sweater in soft window light",
    focus: "60% 50%",
  },
  goldenHour: {
    src: unsplash("photo-1762438473679-0a6a4de908b3"),
    alt: "A woman in an olive knit looking away in warm evening light",
    focus: "50% 35%",
  },
  turtleneckPortrait: {
    src: unsplash("photo-1637325262485-5cf1abb98c05"),
    alt: "Portrait of a woman in an ivory turtleneck against a warm brown backdrop",
    focus: "50% 30%",
  },
  gardenCardigan: {
    src: unsplash("photo-1782786980431-e0dcc25454c8"),
    alt: "A woman in a long oatmeal cardigan leaning on a porch in dappled light",
    focus: "50% 40%",
  },
  softCardigan: {
    src: unsplash("photo-1775324537671-b537649fc23a"),
    alt: "A woman with eyes closed wearing a soft cream cardigan",
    focus: "50% 35%",
  },
  stoneWall: {
    src: unsplash("photo-1636572729926-9b27f634e787"),
    alt: "A woman in a cream knit stretching against an old stone wall",
    focus: "50% 40%",
  },
  coastGrass: {
    src: unsplash("photo-1587999882859-34b3f313df77"),
    alt: "A woman in a white knit sitting among dry grasses by the sea",
    focus: "50% 28%",
  },
  knitCollar: {
    src: unsplash("photo-1588271968087-4c51abe05afc"),
    alt: "Close-up of hands holding the collar of a textured cream knit",
    focus: "50% 40%",
  },
  creamTurtleneck: {
    src: unsplash("photo-1578795024466-26f49b4d23f6"),
    alt: "A woman in a cream turtleneck standing outdoors in autumn",
    focus: "50% 30%",
  },
  stairs: {
    src: unsplash("photo-1742210724330-375da70096d4"),
    alt: "A woman in a relaxed cream sweater sitting on outdoor steps",
    focus: "50% 40%",
  },
  autumnPink: {
    src: unsplash("photo-1589697547048-962940abc062"),
    alt: "A woman in a blush pink sweater among autumn leaves",
    focus: "50% 35%",
  },
  greyKnit: {
    src: unsplash("photo-1667053508464-eb11b394df83"),
    alt: "Quiet portrait of a woman in a fine grey knit",
    focus: "50% 30%",
  },
  pullingOn: {
    src: unsplash("photo-1574201635302-388dd92a4c3f"),
    alt: "Someone pulling a ribbed grey-white sweater over their head",
    focus: "50% 40%",
  },
  brickWall: {
    src: unsplash("photo-1777293876746-f36438959116"),
    alt: "A woman in a white open-knit sweater sitting beside a brick wall",
    focus: "50% 40%",
  },
  readingWindow: {
    src: unsplash("photo-1728931710048-fa21f9f9340c"),
    alt: "A woman reading on a window seat, wrapped in a knit",
    focus: "60% 50%",
  },

  // Colour stories (matched to the rust, olive and mustard knits LOKAA posts)
  rustField: {
    src: unsplash("photo-1690945792750-64f492a75434"),
    alt: "A woman in a rust knit sweater sitting in tall grass beneath mountains",
    focus: "48% 8%",
  },
  oliveSky: {
    src: unsplash("photo-1676385901287-f0bb4e537a84"),
    alt: "A woman in an olive ribbed sweater against a bright blue sky",
    focus: "50% 30%",
  },
  oliveAutumn: {
    src: unsplash("photo-1577393439344-b89b65dfd169"),
    alt: "A woman in a cropped olive knit among autumn trees",
    focus: "50% 35%",
  },
  rustWind: {
    src: unsplash("photo-1578078910900-78f443b2f84d"),
    alt: "A woman in a burnt-orange knit with hair caught by the wind",
    focus: "50% 35%",
  },
  rustHands: {
    src: unsplash("photo-1612629779374-a8432d338af5"),
    alt: "Hands resting against a deep rust cable knit in low light",
    focus: "50% 40%",
  },
  creamCardigan: {
    src: unsplash("photo-1767439568144-83d843219ecd"),
    alt: "A woman in a soft cream cardigan with flared sleeves, eyes lowered",
    focus: "50% 30%",
  },
  camelRib: {
    src: unsplash("photo-1603045720683-5c6840a8eeca"),
    alt: "Close view of a camel ribbed sweater worn in warm light",
    focus: "50% 50%",
  },
  sleeveReach: {
    src: unsplash("photo-1641597781273-f12e36fbb7c0"),
    alt: "A soft blush knit sleeve reaching across a pale wall",
    focus: "50% 50%",
  },
  mohairGlow: {
    src: unsplash("photo-1773747310809-1aeb86cc6062"),
    alt: "A fine mohair-style knit glowing in backlight",
    focus: "50% 50%",
  },
  knitTrio: {
    src: unsplash("photo-1634901581982-6b408cf4226a"),
    alt: "Mustard, cream and camel knits laid side by side",
    focus: "50% 45%",
  },
  mustardTexture: {
    src: unsplash("photo-1633916872735-f8394e7bd39a"),
    alt: "Close-up of a mustard textured knit",
    focus: "50% 50%",
  },
  rustTexture: {
    src: unsplash("photo-1646132905570-620d9cb5588c"),
    alt: "Close-up of a deep rust knit fabric",
    focus: "50% 50%",
  },

  // Still life & garments
  pampasRail: {
    src: unsplash("photo-1558769132-cb1aea458c5e"),
    alt: "Neutral knitwear hanging on a wooden rail beside dried pampas grass",
    focus: "60% 50%",
  },
  stackShadow: {
    src: unsplash("photo-1641642231157-0849081598a2"),
    alt: "A stack of folded sweaters with leaf shadows falling across them",
    focus: "35% 60%",
  },
  cableStack: {
    src: unsplash("photo-1571139627661-cf707929f465"),
    alt: "Folded cable knits in cream, camel and brown",
    focus: "50% 50%",
  },
  neutralStack: {
    src: unsplash("photo-1601379327928-bedfaf9da2d0"),
    alt: "A tidy stack of knitwear in greys and creams",
    focus: "50% 50%",
  },
  railClose: {
    src: unsplash("photo-1603906650843-b58e94d9df4d"),
    alt: "Close view of knitwear hanging on a rail in warm light",
    focus: "50% 50%",
  },
  mustardStack: {
    src: unsplash("photo-1646270968349-dafd9f758e93"),
    alt: "Folded knits in mustard, brown and cream",
    focus: "50% 50%",
  },
  heldStack: {
    src: unsplash("photo-1517677208171-0bc6725a3e60"),
    alt: "Hands carrying a soft stack of folded knitwear",
    focus: "50% 50%",
  },
  hangerCurtain: {
    src: unsplash("photo-1773747310674-b42a55d72003"),
    alt: "A cream mohair-style sweater on a hanger beside a sheer curtain",
    focus: "50% 45%",
  },
  hangerHeld: {
    src: unsplash("photo-1687275161342-8699c61e4364"),
    alt: "A white knit held up on a hanger beside a vase of dried flowers",
    focus: "50% 40%",
  },
  hangerBrown: {
    src: unsplash("photo-1773747310662-e7cc9e681226"),
    alt: "A chocolate brown knit sweater on a hanger against a pale wall",
    focus: "50% 45%",
  },

  // Texture & fibre
  creamSage: {
    src: unsplash("photo-1643016087636-69ebfe9c6450"),
    alt: "Close-up of cream and sage knit textures",
    focus: "50% 50%",
  },
  whiteKnit: {
    src: unsplash("photo-1595026525047-dfa997df8a4a"),
    alt: "Close-up texture of a white chunky knit",
    focus: "50% 50%",
  },
  beigeKnit: {
    src: unsplash("photo-1643313260651-9c335822ecde"),
    alt: "Close-up of a fine beige jersey knit",
    focus: "50% 50%",
  },
  rawWool: {
    src: unsplash("photo-1670764732222-e787bccd934f"),
    alt: "Soft undyed cream wool fibre",
    focus: "50% 50%",
  },
  sheep: {
    src: unsplash("photo-1601625228883-b46d0ab744f3"),
    alt: "Two woolly sheep standing on a grassy slope",
    focus: "50% 45%",
  },
  sheepMist: {
    src: unsplash("photo-1598883785173-a6a938f95c8c"),
    alt: "Sheep grazing on a hillside in morning mist",
    focus: "50% 70%",
  },

  // Place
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
