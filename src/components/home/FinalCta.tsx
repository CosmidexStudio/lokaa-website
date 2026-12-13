import { images } from "@/content/images";
import { EditorialImage } from "@/components/ui/EditorialImage";
import { Reveal } from "@/components/ui/Reveal";
import { ButtonLink } from "@/components/ui/primitives";

/** Closing statement as an oversized, slow marquee with a single call to action. */
export function FinalCta() {
  const phrase = () => (
    <span className="flex shrink-0 items-center">
      <span className="whitespace-nowrap px-[0.18em]">Find pieces that</span>
      <span className="arch relative mx-[0.15em] inline-block h-[0.82em] w-[0.6em] overflow-hidden align-middle">
        <EditorialImage image={images.camelRib} className="h-full" sizes="10vw" reveal={false} />
      </span>
      <span className="whitespace-nowrap px-[0.18em] italic">feel like you.</span>
      <span className="mx-[0.3em] inline-block size-[0.12em] rotate-45 bg-clay" />
    </span>
  );

  return (
    <section aria-labelledby="final-cta-title" className="overflow-hidden bg-ivory py-24 md:py-36">
      <h2 id="final-cta-title" className="sr-only">
        Find pieces that feel like you.
      </h2>
      <div
        aria-hidden="true"
        className="flex w-max animate-marquee font-serif text-[clamp(4rem,11vw,12rem)] font-light leading-none text-forest"
      >
        {phrase()}
        {phrase()}
        {phrase()}
        {phrase()}
      </div>
      <Reveal className="mt-16 flex flex-col items-center gap-6 px-5 text-center md:mt-20">
        <p className="max-w-sm leading-relaxed text-charcoal/75">
          Pure merino and cozy knits, made for comfort and elegance.
        </p>
        <ButtonLink href="/collections">Explore Collections</ButtonLink>
      </Reveal>
    </section>
  );
}
