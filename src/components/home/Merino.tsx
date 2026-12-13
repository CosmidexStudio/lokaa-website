import { images } from "@/content/images";
import { EditorialImage } from "@/components/ui/EditorialImage";
import { Reveal } from "@/components/ui/Reveal";
import { ArrowLink, Container, SectionLabel } from "@/components/ui/primitives";

const qualities = [
  {
    title: "Naturally soft",
    body: "Fine merino fibres sit gently against the skin, without the itch of coarser wool.",
  },
  {
    title: "Breathable",
    body: "Merino lets air move through it, so you stay comfortable indoors and out.",
  },
  {
    title: "Temperature regulating",
    body: "Warm on cold mornings, never stifling. Merino adapts as your day does.",
  },
  {
    title: "Kind to the earth",
    body: "A natural, renewable fibre that is biodegradable at the end of its long life.",
  },
];

/** Colour chapter in moss: the fibre story, set big. */
export function Merino() {
  return (
    <section
      aria-labelledby="merino-title"
      className="grain relative overflow-hidden bg-moss-deep pb-24 pt-24 text-ivory md:pb-36 md:pt-32"
    >
      <Container>
        <SectionLabel className="text-ivory/60">
          The fibre
        </SectionLabel>

        <h2
          id="merino-title"
          className="mt-8 font-serif text-[24vw] font-light italic leading-[0.8] tracking-[-0.03em] text-butter/90 md:text-[17vw]"
        >
          Merino
        </h2>

        <div className="mt-12 grid gap-14 md:mt-16 md:grid-cols-12 md:gap-8">
          <div className="order-3 md:order-none md:col-span-3 md:mt-40">
            <EditorialImage
              image={images.knitTrio}
              className="aspect-[4/5]"
              sizes="(min-width: 768px) 24vw, 100vw"
            />
            <p className="eyebrow mt-4 text-ivory/55">Mustard, cream and camel</p>
          </div>

          <div className="md:col-span-5 md:col-start-5">
            <Reveal>
              <p className="font-serif text-[clamp(2rem,3.2vw,3.25rem)] font-light leading-[1.08]">
                One of the finest, softest wools in the world,{" "}
                <span className="italic text-butter">chosen for how it feels.</span>
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-8 max-w-lg leading-relaxed text-ivory/75">
                Merino keeps you warm without weight. It is the kind of comfort
                you forget you are wearing, from the first cold Kathmandu
                morning to the last.
              </p>
            </Reveal>

            <ul className="mt-14">
              {qualities.map((q, i) => (
                <li key={q.title}>
                <Reveal delay={0.05 + i * 0.07}>
                  <div className="border-t border-ivory/20 py-6">
                    <div>
                      <h3 className="font-serif text-2xl">{q.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-ivory/70">{q.body}</p>
                    </div>
                  </div>
                </Reveal>
                </li>
              ))}
            </ul>

            <Reveal delay={0.2}>
              <ArrowLink href="/merino" className="mt-10 text-butter">
                Merino explained, and how to care for it
              </ArrowLink>
            </Reveal>
          </div>

          <div className="order-first md:order-none md:col-span-3 md:col-start-10 md:-mt-[16vw]">
            <EditorialImage
              image={images.oliveSky}
              className="arch aspect-[3/4]"
              sizes="(min-width: 768px) 25vw, 100vw"
              parallax={6}
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
