import { site } from "@/lib/site";
import { InstagramIcon } from "@/components/brand/InstagramIcon";
import { Yarn } from "@/components/knit/Yarn";
import { ButtonLink, Container } from "@/components/ui/primitives";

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

/**
 * The whole ordering process at a glance, tied together by the yarn, which
 * ends at the button. Orders are taken only by Instagram DM. `last` leaves
 * room for the footer's knitted edge.
 */
export function HowToOrder({ last = false }: { last?: boolean }) {
  return (
    <section aria-labelledby="order-title" className={`grain relative bg-sand pt-24 md:pt-32 ${last ? "pb-40 md:pb-56" : "pb-24 md:pb-32"}`}>
      <Yarn route="order" />
      <Container>
        <h2
          id="order-title"
          className="font-serif text-[clamp(3rem,6.4vw,7rem)] font-light leading-[0.92] tracking-[-0.015em] text-forest"
        >
          Found the one? <span className="block">Send us a message.</span>
        </h2>
        <ol className="mt-16 grid gap-10 lg:mt-36 lg:grid-cols-4 lg:gap-8 lg:pr-10">
          {steps.map((s, i) => (
            <li key={s.title} data-yarn={`step-${i}`} className="max-lg:pl-16">
              <h3 className="font-serif text-3xl leading-tight text-forest">{s.title}</h3>
              <p className="mt-2 max-w-64 leading-relaxed text-charcoal/85">{s.body}</p>
            </li>
          ))}
        </ol>
        <div className="mt-20 flex lg:mt-24 lg:justify-end">
          <div data-yarn="button">
            <ButtonLink href={site.instagramDm} external>
              <InstagramIcon /> Message us
              <span className="sr-only">(opens Instagram in a new tab)</span>
            </ButtonLink>
          </div>
        </div>
      </Container>
    </section>
  );
}
