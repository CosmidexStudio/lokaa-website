import type { Metadata } from "next";

import { images } from "@/content/images";
import { pageMetadata } from "@/lib/metadata";
import { site } from "@/lib/site";
import { Manifesto } from "@/components/home/Manifesto";
import { EditorialImage } from "@/components/ui/EditorialImage";
import { Reveal } from "@/components/ui/Reveal";
import { ButtonLink, Container, SectionLabel } from "@/components/ui/primitives";

export const metadata: Metadata = pageMetadata({
  title: "Our Story",
  description:
    "LOKAA comes from the Sanskrit word Loka, meaning “world.” Discover the story and philosophy behind our merino wool knitwear.",
  path: "/our-story",
  image: images.himalaya,
});

export default function OurStoryPage() {
  return (
    <>
      {/* Opening: the word */}
      <header className="relative overflow-hidden bg-ivory pb-20 pt-32 md:pb-28 md:pt-40">
        <Container className="grid items-end gap-14 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-7">
            <p className="eyebrow animate-fade-in text-forest" style={{ ["--delay" as string]: "100ms" }}>
              Our story
            </p>
            <h1
              className="mt-10 animate-fade-in font-serif text-[clamp(3.5rem,9vw,10rem)] font-light leading-[0.88] tracking-[-0.02em] text-forest"
              style={{ ["--delay" as string]: "200ms" }}
            >
              A word that <span className="italic text-clay">means the world.</span>
            </h1>

            {/* Dictionary entry */}
            <div
              className="mt-14 grid max-w-xl animate-fade-in grid-cols-[auto_1fr] items-end gap-8 border-t border-forest/20 pt-8"
              style={{ ["--delay" as string]: "450ms" }}
            >
              <p lang="sa" className="font-devanagari text-7xl font-light leading-none text-forest md:text-8xl">
                लोक
              </p>
              <div>
                <p className="font-serif text-2xl text-forest">
                  <span className="italic">Loka</span>{" "}
                  <span className="text-base text-muted">(Sanskrit, n.)</span>
                </p>
                <p className="mt-2 leading-relaxed text-charcoal/85">
                  World; a realm; the place where life is lived.
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-4 lg:col-start-9">
            <EditorialImage
              image={images.himalaya}
              className="arch aspect-[3/4] lg:aspect-auto lg:h-[calc(100svh-11rem)]"
              sizes="(min-width: 1024px) 33vw, 100vw"
              parallax={6}
              reveal={false}
              priority
              quality={85}
            />
          </div>
        </Container>
      </header>

      {/* The meaning: colour chapter in clay */}
      <section aria-labelledby="meaning-title" className="grain grid bg-clay-deep text-ivory md:grid-cols-2">
        <EditorialImage
          image={images.batwingOatStreet}
          className="aspect-[4/5] md:aspect-auto md:min-h-[max(44rem,56vw)]"
          sizes="(min-width: 768px) 60vw, 100vw"
          quality={85}
          parallax={5}
        />
        <div className="flex flex-col justify-center px-5 py-20 md:px-10 md:py-28 lg:px-20">
          <Reveal>
            <h2
              id="meaning-title"
              className="font-serif text-[clamp(2.75rem,5vw,5.5rem)] font-light leading-[0.98]"
            >
              LOKAA comes from <em>Loka</em>, <span className="italic text-butter">meaning “world.”</span>
            </h2>
          </Reveal>
          <Reveal delay={0.15}>
            <p className="mt-10 max-w-lg text-lg leading-relaxed text-ivory/90">
              We chose it because clothing lives inside each of our worlds. It
              is there in our routines, our memories, our comfort and our
              small daily rituals. Your world is personal. What you wear in it
              should feel that way too.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Our philosophy */}
      <section aria-labelledby="philosophy-title" className="grain bg-sand py-24 md:py-36">
        <Container className="grid gap-16 lg:grid-cols-12 lg:gap-8">
          <div className="relative lg:col-span-6">
            <EditorialImage
              image={images.cardiganGreyNeckline}
              className="aspect-[4/5]"
              sizes="(min-width: 1024px) 45vw, 100vw"
              parallax={6}
            />
            <div className="absolute -bottom-10 right-4 w-[38%] md:-right-10 lg:-right-16">
              <EditorialImage
                image={images.cardiganOliveButton}
                className="aspect-[4/5] ring-[10px] ring-sand"
                sizes="(min-width: 1024px) 18vw, 38vw"
              />
            </div>
          </div>

          <div className="pt-8 lg:col-span-5 lg:col-start-8 lg:pt-20">
            <Reveal>
              <SectionLabel className="text-forest">
                Our philosophy
              </SectionLabel>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 id="philosophy-title" className="mt-8 font-serif text-headline font-light text-forest">
                More than fabric, <span className="italic">colour or fashion.</span>
              </h2>
            </Reveal>
            <Reveal delay={0.2}>
              <div className="mt-10 max-w-lg space-y-6 text-lg leading-relaxed text-charcoal/80">
                <p>
                  To us, clothing is more than fabric, colours or fashion. It&apos;s
                  a part of our everyday lives, our memories, our comfort and the
                  way we express ourselves.
                </p>
                <p>
                  Inspired by simplicity, timeless style and the warmth of
                  everyday moments, we want to bring pieces into your life that
                  feel as special as they look.
                </p>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* Our belief */}
      <Manifesto
        id="belief"
        label="Our belief"
        text="LOKAA was born from a simple thought: everyone deserves to feel *comfortable, confident and beautiful* in what they wear."
      />

      {/* Everyday moments */}
      <section aria-labelledby="everyday-title" className="bg-ivory py-24 md:py-36">
        <Container className="grid gap-y-14 md:grid-cols-12 md:gap-x-8">
          <div className="md:col-span-5">
            <Reveal>
              <SectionLabel className="text-forest">
                Everyday moments
              </SectionLabel>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 id="everyday-title" className="mt-8 font-serif text-headline font-light text-forest">
                The warmth of <span className="italic">ordinary days.</span>
              </h2>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="mt-8 max-w-md text-lg leading-relaxed text-charcoal/80">
                We are drawn to the quiet details: morning light, a favourite
                knit worn soft, a cup of tea held in both hands. That is where
                comfort lives, and where LOKAA belongs.
              </p>
            </Reveal>
            <div className="mt-14 hidden md:block md:w-2/3">
              <EditorialImage
                image={images.aiRedFlatlay}
                className="aspect-[4/5]"
                sizes="25vw"
              />
            </div>
          </div>
          <div className="md:col-span-6 md:col-start-7">
            <EditorialImage
              image={images.wrapTopRedSip}
              className="aspect-[4/5]"
              sizes="(min-width: 768px) 48vw, 100vw"
              parallax={6}
            />
          </div>
        </Container>
      </section>

      {/* From Kathmandu */}
      <section aria-labelledby="home-title" className="relative isolate overflow-hidden text-ivory">
        <div className="absolute inset-0 -z-10">
          <EditorialImage
            image={images.kathmanduValley}
            className="h-full"
            sizes="100vw"
            quality={85}
            parallax={5}
            reveal={false}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-forest-deep/80 via-forest-deep/40 to-transparent" />
        </div>
        <Container className="py-32 md:py-48">
          <div className="max-w-xl">
            <Reveal>
              <SectionLabel className="text-ivory/80">
                Where we are
              </SectionLabel>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 id="home-title" className="mt-8 font-serif text-headline font-light">
                From our home <span className="italic">in Kathmandu.</span>
              </h2>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="mt-8 text-lg leading-relaxed text-ivory/85">
                LOKAA&apos;s store is in {site.location.area}, {site.location.city}.
                From there, our merino knits travel to homes across Nepal.
              </p>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* Closing */}
      <section className="grain bg-butter py-28 md:py-40">
        <Container className="text-center">
          <Reveal>
            <p className="mx-auto max-w-5xl font-serif text-[clamp(2.75rem,6vw,6.5rem)] font-light leading-[0.98] text-forest-deep">
              Because sometimes, the most meaningful things are{" "}
              <span className="italic text-clay-deep">the simplest ones.</span>
            </p>
          </Reveal>
          <Reveal delay={0.15}>
            <p className="eyebrow mt-12 text-forest-deep">
              LOKAA · Your world, your comfort, your story.
            </p>
            <ButtonLink href="/collections" className="mt-12">
              Explore the collection
            </ButtonLink>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
