import type { Metadata } from "next";

import { images } from "@/content/images";
import { pageMetadata } from "@/lib/metadata";
import { site } from "@/lib/site";
import { InstagramIcon } from "@/components/brand/InstagramIcon";
import { CareSymbols } from "@/components/merino/CareSymbols";
import { FibreScale } from "@/components/merino/FibreScale";
import { EditorialImage } from "@/components/ui/EditorialImage";
import { ArrowLink, ButtonLink, Container } from "@/components/ui/primitives";

export const metadata: Metadata = pageMetadata({
  title: "Merino Wool Guide & Care",
  description:
    "LOKAA's knits are 100% merino wool. Why merino feels softer than ordinary wool, how it compares with acrylic, and how to wash, dry and store it so it lasts.",
  path: "/merino",
  image: images.cardiganOliveFront,
});

/* ------------------------------------------------------------------ */
/* Content. General facts about the fibre, plus what LOKAA confirmed:  */
/* its knits are 100% merino wool and machine knitted. Nothing here     */
/* says where the wool comes from, as that is not confirmed.            */
/* ------------------------------------------------------------------ */

const qualities = [
  {
    title: "Soft, not scratchy",
    body: "Coarse fibres prickle against the skin. Merino's fine ones simply bend away.",
  },
  {
    title: "Warm without the bulk",
    body: "Each fibre has a natural wave that traps pockets of air, so a light knit stays warm.",
  },
  {
    title: "Breathes with you",
    body: "It draws moisture away from the skin, from a cold morning to a warm room.",
  },
  {
    title: "Stays fresh for longer",
    body: "Merino resists odour. It usually needs a good airing rather than a wash.",
  },
];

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
    q: "How is it different from acrylic?",
    a: "Acrylic is a synthetic yarn. It can feel soft at first, but it traps sweat, holds on to odour, and pills and loses its shape sooner. Merino breathes, resists odour and lasts for years with care.",
  },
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

/** Opens and closes: a question, or one part of the care guide. */
function Fold({
  title,
  children,
  open,
  mark,
}: {
  title: string;
  children: React.ReactNode;
  open?: boolean;
  /** Colour of the plus sign. */
  mark: string;
}) {
  return (
    <details open={open} className="group border-t border-current/20 last:border-b">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 [&::-webkit-details-marker]:hidden">
        <h3 className="font-serif text-2xl font-light leading-tight md:text-3xl">{title}</h3>
        <span
          aria-hidden="true"
          className={`relative size-4 shrink-0 before:absolute before:inset-x-0 before:top-1/2 before:h-px before:bg-current after:absolute after:inset-y-0 after:left-1/2 after:w-px after:bg-current after:transition-transform after:duration-300 group-open:after:scale-y-0 ${mark}`}
        />
      </summary>
      <div className="max-w-2xl pb-8 leading-relaxed">{children}</div>
    </details>
  );
}

export default function MerinoPage() {
  return (
    <>
      {/* Opening: the stitches, up close, with the word laid across them */}
      <header className="relative isolate overflow-hidden bg-moss-deep text-ivory">
        <div className="absolute inset-x-0 top-0 -z-[1] h-[62svh] lg:inset-y-0 lg:left-auto lg:h-auto lg:w-[60vw]">
          <EditorialImage
            image={images.cardiganOliveButton}
            className="h-full bg-moss-deep!"
            sizes="(min-width: 1024px) 60vw, 100vw"
            reveal={false}
            priority
            quality={85}
          />
          {/* Keeps the menu readable, and settles the photo into the page colour */}
          <div className="absolute inset-0 bg-linear-to-b from-moss-deep/80 via-transparent via-35% to-moss-deep lg:to-transparent" />
          <div className="absolute inset-y-0 left-0 hidden w-1/3 bg-linear-to-r from-moss-deep to-transparent lg:block" />
        </div>

        <Container className="flex flex-col pb-20 pt-[40svh] lg:min-h-svh lg:justify-between lg:pb-10 lg:pt-44">
          <div className="order-2 mt-10 max-w-md lg:order-1 lg:mt-0">
            <p className="font-serif text-[clamp(1.9rem,2.9vw,2.9rem)] font-light leading-[1.1]">
              The only wool in our knits, from cuff to collar. Nothing else is mixed in.
            </p>
            <p className="mt-8 flex flex-wrap gap-x-8 gap-y-2">
              <a href="#care" className="link-underline py-2">How to care for it</a>
              <a href="#questions" className="link-underline py-2">Common questions</a>
            </p>
          </div>
          <h1 className="order-1 animate-rise select-none font-serif text-[31vw] font-light italic leading-[0.78] tracking-[-0.04em] text-butter lg:order-2 lg:text-[min(29vw,66svh)]">
            Merino
          </h1>
        </Container>
      </header>

      {/* Why it feels the way it does */}
      <section aria-labelledby="fine-title" className="bg-ivory py-20 text-forest md:py-32">
        <Container>
          <div className="grid gap-14 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-5">
              <h2 id="fine-title" className="font-serif text-headline font-light">
                It all comes down to fineness.
              </h2>
              <p className="mt-7 max-w-md text-lg leading-relaxed text-charcoal/85">
                Merino&apos;s fibres are far finer than ordinary wool. That one
                difference is behind most of what you&apos;ll notice when you wear it.
              </p>
            </div>
            <div className="lg:col-span-7 lg:pt-3">
              <FibreScale />
            </div>
          </div>
          <dl className="mt-20 grid gap-x-8 gap-y-10 sm:grid-cols-2 md:mt-28 lg:grid-cols-4">
            {qualities.map((q) => (
              <div key={q.title}>
                <dt className="font-serif text-3xl font-light leading-tight">{q.title}</dt>
                <dd className="mt-3 max-w-xs leading-relaxed text-charcoal/85">{q.body}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      {/* Care: the label symbols, then the detail for whoever wants it */}
      <section
        id="care"
        aria-labelledby="care-title"
        className="grain scroll-mt-16 bg-clay-deep pb-20 pt-20 text-ivory md:pb-64 md:pt-32"
      >
        <Container>
          <h2 id="care-title" className="font-serif text-[clamp(3rem,8vw,8.5rem)] font-light leading-[0.9] tracking-[-0.02em]">
            Wash cool, dry flat, fold.
          </h2>
          <div className="mt-14 grid gap-16 md:mt-20 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-5">
              <CareSymbols />
              <p className="mt-12 max-w-sm leading-relaxed text-ivory/85">
                These are the symbols you&apos;ll often find on a wool care label.
                Always follow the label on your own piece.
              </p>
            </div>
            <div className="lg:col-span-6 lg:col-start-7">
              {care.map((c, i) => (
                <Fold key={c.title} title={c.title} open={i === 0} mark="text-butter">
                  <ul className="list-disc space-y-3 pl-5 text-ivory/85 marker:text-butter">
                    {c.steps.map((s) => (
                      <li key={s}>{s}</li>
                    ))}
                  </ul>
                </Fold>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* Questions, ending with the way to ask your own */}
      <section
        id="questions"
        aria-labelledby="faq-title"
        className="relative scroll-mt-16 bg-ivory pb-40 pt-20 text-forest md:pb-52 md:pt-28"
      >
        <Container className="grid gap-14 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-7 lg:col-span-6">
            <h2 id="faq-title" className="font-serif text-headline font-light">
              Things people often ask.
            </h2>
            <div className="mt-10">
              {faqs.map((f) => (
                <Fold key={f.q} title={f.q} mark="text-clay">
                  <p className="text-charcoal/85">{f.a}</p>
                </Fold>
              ))}
            </div>
            <p className="mt-12 max-w-md text-lg leading-relaxed text-charcoal/85">
              Something else? Ask us on Instagram, from price and size to care.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-x-8 gap-y-4">
              <ButtonLink href={site.instagramDm} external>
                <InstagramIcon /> Message us
                <span className="sr-only">(opens Instagram in a new tab)</span>
              </ButtonLink>
              <ArrowLink href="/collections">See the collection</ArrowLink>
            </div>
          </div>
          <div className="hidden md:col-span-5 md:block lg:col-start-8">
            <EditorialImage
              image={images.wrapTopRedCoffee}
              className="aspect-[4/5] md:-mt-64"
              sizes="40vw"
            />
          </div>
        </Container>
      </section>
    </>
  );
}
