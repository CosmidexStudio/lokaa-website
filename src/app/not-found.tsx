import { Logo } from "@/components/brand/Logo";
import { ArrowLink, ButtonLink, Container } from "@/components/ui/primitives";

export default function NotFound() {
  return (
    <div className="bg-ivory pb-28 pt-40 md:pb-40 md:pt-52">
      <Container className="text-center">
        <Logo variant="monogram" tone="forest" width={44} alt="" className="mx-auto h-auto w-11" />
        <p className="eyebrow mt-12 text-forest/85">Page not found</p>
        <h1 className="mx-auto mt-6 max-w-3xl font-serif text-headline font-light text-forest">
          This page seems to have <span className="italic">wandered off.</span>
        </h1>
        <p className="mx-auto mt-8 max-w-md leading-relaxed text-charcoal/85">
          The page you&apos;re looking for doesn&apos;t exist or has moved. Let&apos;s
          find you somewhere warmer.
        </p>
        <div className="mt-12 flex flex-wrap items-center justify-center gap-x-10 gap-y-6">
          <ButtonLink href="/">Return home</ButtonLink>
          <ArrowLink href="/collections" className="text-forest">
            Explore the collection
          </ArrowLink>
        </div>
      </Container>
    </div>
  );
}
