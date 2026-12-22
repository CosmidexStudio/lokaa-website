"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type FocusEvent } from "react";
import { motion, useScroll, useTransform } from "motion/react";

import { products } from "@/content/products";
import { getLenis } from "@/lib/lenis";
import { useStill } from "@/lib/useStill";
import { ColourDots } from "@/components/collections/Colours";
import { Yarn } from "@/components/knit/Yarn";
import { ButtonLink } from "@/components/ui/primitives";

/** Size, frame and height on the line for each piece, in collection order. */
const hung = [
  { frame: "lg:h-[64svh] lg:aspect-[4/5]", hang: "lg:self-center" },
  { frame: "arch lg:h-[46svh] lg:aspect-[3/4]", hang: "mt-16 lg:mt-0 lg:self-end lg:mb-[9svh]" },
  { frame: "lg:h-[50svh] lg:aspect-square", hang: "mt-4 lg:mt-[15svh] lg:self-start" },
  { frame: "lg:h-[56svh] lg:aspect-[4/5]", hang: "mt-20 lg:mt-0 lg:self-end lg:mb-[7svh]" },
  { frame: "arch lg:h-[66svh] lg:aspect-[3/4]", hang: "lg:self-center" },
];

/**
 * The collection, strung along the yarn. On large screens the section pins
 * and scrolling moves it sideways; on phones, tablets and for reduced motion
 * it is an ordinary row to swipe, or to move with the arrow buttons.
 */
export function CollectionRail() {
  const section = useRef<HTMLElement>(null);
  const row = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [distance, setDistance] = useState(0);
  const [pinned, setPinned] = useState(false);
  const [ends, setEnds] = useState({ start: true, end: false });

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px) and (prefers-reduced-motion: no-preference)");
    const measure = () => {
      setPinned(mq.matches);
      if (track.current) {
        setDistance(Math.max(0, track.current.offsetWidth - document.documentElement.clientWidth));
      }
    };
    measure();
    const ro = new ResizeObserver(measure);
    if (track.current) ro.observe(track.current);
    mq.addEventListener("change", measure);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      mq.removeEventListener("change", measure);
      window.removeEventListener("resize", measure);
    };
  }, []);

  const still = useStill();
  const { scrollYProgress } = useScroll({ target: section, offset: ["start start", "end end"] });
  const x = useTransform(scrollYProgress, [0, 1], [0, -distance]);

  /** Tabbing to a piece that is off to the side scrolls the page to it. */
  const bringIntoView = (e: FocusEvent<HTMLElement>) => {
    if (!pinned || !section.current || !e.currentTarget.matches(":focus-visible")) return;
    const top = section.current.getBoundingClientRect().top + window.scrollY;
    const left = Math.min(Math.max(e.currentTarget.offsetLeft - window.innerWidth * 0.3, 0), distance);
    const lenis = getLenis();
    if (lenis) lenis.scrollTo(top + left, { immediate: true });
    else window.scrollTo(0, top + left);
  };

  const updateEnds = () => {
    const el = row.current;
    if (!el) return;
    const start = el.scrollLeft < 8;
    const end = el.scrollLeft > el.scrollWidth - el.clientWidth - 8;
    setEnds((was) => (was.start === start && was.end === end ? was : { start, end }));
  };

  /** Moves the row by one piece. */
  const move = (by: 1 | -1) => {
    const el = row.current;
    const [a, b] = el?.querySelectorAll<HTMLElement>("a") ?? [];
    if (!el || !a || !b) return;
    el.scrollBy({ left: by * (b.offsetLeft - a.offsetLeft), behavior: still ? "auto" : "smooth" });
  };

  const heading = "font-serif text-[clamp(3rem,6.2vw,7rem)] font-light leading-[0.92] tracking-[-0.015em] text-forest";

  return (
    <section
      ref={section}
      aria-label="The collection"
      className="relative isolate bg-ivory"
      style={pinned ? { height: `calc(100svh + ${distance}px)` } : undefined}
    >
      <div className="relative px-5 pb-10 pt-20 md:px-10 lg:hidden">
        <Yarn route="railHead" />
        <h2 className={heading}>Knits for every part of your day.</h2>
      </div>

      <div
        ref={row}
        onScroll={updateEnds}
        className={
          pinned
            ? "sticky top-0 h-svh overflow-clip"
            : "snap-x snap-proximity scroll-px-5 overflow-x-auto overscroll-x-contain [scrollbar-width:none] md:scroll-px-10 [&::-webkit-scrollbar]:hidden"
        }
      >
        <motion.div
          ref={track}
          style={pinned ? { x } : undefined}
          className="relative flex w-max items-start gap-5 px-5 pb-10 md:gap-8 md:px-10 lg:h-svh lg:items-stretch lg:gap-[7vw] lg:pb-0 lg:pt-20"
        >
          <Yarn route="rail" axis="x" />

          <div className="hidden w-[31vw] shrink-0 self-center lg:block">
            <h2 className={heading}>Knits for every part of your day.</h2>
          </div>

          {products.map((p, i) => {
            const spot = hung[i % hung.length];
            const photo = p.colourways[0].images[0];
            return (
              <Link
                key={p.slug}
                href={`/collections/${p.slug}`}
                onFocus={bringIntoView}
                className={`group block w-[68vw] max-w-80 shrink-0 snap-start sm:w-[42vw] lg:w-auto lg:max-w-none ${spot.hang}`}
              >
                <div
                  data-yarn={`piece-${i}`}
                  className={`relative aspect-[4/5] overflow-hidden bg-sand ${spot.frame}`}
                >
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    sizes="(min-width: 1024px) 55svh, (min-width: 640px) 42vw, 68vw"
                    className="object-cover transition-transform duration-[1600ms] ease-editorial group-hover:scale-[1.045]"
                    style={{ objectPosition: photo.focus }}
                  />
                </div>
                <h3 className="mt-4 w-fit bg-ivory pr-2 font-serif text-[1.9rem] font-light leading-none text-forest lg:text-[2.4rem]">
                  {p.name}
                </h3>
                <ColourDots product={p} className="mt-3 w-fit bg-ivory pr-2 text-charcoal/85" />
              </Link>
            );
          })}

          <div className="flex w-[64vw] shrink-0 snap-start flex-col items-start justify-center self-center sm:w-[40vw] lg:w-[34vw]">
            <p className="font-serif text-[clamp(2.25rem,4vw,4.25rem)] font-light leading-none text-forest">
              See each one up close.
            </p>
            <ButtonLink href="/collections" className="mt-7">
              See the collection
            </ButtonLink>
          </div>
        </motion.div>
      </div>

      <div className="flex justify-end gap-3 px-5 pb-16 md:px-10 lg:motion-safe:hidden">
        <MoveButton label="Previous piece" flip disabled={ends.start} onClick={() => move(-1)} />
        <MoveButton label="Next piece" disabled={ends.end} onClick={() => move(1)} />
      </div>
    </section>
  );
}

function MoveButton({
  label,
  flip = false,
  disabled,
  onClick,
}: {
  label: string;
  flip?: boolean;
  disabled: boolean;
  onClick: () => void;
}) {
  // aria-disabled, not disabled: the button keeps keyboard focus at the end of the row.
  return (
    <button
      type="button"
      aria-label={label}
      aria-disabled={disabled}
      onClick={onClick}
      className="grid size-14 cursor-pointer place-items-center rounded-full bg-forest text-ivory transition-colors duration-300 hover:bg-forest-deep aria-disabled:cursor-default aria-disabled:bg-sand aria-disabled:text-forest/50"
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        className={`size-6 ${flip ? "-scale-x-100" : ""}`}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      >
        <path d="M4 12h16M14 6l6 6-6 6" />
      </svg>
    </button>
  );
}
