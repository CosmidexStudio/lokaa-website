import Link from "next/link";

import { KnitEdge } from "@/components/knit/KnitEdge";
import { InstagramIcon } from "@/components/brand/InstagramIcon";
import { navigation, site } from "@/lib/site";
import { BackToTop, FooterWordmark, KathmanduTime } from "./FooterParts";

export function Footer() {
  return (
    <footer className="grain relative bg-forest-deep text-ivory">
      <KnitEdge className="text-forest-deep" />
      <div className="mx-auto max-w-[1600px] px-5 md:px-10">
        {/* 1 — Directory */}
        <div className="grid gap-12 py-20 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8 lg:py-28">
          <nav aria-label="Footer" className="lg:col-span-4">
            <h2 className="eyebrow text-ivory/75">Explore</h2>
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

          <div className="lg:col-span-3">
            <h2 className="eyebrow text-ivory/75">Visit</h2>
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

          <div className="lg:col-span-3">
            <h2 className="eyebrow text-ivory/75">Order</h2>
            <a
              href={site.instagramDm}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-block font-serif text-2xl font-light leading-snug transition-colors duration-500 hover:text-butter"
            >
              {site.instagram.handle}
              <span className="sr-only"> (opens a message on Instagram, in a new tab)</span>
            </a>
            <p className="mt-2 max-w-[15rem] text-sm leading-relaxed text-ivory/80">
              By message on Instagram, delivered across Nepal.
            </p>
          </div>

          <div className="lg:col-span-2">
            <h2 className="eyebrow text-ivory/75">Kathmandu now</h2>
            <p className="mt-6 font-serif text-2xl font-light leading-snug">
              <KathmanduTime />
            </p>
          </div>
        </div>
      </div>

      {/* 2 — Signature wordmark (original artwork, upscaled) */}
      <div className="mx-auto max-w-[1600px] px-5 md:px-10">
        <FooterWordmark />
      </div>

      {/* 3 — Legal */}
      <div className="mx-auto flex max-w-[1600px] flex-col gap-5 border-t border-ivory/15 px-5 py-6 text-xs text-ivory/75 sm:flex-row sm:items-center sm:justify-between md:px-10">
        <div className="flex flex-col gap-1 sm:flex-row sm:gap-6">
          <p>© {site.copyrightYear} LOKAA. All rights reserved.</p>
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
