import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";

import { getOtherProducts, getProduct, products, toneStyles } from "@/content/products";
import { pageMetadata } from "@/lib/metadata";
import { PieceCard } from "@/components/collections/PieceCard";
import { ProductShowcase } from "@/components/collections/ProductShowcase";
import { EditorialImage } from "@/components/ui/EditorialImage";
import { Reveal } from "@/components/ui/Reveal";
import { ArrowLink, Container } from "@/components/ui/primitives";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata(
  props: PageProps<"/collections/[slug]">,
): Promise<Metadata> {
  const { slug } = await props.params;
  const product = getProduct(slug);
  if (!product) return { title: "Piece not found" };
  const colours = product.colourways.map((c) => c.name.toLowerCase()).join(" and ");
  return pageMetadata({
    title: product.name,
    description: `${product.tagline} ${product.fabric}, machine knitted, in ${colours}. Order by message on Instagram, with delivery across Nepal.`,
    path: `/collections/${product.slug}`,
    image: product.colourways[0].images[0],
  });
}

/** Placement for each gallery slot. Product photos stay rectangular and whole. */
const galleryLayout = [
  { wrap: "md:col-span-5", frame: "aspect-[4/5]", sizes: "(min-width: 768px) 40vw, 100vw" },
  { wrap: "md:col-span-5 md:col-start-8 md:mt-24", frame: "aspect-[4/5]", sizes: "(min-width: 768px) 40vw, 100vw" },
  { wrap: "md:col-span-5 md:col-start-2", frame: "aspect-[4/5]", sizes: "(min-width: 768px) 40vw, 100vw" },
];

/**
 * The route param is read inside a Suspense boundary so the page shell can
 * be prefetched once and shared by every product link (instant
 * navigation). Known products are still fully prerendered at build.
 */
export default function ProductPage(props: PageProps<"/collections/[slug]">) {
  return (
    <Suspense fallback={<ProductSkeleton />}>
      <ProductContent params={props.params} />
    </Suspense>
  );
}

function ProductSkeleton() {
  return (
    <div aria-hidden="true" className="min-h-svh bg-ivory pb-24 pt-28 md:pt-32">
      <Container className="grid gap-8 lg:grid-cols-12 lg:gap-x-12">
        <div className="lg:order-2 lg:col-span-5">
          <div className="h-3 w-40 bg-sand" />
          <div className="mt-6 h-16 w-3/4 bg-sand" />
        </div>
        <div className="aspect-square bg-sand lg:order-1 lg:col-span-7" />
      </Container>
    </div>
  );
}

async function ProductContent({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  const tone = toneStyles[product.tone];

  const facts = [
    { label: "Fabric", value: product.fabric },
    { label: "Made", value: "Machine knitted, for an even, smooth finish" },
    { label: "Shape", value: product.shape.join(". ") + "." },
    {
      label: "Care",
      value: (
        <Link href="/merino#care" className="link-underline text-forest">
          How to wash, dry and store merino
        </Link>
      ),
    },
  ];

  return (
    <article aria-labelledby="product-title">
      {/* Photographs, colours and ordering */}
      <header className="bg-ivory pb-16 pt-24 md:pb-24 md:pt-32">
        <Container>
          <ProductShowcase
            name={product.name}
            colourways={product.colourways}
            photoRatio={product.photoRatio}
            footer={
              <dl className="mt-8 border-b border-charcoal/15">
                {facts.map((f) => (
                  <div
                    key={f.label}
                    className="grid grid-cols-[5rem_1fr] gap-4 border-t border-charcoal/15 py-3.5"
                  >
                    <dt className="text-sm leading-relaxed text-charcoal/80">{f.label}</dt>
                    <dd className="leading-relaxed text-charcoal">{f.value}</dd>
                  </div>
                ))}
              </dl>
            }
          >
            <nav aria-label="Breadcrumb" className="text-sm text-charcoal/80">
              <ol className="flex items-center gap-2.5">
                <li>
                  <Link href="/collections" className="link-underline inline-block py-1 text-forest">
                    Collection
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li aria-current="page">{product.name}</li>
              </ol>
            </nav>
            <h1
              id="product-title"
              className="mt-4 font-serif text-[clamp(2.75rem,4.6vw,4.5rem)] font-light leading-[0.95] tracking-[-0.01em] text-forest"
            >
              {product.name}
            </h1>
            <p className="mt-4 max-w-md text-lg leading-relaxed text-charcoal/85">{product.tagline}</p>
            <p className="mt-3 font-medium text-forest">{product.fabric}, machine knitted</p>
          </ProductShowcase>
        </Container>
      </header>

      {/* Introduction */}
      <section aria-label={`About the ${product.name}`} className={`grain py-20 md:py-28 ${tone.bg} ${tone.text}`}>
        <Container className="grid gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-6">
            <p className="font-serif text-[clamp(2.5rem,4.6vw,4.75rem)] font-light italic leading-[1]">
              {product.statement}
            </p>
          </Reveal>
          <Reveal
            delay={0.15}
            className="space-y-5 text-lg leading-relaxed lg:col-span-5 lg:col-start-8 lg:pt-3"
          >
            {product.intro.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </Reveal>
        </Container>
      </section>

      {/* Worn in life */}
      {product.gallery.length > 0 && (
        <section aria-label={`${product.name}, worn`} className="bg-ivory py-20 md:py-28">
          <Container>
            <div className="grid gap-y-12 md:grid-cols-12 md:gap-x-8 md:gap-y-16">
              {product.gallery.map((item, i) => {
                const l = galleryLayout[i % galleryLayout.length];
                return (
                  <figure key={item.image.src} className={l.wrap}>
                    <EditorialImage image={item.image} className={l.frame} sizes={l.sizes} />
                    <figcaption className="mt-4 font-serif text-xl italic text-charcoal/85">
                      {item.caption}
                    </figcaption>
                  </figure>
                );
              })}
            </div>
          </Container>
        </section>
      )}

      {/* The rest of the collection */}
      <section
        aria-labelledby="more-title"
        className={`pb-40 pt-20 md:pb-52 md:pt-28 ${product.gallery.length > 0 ? "bg-sand/50" : "bg-ivory"}`}
      >
        <Container>
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <h2 id="more-title" className="font-serif text-title font-light text-forest">
              Also in the collection
            </h2>
            <ArrowLink href="/collections" className="text-forest">
              See everything
            </ArrowLink>
          </div>
          <ul className="mt-10 grid grid-cols-2 gap-x-4 gap-y-10 md:gap-x-6 lg:grid-cols-4">
            {getOtherProducts(slug).slice(0, 4).map((other) => (
              <li key={other.slug}>
                <PieceCard
                  product={other}
                  sizes="(min-width: 1024px) 24vw, 50vw"
                />
              </li>
            ))}
          </ul>
        </Container>
      </section>
    </article>
  );
}
