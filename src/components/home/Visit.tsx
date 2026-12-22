import { images } from "@/content/images";
import { site } from "@/lib/site";
import { EditorialImage } from "@/components/ui/EditorialImage";
import { Reveal } from "@/components/ui/Reveal";
import { ButtonLink } from "@/components/ui/primitives";

/** Colour chapter in clay: where to find LOKAA in person. */
export function Visit() {
  return (
    <section aria-labelledby="visit-title" className="grain bg-clay-deep text-ivory">
      <div className="grid md:grid-cols-2">
        <div className="flex flex-col justify-center px-5 py-20 md:px-10 md:py-28 lg:px-16">
          <Reveal>
            <h2
              id="visit-title"
              className="font-serif text-[clamp(3rem,6vw,6.25rem)] font-light leading-[0.92]"
            >
              Come and <span className="italic text-butter">feel the wool.</span>
            </h2>
            <p className="mt-8 max-w-md text-lg leading-relaxed text-ivory/85">
              Wool is best understood in your hands. Find our store in{" "}
              {site.location.area}, {site.location.city}, by the Ganesh temple.
            </p>
            <ButtonLink href={site.location.directionsUrl} external tone="ivory" className="mt-10">
              Get directions
              <span className="sr-only">(opens in a new tab)</span>
            </ButtonLink>
          </Reveal>
        </div>
        <EditorialImage
          image={{ ...images.collaredCaramelBack, focus: "50% 12%" }}
          className="aspect-[4/5] md:aspect-auto md:min-h-[44rem]"
          sizes="(min-width: 768px) 50vw, 100vw"
        />
      </div>
    </section>
  );
}
