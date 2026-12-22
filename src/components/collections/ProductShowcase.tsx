"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "motion/react";

import type { Colourway } from "@/content/products";
import { copyText, orderMessage } from "@/lib/order";
import { site } from "@/lib/site";
import { InstagramIcon } from "@/components/brand/InstagramIcon";

type ProductShowcaseProps = {
  name: string;
  colourways: Colourway[];
  /** Shape of the photographs, so the whole garment shows uncropped. */
  photoRatio: string;
  /** Breadcrumb, title, tagline and fabric, rendered above the photos on phones. */
  children: ReactNode;
  /** Fabric, fit and care, rendered below the order button. */
  footer: ReactNode;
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
}: ProductShowcaseProps) {
  const [colourIndex, setColourIndex] = useState(0);
  const [photoIndex, setPhotoIndex] = useState(0);
  const [copy, setCopy] = useState<CopyState>("idle");
  const [barVisible, setBarVisible] = useState(false);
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
  const photo = colour.images[photoIndex] ?? colour.images[0];
  const message = orderMessage(name, colour.name);

  const chooseColour = (i: number) => {
    setColourIndex(i);
    setPhotoIndex(0);
    setCopy("idle");
    window.history.replaceState(null, "", `#${colourways[i].id}`);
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
              <p className="flex items-center gap-3 text-charcoal">
                <span
                  aria-hidden="true"
                  className="size-6 rounded-full ring-1 ring-black/10"
                  style={{ backgroundColor: colour.swatch }}
                />
                {colour.name}
              </p>
            ) : (
              <fieldset>
                <legend className="text-sm text-charcoal/85">Choose a colour</legend>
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
                            ? "border-forest bg-forest text-ivory"
                            : "border-charcoal/30 text-charcoal hover:border-forest"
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
              <OrderButton onOrder={onOrder} className="w-full px-8" />
            </div>
            <p className="mt-3 text-sm text-charcoal/80">
              Message us for price, sizes and availability.
            </p>

            <div className="mt-6 border-l-2 border-clay bg-sand/50 px-5 py-4">
              <p className="text-sm text-charcoal/80" role="status">
                {copy === "copied" && "Message copied. Paste it into the chat:"}
                {copy === "failed" && "Copy this message into the chat:"}
                {copy === "idle" && "We’ll copy this message for you to paste into the chat:"}
              </p>
              <p className="mt-2 select-all font-serif text-xl leading-snug text-forest">
                {message}
              </p>
            </div>

            {footer}
          </div>
        </div>

        <div className="order-2 min-w-0 lg:order-1 lg:flex lg:gap-4">
          <div
            className="relative overflow-hidden aspect-[var(--ratio)] bg-sand lg:order-2 lg:w-[min(46vw,46rem,calc((100svh-9rem)*var(--ratio)))]"
            style={{ ["--ratio" as string]: photoRatio }}
          >
            <AnimatePresence initial={false}>
              <motion.div
                key={photo.src}
                className="absolute inset-0"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              >
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  preload={colourIndex === 0 && photoIndex === 0}
                  quality={85}
                  sizes="(min-width: 1024px) 46vw, 100vw"
                  className="object-cover"
                  style={{ objectPosition: photo.focus }}
                />
              </motion.div>
            </AnimatePresence>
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
                    onClick={() => setPhotoIndex(i)}
                    aria-pressed={selected}
                    aria-label={`Show photo ${i + 1} of ${colour.images.length}`}
                    className={`relative block h-20 w-16 overflow-hidden transition-shadow duration-300 ${
                      selected ? "ring-2 ring-forest" : "hover:ring-1 hover:ring-forest/50"
                    }`}
                  >
                    <Image
                      src={img.src}
                      alt=""
                      fill
                      sizes="80px"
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

      {/* Phones: order bar */}
      <div
        inert={!barVisible}
        className={`fixed inset-x-0 bottom-0 z-30 border-t border-charcoal/10 bg-ivory/95 px-5 pt-3 backdrop-blur-md transition-transform duration-500 ease-editorial pb-[max(0.75rem,env(safe-area-inset-bottom))] lg:hidden ${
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
}: {
  onOrder: () => void;
  className: string;
  short?: boolean;
}) {
  return (
    <a
      href={site.instagramDm}
      target="_blank"
      rel="noopener noreferrer"
      onClick={onOrder}
      className={`eyebrow inline-flex min-h-12 items-center justify-center gap-3 bg-forest py-4 text-ivory transition-colors duration-500 ease-editorial hover:bg-forest-deep ${className}`}
    >
      <InstagramIcon />
      {short ? "Order" : "Order on Instagram"}
      <span className="sr-only">(copies your message and opens the chat in a new tab)</span>
    </a>
  );
}
