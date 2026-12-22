"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";

import { useStill } from "@/lib/useStill";
import { images, type SiteImage } from "@/content/images";
import { Yarn } from "@/components/knit/Yarn";
import { ArrowLink, Container } from "@/components/ui/primitives";

const said: (string | SiteImage)[] = [
  "LOKAA comes from Loka, meaning “world.” Yours is slow mornings,",
  images.wrapTopRedSip,
  "the walk home",
  images.batwingOatStreet,
  "and a cup of tea",
  images.wrapTopRedCoffee,
  "held in both hands.",
];

const pieces = said.flatMap<string | SiteImage>((s) => (typeof s === "string" ? s.split(" ") : [s]));

/** What the name means, as one sentence that lights up as it is read. */
export function Meaning() {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.8", "end 0.55"] });

  return (
    <section
      aria-label="What LOKAA means"
      className="grain relative overflow-hidden bg-butter pb-44 pt-28 text-forest-deep md:pb-56 md:pt-40"
    >
      <Yarn route="statement" />
      <Container>
        <p
          ref={ref}
          className="font-serif text-[clamp(2.6rem,6.5vw,7rem)] font-light leading-[1.06] tracking-[-0.015em] lg:max-w-[84%]"
        >
          {pieces.map((p, i) => (
            <Lit key={i} progress={scrollYProgress} from={i / pieces.length} to={(i + 1) / pieces.length}>
              {typeof p === "string" ? (
                p
              ) : (
                <span className="arch relative mx-[0.06em] inline-block h-[0.98em] w-[0.78em] overflow-hidden align-[-0.14em]">
                  <Image
                    src={p.src}
                    alt=""
                    fill
                    sizes="(min-width: 768px) 12vw, 18vw"
                    className="object-cover"
                    style={{ objectPosition: p.focus }}
                  />
                </span>
              )}
            </Lit>
          ))}
        </p>
        <ArrowLink href="/our-story" className="mt-12">
          Read our story
        </ArrowLink>
      </Container>
    </section>
  );
}

function Lit({
  children,
  progress,
  from,
  to,
}: {
  children: React.ReactNode;
  progress: MotionValue<number>;
  from: number;
  to: number;
}) {
  const reduce = useStill();
  const opacity = useTransform(progress, [from, to], [reduce ? 1 : 0.22, 1]);
  return (
    <>
      <motion.span style={{ opacity }}>{children}</motion.span>{" "}
    </>
  );
}
