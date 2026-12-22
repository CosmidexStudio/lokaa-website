/**
 * Brief opening reveal of the monogram on a forest panel, which then lifts
 * away. Pure CSS, so it never blocks rendering. It plays once per visit: the
 * script below runs in <head> before anything is painted and marks <html> when
 * this browser tab has already seen it. Hidden for reduced-motion users.
 */
export const curtainScript = `(function(){try{var s=sessionStorage;if(s.getItem("lokaa-seen"))document.documentElement.setAttribute("data-seen","");else s.setItem("lokaa-seen","1")}catch(e){}})()`;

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
