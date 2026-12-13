import type { Metadata } from "next";

import { images } from "@/content/images";
import { site } from "@/lib/site";
import { InstagramIcon } from "@/components/brand/InstagramIcon";
import { RotatingBadge } from "@/components/brand/RotatingBadge";
import { ContactForm } from "@/components/contact/ContactForm";
import { EditorialImage } from "@/components/ui/EditorialImage";
import { Container } from "@/components/ui/primitives";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with LOKAA. Ask about our merino wool and knitwear, visit us in Chabahil Ganeshthan, Kathmandu, or message us on Instagram to order.",
  alternates: { canonical: "/contact" },
};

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
            hello? Write to us below, or message us on Instagram, where we take
            orders.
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
              <dt className="eyebrow text-forest/60">Email</dt>
              <dd className="mt-3">
                <a href={`mailto:${site.email}`} className="link-underline text-forest">
                  {site.email}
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

        {/* Right: form */}
        <section aria-labelledby="form-title" className="lg:col-span-6 lg:col-start-7 lg:pt-28">
          <h2 id="form-title" className="font-serif text-title font-light text-forest">
            Send us a message
          </h2>
          <div className="mt-12">
            <ContactForm />
          </div>
        </section>
      </Container>
    </div>
  );
}
