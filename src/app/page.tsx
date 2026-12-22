import type { Metadata } from "next";

import { images } from "@/content/images";
import { pageMetadata } from "@/lib/metadata";
import { site } from "@/lib/site";
import { ArchHero } from "@/components/home/ArchHero";
import { Closing } from "@/components/home/Closing";
import { CollectionRail } from "@/components/home/CollectionRail";
import { Meaning } from "@/components/home/Meaning";
import { Merino } from "@/components/home/Merino";
import { Visit } from "@/components/home/Visit";
import { HowToOrder } from "@/components/ui/HowToOrder";

export const metadata: Metadata = pageMetadata({
  description: site.description,
  path: "/",
  image: images.batwingOatStreetHero,
});

export default function HomePage() {
  return (
    <>
      <ArchHero />
      <Meaning />
      <CollectionRail />
      <Merino />
      <HowToOrder />
      <Visit />
      <Closing />
    </>
  );
}
