"use client";

import { motion } from "motion/react";

import { useStill } from "@/lib/useStill";

/**
 * Fibre thickness, drawn to relative scale: merino is fine and wavy (its
 * natural crimp), ordinary wool coarser, a human hair thicker still.
 * Stroke widths are proportional to typical diameters.
 */
const fibres = [
  {
    name: "Merino wool",
    size: "Usually under 24 microns",
    width: 2.6,
    // fine, tightly crimped
    d: "M0 30 Q 12 14 24 30 T 48 30 T 72 30 T 96 30 T 120 30 T 144 30 T 168 30 T 192 30 T 216 30 T 240 30 T 264 30 T 288 30 T 312 30 T 336 30 T 360 30 T 384 30 T 408 30 T 432 30 T 456 30 T 480 30 T 504 30 T 528 30 T 552 30 T 576 30 T 600 30",
    tone: "stroke-clay",
  },
  {
    name: "Ordinary wool",
    size: "Often 25 to 40 microns",
    width: 4.6,
    // coarser, looser wave
    d: "M0 30 Q 37 18 75 30 T 150 30 T 225 30 T 300 30 T 375 30 T 450 30 T 525 30 T 600 30",
    tone: "stroke-forest/60",
  },
  {
    name: "A human hair",
    size: "Around 50 to 100 microns",
    width: 9,
    d: "M0 30 L 600 30",
    tone: "stroke-forest/30",
  },
];

export function FibreScale() {
  const reduce = useStill();

  return (
    <figure>
      <ul className="space-y-10">
        {fibres.map((f, i) => (
          <li key={f.name} className="grid gap-3 md:grid-cols-[13rem_1fr] md:items-center md:gap-8">
            <div>
              <p className="font-serif text-2xl">{f.name}</p>
              <p className="mt-1 text-sm text-charcoal/80">{f.size}</p>
            </div>
            <svg
              viewBox="0 0 600 60"
              preserveAspectRatio="none"
              className="h-12 w-full overflow-visible"
              aria-hidden="true"
            >
              <motion.path
                d={f.d}
                fill="none"
                strokeLinecap="round"
                strokeWidth={f.width}
                vectorEffect="non-scaling-stroke"
                className={f.tone}
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true, margin: "0px 0px -15% 0px" }}
                transition={{ duration: reduce ? 0 : 1.8, delay: reduce ? 0 : 0.15 * i, ease: [0.22, 1, 0.36, 1] }}
              />
            </svg>
          </li>
        ))}
      </ul>
      <figcaption className="mt-10 max-w-xl text-sm leading-relaxed text-charcoal/80">
        Drawn to relative thickness. A micron is a thousandth of a millimetre.
        Figures are typical ranges for each fibre, not measurements of a
        specific garment.
      </figcaption>
    </figure>
  );
}
