"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";

import { useStill } from "@/lib/useStill";
import type { SiteImage } from "@/content/images";

type EditorialImageProps = {
  image: SiteImage;
  /** Must include an aspect ratio (e.g. "aspect-[4/5]") or explicit height. */
  className?: string;
  sizes: string;
  /** Parallax travel as a percentage of the frame height (0 disables). */
  parallax?: number;
  /** Animate in when scrolled into view. Disable for above-the-fold images. */
  reveal?: boolean;
  priority?: boolean;
  /** Slow zoom when a parent `.group` is hovered. */
  hoverZoom?: boolean;
  quality?: number;
};

/**
 * Photograph in a fixed-ratio frame with an unhurried reveal, optional
 * parallax and optional hover zoom. All motion respects reduced-motion.
 */
export function EditorialImage({
  image,
  className = "",
  sizes,
  parallax = 0,
  reveal = true,
  priority = false,
  hoverZoom = false,
  quality,
}: EditorialImageProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useStill();
  const usesParallax = parallax > 0 && !reduce;

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [`-${parallax}%`, `${parallax}%`]);

  return (
    <motion.div
      ref={ref}
      className={`relative overflow-hidden bg-sand ${className}`}
      initial={reveal ? { clipPath: "inset(10% 0% 0% 0%)", opacity: 0 } : false}
      whileInView={reveal ? { clipPath: "inset(0% 0% 0% 0%)", opacity: 1 } : undefined}
      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
      // Still visitors get the photo at once; it must not stay in its hidden state.
      transition={{ duration: reduce ? 0 : 1.3, ease: [0.22, 1, 0.36, 1] }}
    >
      <motion.div
        className={`absolute inset-x-0 ${usesParallax ? "-top-[10%] h-[120%]" : "inset-y-0"}`}
        style={usesParallax ? { y } : undefined}
      >
        <Image
          src={image.src}
          alt={image.alt}
          fill
          sizes={sizes}
          quality={quality}
          preload={priority}
          loading={priority ? "eager" : "lazy"}
          fetchPriority={priority ? "high" : undefined}
          className={`object-cover ${
            hoverZoom
              ? "transition-transform duration-[1600ms] ease-editorial group-hover:scale-[1.045]"
              : ""
          }`}
          style={{ objectPosition: image.focus ?? "50% 50%" }}
        />
      </motion.div>
    </motion.div>
  );
}
