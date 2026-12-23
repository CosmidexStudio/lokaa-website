"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type ReactNode } from "react";

import type { Colourway } from "@/content/products";
import { copyText, orderMessage } from "@/lib/order";
import { site } from "@/lib/site";
import { useStill } from "@/lib/useStill";
import { InstagramIcon } from "@/components/brand/InstagramIcon";
import { PhotoViewer } from "@/components/collections/PhotoViewer";

type ProductShowcaseProps = {
  name: string;
  colourways: Colourway[];
  /** Shape of the photographs, so the whole garment shows uncropped. */
  photoRatio: string;
  /** Breadcrumb, title, tagline and fabric, rendered above the photos on phones. */
  children: ReactNode;
  /** Fabric, fit and care, rendered below the order button. */
  footer: ReactNode;
  /** The page colour is dark, so controls are drawn in ivory. */
  dark: boolean;
};

type CopyState = "idle" | "copied" | "failed";

/**
 * Product opening: photographs on one side, choosing and ordering on the
 * other. Picking a colour swaps the photographs and the order message; the
 * colour is kept in the URL hash (e.g. #mustard) so a link can open the page
 * on a specific colour.
 *
 * Ordering happens in an Instagram chat. Instagram has no dependable way to
 * pre-fill a message, so the button copies it and the customer pastes it.
 */
export function ProductShowcase({
  name,
  colourways,
  photoRatio,
  children,
  footer,
  dark,
}: ProductShowcaseProps) {
  const [colourIndex, setColourIndex] = useState(0);
  const [photoIndex, setPhotoIndex] = useState(0);
  const [copy, setCopy] = useState<CopyState>("idle");
  const [barVisible, setBarVisible] = useState(false);
  const [viewing, setViewing] = useState(false);
  const stage = useRef<HTMLUListElement>(null);
  const still = useStill();
  const orderRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fromHash = () => {
      const id = window.location.hash.slice(1);
      const i = colourways.findIndex((c) => c.id === id);
      if (i >= 0) {
        setColourIndex(i);
        setPhotoIndex(0);
        setCopy("idle");
      }
    };
    fromHash();
    window.addEventListener("hashchange", fromHash);
    return () => window.removeEventListener("hashchange", fromHash);
  }, [colourways]);

  // Phones: keep an order button on screen whenever the main one is not,
  // and step aside for the footer.
  useEffect(() => {
    const order = orderRef.current;
    const pageFooter = document.querySelector("body > footer, footer");
    if (!order) return;
    const seen = new Map<Element, boolean>();
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => seen.set(e.target, e.isIntersecting));
      setBarVisible(![...seen.values()].some(Boolean));
    });
    io.observe(order);
    if (pageFooter) io.observe(pageFooter);
    return () => io.disconnect();
  }, []);

  const colour = colourways[colourIndex];
  const message = orderMessage(name, colour.name);

  const chooseColour = (i: number) => {
    setColourIndex(i);
    setPhotoIndex(0);
    setCopy("idle");
    window.history.replaceState(null, "", `#${colourways[i].id}`);
  };

  const showPhoto = (i: number, instant = still) => {
    const el = stage.current;
    el?.scrollTo({ left: i * el.clientWidth, behavior: instant ? "instant" : "smooth" });
  };

  const onOrder = () => {
    void copyText(message).then((ok) => setCopy(ok ? "copied" : "failed"));
  };

  return (
    <>
      {/* Phones: title, photos, then colours and ordering. Large screens:
          photos left, sized so the whole piece fits the window, and everything
          else in a column that stays in view. */}
      <div className="flex flex-col gap-8 lg:grid lg:grid-cols-[auto_minmax(0,1fr)] lg:items-start lg:gap-x-12 xl:gap-x-16">
        <div className="contents lg:sticky lg:top-28 lg:order-2 lg:block lg:max-w-xl">
          <div className="order-1">{children}</div>

          <div className="order-3 lg:mt-8">
            {colourways.length === 1 ? (
              <p className="flex items-center gap-3">
                <span
                  aria-hidden="true"
                  className="size-6 rounded-full ring-1 ring-ivory/70"
                  style={{ backgroundColor: colour.swatch }}
                />
                {colour.name}
              </p>
            ) : (
              <fieldset>
                <legend className="text-sm">Choose a colour</legend>
                <div className="mt-3 flex flex-wrap gap-3">
                  {colourways.map((c, i) => {
                    const selected = i === colourIndex;
                    return (
                      <button
                        key={c.id}
                        type="button"
                        onClick={() => chooseColour(i)}
                        aria-pressed={selected}
                        className={`flex min-h-11 items-center gap-3 rounded-full border py-2 pl-2.5 pr-5 text-sm transition-colors duration-300 ${
                          selected
                            ? dark
                              ? "border-ivory bg-ivory text-forest-deep"
                              : "border-forest-deep bg-forest-deep text-ivory"
                            : "border-current/40 hover:border-current"
                        }`}
                      >
                        <span
                          aria-hidden="true"
                          className="size-6 rounded-full ring-1 ring-ivory/60"
                          style={{ backgroundColor: c.swatch }}
                        />
                        {c.name}
                      </button>
                    );
                  })}
                </div>
              </fieldset>
            )}

            <div ref={orderRef} className="mt-7">
              <OrderButton onOrder={onOrder} className="w-full px-8" light={dark} />
            </div>
            <p className="mt-3 text-sm">
              Message us for price, sizes and availability.
            </p>

            <div className={`mt-6 px-5 py-4 ${dark ? "bg-ivory/10" : "bg-ivory/50"}`}>
              <p className="text-sm" role="status">
                {copy === "copied" && "Message copied. Paste it into the chat:"}
                {copy === "failed" && "Copy this message into the chat:"}
                {copy === "idle" && "We’ll copy this message for you to paste into the chat:"}
              </p>
              <p className="mt-2 select-all font-serif text-xl leading-snug">
                {message}
              </p>
            </div>

            {footer}
          </div>
        </div>

        <div className="order-2 min-w-0 lg:order-1 lg:flex lg:gap-4">
          <div
            className="relative -mx-5 bg-ivory/20 md:-mx-10 lg:order-2 lg:mx-0 lg:w-[min(48vw,48rem,calc((100svh-9rem)*var(--ratio)))]"
            style={{ ["--ratio" as string]: photoRatio }}
          >
            <ul
              key={colour.id}
              ref={stage}
              onScroll={(e) => {
                const el = e.currentTarget;
                if (el.clientWidth) setPhotoIndex(Math.round(el.scrollLeft / el.clientWidth));
              }}
              className="flex aspect-[var(--ratio)] snap-x snap-mandatory animate-fade-in overflow-x-auto overflow-y-hidden overscroll-x-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
              {colour.images.map((img, i) => (
                <li key={img.src} className="h-full w-full shrink-0 snap-center" inert={i !== photoIndex}>
                  <button
                    type="button"
                    onClick={() => setViewing(true)}
                    className="relative block h-full w-full cursor-zoom-in outline-offset-[-6px]"
                  >
                    <Image
                      src={img.src}
                      alt={img.alt}
                      fill
                      preload={colourIndex === 0 && i === 0}
                      loading={i === 0 ? "eager" : "lazy"}
                      quality={85}
                      sizes="(min-width: 1024px) 48vw, 100vw"
                      className="object-cover"
                      style={{ objectPosition: img.focus }}
                    />
                    <span className="sr-only">. Open larger</span>
                  </button>
                </li>
              ))}
            </ul>
            <span
              aria-hidden="true"
              className="pointer-events-none absolute bottom-4 right-4 grid size-12 place-items-center rounded-full bg-ivory/90 text-forest"
            >
              <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="1.5">
                <circle cx="10.5" cy="10.5" r="6.5" />
                <path d="M15.5 15.5 21 21M7.5 10.5h6M10.5 7.5v6" />
              </svg>
            </span>
          </div>

          <ul
            aria-label={`${name} in ${colour.name}: photos`}
            className="mt-3 flex gap-3 overflow-x-auto p-0.5 [scrollbar-width:none] lg:order-1 lg:mt-0 lg:shrink-0 lg:flex-col lg:overflow-visible [&::-webkit-scrollbar]:hidden"
          >
            {colour.images.map((img, i) => {
              const selected = i === photoIndex;
              return (
                <li key={img.src} className="shrink-0">
                  <button
                    type="button"
                    onClick={() => showPhoto(i)}
                    aria-pressed={selected}
                    aria-label={`Show photo ${i + 1} of ${colour.images.length}`}
                    className={`relative block h-20 w-16 cursor-pointer overflow-hidden bg-ivory/20 transition-shadow duration-300 ${
                      selected ? "ring-2 ring-current" : "hover:ring-1 hover:ring-current/60"
                    }`}
                  >
                    <Image
                      src={img.src}
                      alt=""
                      fill
                      sizes="80px"
                      loading="eager"
                      className="object-cover"
                      style={{ objectPosition: img.focus }}
                    />
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </div>

      {viewing && (
        <PhotoViewer
          photos={colour.images}
          start={photoIndex}
          label={`${name} in ${colour.name}: photos`}
          onClose={(i) => {
            setViewing(false);
            setPhotoIndex(i);
            showPhoto(i, true);
          }}
        />
      )}

      {/* Phones: order bar */}
      <div
        inert={!barVisible}
        className={`fixed inset-x-0 bottom-0 z-30 border-t border-charcoal/10 bg-ivory/95 text-charcoal px-5 pt-3 backdrop-blur-md transition-transform duration-500 ease-editorial pb-[max(0.75rem,env(safe-area-inset-bottom))] lg:hidden ${
          barVisible ? "translate-y-0" : "translate-y-full"
        }`}
      >
        <div className="flex items-center justify-between gap-4">
          <p className="min-w-0 leading-tight">
            <span className="block truncate font-serif text-xl text-forest">{name}</span>
            <span className="block text-sm text-charcoal/80">
              {copy === "copied" ? "Message copied" : colour.name}
            </span>
          </p>
          <OrderButton onOrder={onOrder} className="shrink-0 px-5" short />
        </div>
      </div>
    </>
  );
}

function OrderButton({
  onOrder,
  className,
  short = false,
  light = false,
}: {
  onOrder: () => void;
  className: string;
  short?: boolean;
  /** Ivory, for dark page colours. */
  light?: boolean;
}) {
  return (
    <a
      href={site.instagramDm}
      target="_blank"
      rel="noopener noreferrer"
      onClick={onOrder}
      className={`eyebrow inline-flex min-h-12 items-center justify-center gap-3 py-4 transition-colors duration-500 ease-editorial ${
        light ? "bg-ivory text-forest-deep hover:bg-paper" : "bg-forest text-ivory hover:bg-forest-deep"
      } ${className}`}
    >
      <InstagramIcon />
      {short ? "Order" : "Order on Instagram"}
      <span className="sr-only">(copies your message and opens the chat in a new tab)</span>
    </a>
  );
}
