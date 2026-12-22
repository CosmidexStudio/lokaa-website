import Link from "next/link";

import type { Product } from "@/content/products";
import { ColourDots } from "@/components/collections/Colours";
import { EditorialImage } from "@/components/ui/EditorialImage";

type PieceCardProps = {
  product: Product;
  sizes: string;
  /** Shape of the photo frame. */
  frame?: string;
  /** Larger caption, for the lead piece. */
  large?: boolean;
};

/** One piece: its main photo, name and the colours it comes in. */
export function PieceCard({ product, sizes, frame = "aspect-[4/5]", large = false }: PieceCardProps) {
  return (
    <Link href={`/collections/${product.slug}`} className="group block">
      <EditorialImage image={product.colourways[0].images[0]} className={frame} sizes={sizes} hoverZoom />
      <h3
        className={`mt-4 font-serif leading-none text-forest transition-transform duration-700 ease-editorial group-hover:translate-x-1.5 ${
          large ? "text-[clamp(2.25rem,4vw,3.75rem)] font-light" : "text-[1.5rem] md:text-[2rem]"
        }`}
      >
        {product.name}
      </h3>
      <ColourDots product={product} className="mt-3 text-charcoal/85" />
    </Link>
  );
}
