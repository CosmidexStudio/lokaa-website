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

/**
 * Last words, on three very large lines. They ease in from the sides and are
 * in place, and still, by the time the section is in the middle of the screen.
 */
export function Closing() {
  const ref = useRef<HTMLElement>(null);
  const still = useStill();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "center center"] });
  const fromRight = useTransform(scrollYProgress, [0, 0.85], still ? ["0vw", "0vw"] : ["7vw", "0vw"]);
  const fromLeft = useTransform(scrollYProgress, [0, 0.85], still ? ["0vw", "0vw"] : ["-7vw", "0vw"]);

  return (
    <section ref={ref} className="overflow-clip bg-ivory px-5 pb-44 pt-24 md:px-10 md:pb-60 md:pt-40">
      <Link
        href="/collections"
        className="mx-auto block max-w-[100rem] text-forest transition-colors duration-500 hover:text-clay"
      >
        <span className="sr-only">Find the one that feels like you. See the collection.</span>
        <span
          aria-hidden="true"
          className="flex flex-col whitespace-nowrap font-serif text-[clamp(2.6rem,14vw,15rem)] font-light leading-[1.02] tracking-[-0.02em]"
        >
          <motion.span style={{ x: fromRight }} className="flex items-center self-start">
            Find the one
            <Arch image={images.wrapTopMustardFront} />
          </motion.span>
          <motion.span style={{ x: fromLeft }} className="flex items-center self-center">
            <Arch image={images.cardiganOliveFront} />
            that feels
          </motion.span>
          <motion.span style={{ x: fromRight }} className="self-end">
            like you.
          </motion.span>
        </span>
      </Link>
    </section>
  );
}
