import { site } from "@/lib/site";
import { InstagramIcon } from "@/components/brand/InstagramIcon";
import { Reveal } from "@/components/ui/Reveal";
import { ButtonLink, Container, SectionLabel } from "@/components/ui/primitives";

const steps = [
  {
    title: "Choose a piece",
    body: "Pick the knit and the colour you like.",
  },
  {
    title: "Send a message",
    body: "Tap “Order on Instagram”. The message is written for you: just paste and send.",
  },
  {
    title: "We confirm",
    body: "We reply with the price, sizes and availability.",
  },
  {
    title: "We deliver",
    body: "Your knit is sent to you, anywhere in Nepal.",
  },
];

/** The whole ordering process at a glance. Orders are taken only by Instagram DM. */
export function HowToOrder() {
  return (
    <section aria-labelledby="order-title" className="grain bg-sand py-20 md:py-28">
      <Container>
        <Reveal className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div>
            <SectionLabel className="text-forest">How ordering works</SectionLabel>
            <h2 id="order-title" className="mt-6 font-serif text-headline font-light text-forest">
              Found the one? <span className="italic">Send us a message.</span>
            </h2>
          </div>
          <ButtonLink href={site.instagramDm} external className="self-start md:self-auto">
            <InstagramIcon /> Message us
          </ButtonLink>
        </Reveal>
        <ol className="mt-12 grid gap-x-8 gap-y-8 sm:grid-cols-2 md:mt-16 lg:grid-cols-4">
          {steps.map((s) => (
            <li key={s.title} className="border-t border-forest/30 pt-5">
              <h3 className="font-serif text-2xl text-forest md:text-3xl">{s.title}</h3>
              <p className="mt-2 max-w-xs leading-relaxed text-charcoal/80">{s.body}</p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
