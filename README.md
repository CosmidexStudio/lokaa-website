# LOKAA — Brand website

A brand presentation website for **LOKAA**, a 100% merino wool knitwear label from
Chabahil Ganeshthan, Kathmandu. *Your world, your comfort, your story.*

Built with Next.js 16 (App Router, Cache Components), TypeScript, Tailwind CSS v4
Motion and Lenis (smooth scrolling). This is a presentation site, not a shop: there is no cart, checkout or
accounts, and prices are never shown. Ordering happens through Instagram DMs.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Pages

| Route | Purpose |
|---|---|
| `/` | Arch hero, the meaning of LOKAA, the collection as a sideways row, merino, how ordering works, the store |
| `/collections` | One photo per piece, each with its own colour and layout, then how ordering works |
| `/collections/[slug]` | Opens in the piece's own colour. Photos (swipe, tap to zoom), colours, "Order on Instagram" (copies the message, opens the chat), fabric and care |
| `/merino` | Why merino feels the way it does, care (`#care`), questions (`#questions`) |
| `/our-story` | The meaning of *Loka*, philosophy, belief, Kathmandu |
| `/contact` | Instagram message, address, directions, delivery |

## Where the content lives

| What | File |
|---|---|
| Brand name, tagline, location, Instagram (profile + DM link), socials | `src/lib/site.ts` |
| Order message customers send | `src/lib/order.ts` |
| Every photograph (src, alt text, crop focus) | `src/content/images.ts` |
| The collection (piece names, copy, details, colours and their photos) | `src/content/products.ts` |
| Colours, type scale, animation utilities | `src/app/globals.css` |
| Logo artwork | `public/brand/*` (generated from `brand/lokaa-logo-original.jpg`) |

### Design system notes

- **Arch frame** (`arch` utility): the rounded top of the LOKAA monogram, kept for page openings. Product pages keep photos rectangular so the whole piece shows.
- **Colour chapters**: forest, moss, clay and butter are taken from the knits LOKAA posts. Each piece picks one via `tone` in `products.ts`, used on its collection band and at the top of its own page. Dark tones switch the header and order button to ivory.
- **The yarn** (`src/components/knit`): one red thread drawn by scrolling, from the hero arch to the order button. `routes.ts` holds its path through each section; neighbouring sections must share the same exit and entry point. The red is used for nothing else.
- **Knitted edges** (`KnitEdge`): stitches in the colour of the section below, with the arch as the motif. Used above merino and the footer. The last section of a page needs about 100px of extra space at the bottom for it.
- **Coloured italics** are kept for the hero, merino and the page openings. Other headings stay plain.
- **Motion**: the opening curtain (once per visit), arch hero, scroll-linked reveals and smooth scrolling all switch off for visitors who prefer reduced motion.

### To confirm with LOKAA

1. **Names.** "Wrap Blouse" is LOKAA's own name. The other piece names and all
   colour names are working titles.
2. **Directions.** `directionsUrl` in `src/lib/site.ts` leads to the Chabahil
   Ganesh temple, since the store has no Google Maps listing yet.
3. **Other socials.** Only Instagram (`@loka.a_np`) is set. Add others to `site.socials`.
4. **Site URL.** On Vercel the production domain is picked up automatically. When a
   custom domain is added, set `NEXT_PUBLIC_SITE_URL`.

### Adding a piece or colour

Put the photos in `public/images/products/`, a 1200×630 crop of the main one in
`public/images/og/` under the same name, register them in `src/content/images.ts`,
then add the piece in `src/content/products.ts`. Every page updates from there.

### Contact

LOKAA has no email on purpose: Instagram is the only contact. Every "Message us"
button opens a DM via
`site.instagramDm` (`https://ig.me/m/loka.a_np`).

## Logo

The supplied logo is the source of truth and is never redrawn.
`scripts/process-logo.cjs` crops each part of the original JPG, upscales it 4x and
turns it into a clean alpha mask (removing the white background and JPEG noise
without redrawing anything), then exports forest and ivory variants (full lockup, monogram, wordmark), the favicon
(`src/app/icon.png`, `apple-icon.png`) and the Open Graph image. If a vector
(SVG) or higher-resolution logo becomes available, replace the files in
`public/brand/` with it.

```bash
node scripts/process-logo.cjs
```

## Future e-commerce

Content is plain typed data (`Product`, `SiteImage`), so a CMS or commerce
catalogue can back it later without changing the pages.
