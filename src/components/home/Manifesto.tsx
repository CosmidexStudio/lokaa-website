"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";

import { useStill } from "@/lib/useStill";
import { Logo } from "@/components/brand/Logo";
import { Container, SectionLabel } from "@/components/ui/primitives";

/**
 * Large statement whose words light up one by one as you scroll.
 * Wrap a phrase in *asterisks* to set it in italic sand.
 */
export function Manifesto({
  label,
  text,
  footnote,
  id = "manifesto",
}: {
  label: string;
  text: string;
  footnote?: React.ReactNode;
  id?: string;
}) {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.45"] });

  // Tokenise, remembering which words sit inside *emphasis*.
  const tokens: { word: string; em: boolean }[] = [];
  let em = false;
  for (const raw of text.split(/\s+/)) {
    const opens = raw.startsWith("*");
    const closes = raw.endsWith("*") || raw.endsWith("*.") || raw.endsWith("*,");
    if (opens) em = true;
    tokens.push({ word: raw.replace(/\*/g, ""), em });
    if (closes) em = false;
  }
  const n = tokens.length;

  return (
    <section
      aria-labelledby={`${id}-label`}
      className="grain relative overflow-hidden bg-forest-deep py-28 text-ivory md:py-44"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -right-16 w-[22rem] opacity-[0.06] md:w-[34rem]"
      >
        <Logo variant="monogram" tone="ivory" width={544} alt="" fluid className="h-auto w-full" />
      </div>

      <Container className="relative">
        <SectionLabel className="text-ivory/75">
          <span id={`${id}-label`}>{label}</span>
        </SectionLabel>

        <p
          ref={ref}
          className="mt-12 max-w-[18ch] font-serif text-[clamp(2.4rem,6.2vw,6.25rem)] font-light leading-[1.02] tracking-[-0.01em] md:mt-16"
        >
          {tokens.map((t, i) => (
            <Word key={i} progress={scrollYProgress} range={[i / n, (i + 1) / n]} em={t.em}>
              {t.word}
            </Word>
          ))}
        </p>

        {footnote && (
          <div className="mt-16 grid gap-8 border-t border-ivory/15 pt-8 text-ivory/80 md:grid-cols-12">
            <div className="md:col-span-5 md:col-start-8">{footnote}</div>
          </div>
        )}
      </Container>
    </section>
  );
}

function Word({
  children,
  progress,
  range,
  em,
}: {
  children: string;
  progress: MotionValue<number>;
  range: [number, number];
  em: boolean;
}) {
  const reduce = useStill();
  const opacity = useTransform(progress, range, [reduce ? 1 : 0.16, 1]);
  return (
    <>
      <motion.span style={{ opacity }} className={em ? "italic text-sand" : undefined}>
        {children}
      </motion.span>{" "}
    </>
  );
}
