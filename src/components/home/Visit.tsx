import { site } from "@/lib/site";
import { InstagramIcon } from "@/components/brand/InstagramIcon";
import { RotatingBadge } from "@/components/brand/RotatingBadge";
import { LocationMap } from "@/components/ui/LocationMap";
import { Reveal } from "@/components/ui/Reveal";
import { ArrowLink, SectionLabel } from "@/components/ui/primitives";

/** Colour chapter in clay: where LOKAA lives, and how to order. */
export function Visit() {
  return (
    <section aria-labelledby="visit-title" className="grain bg-clay-deep text-ivory">
      <div className="grid lg:grid-cols-2">
        <div className="relative flex flex-col justify-between px-5 py-24 md:px-10 md:py-32 lg:min-h-svh lg:px-16">
          <div className="absolute right-5 top-20 hidden md:right-10 md:top-24 md:block">
            <RotatingBadge
              id="visit-badge"
              tone="ivory"
              text="Chabahil Ganeshthan · Kathmandu · Nepal · "
              className="size-28 lg:size-32"
            />
          </div>
          <div>
            <Reveal>
              <SectionLabel className="text-ivory/60">
                Visit &amp; order
              </SectionLabel>
            </Reveal>
            <Reveal delay={0.1}>
              <h2
                id="visit-title"
                className="mt-10 font-serif text-[clamp(3rem,6.5vw,7rem)] font-light leading-[0.9]"
              >
                Come and <span className="italic text-butter">feel the wool.</span>
              </h2>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="mt-10 max-w-md leading-relaxed text-ivory/80">
                Wool is best understood in your hands. Find our store in{" "}
                {site.location.area}, by the Ganesh temple, or send us a
                message on Instagram. We are happy to help with sizes, colours
                and delivery anywhere in Nepal.
              </p>
            </Reveal>
          </div>

          <Reveal delay={0.25}>
            <dl className="mt-16 grid grid-cols-2 gap-6 border-t border-ivory/20 pt-8 text-sm">
              <div>
                <dt className="eyebrow text-ivory/55">Store</dt>
                <dd className="mt-2 font-serif text-2xl leading-tight">
                  {site.location.area}, {site.location.city}
                </dd>
              </div>
              <div>
                <dt className="eyebrow text-ivory/55">Delivery</dt>
                <dd className="mt-2 font-serif text-2xl leading-tight">Nationwide, across Nepal</dd>
              </div>
            </dl>
            <div className="mt-10 flex flex-wrap items-center gap-x-10 gap-y-6">
              <a
                href={site.instagram.url}
                target="_blank"
                rel="noopener noreferrer"
                className="eyebrow inline-flex min-h-12 items-center gap-3 bg-ivory px-8 py-4 text-clay-deep transition-colors duration-500 hover:bg-butter"
              >
                <InstagramIcon /> Message us on Instagram
              </a>
              <ArrowLink href={site.location.directionsUrl} external className="text-ivory">
                Get directions
              </ArrowLink>
            </div>
          </Reveal>
        </div>

        {/* The neighbourhood: Chabahil Ganeshthan */}
        <div className="relative min-h-[70svh] lg:min-h-0">
          <LocationMap className="absolute inset-0" />
        </div>
      </div>
    </section>
  );
}
