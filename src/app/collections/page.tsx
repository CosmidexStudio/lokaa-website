import type { Metadata } from "next";
import Link from "next/link";

import { products, toneStyles } from "@/content/products";
import { images } from "@/content/images";
import { pageMetadata } from "@/lib/metadata";
import { ColourLinks } from "@/components/collections/Colours";
import { EditorialImage } from "@/components/ui/EditorialImage";
import { HowToOrder } from "@/components/ui/HowToOrder";
import { PageIntro } from "@/components/ui/PageIntro";
import { Reveal } from "@/components/ui/Reveal";
import { ButtonLink } from "@/components/ui/primitives";

export const metadata: Metadata = pageMetadata({
  title: "Collection",
  description:
    "LOKAA's collection of 100% merino wool, machine-knitted tops, sweaters and cardigans. Order by message on Instagram, with delivery across Nepal.",
  path: "/collections",
  image: images.aiStack,
});

export default function CollectionPage() {
  return (
    <>
      <PageIntro
        eyebrow="The collection"
        title={
          <>
            Knits for every <span className="italic">part of your day.</span>
          </>
        }
      >
        <p>
          Every piece is 100% merino wool and machine knitted. Choose one to see
          it up close and order on Instagram.
        </p>
      </PageIntro>

      {/* One photo per piece, each on its own colour */}
      {products.map((p, i) => {
        const tone = toneStyles[p.tone];
        const reversed = i % 2 === 1;
        return (
          <article
            key={p.slug}
            aria-labelledby={`product-${p.slug}`}
            className={`grain grid md:grid-cols-2 ${tone.bg} ${tone.text}`}
          >
            <Link
              href={`/collections/${p.slug}`}
              tabIndex={-1}
              aria-hidden="true"
              className={`group block ${reversed ? "md:order-2" : ""}`}
            >
              <EditorialImage
                image={p.colourways[0].images[0]}
                className="aspect-[4/5] md:aspect-auto md:h-full md:min-h-[56vw]"
                sizes="(min-width: 768px) 50vw, 100vw"
                reveal={i > 0}
                priority={i === 0}
                quality={85}
                hoverZoom
              />
            </Link>
            <div className="flex flex-col justify-center px-5 py-14 md:px-10 md:py-16 lg:px-20">
              <Reveal>
                <h2
                  id={`product-${p.slug}`}
                  className="font-serif text-[clamp(3.25rem,6.6vw,7.5rem)] font-light leading-[0.88] tracking-[-0.015em]"
                >
                  <Link href={`/collections/${p.slug}`} className="transition-opacity hover:opacity-75">
                    {p.name.split(" ").slice(0, -1).join(" ")}{" "}
                    <span className={`italic ${tone.accent}`}>{p.name.split(" ").at(-1)}</span>
                  </Link>
                </h2>
                <p className="mt-7 max-w-md text-lg leading-relaxed">{p.tagline}</p>
                <ColourLinks product={p} className="mt-6" />
                <ButtonLink
                  href={`/collections/${p.slug}`}
                  tone={tone.dark ? "ivory" : "forest"}
                  className="mt-8"
                >
                  See the {p.name}
                </ButtonLink>
              </Reveal>
            </div>
          </article>
        );
      })}

      <HowToOrder />
    </>
  );
}
