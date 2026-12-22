"use client";

import { useRef, useSyncExternalStore } from "react";
import { motion, useScroll, useTransform } from "motion/react";

import { useStill } from "@/lib/useStill";
import { Logo } from "@/components/brand/Logo";
import { getLenis } from "@/lib/lenis";

/** The full-width wordmark, rising out of the footer's bottom edge as it scrolls into view. */
export function FooterWordmark() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useStill();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end end"] });
  const y = useTransform(scrollYProgress, [0, 1], reduce ? ["0%", "0%"] : ["45%", "0%"]);

  return (
    <div ref={ref} className="overflow-hidden">
      <motion.div style={{ y }}>
        <Logo variant="wordmark" tone="ivory" width={1520} fluid className="h-auto w-full" />
      </motion.div>
    </div>
  );
}

const formatKathmandu = () =>
  new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Kathmandu",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).format(new Date());

const subscribeToClock = (onChange: () => void) => {
  const id = window.setInterval(onChange, 15_000);
  return () => window.clearInterval(id);
};

/** Current time in Kathmandu. Server render shows a placeholder, so hydration always matches. */
export function KathmanduTime() {
  const time = useSyncExternalStore(subscribeToClock, formatKathmandu, () => null);

  return (
    <span className="tabular-nums">
      {time ?? "--:--"} <span className="text-ivory/75">NPT</span>
    </span>
  );
}

export function BackToTop() {
  return (
    <button
      type="button"
      onClick={() => {
        const lenis = getLenis();
        if (lenis) lenis.scrollTo(0);
        else window.scrollTo({ top: 0, behavior: "smooth" });
      }}
      className="group eyebrow inline-flex items-center gap-3 text-ivory/80 transition-colors hover:text-ivory"
    >
      Back to top
      <span
        aria-hidden="true"
        className="flex size-9 items-center justify-center rounded-full border border-ivory/25 transition-[transform,background-color,color] duration-500 ease-editorial group-hover:-translate-y-1 group-hover:bg-ivory group-hover:text-forest-deep"
      >
        ↑
      </span>
    </button>
  );
}
