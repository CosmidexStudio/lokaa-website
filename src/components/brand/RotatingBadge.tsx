import { Logo } from "./Logo";

/**
 * Circular text that slowly turns around the monogram. A nod to "Loka",
 * the world. Decorative only.
 */
export function RotatingBadge({
  text = "Your world · Your comfort · Your story · ",
  tone = "forest",
  className = "size-32",
  id = "badge",
}: {
  text?: string;
  tone?: "forest" | "ivory";
  className?: string;
  /** Unique per page when more than one badge is shown. */
  id?: string;
}) {
  const colour = tone === "ivory" ? "text-ivory" : "text-forest";
  return (
    <div aria-hidden="true" className={`relative overflow-hidden rounded-full ${colour} ${className}`}>
      <svg viewBox="0 0 200 200" className="absolute inset-0 size-full animate-spin-slow">
        <defs>
          <path id={`${id}-circle`} d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" />
        </defs>
        <text
          fill="currentColor"
          style={{ fontSize: 14.5, letterSpacing: "0.32em", textTransform: "uppercase" }}
          className="font-sans"
        >
          <textPath href={`#${id}-circle`} textLength="488">
            {text}
          </textPath>
        </text>
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        <Logo variant="monogram" tone={tone} width={28} alt="" fluid className="h-auto w-[18%]" />
      </div>
    </div>
  );
}
