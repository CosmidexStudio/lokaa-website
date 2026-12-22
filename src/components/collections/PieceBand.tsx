import Link from "next/link";

import { toneStyles, type Product, type Tone } from "@/content/products";
import { ColourLinks } from "@/components/collections/Colours";
import { EditorialImage } from "@/components/ui/EditorialImage";
import { ButtonLink } from "@/components/ui/primitives";

type BandProps = { product: Product; first: boolean };

const nameType = "font-serif font-light leading-[0.84] tracking-[-0.03em]";

function Photo({
  product,
  first,
  className,
  sizes,
}: BandProps & { className: string; sizes: string }) {
  return (
    <Link href={`/collections/${product.slug}`} tabIndex={-1} aria-hidden="true" className="group block h-full">
      <EditorialImage
        image={product.colourways[0].images[0]}
        className={className}
        sizes={sizes}
        reveal={false}
        priority={first}
        quality={85}
        hoverZoom
      />
    </Link>
  );
}

/** Tagline, colours and the way in. */
function Details({ product, className = "" }: { product: Product; className?: string }) {
  return (
    <div className={className}>
      <p className="max-w-sm text-lg leading-relaxed">{product.tagline}</p>
      <ColourLinks product={product} className="mt-5" />
      <ButtonLink
        href={`/collections/${product.slug}`}
        tone={toneStyles[product.tone].dark ? "ivory" : "forest"}
        className="mt-7"
      >
        See the {product.name}
      </ButtonLink>
    </div>
  );
}

const words = (name: string) => {
  const all = name.split(" ");
  return [all.slice(0, -1).join(" "), all.at(-1) ?? ""] as const;
};

/** Photo bleeds off the left; name stacked very large. */
function Bleed({ product, first }: BandProps) {
  const [start, end] = words(product.name);
  return (
    <div className="grid md:grid-cols-12">
      <div className="md:col-span-7">
        <Photo product={product} first={first} className="aspect-[4/5] md:aspect-[8/9]" sizes="(min-width: 768px) 60vw, 100vw" />
      </div>
      <div className="flex flex-col justify-between gap-12 px-5 py-14 md:col-span-5 md:px-10 md:py-16">
        <h2 id={`product-${product.slug}`} className={`${nameType} text-[clamp(5rem,11.5vw,13rem)]`}>
          {start} <span className="block">{end}</span>
        </h2>
        <Details product={product} />
      </div>
    </div>
  );
}

/** An arch in the middle with the name passing either side of it. */
function Doorway({ product, first }: BandProps) {
  const [start, end] = words(product.name);
  const size = "text-[clamp(4.25rem,9.6vw,11rem)]";
  return (
    <div className="px-5 pb-28 pt-16 md:px-10 md:pb-60 md:pt-28">
      <h2 id={`product-${product.slug}`} className="sr-only">
        {product.name}
      </h2>
      <div className="grid gap-x-8 md:grid-cols-[1fr_minmax(0,34vw)_1fr]">
        <p aria-hidden="true" className={`${nameType} ${size} md:pt-[6vw] md:text-right`}>
          {start}
        </p>
        <div className="my-8 md:my-0">
          <Photo product={product} first={first} className="arch aspect-[3/4]" sizes="(min-width: 768px) 34vw, 100vw" />
        </div>
        <p aria-hidden="true" className={`${nameType} ${size} text-right md:self-end md:pb-[6vw] md:text-left`}>
          {end}
        </p>
      </div>
      <Details product={product} className="mt-12 md:mx-auto md:w-[34vw]" />
    </div>
  );
}

/** Photo set in from the right and lifted over the band above. */
function Lifted({ product, first }: BandProps) {
  const [start, end] = words(product.name);
  return (
    <div className="grid gap-y-12 px-5 pb-16 md:grid-cols-12 md:gap-x-8 md:px-10 md:pb-28">
      <div className="-mt-10 ml-12 md:order-2 md:col-span-6 md:col-start-7 md:-mt-32 md:ml-0">
        <Photo product={product} first={first} className="aspect-square" sizes="(min-width: 768px) 50vw, 90vw" />
      </div>
      <div className="flex flex-col justify-end md:col-span-6">
        <h2 id={`product-${product.slug}`} className={`${nameType} text-[clamp(4.5rem,10vw,11.5rem)]`}>
          {start} <span className="block md:pl-[4vw]">{end}</span>
        </h2>
        <Details product={product} className="mt-10 md:pl-[4vw]" />
      </div>
    </div>
  );
}

/** Name across the full width; the photo shares the page's colour, so no frame shows. */
function Unframed({ product, first }: BandProps) {
  return (
    <div className="px-5 pb-8 pt-20 md:px-10 md:pb-16 md:pt-32">
      <h2
        id={`product-${product.slug}`}
        className={`${nameType} text-[clamp(4.25rem,10.9vw,12.5rem)] md:whitespace-nowrap`}
      >
        {product.name}
      </h2>
      <div className="mt-6 grid md:mt-4 md:grid-cols-12 md:gap-x-8">
        <Details product={product} className="order-2 md:order-1 md:col-span-4 md:self-center" />
        <div className="order-1 md:order-2 md:col-span-6 md:col-start-6">
          <Photo product={product} first={first} className="aspect-[4/5] bg-linen!" sizes="(min-width: 768px) 50vw, 100vw" />
        </div>
      </div>
    </div>
  );
}

/** A tall arch standing on the bottom edge of the band. */
function Standing({ product, first }: BandProps) {
  const [start, end] = words(product.name);
  return (
    <div className="grid gap-y-14 px-5 pt-16 md:grid-cols-12 md:gap-x-8 md:px-10 md:pt-28">
      <div className="order-2 self-end px-6 md:order-1 md:col-span-5 md:col-start-2 md:px-0">
        <Photo product={product} first={first} className="arch aspect-[3/4]" sizes="(min-width: 768px) 42vw, 90vw" />
      </div>
      <div className="order-1 md:order-2 md:col-span-5 md:col-start-8 md:pb-28">
        <h2 id={`product-${product.slug}`} className={`${nameType} text-[clamp(4.25rem,9.4vw,10.5rem)]`}>
          {start} <span className="block">{end}</span>
        </h2>
        <Details product={product} className="mt-10 md:mt-16" />
      </div>
    </div>
  );
}

/** Each colour chapter has its own way of showing the piece. */
const layouts: Record<Tone, { Layout: (p: BandProps) => React.ReactNode; bg?: string }> = {
  butter: { Layout: Bleed },
  clay: { Layout: Doorway },
  moss: { Layout: Lifted },
  sand: { Layout: Unframed, bg: "bg-linen" },
  forest: { Layout: Standing },
};

/** One piece on the collection page, on its own colour. */
export function PieceBand({ product, first }: BandProps) {
  const tone = toneStyles[product.tone];
  const { Layout, bg } = layouts[product.tone];
  return (
    <article
      aria-labelledby={`product-${product.slug}`}
      // No grain on the unframed band: it would show where the photo begins.
      className={`relative ${bg ?? `grain ${tone.bg}`} ${tone.text}`}
    >
      <Layout product={product} first={first} />
    </article>
  );
}
