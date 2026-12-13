"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion, useMotionValue, useSpring } from "motion/react";

import type { Collection } from "@/content/collections";

/**
 * Collections as a large typographic index. On devices with a fine
 * pointer, an arch-framed cover follows the cursor over the hovered row;
 * on touch screens each row shows its own small arch thumbnail instead.
 */
export function CollectionIndex({ collections }: { collections: Collection[] }) {
  const [active, setActive] = useState<number | null>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 180, damping: 24, mass: 0.6 });
  const sy = useSpring(y, { stiffness: 180, damping: 24, mass: 0.6 });

  return (
    <div
      className="relative"
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse") return;
        x.set(e.clientX);
        y.set(e.clientY);
      }}
      onPointerLeave={() => setActive(null)}
    >
      <ol className="border-b border-forest/15">
        {collections.map((c, i) => (
          <li key={c.slug} className="border-t border-forest/15">
            <Link
              href={`/collections/${c.slug}`}
              onPointerEnter={(e) => e.pointerType === "mouse" && setActive(i)}
              onFocus={() => setActive(null)}
              className="group grid grid-cols-[1fr_auto] items-center gap-5 py-7 md:gap-10 md:py-10"
            >
              <span className="min-w-0">
                <span className="block font-serif text-[clamp(2.4rem,7.5vw,8rem)] font-light leading-[0.95] text-forest transition-[transform,color] duration-700 ease-editorial group-hover:translate-x-4 group-hover:italic group-hover:text-clay md:group-hover:translate-x-8">
                  {c.title}
                </span>
                <span className="mt-3 block max-w-lg text-sm leading-relaxed text-charcoal/65 md:hidden">
                  {c.summary}
                </span>
              </span>
              <span className="arch relative block h-24 w-[4.5rem] overflow-hidden bg-sand md:hidden">
                <Image
                  src={c.cover.src}
                  alt=""
                  fill
                  sizes="72px"
                  className="object-cover"
                  style={{ objectPosition: c.cover.focus }}
                />
              </span>
              <span className="eyebrow hidden items-center gap-3 text-forest/70 md:flex">
                <span className="max-w-[14rem] text-right normal-case tracking-normal text-sm leading-snug text-charcoal/60">
                  {c.summary.split(".")[0]}.
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ol>

      {/* Cursor-follow preview (mouse only, decorative) */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-30 hidden md:block"
        style={{ x: sx, y: sy }}
      >
        <AnimatePresence>
          {active !== null && (
            <motion.div
              key={active}
              className="arch relative -ml-[8.5rem] -mt-[11rem] h-[22rem] w-[17rem] overflow-hidden bg-sand shadow-[0_30px_60px_-30px_rgba(6,42,41,0.5)]"
              initial={{ opacity: 0, scale: 0.85, rotate: -4 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            >
              <Image
                src={collections[active].cover.src}
                alt=""
                fill
                sizes="272px"
                className="object-cover"
                style={{ objectPosition: collections[active].cover.focus }}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
