import { images } from "@/content/images";
import { EditorialImage } from "@/components/ui/EditorialImage";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/primitives";

/**
 * Full-bleed pair of photographs with an ivory arch card set over the
 * seam, carrying the brand philosophy.
 */
export function Diptych() {
  return (
    <section aria-labelledby="philosophy-title" className="relative bg-ivory">
      <div className="grid md:grid-cols-2">
        <EditorialImage
          image={images.creamCardigan}
          className="aspect-[4/5] md:aspect-auto md:h-[110vh]"
          sizes="(min-width: 768px) 50vw, 100vw"
          parallax={6}
          quality={85}
        />
        <EditorialImage
          image={images.sleeveReach}
          className="hidden md:block md:h-[110vh]"
          sizes="50vw"
          parallax={10}
          quality={85}
        />
      </div>

      <div className="relative z-10 -mt-24 px-5 pb-20 md:absolute md:inset-0 md:mt-0 md:flex md:items-center md:justify-center md:p-0">
        <Reveal y={60}>
          <div className="arch mx-auto max-w-md bg-ivory px-8 pb-12 pt-24 text-center shadow-[0_40px_80px_-40px_rgba(6,42,41,0.45)] md:w-[min(32vw,30rem)] md:max-w-none md:px-12 md:pb-14 md:pt-32">
            <SectionLabel className="justify-center text-forest">
              Our philosophy
            </SectionLabel>
            <h2
              id="philosophy-title"
              className="mt-8 font-serif text-[clamp(2.4rem,3.6vw,3.75rem)] font-light leading-[1] text-forest"
            >
              Your world.
              <br />
              Your comfort.
              <br />
              <span className="italic text-clay">Your story.</span>
            </h2>
            <p className="mx-auto mt-8 max-w-xs text-sm leading-relaxed text-charcoal/75">
              Clothing is more than fabric, colours or fashion. Everyone
              deserves to feel comfortable, confident and beautiful in what they
              wear. Every LOKAA piece begins there.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
