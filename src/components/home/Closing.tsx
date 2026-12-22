"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";

import { useStill } from "@/lib/useStill";
import { images, type SiteImage } from "@/content/images";

const Arch = ({ image }: { image: SiteImage }) => (
  <span className="arch relative mx-[0.14em] inline-block h-[0.95em] w-[0.72em] shrink-0 overflow-hidden">
    <Image src={image.src} alt="" fill sizes="16vw" className="object-cover" style={{ objectPosition: image.focus }} />
  </span>
);

/** Last words: one very large line that slides past as the page scrolls. */
export function Closing() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useStill();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const x = useTransform(scrollYProgress, [0.05, 0.85], reduce ? ["0%", "0%"] : ["8%", "-52%"]);

  return (
    <section ref={ref} className="overflow-clip bg-ivory pb-44 pt-24 md:pb-60 md:pt-40">
      <Link href="/collections" className="block text-forest transition-colors duration-500 hover:text-clay">
        <span className="sr-only">Find the one that feels like you. See the collection.</span>
        <motion.span
          aria-hidden="true"
          style={{ x }}
          className={`flex font-serif text-[clamp(5.5rem,17vw,19rem)] font-light leading-none tracking-[-0.02em] ${
            reduce ? "flex-wrap px-5" : "w-max items-center whitespace-nowrap"
          }`}
        >
          Find the one
          <Arch image={images.wrapTopMustardFront} />
          that feels
          <Arch image={images.cardiganOliveFront} />
          like you.
        </motion.span>
      </Link>
    </section>
  );
}
