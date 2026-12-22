import Link from "next/link";

import type { Product } from "@/content/products";

/** The colours a piece comes in, each opening the piece in that colour. */
export function ColourLinks({ product, className = "" }: { product: Product; className?: string }) {
  return (
    <ul aria-label={`${product.name} colours`} className={`flex flex-wrap gap-x-6 gap-y-1 ${className}`}>
      {product.colourways.map((c) => (
        <li key={c.id}>
          <Link
            href={`/collections/${product.slug}#${c.id}`}
            className="group/colour flex min-h-11 items-center gap-3"
          >
            <Swatch colour={c.swatch} className="size-6 transition-transform duration-300 group-hover/colour:scale-110" />
            <span className="link-underline">{c.name}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

/** Dots only, for small cards. The names are read out for screen readers. */
export function ColourDots({ product, className = "" }: { product: Product; className?: string }) {
  return (
    <span className={`flex items-center gap-2 ${className}`}>
      {product.colourways.map((c) => (
        <Swatch key={c.id} colour={c.swatch} className="size-3.5" />
      ))}
      <span className="ml-0.5 text-sm">{product.colourways.map((c) => c.name).join(", ")}</span>
    </span>
  );
}

function Swatch({ colour, className }: { colour: string; className: string }) {
  return (
    <span
      aria-hidden="true"
      className={`shrink-0 rounded-full ring-1 ring-ivory/70 ${className}`}
      style={{ backgroundColor: colour }}
    />
  );
}
