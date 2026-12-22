import { useId } from "react";

/** One repeat of the colourwork chart, top row first. The motif is LOKAA's arch. */
const chart = [
  ".....##.....",
  "....####....",
  "#..##..##..#",
  "##.#....#.##",
  "##.#....#.##",
  "############",
  "#.#.#.#.#.#.",
  "############",
];

const W = 14;
const H = 12;
const half = `C4.2 1.6 6.7 5 6.7 ${H + 2.6} C3.4 ${H + 0.6} .5 ${H - 3.6} .5 0Z`;
/** A knit stitch: two leaning loops that meet in a V. */
const stitch = (col: number, row: number) =>
  `<path transform="translate(${col * W} ${row * H})" d="M.5 0${half}"/>` +
  `<path transform="translate(${(col + 1) * W} ${row * H}) scale(-1 1)" d="M.5 0${half}"/>`;

const stitches = chart
  .flatMap((line, row) => [...line].map((c, col) => (c === "#" ? stitch(col, row) : "")))
  .join("");

/**
 * Knitted edge: a section's colour worked into the one above it, stitch by
 * stitch. Put it first inside a positioned section and give it that section's
 * colour as a text colour. It overlaps the section above.
 */
export function KnitEdge({ className }: { className: string }) {
  const id = useId();
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-x-0 bottom-full h-[72px] translate-y-px overflow-hidden md:h-24 ${className}`}
    >
      <svg className="absolute bottom-0 left-0 h-24 w-full origin-bottom-left max-md:w-[134%] max-md:scale-75">
        <defs>
          <pattern
            id={id}
            x="50%"
            width={chart[0].length * W}
            // A little taller than the chart, so no sliver of the next repeat shows.
            height={chart.length * H + 8}
            patternUnits="userSpaceOnUse"
            fill="currentColor"
            dangerouslySetInnerHTML={{ __html: stitches }}
          />
        </defs>
        <rect width="100%" height="100%" fill={`url(#${id})`} />
      </svg>
    </div>
  );
}
