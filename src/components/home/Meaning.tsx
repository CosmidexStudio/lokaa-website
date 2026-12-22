import { images } from "@/content/images";
import { EditorialImage } from "@/components/ui/EditorialImage";
import { Reveal } from "@/components/ui/Reveal";
import { ArrowLink } from "@/components/ui/primitives";

/** Colour chapter in butter: what the name means, between two everyday moments. */
export function Meaning() {
  return (
    <section aria-labelledby="meaning-title" className="grid bg-butter md:grid-cols-2 lg:grid-cols-12">
      <EditorialImage
        image={images.wrapTopRedSip}
        className="aspect-[4/5] md:aspect-auto md:min-h-[44rem] lg:col-span-5"
        sizes="(min-width: 1024px) 42vw, (min-width: 768px) 50vw, 100vw"
        parallax={5}
      />
      <div className="grain flex flex-col justify-center px-5 py-20 text-forest-deep md:px-10 lg:col-span-4">
        <Reveal>
          <h2
            id="meaning-title"
            className="font-serif text-[clamp(3rem,5vw,5.25rem)] font-light leading-[0.94]"
          >
            More than <span className="italic text-clay-deep">what you wear.</span>
          </h2>
          <p className="mt-8 max-w-md text-lg leading-relaxed">
            LOKAA comes from the Sanskrit word <em>Loka</em>, meaning “world.”
            We make knits for yours: the slow mornings, the walk home, the cup
            of tea held in both hands.
          </p>
          <ArrowLink href="/our-story" className="mt-8">
            Read our story
          </ArrowLink>
        </Reveal>
      </div>
      <EditorialImage
        image={images.wrapTopRedCoffee}
        className="hidden lg:col-span-3 lg:block"
        sizes="25vw"
        parallax={5}
      />
    </section>
  );
}
