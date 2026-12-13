import Link from "next/link";

type ArrowLinkProps = {
  href: string;
  children: React.ReactNode;
  className?: string;
  external?: boolean;
};

/** Text link with a hairline arrow that extends on hover. */
export function ArrowLink({ href, children, className = "", external }: ArrowLinkProps) {
  const content = (
    <>
      <span>{children}</span>
      <span
        aria-hidden="true"
        className="relative inline-block h-px w-8 bg-current transition-[width] duration-500 ease-editorial group-hover/arrow:w-14"
      >
        <span className="absolute -top-[3.5px] right-0 h-2 w-2 rotate-45 border-r border-t border-current" />
      </span>
    </>
  );
  const cls = `group/arrow eyebrow inline-flex items-center gap-4 py-2 ${className}`;

  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>
        {content}
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {content}
    </Link>
  );
}

type ButtonLinkProps = ArrowLinkProps & { tone?: "forest" | "ivory" | "outline-ivory" };

/** Rectangular call-to-action. Deliberately square-cornered and quiet. */
export function ButtonLink({
  href,
  children,
  className = "",
  external,
  tone = "forest",
}: ButtonLinkProps) {
  const tones = {
    forest: "bg-forest text-ivory hover:bg-forest-deep",
    ivory: "bg-ivory text-forest hover:bg-paper",
    "outline-ivory": "border border-ivory/60 text-ivory hover:bg-ivory hover:text-forest-deep",
  };
  const cls = `eyebrow inline-flex min-h-12 items-center justify-center gap-3 px-8 py-4 transition-colors duration-500 ease-editorial ${tones[tone]} ${className}`;
  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {children}
    </Link>
  );
}

/** Small uppercase label that introduces a section. */
export function SectionLabel({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <p className={`eyebrow flex items-center gap-3 ${className}`}>
      <span>{children}</span>
    </p>
  );
}

export function Container({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return <div className={`mx-auto w-full max-w-[1600px] px-5 md:px-10 ${className}`}>{children}</div>;
}
