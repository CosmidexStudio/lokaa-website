"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useScroll, useTransform } from "motion/react";

import { collections } from "@/content/collections";
import { SectionLabel } from "@/components/ui/primitives";

/**
 * Collections on a horizontal rail.
 *
 * - Large screens (motion allowed): the section pins and vertical scrolling
 *   drives the rail sideways.
 * - Phones / tablets / reduced motion: a native swipeable row. The heading
 *   sits above it, the next card peeks in from the edge, the row nudges once
 *   when it comes into view, and arrow buttons plus a progress bar sit below,
 *   so it is obvious there is more to see.
 */
export function CollectionsRail() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [distance, setDistance] = useState(0);
  const [pinned, setPinned] = useState(false);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  // Swipe-mode progress (0 → 1) and the share of the row that is visible.
  const swipeProgress = useMotionValue(0);
  const visibleShare = useMotionValue(0.3);

  const updateSwipe = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    swipeProgress.set(max > 0 ? el.scrollLeft / max : 0);
    visibleShare.set(el.scrollWidth > 0 ? el.clientWidth / el.scrollWidth : 1);
    setAtStart(el.scrollLeft <= 4);
    setAtEnd(el.scrollLeft >= max - 4);
  }, [swipeProgress, visibleShare]);

  useEffect(() => {
    // Pin only on large screens, and never for reduced-motion visitors.
    const mq = window.matchMedia("(min-width: 1024px) and (prefers-reduced-motion: no-preference)");
    const measure = () => {
      setPinned(mq.matches);
      const track = trackRef.current;
      if (track) setDistance(Math.max(0, track.scrollWidth - window.innerWidth));
      updateSwipe();
    };
    measure();
    const ro = new ResizeObserver(measure);
    if (trackRef.current) ro.observe(trackRef.current);
    mq.addEventListener("change", measure);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      mq.removeEventListener("change", measure);
      window.removeEventListener("resize", measure);
    };
  }, [updateSwipe]);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });
  const x = useTransform(scrollYProgress, [0, 1], [0, -distance]);

  const thumbWidth = useTransform(visibleShare, (v) => `${Math.max(v * 100, 12)}%`);
  const thumbLeft = useTransform(
    [swipeProgress, visibleShare],
    ([p, v]: number[]) => `${p * (100 - Math.max(v * 100, 12))}%`,
  );

  const step = (dir: 1 | -1) => {
    const el = trackRef.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>("[data-rail-card]");
    const amount = card ? card.offsetWidth + 16 : el.clientWidth * 0.8;
    el.scrollBy({ left: dir * amount, behavior: "smooth" });
  };

  return (
    <section
      ref={sectionRef}
      aria-label="Collections"
      className="relative bg-ivory"
      style={pinned ? { height: `calc(100vh + ${distance}px)` } : undefined}
    >
      {/* Heading above the row (swipe mode, small screens) */}
      <div className="px-5 pt-24 md:px-10 lg:hidden">
        <SectionLabel className="text-forest">Collections</SectionLabel>
        <h2 className="mt-6 font-serif text-[clamp(2.75rem,9vw,4.5rem)] font-light leading-[0.95] text-forest">
          Pieces for every <span className="italic">part of your day.</span>
        </h2>
        <p className="mt-5 max-w-sm leading-relaxed text-charcoal/75">
          Small, considered edits of merino and knitwear, made for comfort and elegance.
        </p>
      </div>

      <div
        className={
          pinned ? "sticky top-0 flex h-screen items-center overflow-hidden" : "pb-20 pt-10 lg:py-24"
        }
      >
        <motion.div
          ref={trackRef}
          onScroll={pinned ? undefined : updateSwipe}
          style={pinned ? { x } : undefined}
          className={`flex items-end gap-4 px-5 md:gap-10 md:px-10 ${
            pinned
              ? "w-max pt-16"
              : "snap-x snap-mandatory scroll-px-5 overflow-x-auto overscroll-x-contain [scrollbar-width:none] md:scroll-px-10 [&::-webkit-scrollbar]:hidden"
          }`}
        >
          {/* Intro panel (large screens only) */}
          <div className="hidden w-[34vw] shrink-0 snap-start self-center pr-10 lg:block">
            <SectionLabel className="text-forest">Collections</SectionLabel>
            <h2 className="mt-8 font-serif text-[clamp(3rem,6.4vw,7rem)] font-light leading-[0.92] text-forest">
              Pieces for every <span className="italic">part of your day.</span>
            </h2>
            <p className="mt-8 max-w-sm leading-relaxed text-charcoal/75">
              Small, considered edits of merino and knitwear, made for comfort and elegance.
            </p>
            {pinned && (
              <p className="eyebrow mt-10 flex items-center gap-3 text-forest/70">
                Keep scrolling
                <span aria-hidden="true" className="h-px w-10 bg-current" />
              </p>
            )}
          </div>

          {/* One-time nudge hints that the row moves sideways */}
          <motion.div
            className="flex shrink-0 items-end gap-4 md:gap-10"
            initial={false}
            whileInView={pinned ? undefined : { x: [0, -56, 0] }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 1.4, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            {collections.map((c, i) => (
              <Link
                key={c.slug}
                data-rail-card
                href={`/collections/${c.slug}`}
                className={`group w-[74vw] max-w-[22rem] shrink-0 snap-start sm:w-[44vw] sm:max-w-none lg:w-[clamp(300px,27vw,440px)] ${
                  i % 2 === 1 ? "lg:mb-24" : ""
                }`}
              >
                <div className="arch relative aspect-[3/4] overflow-hidden bg-sand">
                  <Image
                    src={c.cover.src}
                    alt={c.cover.alt}
                    fill
                    sizes="(min-width: 1024px) 28vw, (min-width: 640px) 44vw, 74vw"
                    className="object-cover transition-transform duration-[1600ms] ease-editorial group-hover:scale-[1.06]"
                    style={{ objectPosition: c.cover.focus }}
                  />
                  <span className="absolute inset-x-0 bottom-0 flex items-center justify-end bg-gradient-to-t from-black/45 to-transparent px-5 pb-4 pt-16 text-ivory">
                    <span className="eyebrow transition duration-500 lg:translate-y-2 lg:opacity-0 lg:group-hover:translate-y-0 lg:group-hover:opacity-100">
                      Explore →
                    </span>
                  </span>
                </div>
                <h3 className="mt-5 font-serif text-[clamp(1.9rem,2.6vw,2.75rem)] font-light leading-none text-forest">
                  {c.title}
                </h3>
                <p className="mt-3 max-w-xs text-sm leading-relaxed text-charcoal/70">{c.summary}</p>
              </Link>
            ))}

            {/* End panel */}
            <Link
              href="/collections"
              className="group flex w-[52vw] shrink-0 snap-start flex-col items-start justify-center self-center sm:w-[36vw] lg:w-[24vw]"
            >
              <span className="flex size-36 items-center justify-center rounded-full border border-forest/30 text-forest transition-colors duration-500 group-hover:bg-forest group-hover:text-ivory md:size-44">
                <span className="eyebrow text-center leading-relaxed">
                  View all
                  <br />
                  collections
                </span>
              </span>
            </Link>
          </motion.div>
        </motion.div>

        {/* Swipe controls */}
        {!pinned && (
          <div className="mt-8 flex items-center gap-5 px-5 md:px-10">
            <div className="relative h-px flex-1 bg-forest/15">
              <motion.div
                className="absolute top-1/2 h-[3px] -translate-y-1/2 rounded-full bg-forest"
                style={{ width: thumbWidth, left: thumbLeft }}
              />
            </div>
            <span className="eyebrow hidden text-forest/60 sm:inline">Swipe</span>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => step(-1)}
                disabled={atStart}
                aria-label="Previous collections"
                className="flex size-11 items-center justify-center rounded-full border border-forest/30 text-forest transition-colors duration-300 hover:bg-forest hover:text-ivory disabled:pointer-events-none disabled:opacity-30"
              >
                <span aria-hidden="true">←</span>
              </button>
              <button
                type="button"
                onClick={() => step(1)}
                disabled={atEnd}
                aria-label="Next collections"
                className="flex size-11 items-center justify-center rounded-full border border-forest/30 text-forest transition-colors duration-300 hover:bg-forest hover:text-ivory disabled:pointer-events-none disabled:opacity-30"
              >
                <span aria-hidden="true">→</span>
              </button>
            </div>
          </div>
        )}

        {pinned && (
          <div className="absolute inset-x-10 bottom-6 h-px bg-forest/15">
            <motion.div className="h-px origin-left bg-forest" style={{ scaleX: scrollYProgress }} />
          </div>
        )}
      </div>
    </section>
  );
}
