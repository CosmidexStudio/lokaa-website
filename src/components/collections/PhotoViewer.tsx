"use client";

import Image from "next/image";
import { useEffect, useLayoutEffect, useRef, useState, type MouseEvent, type PointerEvent } from "react";

import type { SiteImage } from "@/content/images";
import { getLenis } from "@/lib/lenis";
import { useStill } from "@/lib/useStill";
import { RoundButton } from "@/components/ui/RoundButton";

/** How much larger a photo gets when tapped. */
const ZOOM = 2.4;

/**
 * Photos of a piece, full screen. Swipe or use the arrows to move between
 * them; tap one to come close enough to see the stitches, then drag (or move
 * the mouse) to look around. Render it only while it is open.
 */
export function PhotoViewer({
  photos,
  start,
  label,
  onClose,
}: {
  photos: SiteImage[];
  /** Photo to open on. */
  start: number;
  label: string;
  /** Called with the photo last looked at. */
  onClose: (index: number) => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const row = useRef<HTMLUListElement>(null);
  /** Where the photo was tapped, from 0 to 1 each way. */
  const point = useRef({ x: 0.5, y: 0.5 });
  /** Photo an arrow is scrolling to, so the photos passed on the way don't count. */
  const heading = useRef<number | null>(null);
  const [index, setIndex] = useState(start);
  const [zoomed, setZoomed] = useState(false);
  const still = useStill();

  useLayoutEffect(() => {
    const el = dialog.current;
    if (!el) return;
    if (!el.open) el.showModal();
    row.current?.scrollTo({ left: start * row.current.clientWidth, behavior: "instant" });
  }, [start]);

  useEffect(() => {
    const before = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    getLenis()?.stop();
    return () => {
      document.body.style.overflow = before;
      getLenis()?.start();
    };
  }, []);

  /** Shows the part of the zoomed photo at `point`. */
  const look = () => {
    const pane = row.current?.children[index]?.firstElementChild;
    pane?.scrollTo({
      left: point.current.x * (pane.scrollWidth - pane.clientWidth),
      top: point.current.y * (pane.scrollHeight - pane.clientHeight),
      behavior: "instant",
    });
  };
  useLayoutEffect(() => {
    if (zoomed) look();
    // Only on zooming in: after that the visitor moves the photo.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [zoomed]);

  const aim = (e: MouseEvent | PointerEvent) => {
    const r = row.current?.getBoundingClientRect();
    // Keyboard "clicks" have no position: use the middle.
    point.current =
      r && e.clientX + e.clientY > 0
        ? { x: (e.clientX - r.left) / r.width, y: (e.clientY - r.top) / r.height }
        : { x: 0.5, y: 0.5 };
  };

  const move = (by: 1 | -1) => {
    const el = row.current;
    const to = index + by;
    if (!el || to < 0 || to >= photos.length) return;
    setZoomed(false);
    setIndex(to);
    heading.current = to;
    el.scrollTo({ left: to * el.clientWidth, behavior: still ? "instant" : "smooth" });
  };

  return (
    <dialog
      ref={dialog}
      aria-label={label}
      data-lenis-prevent
      onClose={() => onClose(index)}
      onKeyDown={(e) => {
        if (zoomed) return; // the arrow keys move the zoomed photo
        if (e.key === "ArrowRight") move(1);
        if (e.key === "ArrowLeft") move(-1);
      }}
      className="m-0 h-dvh max-h-none w-screen max-w-none overflow-hidden bg-linen text-forest"
    >
      <ul
        ref={row}
        onScroll={(e) => {
          const el = e.currentTarget;
          if (zoomed || !el.clientWidth) return;
          const at = Math.round(el.scrollLeft / el.clientWidth);
          if (heading.current !== null && heading.current !== at) return;
          heading.current = null;
          setIndex(at);
        }}
        // A swipe takes over from the arrows.
        onPointerDown={() => (heading.current = null)}
        onWheel={() => (heading.current = null)}
        className={`flex h-full snap-x snap-mandatory overflow-y-hidden overscroll-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden ${
          zoomed ? "overflow-x-hidden" : "overflow-x-auto"
        }`}
      >
        {photos.map((p, i) => {
          const near = zoomed && i === index;
          return (
            <li key={p.src} className="h-full w-full shrink-0 snap-center" inert={i !== index}>
              <div
                className="h-full w-full overflow-auto overscroll-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
                onPointerMove={(e) => {
                  if (!near || e.pointerType !== "mouse") return;
                  aim(e);
                  look();
                }}
              >
                <button
                  type="button"
                  aria-label={near ? "Zoom out" : `Zoom in: ${p.alt}`}
                  onClick={(e) => {
                    aim(e);
                    setZoomed(!near);
                  }}
                  className={`relative block outline-offset-[-6px] ${near ? "cursor-zoom-out" : "cursor-zoom-in"}`}
                  style={{ width: `${near ? ZOOM * 100 : 100}%`, height: `${near ? ZOOM * 100 : 100}%` }}
                >
                  <Image
                    src={p.src}
                    alt=""
                    fill
                    quality={85}
                    loading={Math.abs(i - index) < 2 ? "eager" : "lazy"}
                    // Sharp enough for the zoomed size from the start.
                    sizes="(min-width: 1024px) 120vw, 240vw"
                    className="object-contain"
                  />
                </button>
              </div>
            </li>
          );
        })}
      </ul>

      <div className="absolute right-4 top-4 md:right-8 md:top-8">
        <RoundButton icon="close" label="Close photos" onClick={() => dialog.current?.close()} />
      </div>
      <div className="pointer-events-none absolute inset-x-4 bottom-[max(1rem,env(safe-area-inset-bottom))] flex items-center justify-between gap-3 md:inset-x-8 md:bottom-8">
        <p className="rounded-full bg-linen/90 px-4 py-2 text-sm text-forest">
          <span className="[@media(hover:none)]:hidden">{zoomed ? "Click to zoom out" : "Click to zoom in"}</span>
          <span className="[@media(hover:hover)]:hidden">{zoomed ? "Tap to zoom out" : "Tap to zoom in"}</span>
        </p>
        {photos.length > 1 && (
          <div className="pointer-events-auto flex gap-3">
            <RoundButton icon="previous" label="Previous photo" disabled={index === 0} onClick={() => move(-1)} />
            <RoundButton icon="next" label="Next photo" disabled={index === photos.length - 1} onClick={() => move(1)} />
          </div>
        )}
      </div>
    </dialog>
  );
}
