import type { Metadata } from "next";

import { images } from "@/content/images";
import { pageMetadata } from "@/lib/metadata";
import { site } from "@/lib/site";
import { InstagramIcon } from "@/components/brand/InstagramIcon";
import { Visit } from "@/components/home/Visit";
import { EditorialImage } from "@/components/ui/EditorialImage";
import { Reveal } from "@/components/ui/Reveal";
import { ButtonLink, Container } from "@/components/ui/primitives";

export const metadata: Metadata = pageMetadata({
  title: "Contact",
  description:
    "Get in touch with LOKAA. Ask about our 100% merino wool knitwear, visit us in Chabahil Ganeshthan, Kathmandu, or message us on Instagram to order.",
  path: "/contact",
  image: images.wrapTopMustardFrontPocket,
});

const helpful = [
  { title: "The piece", body: "Its name, or a screenshot of it." },
  { title: "Colour and size", body: "The colour you like, and the size you usually wear." },
  { title: "Where you are", body: "We deliver nationwide, across Nepal." },
];

export default function ContactPage() {
  return (
    <>
      {/* Opening: the invitation */}
      <header className="bg-ivory pb-20 pt-32 md:pb-28 md:pt-40 lg:pt-32">
        <Container className="grid items-center gap-14 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-7">
            <h1
              className="animate-fade-in font-serif text-[clamp(3.5rem,8.4vw,9.5rem)] font-light leading-[0.88] tracking-[-0.02em] text-forest"
              style={{ ["--delay" as string]: "100ms" }}
            >
              We&rsquo;d love to <span className="italic text-clay">hear from you.</span>
            </h1>
            <p
              className="mt-8 max-w-md animate-fade-in text-lg leading-relaxed text-charcoal/85"
              style={{ ["--delay" as string]: "250ms" }}
            >
              For prices, sizes, delivery or just to say hello, send us a message
              on Instagram. It&apos;s where we answer everything and take orders.
            </p>
            <div
              className="mt-10 flex animate-fade-in flex-wrap items-center gap-x-8 gap-y-5"
              style={{ ["--delay" as string]: "400ms" }}
            >
              <ButtonLink href={site.instagramDm} external>
                <InstagramIcon /> Message us
                <span className="sr-only">(opens Instagram in a new tab)</span>
              </ButtonLink>
              <a
                href={site.instagram.url}
                target="_blank"
                rel="noopener noreferrer"
                className="link-underline py-2 text-forest"
              >
                {site.instagram.handle}
                <span className="sr-only"> (our profile, opens in a new tab)</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-4 lg:col-start-9">
            <EditorialImage
              image={images.wrapTopMustardFrontPocket}
              className="arch aspect-[3/4] lg:aspect-auto lg:h-[calc(100svh-11rem)]"
              sizes="(min-width: 1024px) 50vw, 130vw"
              reveal={false}
              priority
              quality={85}
            />
          </div>
        </Container>
      </header>

      {/* What to put in the message */}
      <section aria-labelledby="helpful-title" className="grain bg-forest py-20 text-ivory md:py-28">
        <Container>
          <Reveal>
            <h2 id="helpful-title" className="font-serif text-headline font-light">
              It helps <span className="italic text-butter">to tell us.</span>
            </h2>
          </Reveal>
          <ul className="mt-12 grid gap-8 md:mt-16 md:grid-cols-3">
            {helpful.map((h) => (
              <li key={h.title} className="border-t border-ivory/30 pt-5">
                <h3 className="font-serif text-2xl md:text-3xl">{h.title}</h3>
                <p className="mt-2 max-w-xs leading-relaxed text-ivory/85">{h.body}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <Visit />
    </>
  );
}
