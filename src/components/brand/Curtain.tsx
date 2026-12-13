/**
 * Brief opening reveal of the monogram on a forest panel, which then lifts
 * away. Pure CSS, so it never blocks rendering; it lives in the root layout
 * and therefore only plays on a full page load, not on client navigation.
 * Hidden entirely for reduced-motion users.
 */
export function Curtain() {
  return (
    <div
      aria-hidden="true"
      className="curtain pointer-events-none fixed inset-0 z-[80] flex items-center justify-center bg-forest-deep"
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/brand/lokaa-monogram-ivory.png"
        alt=""
        width={1388}
        height={1876}
        className="curtain-mark h-auto w-14 md:w-16"
      />
    </div>
  );
}
