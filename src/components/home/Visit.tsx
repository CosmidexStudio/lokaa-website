import { images } from "@/content/images";
import { site } from "@/lib/site";
import { EditorialImage } from "@/components/ui/EditorialImage";
import { ButtonLink } from "@/components/ui/primitives";

/** The store, in two photographs, with the invitation set in an arch over the seam. */
export function Visit() {
  return (
    <section aria-labelledby="visit-title" className="relative bg-ivory">
      <div className="grid md:grid-cols-2">
        <EditorialImage
          image={images.collaredCaramelBack}
          className="aspect-[4/5] md:aspect-auto md:h-[max(46rem,58vw)]"
          sizes="(min-width: 768px) 50vw, 100vw"
          parallax={5}
        />
        <EditorialImage
          image={images.collaredCaramelCuff}
          className="hidden md:block md:h-[max(46rem,58vw)]"
          sizes="50vw"
          parallax={8}
        />
      </div>
      <div className="relative z-10 -mt-32 px-5 pb-16 md:absolute md:inset-x-0 md:bottom-0 md:mt-0 md:flex md:justify-center md:p-0">
        <div className="arch bg-clay-deep px-8 pb-16 pt-28 text-center text-ivory md:w-[min(40vw,34rem)] md:px-12 md:pb-20 md:pt-40">
          <h2
            id="visit-title"
            className="font-serif text-[clamp(3rem,4.6vw,5rem)] font-light leading-[0.94]"
          >
            Come and feel the wool.
          </h2>
          <p className="mx-auto mt-6 max-w-xs text-lg leading-relaxed text-ivory/90">
            Find our store in {site.location.area}, {site.location.city}, by the Ganesh temple.
          </p>
          <ButtonLink href={site.location.directionsUrl} external tone="ivory" className="mt-8">
            Get directions
            <span className="sr-only">(opens in a new tab)</span>
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
