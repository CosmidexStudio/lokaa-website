"use client";

import { useEffect, useRef } from "react";

import { NARROW, routes, type RouteName } from "./routes";

const PLY = "3 3.5 ";
const PLY_LENGTH = 6.5;
const SAMPLES = 260;

const share01 = (n: number) => Math.min(1, Math.max(0, n));

/**
 * LOKAA's thread: one strand of red yarn that draws itself through the page
 * as it is scrolled. It is decoration only, sits behind the content of its
 * section, and is shown complete to reduced-motion visitors.
 *
 * Place it as a direct child of a positioned section. `axis="x"` also follows
 * sideways movement (the row of pieces). Each strand waits for the one above
 * it on the page, so the thread never runs ahead of itself.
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
    // Furthest point reached each way, per sample
    let across: number[] = [];
    let down: number[] = [];
    let above: SVGSVGElement | null = null; // the strand this one continues
    let frame = 0;
    // The arch fades in first; its yarn follows.
    const startAt = performance.now() + (route === "hero" ? 1400 : 0);

    const paint = () => {
      svg.dataset.done = String(total - drawn < 2);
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
      if (!d) {
        svg.dataset.done = "true";
        return;
      }
      const share = total ? drawn / total : 0;
      strands.forEach((p) => p.setAttribute("d", d));
      total = base.getTotalLength();
      across = [];
      down = [];
      let maxX = -Infinity;
      let maxY = -Infinity;
      for (let i = 0; i <= SAMPLES; i++) {
        const p = base.getPointAtLength((i / SAMPLES) * total);
        across.push((maxX = Math.max(maxX, p.x)));
        down.push((maxY = Math.max(maxY, p.y)));
      }
      const shown = [...document.querySelectorAll<SVGSVGElement>("svg[data-strand]")].filter(
        (s) => s.getClientRects().length > 0,
      );
      above = shown[shown.indexOf(svg) - 1] ?? null;
      // A row that is swiped by hand may never be finished: don't wait for it.
      if (above?.dataset.strand === "x" && window.innerWidth < NARROW) above = null;
      drawn = still.matches ? total : share * total;
      paint();
    };

    const step = () => {
      frame = requestAnimationFrame(step);
      if (drawn >= total || performance.now() < startAt) return;
      const r = svg.getBoundingClientRect();
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      if (r.top > vh * 0.78) return;
      if (
        drawn === 0 &&
        above &&
        above.dataset.done !== "true" &&
        above.getBoundingClientRect().bottom > 0
      ) {
        return;
      }
      const reachY = vh * 0.78 - r.top;
      let reachX = Infinity;
      if (axis === "x") {
        // Sideways only once the row itself moves or, where it is swiped by
        // hand, once most of it is on screen.
        const swiped = share01(-r.left / (vw * 0.5));
        const lead = vw < NARROW ? Math.max(swiped, share01((vh * 0.5 - r.top) / (vh * 0.3))) : swiped;
        reachX = across[0] + 1 + (vw * 0.86 - across[0]) * lead - r.left;
      }
      let i = down.findIndex((y, n) => y > reachY || across[n] > reachX);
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
      data-strand={axis}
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
