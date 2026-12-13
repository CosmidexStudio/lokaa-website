import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";

import { collections, getCollection, getNextCollection, toneStyles } from "@/content/collections";
import { pageMetadata } from "@/lib/metadata";
import { site } from "@/lib/site";
import { InstagramIcon } from "@/components/brand/InstagramIcon";
import { EditorialImage } from "@/components/ui/EditorialImage";
import { Reveal } from "@/components/ui/Reveal";
import { ArrowLink, ButtonLink, Container } from "@/components/ui/primitives";

export function generateStaticParams() {
  return collections.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata(
  props: PageProps<"/collections/[slug]">,
): Promise<Metadata> {
  const { slug } = await props.params;
  const collection = getCollection(slug);
  if (!collection) return { title: "Collection not found" };
  return pageMetadata({
    title: collection.title,
    description: collection.summary,
    path: `/collections/${collection.slug}`,
    image: collection.cover,
  });
}

/** Frame ratio + placement for each gallery slot, for an editorial rhythm. */
const galleryLayout = [
  { wrap: "md:col-span-5", frame: "arch aspect-[3/4]", sizes: "(min-width: 768px) 40vw, 100vw" },
  { wrap: "md:col-span-4 md:col-start-8 md:mt-40", frame: "aspect-[4/5]", sizes: "(min-width: 768px) 33vw, 100vw" },
  { wrap: "md:col-span-7 md:col-start-2", frame: "aspect-[4/3]", sizes: "(min-width: 768px) 58vw, 100vw" },
  { wrap: "md:col-span-3 md:col-start-10 md:mt-56", frame: "arch aspect-[2/3]", sizes: "(min-width: 768px) 25vw, 100vw" },
  { wrap: "md:col-span-6 md:col-start-4", frame: "aspect-[5/4]", sizes: "(min-width: 768px) 50vw, 100vw" },
];

/**
 * The route param is read inside a Suspense boundary so the page shell can
 * be prefetched once and shared by every collection link (instant
 * navigation). Known collections are still fully prerendered at build.
 */
export default function CollectionPage(props: PageProps<"/collections/[slug]">) {
  return (
    <Suspense fallback={<CollectionSkeleton />}>
      <CollectionContent params={props.params} />
    </Suspense>
  );
}

function CollectionSkeleton() {
  return (
    <div aria-hidden="true" className="min-h-svh bg-forest-deep pb-24 pt-32 md:pt-44">
      <Container>
        <div className="h-3 w-40 bg-ivory/15" />
        <div className="mt-10 h-[clamp(3.25rem,9vw,10rem)] w-2/3 bg-ivory/10" />
      </Container>
    </div>
  );
}

async function CollectionContent({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const collection = getCollection(slug);
  if (!collection) notFound();

  const next = getNextCollection(slug);
  const tone = toneStyles[collection.tone];
  const nextTone = toneStyles[next.tone];
  const [first, ...restWords] = collection.title.split(" ");
  const rest = restWords.join(" ");

  return (
    <article aria-labelledby="collection-title">
      {/* Opening: a colour chapter with the cover in an arch */}
      <header className={`grain relative overflow-hidden text-ivory ${tone.bg}`}>
        <Container className="grid gap-12 pb-16 pt-32 md:pb-24 md:pt-40 lg:min-h-svh lg:grid-cols-12 lg:items-end lg:gap-8">
          <div className="lg:col-span-7 lg:pb-6">
            <nav aria-label="Breadcrumb" className="eyebrow animate-fade-in text-ivory/70">
              <ol className="flex items-center gap-3">
                <li>
                  <Link href="/collections" className="link-underline">
                    Collections
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li aria-current="page">
                  {collection.title}
                </li>
              </ol>
            </nav>
            <h1
              id="collection-title"
              className="mt-10 animate-fade-in font-serif text-[clamp(3.5rem,9.5vw,10.5rem)] font-light leading-[0.88] tracking-[-0.02em]"
              style={{ ["--delay" as string]: "150ms" }}
            >
              {first} {rest && <span className={`block italic ${tone.accent}`}>{rest}</span>}
            </h1>
            <p
              className="mt-10 max-w-md animate-fade-in text-lg leading-relaxed text-ivory/80"
              style={{ ["--delay" as string]: "350ms" }}
            >
              {collection.summary}
            </p>
          </div>
          <div className="lg:col-span-5">
            <EditorialImage
              image={collection.cover}
              className="arch aspect-[4/5] lg:aspect-auto lg:h-[calc(100svh-12rem)]"
              sizes="(min-width: 1024px) 40vw, 100vw"
              parallax={6}
              reveal={false}
              priority
              quality={85}
            />
          </div>
        </Container>
      </header>

      {/* Introduction */}
      <section className="bg-ivory py-24 md:py-36">
        <Container className="grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-6">
            <p className="font-serif text-[clamp(2.5rem,4.6vw,4.75rem)] font-light italic leading-[1] text-forest">
              {collection.statement}
            </p>
          </Reveal>
          <Reveal delay={0.15} className="space-y-6 leading-relaxed text-charcoal/80 lg:col-span-4 lg:col-start-9 lg:pt-4">
            {collection.intro.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </Reveal>
        </Container>
      </section>

      {/* Gallery */}
      <section aria-label={`${collection.title} photography`} className="bg-ivory pb-28 md:pb-40">
        <Container>
          <div className="grid gap-y-14 md:grid-cols-12 md:gap-x-8 md:gap-y-20">
            {collection.gallery.map((item, i) => {
              const l = galleryLayout[i % galleryLayout.length];
              return (
                <figure key={item.image.src} className={l.wrap}>
                  <EditorialImage
                    image={item.image}
                    className={l.frame}
                    sizes={l.sizes}
                    parallax={i % 2 === 0 ? 5 : 0}
                  />
                  <figcaption className="mt-4 text-sm text-muted">
                    <span className="font-serif text-lg italic text-charcoal/80">
                      {item.caption}
                    </span>
                  </figcaption>
                </figure>
              );
            })}
          </div>
        </Container>
      </section>

      {/* Enquire */}
      <section className="grain bg-sand py-20 md:py-28">
        <Container className="grid items-end gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <h2 className="font-serif text-headline font-light text-forest">
              Interested in a piece <span className="italic">from this collection?</span>
            </h2>
          </Reveal>
          <Reveal delay={0.15} className="lg:col-span-4 lg:col-start-9">
            <p className="leading-relaxed text-charcoal/75">
              Send us a message on Instagram and we&apos;ll share what&apos;s
              available, with sizes and colours. We deliver across Nepal.
            </p>
            <ButtonLink href={site.instagram.url} external className="mt-8">
              <InstagramIcon /> Message us on Instagram
            </ButtonLink>
            <div className="mt-6">
              <ArrowLink href="/merino" className="text-forest">
                Why merino, and how to care for it
              </ArrowLink>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* Next collection */}
      <section aria-label="Next collection" className={`grain text-ivory ${nextTone.bg}`}>
        <Link
          href={`/collections/${next.slug}`}
          className="group grid items-center md:grid-cols-2"
        >
          <div className="px-5 py-20 md:px-10 md:py-28 lg:px-20">
            <p className="eyebrow text-ivory/60">Next collection</p>
            <p className="mt-6 font-serif text-[clamp(3rem,6.5vw,7rem)] font-light leading-[0.92] transition-transform duration-700 ease-editorial group-hover:translate-x-3">
              {next.title}
            </p>
            <span className="eyebrow mt-8 inline-flex items-center gap-3">
              Continue
              <span
                aria-hidden="true"
                className="h-px w-8 bg-current transition-[width] duration-500 ease-editorial group-hover:w-16"
              />
            </span>
          </div>
          <EditorialImage
            image={next.cover}
            className="aspect-[4/3] md:aspect-auto md:h-full md:min-h-[28rem]"
            sizes="(min-width: 768px) 50vw, 100vw"
            hoverZoom
          />
        </Link>
      </section>
    </article>
  );
}
