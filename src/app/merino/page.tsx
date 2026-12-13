import type { Metadata } from "next";

import { images } from "@/content/images";
import { pageMetadata } from "@/lib/metadata";
import { site } from "@/lib/site";
import { InstagramIcon } from "@/components/brand/InstagramIcon";
import { RotatingBadge } from "@/components/brand/RotatingBadge";
import { Manifesto } from "@/components/home/Manifesto";
import { CareSymbols } from "@/components/merino/CareSymbols";
import { FibreScale } from "@/components/merino/FibreScale";
import { EditorialImage } from "@/components/ui/EditorialImage";
import { Reveal } from "@/components/ui/Reveal";
import { ArrowLink, ButtonLink, Container, SectionLabel } from "@/components/ui/primitives";

export const metadata: Metadata = pageMetadata({
  title: "Merino Wool Guide & Care",
  description:
    "What merino wool is, why it feels softer than ordinary wool, how it compares with acrylic, and how to wash, dry and store your merino knitwear so it lasts.",
  path: "/merino",
  image: images.sheepMist,
});

/* ------------------------------------------------------------------ */
/* Content. General facts about the fibre; nothing here describes a    */
/* specific LOKAA garment's composition or origin.                     */
/* ------------------------------------------------------------------ */

const qualities = [
  {
    title: "Soft, not scratchy",
    body: "Coarse fibres are stiff, so their ends prickle when they press against skin. Merino's fine fibres simply bend away, which is why it feels smooth rather than itchy.",
  },
  {
    title: "Warm without the bulk",
    body: "Each fibre has a natural wave, or crimp. Millions of tiny bends trap pockets of air, holding warmth in a knit that stays light.",
  },
  {
    title: "Breathes with you",
    body: "Wool draws moisture vapour away from the skin before it turns into dampness, so you stay comfortable walking in from a cold morning to a warm room.",
  },
  {
    title: "Stays fresh for longer",
    body: "Merino resists the build-up of odour, so it usually needs a good airing rather than a wash after each wear. Less washing also means a longer life.",
  },
  {
    title: "Keeps its shape",
    body: "Wool fibres are naturally elastic. They stretch as you move and spring back, so a well-cared-for knit holds its shape for years.",
  },
  {
    title: "A natural fibre",
    body: "Merino grows back every year on the sheep, and at the end of its long life wool is biodegradable, unlike synthetic yarns.",
  },
];

const comparison = {
  columns: ["Merino wool", "Ordinary wool", "Acrylic"],
  rows: [
    { label: "On the skin", values: ["Soft and smooth", "Can feel itchy", "Soft at first"] },
    { label: "Warmth", values: ["Warm and light", "Very warm, heavier", "Warm, can feel clammy"] },
    { label: "Breathability", values: ["Excellent", "Good", "Poor; traps sweat"] },
    { label: "Odour", values: ["Resists it", "Resists it", "Holds on to it"] },
    { label: "Over time", values: ["Lasts for years with care", "Durable", "Pills and loses shape sooner"] },
    { label: "Made from", values: ["Natural, renewable", "Natural, renewable", "Synthetic, from petroleum"] },
    { label: "Price", values: ["Higher", "Moderate", "Lowest"] },
  ],
};

const care = [
  {
    title: "Washing",
    steps: [
      "Check the care label first. It always has the final word for your piece.",
      "Hand wash in cool or lukewarm water with a gentle wool detergent.",
      "Squeeze the suds through softly. Don't rub, scrub or wring.",
      "Skip bleach and fabric softener; both are hard on wool fibres.",
      "If your label allows machine washing, use the wool or delicate cycle, cold.",
    ],
  },
  {
    title: "Drying",
    steps: [
      "Press out the water, then roll the knit in a dry towel to soak up the rest.",
      "Reshape it gently and lay it flat to dry, in the shade.",
      "Keep it out of strong sun and away from heaters, which can shrink or fade it.",
      "Never tumble dry, and never hang a wet knit; the weight will stretch it.",
    ],
  },
  {
    title: "Between wears",
    steps: [
      "Air it out overnight instead of washing; merino freshens up on its own.",
      "Give it a day's rest between wears so the fibres can recover their shape.",
      "Spot clean small marks with a damp cloth.",
    ],
  },
  {
    title: "Storing",
    steps: [
      "Fold your knits. Hangers pull at the shoulders and stretch them out.",
      "Store them clean; moths are drawn to wool that has been worn.",
      "Cedar or dried lavender in the drawer helps keep moths away.",
      "During the monsoon, keep knits somewhere dry and airy, and air them now and then.",
    ],
  },
  {
    title: "Pilling",
    steps: [
      "Small bobbles where the knit rubs, under the arms or at the cuffs, are normal at first.",
      "Remove them with a fabric comb or a sweater shaver, never by pulling.",
      "Pilling usually settles down once the loosest fibres have worked their way out.",
    ],
  },
];

const faqs = [
  {
    q: "Is merino itchy?",
    a: "For most people, no. Itch comes from thick, stiff fibres poking the skin; merino's fibres are fine enough to bend instead. If you have found wool itchy before, it was most likely a coarser wool.",
  },
  {
    q: "Why does merino cost more than acrylic?",
    a: "Merino is a natural fibre that takes care and time to grow and spin, while acrylic is a low-cost synthetic. The difference shows over time: merino breathes better, stays fresh longer and, cared for well, lasts for many seasons.",
  },
  {
    q: "Will it shrink?",
    a: "Wool can shrink and felt with hot water, rough rubbing or a tumble dryer. Wash cool and gently, dry flat, and it keeps its size.",
  },
  {
    q: "How often should I wash it?",
    a: "Far less often than cotton. Unless it's marked or stained, airing your knit between wears is usually enough, with a gentle wash every several wears.",
  },
  {
    q: "Can I wear merino when it isn't very cold?",
    a: "Yes. Because it breathes and handles moisture well, merino is comfortable across a wide range of temperatures, from crisp mornings to heated rooms.",
  },
];

/* ------------------------------------------------------------------ */

export default function MerinoPage() {
  return (
    <>
      {/* Opening: the word, set huge */}
      <header className="grain relative overflow-hidden bg-moss-deep pt-32 text-ivory md:pt-40">
        <Container className="grid gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-6 lg:pt-10">
            <p className="eyebrow animate-fade-in text-butter" style={{ ["--delay" as string]: "100ms" }}>
              The fibre, explained
            </p>
            <p
              className="mt-8 max-w-xl animate-fade-in font-serif text-[clamp(1.9rem,3.4vw,3.25rem)] font-light leading-[1.08]"
              style={{ ["--delay" as string]: "250ms" }}
            >
              What it is, why it feels so soft, and how to{" "}
              <span className="italic text-butter">keep it that way.</span>
            </p>

            {/* Dictionary entry */}
            <div
              className="mt-12 max-w-md animate-fade-in border-t border-ivory/20 pt-6"
              style={{ ["--delay" as string]: "450ms" }}
            >
              <p className="font-serif text-2xl">
                <span className="italic">Merino</span>{" "}
                <span className="text-base text-ivory/55">(n.)</span>
              </p>
              <p className="mt-2 leading-relaxed text-ivory/70">
                A breed of sheep, and the exceptionally fine, soft wool it grows.
              </p>
            </div>
          </div>

          <div className="relative lg:col-span-5 lg:col-start-8">
            <EditorialImage
              image={images.sheepMist}
              className="arch aspect-[4/5]"
              sizes="(min-width: 1024px) 40vw, 100vw"
              parallax={6}
              reveal={false}
              priority
              quality={85}
            />
            <div className="absolute -left-6 top-10 hidden md:block lg:-left-16">
              <RotatingBadge
                id="merino-badge"
                tone="ivory"
                text="Soft · Warm · Breathable · Natural · "
                className="size-32 bg-moss-deep lg:size-40"
              />
            </div>
          </div>
        </Container>

        {/* The word itself, rising out of the bottom edge */}
        <h1
          className="relative z-10 -mt-[6vw] animate-rise select-none px-3 font-serif text-[26vw] font-light italic leading-[0.78] tracking-[-0.04em] text-butter md:px-6"
          style={{ ["--delay" as string]: "300ms" }}
        >
          Merino
          <span className="sr-only">, explained</span>
        </h1>
      </header>

      {/* Where it begins */}
      <section aria-labelledby="origin-title" className="overflow-hidden bg-ivory py-24 md:py-40">
        <Container className="grid gap-y-14 md:grid-cols-12 md:gap-x-8">
          <figure className="md:col-span-5">
            <EditorialImage
              image={images.sheep}
              className="arch aspect-[3/4]"
              sizes="(min-width: 768px) 40vw, 100vw"
              parallax={6}
            />
            <figcaption className="eyebrow mt-4 text-muted">Where it begins</figcaption>
          </figure>

          <div className="md:col-span-6 md:col-start-7 md:pt-16">
            <Reveal>
              <SectionLabel className="text-forest">The origin</SectionLabel>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 id="origin-title" className="mt-8 font-serif text-headline font-light text-forest">
                A sheep known for <span className="italic text-clay">its fleece.</span>
              </h2>
            </Reveal>
            <Reveal delay={0.2}>
              <div className="mt-8 max-w-lg space-y-5 text-lg leading-relaxed text-charcoal/80">
                <p>
                  Merino is a breed of sheep first raised in Spain centuries ago,
                  and prized ever since for growing some of the finest wool there
                  is.
                </p>
                <p>
                  Each year the sheep are shorn and their fleece grows back. The
                  wool is cleaned, spun into yarn and knitted into pieces that feel
                  nothing like the scratchy jumpers many of us remember.
                </p>
              </div>
            </Reveal>

            <div className="mt-14 flex items-end gap-6">
              <EditorialImage
                image={images.rawWool}
                className="aspect-square w-36 shrink-0 rounded-full md:w-48"
                sizes="12rem"
              />
              <p className="eyebrow max-w-[14rem] pb-4 text-muted">Raw wool, before it is spun into yarn</p>
            </div>
          </div>
        </Container>
      </section>

      {/* Fineness */}
      <section aria-labelledby="fine-title" className="grain relative overflow-hidden bg-forest-deep py-24 text-ivory md:py-36">
        <Container className="grid gap-16 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <Reveal>
              <SectionLabel className="text-ivory/60">Why it feels different</SectionLabel>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 id="fine-title" className="mt-8 font-serif text-headline font-light">
                It all comes down to <span className="italic text-butter">fineness.</span>
              </h2>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="mt-8 max-w-md leading-relaxed text-ivory/75">
                Wool is measured by the thickness of a single fibre. Merino&apos;s
                fibres are far finer than ordinary wool, and that one difference
                is behind most of what makes it special: the softness, the
                lightness, the drape.
              </p>
            </Reveal>
            <div className="mt-14 hidden items-end gap-5 lg:flex">
              <EditorialImage
                image={images.creamSage}
                className="aspect-square w-40 shrink-0 rounded-full ring-1 ring-ivory/20"
                sizes="10rem"
              />
              <p className="eyebrow pb-3 text-ivory/50">Up close</p>
            </div>
          </div>
          <div className="lg:col-span-7 lg:col-start-6 lg:pt-6">
            <FibreScale />
          </div>
        </Container>
      </section>

      {/* Qualities */}
      <section aria-labelledby="qualities-title" className="bg-ivory py-24 md:py-36">
        <Container className="grid gap-16 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <Reveal>
                <SectionLabel className="text-forest">What you&apos;ll notice</SectionLabel>
              </Reveal>
              <Reveal delay={0.1}>
                <h2 id="qualities-title" className="mt-8 font-serif text-headline font-light text-forest">
                  Comfort you can <span className="italic text-clay">feel.</span>
                </h2>
              </Reveal>
              <div className="relative mt-12 w-4/5 md:w-3/5 lg:w-4/5">
                <EditorialImage
                  image={images.cableStack}
                  className="arch aspect-[3/4]"
                  sizes="(min-width: 1024px) 30vw, 80vw"
                  parallax={5}
                />
                <div className="absolute -bottom-8 -right-10">
                  <RotatingBadge
                    id="qualities-badge"
                    text="Light · Warm · Soft · Lasting · "
                    className="size-28 bg-ivory md:size-32"
                  />
                </div>
              </div>
            </div>
          </div>

          <ul className="lg:col-span-6 lg:col-start-7">
            {qualities.map((q) => (
              <li key={q.title} className="group border-t border-forest/15 last:border-b">
                <Reveal className="py-9 md:py-11">
                  <h3 className="flex items-baseline gap-4 font-serif text-[clamp(1.9rem,3vw,2.75rem)] font-light leading-tight text-forest transition-colors duration-500 group-hover:text-clay">
                    <span aria-hidden="true" className="text-base text-clay">✦</span>
                    <span className="group-hover:italic">{q.title}</span>
                  </h3>
                  <p className="mt-4 max-w-lg pl-8 leading-relaxed text-charcoal/75">{q.body}</p>
                </Reveal>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <Manifesto
        id="merino-summary"
        label="In short"
        text="Fine enough to feel *soft against the skin,* warm enough for *Kathmandu winters,* and light enough to *wear every day.*"
      />

      {/* Comparison */}
      <section aria-labelledby="compare-title" className="grain bg-sand py-24 md:py-36">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <Reveal>
                <SectionLabel className="text-forest">Side by side</SectionLabel>
              </Reveal>
              <Reveal delay={0.1}>
                <h2 id="compare-title" className="mt-8 font-serif text-headline font-light text-forest">
                  Merino, wool <span className="italic">and acrylic.</span>
                </h2>
              </Reveal>
            </div>
            <Reveal delay={0.2} className="self-end lg:col-span-4 lg:col-start-9">
              <p className="leading-relaxed text-charcoal/75">
                Many low-cost sweaters are acrylic, a synthetic yarn. Here is how
                the three compare in everyday wear.
              </p>
            </Reveal>
          </div>

          {/* Phones: one block per quality, all three fibres stacked */}
          <dl className="mt-12 md:hidden">
            {comparison.rows.map((r) => (
              <div key={r.label} className="border-t border-forest/20 py-6">
                <dt className="eyebrow text-forest/70">{r.label}</dt>
                <dd className="mt-4 space-y-2">
                  {r.values.map((v, i) => (
                    <p
                      key={i}
                      className={`flex items-baseline justify-between gap-4 px-4 py-2.5 ${
                        i === 0 ? "bg-forest text-ivory" : "text-charcoal/80"
                      }`}
                    >
                      <span className={`font-serif text-lg ${i === 0 ? "" : "text-forest"}`}>
                        {comparison.columns[i]}
                      </span>
                      <span className="text-right text-sm">{v}</span>
                    </p>
                  ))}
                </dd>
              </div>
            ))}
          </dl>

          <Reveal delay={0.1} className="mt-16 hidden md:block">
            <table className="w-full border-collapse text-left">
              <caption className="sr-only">How merino wool compares with ordinary wool and acrylic</caption>
              <thead>
                <tr className="border-b border-forest/25">
                  <th scope="col" className="w-[22%] py-5 pr-4 align-bottom">
                    <span className="sr-only">Quality</span>
                  </th>
                  {comparison.columns.map((c, i) => (
                    <th
                      key={c}
                      scope="col"
                      className={`px-5 py-6 align-bottom font-serif text-2xl font-light md:text-3xl ${
                        i === 0 ? "bg-forest text-butter" : "text-forest"
                      }`}
                    >
                      {i === 0 ? <span className="italic">{c}</span> : c}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {comparison.rows.map((r) => (
                  <tr key={r.label} className="border-b border-forest/15">
                    <th scope="row" className="eyebrow py-5 pr-4 font-normal text-forest/70">
                      {r.label}
                    </th>
                    {r.values.map((v, i) => (
                      <td
                        key={i}
                        className={`px-5 py-5 leading-snug ${
                          i === 0 ? "bg-forest text-ivory" : "text-charcoal/80"
                        }`}
                      >
                        {v}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </Reveal>
        </Container>
      </section>

      {/* Care at a glance */}
      <section aria-labelledby="glance-title" className="grain relative overflow-hidden bg-clay-deep py-24 text-ivory md:py-32">
        <Container>
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <Reveal>
                <SectionLabel className="text-ivory/60">Care at a glance</SectionLabel>
              </Reveal>
              <Reveal delay={0.1}>
                <h2 id="glance-title" className="mt-8 font-serif text-headline font-light">
                  A little gentleness <span className="italic text-butter">goes a long way.</span>
                </h2>
              </Reveal>
            </div>
            <Reveal delay={0.2} className="self-end lg:col-span-4 lg:col-start-9">
              <p className="leading-relaxed text-ivory/75">
                The symbols you&apos;ll often find on a wool care label. Always
                follow the label on your own piece.
              </p>
            </Reveal>
          </div>
          <Reveal delay={0.1} className="mt-16 border-t border-ivory/20 pt-14 md:mt-20">
            <CareSymbols />
          </Reveal>
        </Container>
      </section>

      {/* Care guide, in detail */}
      <section aria-labelledby="care-title" className="bg-ivory py-24 md:py-36">
        <Container className="grid gap-16 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <Reveal>
                <SectionLabel className="text-forest">Care guide</SectionLabel>
              </Reveal>
              <Reveal delay={0.1}>
                <h2 id="care-title" className="mt-8 font-serif text-headline font-light text-forest">
                  Caring for <span className="italic text-clay">your merino.</span>
                </h2>
              </Reveal>
              <Reveal delay={0.2}>
                <p className="mt-8 max-w-sm leading-relaxed text-charcoal/75">
                  The short version: wash cool, dry flat, fold, and air it out
                  between wears. Here it is step by step.
                </p>
              </Reveal>
              <div className="mt-12 hidden w-2/3 lg:block">
                <EditorialImage image={images.rustTexture} className="arch aspect-[3/4]" sizes="22vw" parallax={5} />
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 lg:col-start-6">
            {care.map((c) => (
              <Reveal key={c.title}>
                <section
                  aria-labelledby={`care-${c.title}`}
                  className="border-t border-forest/15 py-10 md:grid md:grid-cols-[11rem_1fr] md:gap-8 md:py-12"
                >
                  <h3 id={`care-${c.title}`} className="font-serif text-3xl font-light text-forest">
                    {c.title}
                  </h3>
                  <ul className="mt-6 space-y-4 md:mt-1">
                    {c.steps.map((s) => (
                      <li key={s} className="flex gap-4 leading-relaxed text-charcoal/80">
                        <span aria-hidden="true" className="mt-[0.7em] h-px w-4 shrink-0 bg-clay" />
                        {s}
                      </li>
                    ))}
                  </ul>
                </section>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* Full-bleed reminder */}
      <section aria-label="Care in short" className="relative">
        <EditorialImage
          image={images.stackShadow}
          className="h-[75svh] min-h-[28rem] w-full"
          sizes="100vw"
          parallax={8}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/15 to-transparent" />
        <Container className="absolute inset-x-0 bottom-0 pb-14 text-ivory md:pb-20">
          <Reveal>
            <p className="max-w-4xl font-serif text-[clamp(2.5rem,6.4vw,6.5rem)] font-light leading-[0.95]">
              Wash less. Air more. <span className="italic text-butter">Fold, don&apos;t hang.</span>
            </p>
          </Reveal>
        </Container>
      </section>

      {/* FAQ */}
      <section aria-labelledby="faq-title" className="grain bg-moss-deep py-24 text-ivory md:py-36">
        <Container className="grid gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <Reveal>
              <SectionLabel className="text-ivory/60">Good questions</SectionLabel>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 id="faq-title" className="mt-8 font-serif text-headline font-light">
                Things people <span className="italic text-butter">often ask.</span>
              </h2>
            </Reveal>
          </div>
          <div className="lg:col-span-7 lg:col-start-6">
            {faqs.map((f) => (
              <details key={f.q} className="group border-t border-ivory/20 last:border-b">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-7 font-serif text-2xl font-light transition-colors hover:text-butter md:text-3xl [&::-webkit-details-marker]:hidden">
                  <span className="group-open:italic">{f.q}</span>
                  <span
                    aria-hidden="true"
                    className="relative size-4 shrink-0 before:absolute before:inset-x-0 before:top-1/2 before:h-px before:bg-butter after:absolute after:inset-y-0 after:left-1/2 after:w-px after:bg-butter after:transition-transform after:duration-300 group-open:after:scale-y-0"
                  />
                </summary>
                <p className="max-w-2xl pb-8 leading-relaxed text-ivory/75">{f.a}</p>
              </details>
            ))}
          </div>
        </Container>
      </section>

      {/* Ask us */}
      <section className="overflow-hidden bg-ivory py-24 md:py-32">
        <Container className="grid items-center gap-14 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-4">
            <EditorialImage
              image={images.heldStack}
              className="arch aspect-[3/4]"
              sizes="(min-width: 768px) 30vw, 100vw"
              parallax={5}
            />
          </div>
          <div className="md:col-span-7 md:col-start-6">
            <Reveal>
              <h2 className="font-serif text-[clamp(3rem,7vw,7.5rem)] font-light leading-[0.9] text-forest">
                A question about <span className="italic text-clay">a piece?</span>
              </h2>
            </Reveal>
            <Reveal delay={0.15}>
              <p className="mt-8 max-w-md text-lg leading-relaxed text-charcoal/75">
                Ask us anything, from fit to fabric to care. We reply to every
                message on Instagram.
              </p>
              <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
                <ButtonLink href={site.instagramDm} external>
                  <InstagramIcon /> Message us
                </ButtonLink>
                <ArrowLink href="/collections" className="text-forest">
                  See the collections
                </ArrowLink>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>
    </>
  );
}
