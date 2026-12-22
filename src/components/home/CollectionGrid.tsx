import { products } from "@/content/products";
import { PieceCard } from "@/components/collections/PieceCard";
import { Reveal } from "@/components/ui/Reveal";
import { ButtonLink, Container } from "@/components/ui/primitives";

/** Position and frame of each piece after the lead one, in collection order. */
const slots = [
  { wrap: "lg:col-span-4 lg:col-start-9 lg:row-start-2 lg:self-end", frame: "aspect-[4/5]" },
  { wrap: "lg:col-span-4 lg:mt-16", frame: "arch aspect-[4/5]" },
  { wrap: "lg:col-span-4 lg:mt-36", frame: "aspect-[4/5]" },
  { wrap: "lg:col-span-4 lg:mt-16", frame: "arch aspect-[4/5]" },
];

/** One photo of each piece, set like a magazine spread. */
export function CollectionGrid() {
  const [lead, ...rest] = products;
  return (
    <section aria-labelledby="collection-title" className="bg-ivory py-20 md:py-28">
      <Container className="grid grid-cols-2 gap-x-4 gap-y-10 md:gap-x-8 md:gap-y-14 lg:grid-cols-12 lg:gap-y-10">
        <Reveal className="col-span-2 lg:col-span-5 lg:col-start-8 lg:row-start-1">
          <h2
            id="collection-title"
            className="font-serif text-[clamp(3rem,5.6vw,6rem)] font-light leading-[0.92] text-forest"
          >
            Knits for every <span className="italic text-clay">part of your day.</span>
          </h2>
          <ButtonLink href="/collections" className="mt-8">
            See the collection
          </ButtonLink>
        </Reveal>

        <div className="col-span-2 lg:col-span-6 lg:col-start-1 lg:row-span-2 lg:row-start-1">
          <PieceCard product={lead} sizes="(min-width: 1024px) 48vw, 100vw" large />
        </div>
        {rest.map((product, i) => {
          const slot = slots[i % slots.length];
          return (
            <div key={product.slug} className={slot.wrap}>
              <PieceCard product={product} frame={slot.frame} sizes="(min-width: 1024px) 32vw, 50vw" />
            </div>
          );
        })}
      </Container>
    </section>
  );
}
