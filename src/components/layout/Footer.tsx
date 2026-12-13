import Link from "next/link";

import { RotatingBadge } from "@/components/brand/RotatingBadge";
import { InstagramIcon } from "@/components/brand/InstagramIcon";
import { navigation, site } from "@/lib/site";
import { BackToTop, FooterWordmark, KathmanduTime } from "./FooterParts";

export function Footer() {
  return (
    <footer className="grain relative overflow-hidden bg-forest-deep text-ivory">
      <div className="mx-auto max-w-[1600px] px-5 pt-20 md:px-10 md:pt-28">
        {/* 1 — The invitation: ordering happens on Instagram */}
        <div className="grid items-end gap-10 border-b border-ivory/15 pb-16 md:grid-cols-12 md:pb-24">
          <div className="md:col-span-9">
            <p className="eyebrow text-ivory/55">Say hello · DM to order</p>
            <a
              href={site.instagram.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-6 inline-flex items-baseline gap-[0.25em] font-serif text-[clamp(2.75rem,8.5vw,8.5rem)] font-light leading-[0.95] tracking-[-0.02em]"
            >
              <span className="relative">
                {site.instagram.handle}
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 -bottom-1 h-px origin-left scale-x-0 bg-current transition-transform duration-700 ease-editorial group-hover:scale-x-100"
                />
              </span>
              <span
                aria-hidden="true"
                className="text-[0.45em] text-butter transition-transform duration-500 ease-editorial group-hover:-translate-y-2 group-hover:translate-x-2"
              >
                ↗
              </span>
              <span className="sr-only">(Instagram, opens in a new tab)</span>
            </a>
            <p className="mt-6 max-w-md leading-relaxed text-ivory/70">
              Questions about a piece, sizes or delivery? Message us on Instagram,
              or write to{" "}
              <a href={`mailto:${site.email}`} className="link-underline text-ivory">
                {site.email}
              </a>
              .
            </p>
          </div>
          <div className="hidden justify-end md:col-span-3 md:flex">
            <RotatingBadge
              id="footer-badge"
              tone="ivory"
              text="Pure merino · Cozy knits · Made for everyday · "
              className="size-36 lg:size-40"
            />
          </div>
        </div>

        {/* 2 — Directory */}
        <div className="grid gap-12 py-16 sm:grid-cols-2 md:grid-cols-12 md:gap-8 md:py-20">
          <nav aria-label="Footer" className="md:col-span-4">
            <h2 className="eyebrow text-ivory/50">Explore</h2>
            <ul className="mt-6 space-y-1">
              {navigation.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="group inline-flex items-center gap-0 py-1 font-serif text-3xl font-light leading-tight transition-[gap,color] duration-500 ease-editorial hover:gap-3 hover:text-butter md:text-4xl"
                  >
                    <span
                      aria-hidden="true"
                      className="h-px w-0 bg-current transition-[width] duration-500 ease-editorial group-hover:w-6"
                    />
                    <span className="group-hover:italic">{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-3 md:col-start-6">
            <h2 className="eyebrow text-ivory/50">Visit</h2>
            <address className="mt-6 not-italic">
              <p className="font-serif text-2xl font-light leading-snug">
                {site.location.area}
                <br />
                {site.location.city}, {site.location.country}
              </p>
            </address>
            <a
              href={site.location.directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="eyebrow link-underline mt-5 inline-block text-ivory/80"
            >
              Get directions ↗
            </a>
          </div>

          <div className="md:col-span-3 md:col-start-10">
            <h2 className="eyebrow text-ivory/50">Good to know</h2>
            <ul className="mt-6 space-y-4 text-sm leading-relaxed text-ivory/80">
              <li>
                <span className="block text-ivory">Ordering</span>
                By direct message on Instagram
              </li>
              <li>
                <span className="block text-ivory">Delivery</span>
                Nationwide, across Nepal
              </li>
              <li>
                <span className="block text-ivory">Kathmandu now</span>
                <KathmanduTime />
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* 3 — Signature wordmark (original artwork, upscaled) */}
      <div className="mx-auto max-w-[1600px] px-5 md:px-10">
        <FooterWordmark />
      </div>

      {/* 4 — Legal */}
      <div className="mx-auto flex max-w-[1600px] flex-col gap-5 border-t border-ivory/15 px-5 py-6 text-xs text-ivory/50 sm:flex-row sm:items-center sm:justify-between md:px-10">
        <div className="flex flex-col gap-1 sm:flex-row sm:gap-6">
          <p>© {site.copyrightYear} LOKAA. All rights reserved.</p>
          {site.placeholderImagery && <p>Photography shown is placeholder imagery.</p>}
        </div>
        <div className="flex items-center justify-between gap-8">
          <a
            href={site.instagram.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LOKAA on Instagram"
            className="inline-flex items-center gap-2 transition-colors hover:text-ivory sm:hidden"
          >
            <InstagramIcon /> {site.instagram.handle}
          </a>
          <BackToTop />
        </div>
      </div>
    </footer>
  );
}
