"use client";

import { useEffect, useRef } from "react";

import { routes, type RouteName } from "./routes";

const PLY = "3 3.5 ";
const PLY_LENGTH = 6.5;
const SAMPLES = 260;

/**
 * LOKAA's thread: one strand of red yarn that draws itself through the page
 * as it is scrolled. It is decoration only, sits behind the content of its
 * section, and is shown complete to reduced-motion visitors.
 *
 * Place it as a direct child of a positioned section. `axis="x"` follows
 * sideways movement instead (the row of pieces).
 */
export function Yarn({ route, axis = "y" }: { route: RouteName; axis?: "x" | "y" }) {
  const ref = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const svg = ref.current;
    const host = svg?.parentElement;
    if (!svg || !host) return;
    const strands = [...svg.querySelectorAll("path")];
    const [shade, base, ply] = strands;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)");

    let total = 0;
    let drawn = 0;
    let furthest: number[] = []; // furthest point reached along the axis, per sample
    let frame = 0;
    // The arch fades in first; its yarn follows.
    const startAt = performance.now() + (route === "hero" ? 1400 : 0);

    const paint = () => {
      const visible = drawn > 1;
      svg.style.visibility = visible ? "visible" : "hidden";
      if (!visible) return;
      const dash = `${drawn} ${total}`;
      shade.style.strokeDasharray = dash;
      base.style.strokeDasharray = dash;
      ply.style.strokeDasharray = `${PLY.repeat(Math.floor(drawn / PLY_LENGTH))}0 ${total}`;
    };

    const build = () => {
      const box = host.getBoundingClientRect();
      const d = routes[route]({
        w: host.offsetWidth,
        h: host.offsetHeight,
        vw: document.documentElement.clientWidth,
        at: (name) => {
          const el = host.querySelector(`[data-yarn="${name}"]`);
          if (!el) return null;
          const r = el.getBoundingClientRect();
          return { x: r.left - box.left, y: r.top - box.top, w: r.width, h: r.height };
        },
      });
      if (!d) return;
      const share = total ? drawn / total : 0;
      strands.forEach((p) => p.setAttribute("d", d));
      total = base.getTotalLength();
      furthest = [];
      let max = -Infinity;
      for (let i = 0; i <= SAMPLES; i++) {
        max = Math.max(max, base.getPointAtLength((i / SAMPLES) * total)[axis]);
        furthest.push(max);
      }
      drawn = still.matches ? total : share * total;
      paint();
    };

    const step = () => {
      frame = requestAnimationFrame(step);
      if (drawn >= total || performance.now() < startAt) return;
      const r = svg.getBoundingClientRect();
      if (r.top > window.innerHeight * 0.8) return;
      const reach =
        axis === "x" ? window.innerWidth * 0.86 - r.left : window.innerHeight * 0.78 - r.top;
      let i = furthest.findIndex((v) => v > reach);
      if (i < 0) i = SAMPLES;
      const target = (i / SAMPLES) * total;
      if (target - drawn < 0.5) return;
      // Ease towards the reader's position, so loops are drawn, not popped in.
      drawn = Math.min(total, drawn + Math.min(Math.max((target - drawn) * 0.09, 0.5), 46));
      paint();
    };

    build();
    const size = new ResizeObserver(build);
    size.observe(host);
    const seen = new IntersectionObserver(([e]) => {
      cancelAnimationFrame(frame);
      if (e.isIntersecting && !still.matches) frame = requestAnimationFrame(step);
    });
    seen.observe(host);
    return () => {
      size.disconnect();
      seen.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [route, axis]);

  return (
    <svg
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none invisible absolute inset-0 -z-[1] size-full overflow-visible"
      fill="none"
      strokeWidth={5}
      strokeLinejoin="round"
    >
      <path className="stroke-black/15" strokeLinecap="round" transform="translate(1.5 2.5)" />
      <path className="stroke-yarn" strokeLinecap="round" />
      <path className="stroke-white/15" strokeWidth={3.5} />
    </svg>
  );
}
