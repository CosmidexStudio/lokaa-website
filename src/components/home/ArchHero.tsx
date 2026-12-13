"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  motion,
  type MotionValue,
  useMotionTemplate,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";

import { images } from "@/content/images";
import { site } from "@/lib/site";
import { RotatingBadge } from "@/components/brand/RotatingBadge";

/**
 * Signature opening. A photograph framed by an arch (the rounded top of
 * the LOKAA monogram) sits between the two halves of a huge headline. As
 * you scroll, the arch opens out to a full-bleed image and the campaign
 * copy settles over it. Reduced-motion visitors get the finished state.
 */
export function ArchHero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const [mobile, setMobile] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const update = () => setMobile(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });

  // 0 → 1 as the arch opens; locked open for reduced motion.
  const open = useTransform(scrollYProgress, [0, 0.72], [reduce ? 1 : 0, 1], { clamp: true });

  // Closed arch geometry, as % of the viewport.
  const w0 = mobile ? 62 : 25;
  const h0 = mobile ? 52 : 62;
  const t0 = mobile ? 22 : 21;

  const ix = useTransform(open, (v) => (1 - v) * ((100 - w0) / 2));
  const it = useTransform(open, (v) => (1 - v) * t0);
  const ib = useTransform(open, (v) => (1 - v) * (100 - t0 - h0));
  const r = useTransform(open, (v) => (1 - v) * (w0 / 2));
  const clipPath = useMotionTemplate`inset(${it}% ${ix}% ${ib}% ${ix}% round ${r}vw ${r}vw 0 0)`;

  const imageScale = useTransform(open, [0, 1], [1.18, 1]);
  const leftX = useTransform(open, [0, 1], ["0vw", "-14vw"]);
  const rightX = useTransform(open, [0, 1], ["0vw", "14vw"]);
  const wordsOpacity = useTransform(open, [0, 0.55], [1, 0]);
  const finale = useTransform(scrollYProgress, [0.6, 0.85], [reduce ? 1 : 0, 1]);
  const finaleY = useTransform(finale, [0, 1], [40, 0]);
  const cueOpacity = useTransform(scrollYProgress, [0, 0.08], [1, 0]);

  const img = images.rustField;

  return (
    <section
      ref={ref}
      aria-labelledby="hero-title"
      className={`relative bg-ivory ${reduce ? "h-svh" : "h-[230svh] md:h-[260vh]"}`}
    >
      <div className="sticky top-0 h-svh overflow-hidden">
        {/* Corner labels */}
        <div className="pointer-events-none absolute inset-x-0 top-24 z-0 hidden justify-between md:flex px-5 text-forest md:top-28 md:px-10">
          <span className="eyebrow animate-fade-in" style={{ ["--delay" as string]: "1300ms" }}>
            {site.category}
          </span>
          <span className="eyebrow animate-fade-in" style={{ ["--delay" as string]: "1400ms" }}>
            {site.location.city}, {site.location.country}
          </span>
        </div>

        {/* Headline, split around the arch. A second, ivory copy is clipped to the
            arch so the words stay legible where they cross the photograph. */}
        <h1
          id="hero-title"
          className="absolute inset-0 z-0 font-serif text-[15vw] font-light leading-[0.86] tracking-[-0.02em] text-forest md:text-mega"
        >
          <HeadlineWords leftX={leftX} rightX={rightX} opacity={wordsOpacity} />
        </h1>

        {/* The arch */}
        <motion.div
          className="absolute inset-0 z-10 animate-fade-in overflow-hidden"
          style={{ clipPath, ["--delay" as string]: "900ms" }}
        >
          <motion.div className="absolute inset-0 origin-[50%_30%]" style={{ scale: imageScale }}>
            <Image
              src={img.src}
              alt={img.alt}
              fill
              preload
              loading="eager"
              fetchPriority="high"
              quality={85}
              sizes="100vw"
              className="object-cover"
              style={{ objectPosition: img.focus }}
            />
          </motion.div>
          <motion.div
            className="absolute inset-0 bg-gradient-to-t from-forest-deep/85 via-forest-deep/25 to-forest-deep/10"
            style={{ opacity: finale }}
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 font-serif text-[15vw] font-light leading-[0.86] tracking-[-0.02em] text-ivory md:text-mega"
          >
            <HeadlineWords leftX={leftX} rightX={rightX} opacity={wordsOpacity} />
          </div>
        </motion.div>

        {/* Finale copy, over the full-bleed image */}
        <motion.div
          className="absolute inset-x-0 bottom-0 z-20 px-5 pb-10 text-ivory md:px-10 md:pb-14"
          style={{ opacity: finale, y: finaleY }}
        >
          <div className="grid items-end gap-8 md:grid-cols-12">
            <div className="md:col-span-7">
              <p className="eyebrow text-ivory/75">Pure merino · Cozy knits</p>
              <p
                aria-hidden="true"
                className="mt-5 font-serif text-[clamp(2.75rem,6vw,6.5rem)] font-light leading-[0.95]"
              >
                Made for <span className="italic">your everyday.</span>
              </p>
            </div>
            <div className="md:col-span-4 md:col-start-9">
              <p className="max-w-sm leading-relaxed text-ivory/85">
                Clothing that feels like you. Thoughtfully inspired by comfort,
                simplicity, and the beauty of everyday moments.
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-x-8 gap-y-4">
                <Link
                  href="/collections"
                  className="eyebrow inline-flex min-h-12 items-center bg-ivory px-7 py-4 text-forest-deep transition-colors duration-500 hover:bg-sand"
                >
                  Explore Our Collection
                </Link>
                <Link href="/our-story" className="eyebrow link-underline">
                  Our Story
                </Link>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Scroll cue + badge */}
        <motion.div
          aria-hidden="true"
          className="absolute bottom-8 left-1/2 z-20 hidden -translate-x-1/2 flex-col items-center gap-3 text-forest md:flex"
          style={{ opacity: cueOpacity }}
        >
          <span className="block h-12 w-px bg-forest/20">
            <span className="block h-full w-px animate-scroll-cue bg-forest" />
          </span>
        </motion.div>
        <motion.div
          className="absolute bottom-[38%] left-[8%] z-20 hidden lg:block"
          style={{ opacity: wordsOpacity }}
        >
          <RotatingBadge id="hero-badge" className="size-28 animate-fade-in xl:size-32" />
        </motion.div>
      </div>
    </section>
  );
}

function HeadlineWords({
  leftX,
  rightX,
  opacity,
}: {
  leftX: MotionValue<string>;
  rightX: MotionValue<string>;
  opacity: MotionValue<number>;
}) {
  return (
    <>
      <motion.span
        className="absolute left-5 top-[12.5%] block md:left-10 md:top-[17%]"
        style={{ x: leftX, opacity }}
      >
        <span className="block overflow-hidden pb-[0.08em]">
          <span className="block animate-rise" style={{ ["--delay" as string]: "1050ms" }}>
            Made for
          </span>
        </span>
      </motion.span>
      <motion.span
        className="absolute bottom-[9%] right-5 block text-right md:bottom-[7%] md:right-10"
        style={{ x: rightX, opacity }}
      >
        <span className="block overflow-hidden pb-[0.08em]">
          <span className="block animate-rise italic" style={{ ["--delay" as string]: "1180ms" }}>
            your everyday.
          </span>
        </span>
      </motion.span>
    </>
  );
}
