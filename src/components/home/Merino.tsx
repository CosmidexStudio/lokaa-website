import { images } from "@/content/images";
import { KnitEdge } from "@/components/knit/KnitEdge";
import { Yarn } from "@/components/knit/Yarn";
import { EditorialImage } from "@/components/ui/EditorialImage";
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

/** What every piece is made of. The photo is worked across the knitted edge. */
export function Merino() {
  return (
    <section
      aria-labelledby="merino-title"
      className="relative isolate bg-ivory pb-28 pt-36 text-ivory md:pb-36 md:pt-72"
    >
      <div className="grain absolute! inset-x-0 bottom-0 top-36 -z-[2] bg-moss-deep md:top-72">
        <KnitEdge className="text-moss-deep" />
      </div>
      <Yarn route="merino" />
      <Container className="grid gap-14 md:grid-cols-12 md:gap-8">
        <div className="-mt-16 mr-10 md:col-span-5 md:-mt-40 md:mr-0">
          <div data-yarn="photo">
            <EditorialImage
              image={images.batwingOatClose}
              className="arch aspect-[4/5]"
              sizes="(min-width: 768px) 40vw, 100vw"
            />
          </div>
        </div>

        <div className="md:col-span-6 md:col-start-7 md:pt-24">
          <h2
            id="merino-title"
            className="font-serif text-[clamp(3.75rem,9.4vw,10rem)] font-light leading-[0.82] tracking-[-0.03em]"
          >
            100% <span className="block italic text-butter">merino wool.</span>
          </h2>
          <dl className="mt-14 space-y-8 lg:mt-20">
            {qualities.map((q) => (
              <div key={q.title} className="grid gap-x-8 gap-y-1 lg:grid-cols-[2fr_3fr]">
                <dt className="font-serif text-2xl leading-tight md:text-3xl">{q.title}</dt>
                <dd className="max-w-md leading-relaxed text-ivory/85">{q.body}</dd>
              </div>
            ))}
          </dl>
          <ArrowLink href="/merino" className="mt-12 text-butter">
            About merino, and how to care for it
          </ArrowLink>
        </div>
      </Container>
    </section>
  );
}
