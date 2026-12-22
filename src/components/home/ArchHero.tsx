"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  motion,
  type MotionValue,
  useMotionTemplate,
  useScroll,
  useTransform,
} from "motion/react";

import { useStill } from "@/lib/useStill";
import { images } from "@/content/images";
import { site } from "@/lib/site";
import { RotatingBadge } from "@/components/brand/RotatingBadge";
import { Yarn } from "@/components/knit/Yarn";
import { ButtonLink } from "@/components/ui/primitives";

/** Sized by width, but never so tall that the two lines reach the arch. */
const headlineType =
  "font-serif text-[min(15vw,13svh)] font-light leading-[0.86] tracking-[-0.02em] lg:text-[min(12.6vw,24svh,13rem)]";

/**
 * Signature opening. A photograph framed by an arch (the rounded top of
 * the LOKAA monogram) sits between the two halves of a huge headline, with
 * the way into the collection on the first screen. As you scroll, the arch
 * opens out to a full-bleed image and the campaign copy settles over it.
 * Reduced-motion visitors get the finished state.
 */
export function ArchHero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useStill();
  const [compact, setCompact] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 1023px)");
    const update = () => setCompact(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });

  // 0 → 1 as the arch opens; locked open for reduced motion.
  const open = useTransform(scrollYProgress, [0, 0.72], [reduce ? 1 : 0, 1], { clamp: true });

  // Closed arch geometry, as % of the viewport. It sits between the two lines
  // of the headline without crossing them, so every letter stays readable.
  const w0 = compact ? 62 : 25;
  const h0 = 50;
  const t0 = compact ? 22 : 20;
  const l0 = compact ? 19 : 50;

  const il = useTransform(open, (v) => (1 - v) * l0);
  const ir = useTransform(open, (v) => (1 - v) * (100 - l0 - w0));
  const it = useTransform(open, (v) => (1 - v) * t0);
  const ib = useTransform(open, (v) => (1 - v) * (100 - t0 - h0));
  const r = useTransform(open, (v) => (1 - v) * (w0 / 2));
  const clipPath = useMotionTemplate`inset(${it}% ${ir}% ${ib}% ${il}% round ${r}vw ${r}vw 0 0)`;

  // While closed on wide screens the photo is drawn small, so the arch shows
  // the knit as well as the face. It must stay larger than the arch (h0): both
  // grow at the same rate, so it then covers the arch all the way open.
  const imageScale = useTransform(open, [0, 1], [compact ? 1.18 : 0.54, 1]);
  const imageOrigin = compact ? "50% 30%" : "70% 40%";
  const leftX = useTransform(open, [0, 1], ["0vw", "-14vw"]);
  const rightX = useTransform(open, [0, 1], ["0vw", "14vw"]);
  const wordsOpacity = useTransform(open, [0, 0.55], [1, 0]);
  const finale = useTransform(scrollYProgress, [0.6, 0.85], [reduce ? 1 : 0, 1]);
  const finaleY = useTransform(finale, [0, 1], [40, 0]);
  // Whichever copy is faded out must not take clicks or keyboard focus.
  const openingVisibility = useTransform(wordsOpacity, (v) => (v > 0.02 ? "visible" : "hidden"));
  const finaleVisibility = useTransform(finale, (v) => (v > 0.02 ? "visible" : "hidden"));
  const cueOpacity = useTransform(scrollYProgress, [0, 0.08], [1, 0]);

  const img = images.batwingOatStreetHero;

  return (
    <section
      ref={ref}
      aria-labelledby="hero-title"
      className={`relative isolate bg-ivory [--gutter:max(2.5rem,calc(50vw-47.5rem))] ${reduce ? "h-svh" : "h-[190svh]"}`}
    >
      <Yarn route="hero" />
      <div className="sticky top-0 h-svh overflow-hidden">
        {/* Corner labels */}
        <div className="pointer-events-none absolute inset-x-0 top-24 z-0 hidden justify-between md:flex px-5 text-forest md:top-28 md:px-(--gutter)">
          <span className="eyebrow animate-fade-in" style={{ ["--delay" as string]: "650ms" }}>
            100% merino wool
          </span>
          <span className="eyebrow animate-fade-in" style={{ ["--delay" as string]: "700ms" }}>
            {site.location.city}, {site.location.country}
          </span>
        </div>

        {/* Headline, split around the arch. A second, ivory copy is clipped to the
            arch for the moment the opening photograph passes behind the words. */}
        <h1
          id="hero-title"
          className={`absolute inset-0 z-0 text-forest ${headlineType}`}
        >
          <span className="sr-only">Made for your everyday.</span>
          <span aria-hidden="true">
            <HeadlineWords leftX={leftX} rightX={rightX} opacity={wordsOpacity} />
          </span>
        </h1>

        {/* The arch */}
        <motion.div
          className="absolute inset-0 z-10 animate-fade-in overflow-hidden"
          style={{ clipPath, ["--delay" as string]: "450ms" }}
        >
          <motion.div
            className="absolute inset-0"
            style={{ scale: imageScale, transformOrigin: imageOrigin }}
          >
            <Image
              src={img.src}
              alt={img.alt}
              fill
              preload
              loading="eager"
              fetchPriority="high"
              quality={85}
              // The photo is cropped to fill the height, so on upright screens it
              // is drawn far wider than the screen. Ask for that width.
              sizes="(orientation: portrait) 73vh, 100vw"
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
            className={`absolute inset-0 text-ivory ${headlineType}`}
          >
            <HeadlineWords leftX={leftX} rightX={rightX} opacity={wordsOpacity} />
          </div>
        </motion.div>

        {/* Finale copy, over the full-bleed image */}
        <motion.div
          className="absolute inset-x-0 bottom-0 z-20 px-5 pb-10 text-ivory md:px-(--gutter) md:pb-14"
          style={{ opacity: finale, y: finaleY, visibility: finaleVisibility }}
        >
          <div className="grid items-end gap-8 md:grid-cols-12">
            <div className="md:col-span-7">
              <p className="eyebrow text-ivory/90">100% merino wool</p>
              <p
                className="mt-5 font-serif text-[clamp(2.75rem,6vw,6.5rem)] font-light leading-[0.95]"
              >
                Your world, your comfort, <span className="italic">your story.</span>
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
                  See the collection
                </Link>
                <Link href="/our-story" className="eyebrow link-underline">
                  Our story
                </Link>
              </div>
            </div>
          </div>
        </motion.div>

        {/* The way in, on the first screen */}
        <motion.div
          className="absolute bottom-[5svh] right-5 z-20 md:right-(--gutter) lg:bottom-[10%] lg:left-(--gutter) lg:right-auto"
          style={{ opacity: wordsOpacity, visibility: openingVisibility }}
        >
          <div className="animate-fade-in" style={{ ["--delay" as string]: "850ms" }}>
            <ButtonLink href="/collections">See the collection</ButtonLink>
          </div>
        </motion.div>

        {/* Scroll cue + badge */}
        <motion.div
          aria-hidden="true"
          className="absolute bottom-4 left-1/2 z-20 hidden -translate-x-1/2 text-forest lg:block"
          style={{ opacity: cueOpacity }}
        >
          <span className="block h-9 w-px bg-forest/20">
            <span className="block h-full w-px animate-scroll-cue bg-forest" />
          </span>
        </motion.div>
        <motion.div
          className="absolute bottom-[38%] left-[calc(var(--gutter)+5vw)] z-20 hidden lg:block"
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
        className="absolute left-5 top-[12.5%] block md:left-(--gutter) lg:top-[max(17%,8.25rem)]"
        style={{ x: leftX, opacity }}
      >
        <span className="block overflow-hidden pb-[0.08em]">
          <span className="block animate-rise" style={{ ["--delay" as string]: "550ms" }}>
            Made for
          </span>
        </span>
      </motion.span>
      <motion.span
        className="absolute bottom-[calc(5svh+4.25rem)] right-5 block text-right md:right-(--gutter) lg:bottom-[7%]"
        style={{ x: rightX, opacity }}
      >
        <span className="block overflow-hidden pb-[0.08em]">
          <span className="block animate-rise italic" style={{ ["--delay" as string]: "650ms" }}>
            your everyday.
          </span>
        </span>
      </motion.span>
    </>
  );
}
