import type { Metadata } from "next";

import { images } from "@/content/images";
import { pageMetadata } from "@/lib/metadata";
import { site } from "@/lib/site";
import { ArchHero } from "@/components/home/ArchHero";
import { Manifesto } from "@/components/home/Manifesto";
import { CollectionsRail } from "@/components/home/CollectionsRail";
import { Diptych } from "@/components/home/Diptych";
import { Merino } from "@/components/home/Merino";
import { Editorial } from "@/components/home/Editorial";
import { Visit } from "@/components/home/Visit";
import { FinalCta } from "@/components/home/FinalCta";
import { ArrowLink } from "@/components/ui/primitives";

export const metadata: Metadata = pageMetadata({
  description: site.description,
  path: "/",
  image: images.rustField,
});

export default function HomePage() {
  return (
    <>
      <ArchHero />
      <Manifesto
        label="More than what you wear"
        text="*More than what you wear.* A part of your everyday life, your memories, your comfort, and the way you express yourself."
        footnote={
          <>
            <p className="leading-relaxed">
              LOKAA comes from the Sanskrit word <em>Loka</em>, meaning “world.”
              We make wool and knitwear in pure merino: pieces chosen to feel as
              special as they look.
            </p>
            <ArrowLink href="/our-story" className="mt-6 text-ivory">
              Read our story
            </ArrowLink>
          </>
        }
      />
      <CollectionsRail />
      <Diptych />
      <Merino />
      <Editorial />
      <Visit />
      <FinalCta />
    </>
  );
}
