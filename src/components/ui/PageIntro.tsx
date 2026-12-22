import { Container } from "./primitives";

/** Shared opening block for inner pages (sits below the fixed header). */
export function PageIntro({
  eyebrow,
  title,
  children,
  id,
}: {
  eyebrow: React.ReactNode;
  title: React.ReactNode;
  children?: React.ReactNode;
  id?: string;
}) {
  return (
    <header className="bg-ivory pb-10 pt-28 md:pb-16 md:pt-40">
      <Container className="grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <p
            className="eyebrow animate-fade-in text-forest"
            style={{ ["--delay" as string]: "100ms" }}
          >
            {eyebrow}
          </p>
          <h1
            id={id}
            className="mt-6 animate-fade-in font-serif text-[clamp(3rem,6.6vw,7rem)] font-light leading-[0.9] tracking-[-0.015em] text-forest"
            style={{ ["--delay" as string]: "200ms" }}
          >
            {title}
          </h1>
        </div>
        {children && (
          <div
            className="animate-fade-in self-end text-lg leading-relaxed text-charcoal/85 lg:col-span-4"
            style={{ ["--delay" as string]: "450ms" }}
          >
            {children}
          </div>
        )}
      </Container>
    </header>
  );
}
