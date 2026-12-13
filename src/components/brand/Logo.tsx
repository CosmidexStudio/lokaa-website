import Image from "next/image";

/**
 * The LOKAA logo, rendered from the supplied artwork (see /brand and
 * scripts/process-logo.cjs). The artwork is never redrawn: these PNGs are
 * the original logo with the white background removed, in the original
 * forest colour or in ivory for dark backgrounds.
 */

const assets = {
  full: { w: 1816, h: 2520, base: "/brand/lokaa-logo" },
  monogram: { w: 1388, h: 1876, base: "/brand/lokaa-monogram" },
  wordmark: { w: 1816, h: 472, base: "/brand/lokaa-wordmark" },
} as const;

type LogoProps = {
  variant?: keyof typeof assets;
  tone?: "forest" | "ivory";
  className?: string;
  /** Rendered width in px; height follows the artwork ratio. */
  width: number;
  priority?: boolean;
  alt?: string;
  /** Let className control the size (e.g. w-full) instead of the fixed width. */
  fluid?: boolean;
};

export function Logo({
  variant = "wordmark",
  tone = "forest",
  className,
  width,
  priority,
  alt = "LOKAA",
  fluid = false,
}: LogoProps) {
  const a = assets[variant];
  const src = `${a.base}${tone === "ivory" ? "-ivory" : ""}.png`;
  return (
    <Image
      src={src}
      alt={alt}
      width={a.w}
      height={a.h}
      className={className}
      style={fluid ? undefined : { width, height: "auto" }}
      preload={priority}
      loading={priority ? "eager" : undefined}
      unoptimized
    />
  );
}
