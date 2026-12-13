# LOKAA — Brand website

A brand presentation website for **LOKAA**, a wool and knitwear label from
Chabahil Ganeshthan, Kathmandu. *Your world, your comfort, your story.*

Built with Next.js 16 (App Router, Cache Components), TypeScript, Tailwind CSS v4
Motion and Lenis (smooth scrolling). This is a presentation site, not a shop: there is no cart, checkout or
accounts. Ordering happens through Instagram DMs, as it does today.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Pages

| Route | Purpose |
|---|---|
| `/` | Arch hero that opens to full-bleed on scroll, word-by-word manifesto, pinned horizontal collections rail, philosophy diptych, merino (moss) chapter, editorial spread, visit (clay) chapter, marquee CTA |
| `/collections` | Typographic index with cursor-follow previews, then an alternating editorial layout |
| `/collections/[slug]` | Colour-chapter header with arch cover, statement, gallery, Instagram enquiry |
| `/our-story` | The meaning of *Loka*, philosophy, belief, Kathmandu |
| `/contact` | Details + validated contact form |

## Where the content lives

| What | File |
|---|---|
| Brand name, tagline, email, location, Instagram, socials | `src/lib/site.ts` |
| Every photograph (src, alt text, crop focus) | `src/content/images.ts` |
| Collections (titles, copy, covers, galleries, colour `tone`) | `src/content/collections.ts` |
| Colours, type scale, animation utilities | `src/app/globals.css` |
| Logo artwork | `public/brand/*` (generated from `brand/lokaa-logo-original.jpg`) |

### Design system notes

- **Arch frame** (`arch` utility): the rounded top of the LOKAA monogram, used to frame photographs throughout.
- **Colour chapters**: forest, moss, clay and butter are taken from the knits LOKAA posts (olive, rust, mustard). Each collection picks one via `tone`.
- **Motion**: the opening curtain, arch hero, scroll-linked reveals, horizontal rail and smooth scrolling all switch off for visitors who prefer reduced motion.

### Before launch, replace these placeholders

1. **Photography.** All images are free Unsplash placeholders chosen for art
   direction. They do **not** show LOKAA garments. Put real photos in
   `public/images/` and update `src` (and `alt`) in `src/content/images.ts`.
   Then set `placeholderImagery: false` in `src/lib/site.ts` to remove the
   footer note, and you can drop the Unsplash entry in `next.config.ts`.
2. **Map pin.** The Google Map in the home page Visit section points at the
   Chabahil Ganesh temple (Shree Chandra Binayak), since the store has no
   Google Maps listing yet. Once it has one, update `mapQuery`, `mapsUrl`
   and `directionsUrl` in `src/lib/site.ts`.
3. **Collections.** The four collections are placeholders. Edit or replace them
   in `src/content/collections.ts`.
4. **Email.** `hello@lokaa.com.np` is a placeholder. Set the real inbox in `site.ts`.
5. **Other socials.** Only Instagram (`@loka.a_np`) is real. Add more to `site.socials`.
6. **Site URL.** Set `NEXT_PUBLIC_SITE_URL` (used for canonical URLs, sitemap, Open Graph).

### Contact form

There is no backend yet. The form validates input and then says honestly that the
message was **not** sent. It offers "Send by email" (pre-filled) and Instagram instead.
To deliver messages, set `NEXT_PUBLIC_CONTACT_ENDPOINT` to any endpoint that
accepts a JSON `POST` of `{ name, email, subject, message }` (e.g. Formspree), or
replace `submitContact` in `src/lib/contact.ts` with your own API route.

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

Content is plain typed data (`Collection`, `SiteImage`), so a CMS or commerce
catalogue can back it later. Add `products` to `Collection` and introduce
product routes under `/collections/[slug]/...` without changing the existing pages.
