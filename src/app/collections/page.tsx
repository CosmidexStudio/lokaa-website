import type { Metadata } from "next";

import { products } from "@/content/products";
import { images } from "@/content/images";
import { pageMetadata } from "@/lib/metadata";
import { PieceBand } from "@/components/collections/PieceBand";
import { HowToOrder } from "@/components/ui/HowToOrder";
import { PageIntro } from "@/components/ui/PageIntro";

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
        title="Knits for every part of your day."
      >
        <p>
          Every piece is 100% merino wool and machine knitted. Choose one to see
          it up close and order on Instagram.
        </p>
      </PageIntro>

      {/* One photo per piece, each on its own colour and in its own layout */}
      {products.map((p, i) => (
        <PieceBand key={p.slug} product={p} first={i === 0} />
      ))}

      <HowToOrder last />
    </>
  );
}
