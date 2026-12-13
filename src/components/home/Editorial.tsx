import { images } from "@/content/images";
import { EditorialImage } from "@/components/ui/EditorialImage";
import { Reveal } from "@/components/ui/Reveal";
import { Container, SectionLabel } from "@/components/ui/primitives";

/**
 * Campaign-style spread: mixed proportions, arch frames, short captions.
 * Carries a feeling rather than products.
 */
export function Editorial() {
  return (
    <section aria-labelledby="editorial-title" className="overflow-hidden bg-ivory py-24 md:py-40">
      <Container>
        <div className="grid gap-y-14 md:grid-cols-12 md:gap-x-8">
          <div className="md:col-span-6">
            <Reveal>
              <SectionLabel className="text-forest">
                Everyday moments
              </SectionLabel>
            </Reveal>
            <Reveal delay={0.1}>
              <h2
                id="editorial-title"
                className="mt-8 font-serif text-[clamp(3rem,7vw,7.5rem)] font-light leading-[0.9] text-forest"
              >
                In everyday <span className="italic text-clay">light.</span>
              </h2>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="mt-8 max-w-md leading-relaxed text-charcoal/75">
                Morning light through the window. A warm cup between your hands.
                The softness of wool as the day begins. LOKAA is made for these
                moments: simple, unhurried and entirely your own.
              </p>
            </Reveal>
          </div>

          <figure className="md:col-span-4 md:col-start-9 md:row-span-2">
            <EditorialImage
              image={images.rustWind}
              className="arch aspect-[3/5]"
              sizes="(min-width: 768px) 32vw, 100vw"
              parallax={7}
            />
            <figcaption className="eyebrow mt-4 text-muted">Out in the wind</figcaption>
          </figure>

          <figure className="md:col-span-3 md:col-start-1 md:mt-10">
            <EditorialImage
              image={images.rustHands}
              className="aspect-[4/5]"
              sizes="(min-width: 768px) 24vw, 100vw"
            />
            <figcaption className="eyebrow mt-4 text-muted">Cable, close</figcaption>
          </figure>

          <figure className="md:col-span-4 md:col-start-4 md:mt-40">
            <EditorialImage
              image={images.morningCup}
              className="aspect-[4/3]"
              sizes="(min-width: 768px) 33vw, 100vw"
              parallax={5}
            />
            <figcaption className="eyebrow mt-4 text-muted">Slow mornings</figcaption>
          </figure>

          <div className="md:col-span-7 md:col-start-2 md:mt-24">
            <Reveal>
              <blockquote className="font-serif text-[clamp(2rem,4vw,3.75rem)] font-light italic leading-[1.05] text-forest">
                “Because sometimes, the most meaningful things are the simplest
                ones.”
              </blockquote>
            </Reveal>
          </div>

          <figure className="md:col-span-3 md:col-start-10 md:mt-12">
            <EditorialImage
              image={images.mohairGlow}
              className="aspect-[3/4] rounded-full"
              sizes="(min-width: 768px) 24vw, 100vw"
            />
          </figure>
        </div>
      </Container>
    </section>
  );
}
