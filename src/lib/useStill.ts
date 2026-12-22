import { useSyncExternalStore } from "react";

const query = "(prefers-reduced-motion: reduce)";

const subscribe = (onChange: () => void) => {
  const mq = window.matchMedia(query);
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
};

/**
 * True for visitors who prefer reduced motion. Use this rather than Motion's
 * useReducedMotion: that one already answers true while the page hydrates, so
 * React keeps the server's animated layout and never switches to the still one.
 */
export const useStill = () =>
  useSyncExternalStore(subscribe, () => window.matchMedia(query).matches, () => false);
