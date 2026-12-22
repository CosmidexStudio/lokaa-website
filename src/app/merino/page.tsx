import type { Metadata } from "next";

import { images } from "@/content/images";
import { pageMetadata } from "@/lib/metadata";
import { site } from "@/lib/site";
import { InstagramIcon } from "@/components/brand/InstagramIcon";
import { CareSymbols } from "@/components/merino/CareSymbols";
import { FibreScale } from "@/components/merino/FibreScale";
import { EditorialImage } from "@/components/ui/EditorialImage";
import { Reveal } from "@/components/ui/Reveal";
import { ArrowLink, ButtonLink, Container, SectionLabel } from "@/components/ui/primitives";

export const metadata: Metadata = pageMetadata({
  title: "Merino Wool Guide & Care",
  description:
    "LOKAA's knits are 100% merino wool. Why merino feels softer than ordinary wool, how it compares with acrylic, and how to wash, dry and store it so it lasts.",
  path: "/merino",
  image: images.sheepMist,
});

/* ------------------------------------------------------------------ */
/* Content. General facts about the fibre, plus what LOKAA confirmed:  */
/* its knits are 100% merino wool and machine knitted. Nothing here     */
/* says where the wool comes from, as that is not confirmed.            */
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
      "Never tumble dry; the heat and tumbling can shrink it.",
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
      "Fold your knits and keep them in a drawer or on a shelf.",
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
                <span className="text-base text-ivory/75">(n.)</span>
              </p>
              <p className="mt-2 leading-relaxed text-ivory/80">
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

      {/* LOKAA's own knits */}
      <section aria-labelledby="ours-title" className="bg-ivory py-20 md:py-28">
        <Container className="grid gap-10 md:grid-cols-12 md:items-center md:gap-8">
          <div className="grid grid-cols-2 gap-3 md:col-span-6 md:gap-5">
            <EditorialImage
              image={images.wrapTopMustardBackTie}
              className="aspect-[4/5]"
              sizes="(min-width: 768px) 25vw, 50vw"
            />
            <EditorialImage
              image={images.cardiganOliveFront}
              className="aspect-[4/5]"
              sizes="(min-width: 768px) 25vw, 50vw"
            />
          </div>
          <div className="md:col-span-5 md:col-start-8">
            <Reveal>
              <h2 id="ours-title" className="font-serif text-headline font-light text-forest">
                Our knits are <span className="italic text-clay">100% merino.</span>
              </h2>
              <div className="mt-7 max-w-lg space-y-4 text-lg leading-relaxed text-charcoal/85">
                <p>
                  Every LOKAA piece is merino wool from cuff to collar, with no
                  acrylic or other fibres mixed in.
                </p>
                <p>
                  They are machine knitted, which keeps the stitches even and the
                  finish smooth.
                </p>
              </div>
              <ButtonLink href="/collections" className="mt-9">
                See the collection
              </ButtonLink>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* Fineness */}
      <section aria-labelledby="fine-title" className="grain relative overflow-hidden bg-forest-deep py-20 text-ivory md:py-28">
        <Container className="grid gap-16 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <Reveal>
              <SectionLabel className="text-ivory/75">Why it feels different</SectionLabel>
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
          </div>
          <div className="lg:col-span-7 lg:col-start-6 lg:pt-6">
            <FibreScale />
          </div>
        </Container>
      </section>

      {/* Qualities */}
      <section aria-labelledby="qualities-title" className="bg-ivory py-20 md:py-28">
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
                  image={images.aiStack}
                  className="aspect-[4/5]"
                  sizes="(min-width: 1024px) 30vw, 80vw"
                  parallax={5}
                />
              </div>
            </div>
          </div>

          <ul className="lg:col-span-6 lg:col-start-7">
            {qualities.map((q) => (
              <li key={q.title} className="group border-t border-forest/15 last:border-b">
                <Reveal className="py-6 md:py-7">
                  <h3 className="flex items-baseline gap-4 font-serif text-[clamp(1.9rem,3vw,2.75rem)] font-light leading-tight text-forest transition-colors duration-500 group-hover:text-clay">
                    <span aria-hidden="true" className="text-base text-clay">✦</span>
                    <span className="group-hover:italic">{q.title}</span>
                  </h3>
                  <p className="mt-4 max-w-lg pl-8 leading-relaxed text-charcoal/85">{q.body}</p>
                </Reveal>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* Comparison */}
      <section aria-labelledby="compare-title" className="grain bg-sand py-20 md:py-28">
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
              <p className="leading-relaxed text-charcoal/85">
                Many sweaters are acrylic, a synthetic yarn. Here is how the three
                compare in everyday wear.
              </p>
            </Reveal>
          </div>

          {/* Phones: one block per quality, all three fibres stacked */}
          <dl className="mt-12 md:hidden">
            {comparison.rows.map((r) => (
              <div key={r.label} className="border-t border-forest/20 py-6">
                <dt className="eyebrow text-forest/85">{r.label}</dt>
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
                    <th scope="row" className="eyebrow py-5 pr-4 font-normal text-forest/85">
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
      <section id="care" aria-labelledby="glance-title" className="scroll-mt-16 grain relative overflow-hidden bg-clay-deep py-20 text-ivory md:py-28">
        <Container>
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <Reveal>
                <SectionLabel className="text-ivory/75">Care at a glance</SectionLabel>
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
      <section aria-labelledby="care-title" className="bg-ivory py-20 md:py-28">
        <Container className="grid gap-10 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <h2 id="care-title" className="font-serif text-headline font-light text-forest">
              Step <span className="italic text-clay">by step.</span>
            </h2>
            <p className="mt-6 max-w-sm leading-relaxed text-charcoal/85">
              The short version: wash cool, dry flat, fold, and air it out
              between wears.
            </p>
          </div>
          <div className="lg:col-span-7 lg:col-start-6">
            {care.map((c, i) => (
              <details key={c.title} open={i === 0} className="group border-t border-forest/20 last:border-b">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 font-serif text-3xl font-light text-forest transition-colors hover:text-clay [&::-webkit-details-marker]:hidden">
                  <h3 className="group-open:italic">{c.title}</h3>
                  <span
                    aria-hidden="true"
                    className="relative size-4 shrink-0 before:absolute before:inset-x-0 before:top-1/2 before:h-px before:bg-clay after:absolute after:inset-y-0 after:left-1/2 after:w-px after:bg-clay after:transition-transform after:duration-300 group-open:after:scale-y-0"
                  />
                </summary>
                <ul className="space-y-3.5 pb-8">
                  {c.steps.map((s) => (
                    <li key={s} className="flex gap-4 leading-relaxed text-charcoal/85">
                      <span aria-hidden="true" className="mt-[0.8em] h-px w-4 shrink-0 bg-clay" />
                      {s}
                    </li>
                  ))}
                </ul>
              </details>
            ))}
          </div>
        </Container>
      </section>

      {/* FAQ */}
      <section aria-labelledby="faq-title" className="grain bg-moss-deep py-20 text-ivory md:py-28">
        <Container className="grid gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <Reveal>
              <SectionLabel className="text-ivory/75">Good questions</SectionLabel>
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
      <section className="overflow-hidden bg-ivory py-20 md:py-28">
        <Container className="grid items-center gap-14 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-4">
            <EditorialImage
              image={images.wrapTopRedCoffee}
              className="aspect-[4/5]"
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
              <p className="mt-8 max-w-md text-lg leading-relaxed text-charcoal/85">
                Ask us anything, from price and size to care. We reply to every
                message on Instagram.
              </p>
              <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
                <ButtonLink href={site.instagramDm} external>
                  <InstagramIcon /> Message us
                </ButtonLink>
                <ArrowLink href="/collections" className="text-forest">
                  See the collection
                </ArrowLink>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>
    </>
  );
}
