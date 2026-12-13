import type { Metadata } from "next";

import { images } from "@/content/images";
import { pageMetadata } from "@/lib/metadata";
import { site } from "@/lib/site";
import { InstagramIcon } from "@/components/brand/InstagramIcon";
import { RotatingBadge } from "@/components/brand/RotatingBadge";
import { EditorialImage } from "@/components/ui/EditorialImage";
import { Container } from "@/components/ui/primitives";

export const metadata: Metadata = pageMetadata({
  title: "Contact",
  description:
    "Get in touch with LOKAA. Ask about our merino wool and knitwear, visit us in Chabahil Ganeshthan, Kathmandu, or message us on Instagram to order.",
  path: "/contact",
  image: images.rustHands,
});

export default function ContactPage() {
  return (
    <div className="bg-ivory pb-24 pt-36 md:pb-36 md:pt-48">
      <Container className="grid gap-20 lg:grid-cols-12 lg:gap-8">
        {/* Left: invitation + details */}
        <div className="lg:col-span-5">
          <p className="eyebrow animate-fade-in text-forest" style={{ ["--delay" as string]: "100ms" }}>
            Contact
          </p>
          <h1
            className="mt-8 animate-fade-in font-serif text-[clamp(3.25rem,6.4vw,7rem)] font-light leading-[0.9] text-forest"
            style={{ ["--delay" as string]: "200ms" }}
          >
            We&apos;d love to <span className="italic text-clay">hear from you.</span>
          </h1>
          <p
            className="mt-8 max-w-md animate-fade-in text-lg leading-relaxed text-charcoal/75"
            style={{ ["--delay" as string]: "350ms" }}
          >
            A question about a piece, sizing or delivery? A little note to say
            hello? Send us a DM on Instagram. It&apos;s where we answer
            everything and take orders.
          </p>

          <dl className="mt-14 grid max-w-md gap-8 border-t border-charcoal/15 pt-10 sm:grid-cols-2">
            <div>
              <dt className="eyebrow text-forest/60">Instagram</dt>
              <dd className="mt-3">
                <a
                  href={site.instagram.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-forest hover:opacity-70"
                >
                  <InstagramIcon /> {site.instagram.handle}
                </a>
              </dd>
            </div>
            <div>
              <dt className="eyebrow text-forest/60">Visit</dt>
              <dd className="mt-3 leading-relaxed">
                <address className="not-italic">
                  {site.location.area}
                  <br />
                  {site.location.city}, {site.location.country}
                </address>
              </dd>
            </div>
            <div>
              <dt className="eyebrow text-forest/60">Delivery</dt>
              <dd className="mt-3 leading-relaxed">Nationwide, across Nepal</dd>
            </div>
            {site.socials.length > 1 && (
              <div className="sm:col-span-2">
                <dt className="eyebrow text-forest/60">Elsewhere</dt>
                <dd className="mt-3 flex flex-wrap gap-6">
                  {site.socials.map((s) => (
                    <a key={s.href} href={s.href} target="_blank" rel="noopener noreferrer" className="link-underline text-forest">
                      {s.label}
                    </a>
                  ))}
                </dd>
              </div>
            )}
          </dl>

          <div className="relative mt-16 hidden w-3/4 lg:block">
            <EditorialImage image={images.rustHands} className="arch aspect-[3/4]" sizes="30vw" parallax={5} />
            <div className="absolute -bottom-10 -right-14">
              <RotatingBadge id="contact-badge" className="size-28 rounded-full bg-ivory" text="DM to order · Nationwide delivery · " />
            </div>
          </div>
        </div>

        {/* Right: message us */}
        <section
          aria-labelledby="dm-title"
          className="self-start bg-forest px-7 py-12 text-ivory md:px-12 md:py-16 lg:col-span-6 lg:col-start-7 lg:mt-28"
        >
          <p className="eyebrow text-butter">Message us</p>
          <h2 id="dm-title" className="mt-6 font-serif text-[clamp(2.5rem,4.4vw,4.25rem)] font-light leading-[0.95]">
            The quickest way to us is <span className="italic">a DM.</span>
          </h2>
          <p className="mt-6 max-w-md leading-relaxed text-ivory/75">
            We reply to every message on Instagram, whether you&apos;re ordering a
            piece or just have a question.
          </p>

          <h3 className="eyebrow mt-12 text-ivory/50">It helps to include</h3>
          <ul className="mt-5 divide-y divide-ivory/15 border-y border-ivory/15">
            {[
              "The piece you like, or a screenshot of it",
              "Your size and preferred colour",
              "Where in Nepal we should deliver",
            ].map((item) => (
              <li key={item} className="flex items-baseline gap-4 py-4 text-ivory/85">
                <span aria-hidden="true" className="text-butter">✦</span>
                {item}
              </li>
            ))}
          </ul>

          <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-5">
            <a
              href={site.instagramDm}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 rounded-full bg-ivory px-7 py-4 text-sm font-medium text-forest transition-colors duration-300 hover:bg-butter"
            >
              <InstagramIcon /> Message {site.instagram.handle}
              <span className="sr-only">(opens Instagram in a new tab)</span>
            </a>
            <a
              href={site.instagram.url}
              target="_blank"
              rel="noopener noreferrer"
              className="eyebrow link-underline text-ivory/80"
            >
              See our profile ↗<span className="sr-only"> (opens in a new tab)</span>
            </a>
          </div>
        </section>
      </Container>
    </div>
  );
}
