import { images } from "@/content/images";
import { RotatingBadge } from "@/components/brand/RotatingBadge";
import { EditorialImage } from "@/components/ui/EditorialImage";
import { Reveal } from "@/components/ui/Reveal";
import { ArrowLink, Container } from "@/components/ui/primitives";

const qualities = [
  {
    title: "Naturally soft",
    body: "Fine merino fibres sit gently against the skin, without the itch of coarser wool.",
  },
  {
    title: "Warm, never stifling",
    body: "It holds warmth in the cold and lets air through indoors, so one knit suits the whole day.",
  },
  {
    title: "Evenly knitted",
    body: "Our pieces are machine knitted, which keeps every stitch regular and the finish smooth.",
  },
];

/** Colour chapter in moss: what every piece is made of. */
export function Merino() {
  return (
    <section
      aria-labelledby="merino-title"
      className="grain relative overflow-hidden bg-moss-deep py-20 text-ivory md:py-28"
    >
      <Container className="grid gap-12 md:grid-cols-12 md:items-center md:gap-8">
        <div className="relative md:col-span-5">
          <EditorialImage
            image={images.batwingOatClose}
            className="arch aspect-[4/5]"
            sizes="(min-width: 768px) 40vw, 100vw"
            parallax={5}
          />
          <RotatingBadge
            id="merino-badge"
            tone="ivory"
            text="Soft · Warm · Breathable · Natural · "
            className="absolute! -bottom-8 right-4 size-28 bg-moss-deep md:-right-10 md:size-36"
          />
        </div>

        <div className="md:col-span-6 md:col-start-7">
          <h2
            id="merino-title"
            className="font-serif text-[clamp(3.25rem,7.4vw,7.5rem)] font-light leading-[0.9] tracking-[-0.02em]"
          >
            100% <span className="italic text-butter">merino wool.</span>
          </h2>
          <Reveal>
            <p className="mt-7 max-w-lg text-lg leading-relaxed text-ivory/85">
              Every LOKAA knit is made from one of the softest wools there is,
              and nothing else.
            </p>
          </Reveal>

          <ul className="mt-10">
            {qualities.map((q) => (
              <li key={q.title} className="border-t border-ivory/25 py-5">
                <h3 className="font-serif text-2xl md:text-3xl">{q.title}</h3>
                <p className="mt-1.5 max-w-lg leading-relaxed text-ivory/80">{q.body}</p>
              </li>
            ))}
          </ul>

          <ArrowLink href="/merino" className="mt-6 text-butter">
            About merino, and how to care for it
          </ArrowLink>
        </div>
      </Container>
    </section>
  );
}
