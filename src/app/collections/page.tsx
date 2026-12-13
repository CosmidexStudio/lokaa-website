import type { Metadata } from "next";
import Link from "next/link";

import { collections } from "@/content/collections";
import { images } from "@/content/images";
import { pageMetadata } from "@/lib/metadata";
import { site } from "@/lib/site";
import { InstagramIcon } from "@/components/brand/InstagramIcon";
import { CollectionIndex } from "@/components/collections/CollectionIndex";
import { EditorialImage } from "@/components/ui/EditorialImage";
import { PageIntro } from "@/components/ui/PageIntro";
import { Reveal } from "@/components/ui/Reveal";
import { ButtonLink, Container } from "@/components/ui/primitives";

export const metadata: Metadata = pageMetadata({
  title: "Collections",
  description:
    "Explore LOKAA's collections of merino wool and knitwear: everyday essentials, timeless pieces and comfortable knits for every part of your day.",
  path: "/collections",
  image: images.creamCardigan,
});

export default function CollectionsPage() {
  return (
    <>
      <PageIntro
        eyebrow="Collections"
        title={
          <>
            Knits for every <span className="italic">part of your day.</span>
          </>
        }
      >
        <p>
          Each collection is a small, considered edit of merino wool and cozy
          knitwear, made for comfort and elegance and for the way you actually
          live.
        </p>
      </PageIntro>

      <section aria-label="Index of collections" className="bg-ivory pb-24 md:pb-40">
        <Container>
          <CollectionIndex collections={collections} />
        </Container>
      </section>

      <div className="bg-ivory pb-24 md:pb-40">
        <Container className="space-y-28 md:space-y-44">
          {collections.map((c, i) => {
            const reversed = i % 2 === 1;
            return (
              <article
                key={c.slug}
                aria-labelledby={`collection-${c.slug}`}
                className="grid items-end gap-10 lg:grid-cols-12 lg:gap-8"
              >
                <Link
                  href={`/collections/${c.slug}`}
                  className={`group block lg:col-span-7 ${reversed ? "lg:order-2 lg:col-start-6" : ""}`}
                  tabIndex={-1}
                  aria-hidden="true"
                >
                  <EditorialImage
                    image={c.cover}
                    className={`aspect-[4/5] md:aspect-[5/6] ${i % 2 === 0 ? "arch" : ""}`}
                    sizes="(min-width: 1024px) 55vw, 100vw"
                    parallax={5}
                    hoverZoom
                  />
                </Link>

                <div
                  className={`lg:col-span-4 ${
                    reversed ? "lg:order-1 lg:col-start-1" : "lg:col-start-9"
                  }`}
                >
                  <div className="mb-12 hidden w-2/3 lg:block">
                    <EditorialImage
                      image={c.secondary}
                      className={`aspect-[3/4] ${i % 2 === 1 ? "arch" : ""}`}
                      sizes="20vw"
                    />
                  </div>
                  <Reveal>
                    <h2
                      id={`collection-${c.slug}`}
                      className="font-serif text-[clamp(2.75rem,5.5vw,5.75rem)] font-light leading-[0.95] text-forest"
                    >
                      <Link
                        href={`/collections/${c.slug}`}
                        className="transition-opacity hover:opacity-70"
                      >
                        {c.title}
                      </Link>
                    </h2>
                    <p className="mt-6 max-w-md text-lg leading-relaxed text-charcoal/80">
                      {c.summary}
                    </p>
                    <ButtonLink href={`/collections/${c.slug}`} className="mt-10">
                      View collection
                    </ButtonLink>
                  </Reveal>
                </div>
              </article>
            );
          })}
        </Container>
      </div>

      <section className="grain bg-clay-deep py-24 text-ivory md:py-32">
        <Container className="grid items-end gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <p className="eyebrow text-ivory/60">Ordering</p>
            <h2 className="mt-8 font-serif text-headline font-light">
              Looking for something <span className="italic">in particular?</span>
            </h2>
          </Reveal>
          <Reveal delay={0.15} className="lg:col-span-4 lg:col-start-9">
            <p className="leading-relaxed text-ivory/75">
              Ask us about sizes, colours and availability. We take orders by
              direct message on Instagram and deliver across Nepal.
            </p>
            <ButtonLink href={site.instagram.url} external tone="ivory" className="mt-8">
              <InstagramIcon /> Message {site.instagram.handle}
            </ButtonLink>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
