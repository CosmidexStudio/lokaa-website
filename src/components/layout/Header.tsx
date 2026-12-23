"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";

import { Logo } from "@/components/brand/Logo";
import { InstagramIcon } from "@/components/brand/InstagramIcon";
import { navigation, site } from "@/lib/site";
import { getLenis } from "@/lib/lenis";

type HeaderProps = {
  pathname?: string | null;
  /** Routes whose first section is dark (ivory header text at the top). */
  darkPaths: string[];
};

export function Header({ pathname, darkPaths }: HeaderProps) {
  if (pathname !== undefined) return <HeaderView pathname={pathname} darkPaths={darkPaths} />;
  return <HeaderWithPathname darkPaths={darkPaths} />;
}

function HeaderWithPathname({ darkPaths }: { darkPaths: string[] }) {
  const pathname = usePathname();
  return <HeaderView pathname={pathname} darkPaths={darkPaths} />;
}

function isActive(pathname: string | null, href: string) {
  if (!pathname) return false;
  return href === "/" ? pathname === "/" : pathname.startsWith(href);
}

function HeaderView({ pathname, darkPaths }: { pathname: string | null; darkPaths: string[] }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    getLenis()?.stop();
    // Keep keyboard and screen-reader users inside the menu.
    const behind = document.querySelectorAll<HTMLElement>("#main, body > footer");
    behind.forEach((el) => (el.inert = true));
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      getLenis()?.start();
      behind.forEach((el) => (el.inert = false));
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const overlay = pathname !== null && darkPaths.includes(pathname) && !scrolled;
  const light = overlay || open; // ivory text on a dark background
  const bare = !scrolled || open; // no bar behind the header at the very top

  const left = navigation.slice(0, 3);
  const right = navigation.slice(3);

  const linkClass = (href: string) =>
    `eyebrow relative py-2 transition-opacity duration-300 hover:opacity-60 ${
      isActive(pathname, href)
        ? "after:absolute after:inset-x-0 after:bottom-0 after:h-px after:bg-current"
        : ""
    }`;

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,height,border-color,color] duration-500 ease-editorial ${
          light ? "text-ivory" : "text-charcoal"
        } ${
          bare
            ? "h-20 border-b border-transparent bg-transparent md:h-24"
            : "h-16 border-b border-charcoal/10 bg-ivory/90 backdrop-blur-md md:h-[4.5rem]"
        }`}
      >
        <div className="mx-auto grid h-full max-w-[1600px] grid-cols-[1fr_auto_1fr] items-center px-5 md:px-10">
          {/* Left */}
          <nav aria-label="Primary" className="hidden items-center gap-9 lg:flex">
            {left.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={linkClass(item.href)}
                aria-current={isActive(pathname, item.href) ? "page" : undefined}
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <button
            type="button"
            className="eyebrow -ml-2 flex min-h-11 items-center gap-3 p-2 lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
          >
            <span className="relative block h-2.5 w-6" aria-hidden="true">
              <span
                className={`absolute left-0 top-0 h-px w-full bg-current transition-transform duration-500 ease-editorial ${
                  open ? "translate-y-[5px] rotate-45" : ""
                }`}
              />
              <span
                className={`absolute bottom-0 left-0 h-px w-full bg-current transition-transform duration-500 ease-editorial ${
                  open ? "-translate-y-[4px] -rotate-45" : ""
                }`}
              />
            </span>
            <span>{open ? "Close" : "Menu"}</span>
          </button>

          {/* Centre: logo */}
          <Link
            href="/"
            aria-label="LOKAA, home"
            className="flex justify-center"
            onClick={() => setOpen(false)}
          >
            <span className="relative block w-[104px] md:w-[124px]">
              <Logo
                variant="wordmark"
                tone="forest"
                width={124}
                priority
                className={`h-auto w-full transition-opacity duration-500 ${light ? "opacity-0" : "opacity-100"}`}
              />
              <Logo
                variant="wordmark"
                tone="ivory"
                width={124}
                priority
                alt=""
                className={`absolute inset-0 h-auto w-full transition-opacity duration-500 ${light ? "opacity-100" : "opacity-0"}`}
              />
            </span>
          </Link>

          {/* Right */}
          <div className="flex items-center justify-end gap-9">
            <nav aria-label="Secondary" className="hidden items-center gap-9 lg:flex">
              {right.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={linkClass(item.href)}
                  aria-current={isActive(pathname, item.href) ? "page" : undefined}
                >
                  {item.label}
                </Link>
              ))}
            </nav>
            <a
              href={site.instagram.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LOKAA on Instagram (opens in a new tab)"
              className="-mr-3 flex size-11 items-center justify-center transition-opacity hover:opacity-60"
            >
              <InstagramIcon className="size-[18px]" />
            </a>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && <MobileMenu pathname={pathname} onClose={() => setOpen(false)} />}
      </AnimatePresence>
    </>
  );
}

function MobileMenu({
  pathname,
  onClose,
}: {
  pathname: string | null;
  onClose: () => void;
}) {
  return (
    <motion.div
      id="mobile-menu"
      role="dialog"
      aria-modal="true"
      aria-label="Menu"
      className="fixed inset-0 z-40 flex flex-col overflow-y-auto bg-forest-deep px-6 pb-10 pt-28 text-ivory lg:hidden"
      initial={{ clipPath: "inset(0 0 100% 0)" }}
      animate={{ clipPath: "inset(0 0 0% 0)" }}
      exit={{ clipPath: "inset(0 0 100% 0)" }}
      transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
    >
      <nav aria-label="Mobile" className="flex flex-1 flex-col">
        <ul className="space-y-2">
          {navigation.map((item, i) => (
            <motion.li
              key={item.href}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25 + i * 0.07, duration: 0.7 }}
            >
              <Link
                href={item.href}
                onClick={onClose}
                aria-current={isActive(pathname, item.href) ? "page" : undefined}
                className="group flex items-baseline gap-4 py-1 font-serif text-[3.25rem] font-light leading-none"
              >
                <span className={isActive(pathname, item.href) ? "italic" : ""}>
                  {item.label}
                </span>
              </Link>
            </motion.li>
          ))}
        </ul>
      </nav>

      <motion.div
        className="mt-12 space-y-6 border-t border-ivory/15 pt-8 text-sm text-ivory/75"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6, duration: 0.8 }}
      >
        <p className="font-serif text-2xl italic text-ivory">{site.tagline}</p>
        <div className="flex items-end justify-between gap-6">
          <p>
            {site.location.area}
            <br />
            {site.location.city}, {site.location.country}
          </p>
          <a
            href={site.instagramDm}
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-h-11 items-center gap-2 text-ivory"
          >
            <InstagramIcon /> Message us
          </a>
        </div>
      </motion.div>
    </motion.div>
  );
}
