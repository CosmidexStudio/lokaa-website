"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";

import { getLenis, setLenis } from "@/lib/lenis";

/**
 * Inertial smooth scrolling (Lenis). Skipped entirely for visitors who
 * prefer reduced motion, and on touch devices, which keep native scrolling.
 */
export function SmoothScroll() {
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({ autoRaf: true, anchors: true, lerp: 0.09 });
    setLenis(lenis);
    return () => {
      lenis.destroy();
      setLenis(null);
    };
  }, []);

  // Start each new page at the top, or at the section the link points to.
  useEffect(() => {
    const section = document.getElementById(window.location.hash.slice(1));
    getLenis()?.scrollTo(section ?? 0, { immediate: true, force: true });
  }, [pathname]);

  return null;
}
