/**
 * Where the yarn runs. Each route is drawn in real pixels for the section it
 * lives in, so loops stay round at every screen size. Where one section's
 * route leaves (bottom), the next one enters (top) at the same place.
 */

export type Box = { x: number; y: number; w: number; h: number };
export type RouteContext = {
  w: number;
  h: number;
  vw: number;
  /** Position of a [data-yarn="name"] element inside the section. */
  at: (name: string) => Box | null;
};

/** Below this width sections stack, and the yarn keeps to the page edge. */
export const NARROW = 1024;
/** Distance from the page edge, inside the gutter, so yarn never crosses text. */
export const edge = (vw: number) => (vw < 768 ? 9 : 19);

/** How far a loop moves the yarn along, as a share of its size. */
const ADVANCE = 1.1;

/** A slack loop made while travelling right. */
const loopRight = (r: number) =>
  `c${1.9 * r} 0 ${1.75 * r} ${-2.3 * r} ${0.25 * r} ${-2.3 * r} c${-1.5 * r} 0 ${-1.3 * r} ${2.3 * r} ${0.85 * r} ${2.3 * r}`;

/** The same loop made while travelling down. side 1 hangs to the right, -1 to the left. */
const loopDown = (r: number, side: 1 | -1) =>
  `c0 ${1.9 * r} ${side * 2.3 * r} ${1.75 * r} ${side * 2.3 * r} ${0.25 * r} c0 ${-1.5 * r} ${-side * 2.3 * r} ${-1.3 * r} ${-side * 2.3 * r} ${0.85 * r}`;

/** The same loop made while travelling left. */
const loopLeft = (r: number) =>
  `c${-1.9 * r} 0 ${-1.75 * r} ${-2.3 * r} ${-0.25 * r} ${-2.3 * r} c${1.5 * r} 0 ${1.3 * r} ${2.3 * r} ${-0.85 * r} ${2.3 * r}`;

export const routes = {
  /** Hangs from the foot of the arch, then passes behind the opening photograph. */
  hero: ({ w, h, vw }) => {
    const screen = window.innerHeight;
    if (h < screen * 1.5) return ""; // reduced motion: the hero does not open
    if (vw < NARROW) {
      const x = w - edge(vw);
      return `M${w * 0.7} ${screen * 0.69} C${w * 0.86} ${screen * 0.76} ${x} ${screen * 0.7} ${x} ${screen * 0.84}
        C${x} ${h * 0.6} ${x + 4} ${h * 0.8} ${x} ${h}`;
    }
    return `M${w * 0.53} ${screen * 0.6} C${w * 0.52} ${screen * 0.67} ${w * 0.47} ${screen * 0.68} ${w * 0.435} ${screen * 0.68} ${loopLeft(46)}
      C${w * 0.35} ${screen * 0.68} ${w * 0.33} ${screen * 0.7} ${w * 0.33} ${screen * 0.8}
      C${w * 0.33} ${screen * 1.1} ${w * 0.62} ${screen * 0.95} ${w * 0.62} ${screen * 1.25} L${w * 0.62} ${h}`;
  },

  /** Swings out to the right, loops, and sweeps under the words to the left. */
  statement: ({ w, h, vw }) => {
    if (vw < NARROW) {
      const x = w - edge(vw);
      return `M${x} 0 C${x + 5} ${h * 0.3} ${x - 6} ${h * 0.55} ${x} ${h - 190}
        C${x} ${h - 70} ${w * 0.8} ${h - 62} ${w * 0.62} ${h - 62} ${loopRight(24)}
        C${w * 0.3} ${h - 62} ${edge(vw)} ${h - 70} ${edge(vw)} ${h}`;
    }
    const x = w * 0.92;
    return `M${w * 0.62} 0 C${w * 0.62} 95 ${x} 30 ${x} ${h * 0.36} ${loopDown(44, -1)}
      C${x - w * 0.03} ${h * 0.55} ${x + w * 0.02} ${h - 90} ${w * 0.7} ${h - 90}
      C${w * 0.52} ${h - 90} ${w * 0.4} ${h - 120} ${w * 0.4} ${h}`;
  },

  /** Runs beside the heading on stacked screens, down to the row of pieces. */
  railHead: ({ h, vw }) => {
    const x = edge(vw);
    return `M${x} 0 C${x - 5} ${h * 0.4} ${x + 6} ${h * 0.6} ${x} ${h}`;
  },

  /** Weaves sideways behind the pieces, with a loop in the gaps. */
  rail: ({ w, h, vw, at }) => {
    const cards: Box[] = [];
    for (let i = 0; ; i++) {
      const c = at(`piece-${i}`);
      if (!c) break;
      cards.push(c);
    }
    if (!cards.length) return "";
    const narrow = vw < NARROW;
    let x = narrow ? edge(vw) : w > vw ? vw * 0.4 : w * 0.4;
    let y = 0;
    let d = `M${x} 0`;
    const first = cards[0];
    const y0 = h * (narrow ? 0.3 : 0.62);
    d += ` C${x} ${y0 * 0.6} ${x - (narrow ? 0 : 30)} ${y0} ${first.x + first.w * 0.35} ${y0}`;
    x = first.x + first.w * 0.35;
    y = y0;
    cards.forEach((c, i) => {
      const next = cards[i + 1];
      const gap = next ? next.x - (c.x + c.w) : narrow ? 16 : vw * 0.08;
      const r = i % 2 ? 30 : 40;
      const gx = c.x + c.w + gap / 2 - (narrow ? 0 : (r * ADVANCE) / 2);
      const gy = h * (i % 2 ? 0.66 : 0.3);
      const mid = (x + gx) / 2;
      d += ` C${mid} ${y} ${mid} ${gy} ${gx} ${gy}`;
      if (!narrow) d += ` ${loopRight(r)}`;
      x = gx + (narrow ? 0 : r * ADVANCE);
      y = gy;
    });
    const outX = narrow ? w : w - vw / 2;
    d += narrow
      ? ` C${x + 60} ${y} ${w - 120} ${h * 0.14} ${w} ${h * 0.14}`
      : ` C${x + 120} ${y} ${outX} ${h * 0.7} ${outX} ${h}`;
    return d;
  },

  /** Drops between the photo and the words, slips behind the photo, leaves left. */
  merino: ({ w, h, vw, at }) => {
    const e = edge(vw);
    const photo = at("photo");
    if (vw < 768 || !photo) {
      const x = w - e;
      return `M${w + 8} 24 C${x} 40 ${x + 3} ${h * 0.3} ${x - 5} ${h * 0.6} ${x} ${h - 170}
        C${x} ${h - 48} ${w * 0.7} ${h - 48} ${w * 0.5} ${h - 48} ${loopRight(20)}
        C${w * 0.25} ${h - 48} ${e} ${h - 60} ${e} ${h}`;
    }
    const gx = photo.x + photo.w + (w * 0.5 - photo.x - photo.w) * 0.45;
    const low = photo.y + photo.h;
    // On stacked screens the row of pieces leaves at the right, not the bottom.
    const start = vw < NARROW ? `M${w + 8} 60 C${w * 0.8} 60` : `M${w / 2} 0 C${w / 2} ${h * 0.1}`;
    return `${start} ${gx} ${h * 0.12} ${gx} ${h * 0.3} ${loopDown(34, -1)}
      C${gx} ${low - 120} ${photo.x + photo.w * 0.8} ${low - 60} ${photo.x + photo.w * 0.6} ${low + 34}
      C${photo.x + photo.w * 0.42} ${low + 119} ${e} ${low + 40} ${e} ${h}`;
  },

  /** Ties the four steps together and ends at the order button. */
  order: ({ h, vw, at }) => {
    const e = edge(vw);
    const button = at("button");
    const steps = [0, 1, 2, 3].map((i) => at(`step-${i}`)).filter((s): s is Box => s !== null);
    if (!button || !steps.length) return "";
    const end = { x: button.x + button.w / 2, y: button.y };

    if (vw < NARROW) {
      let d = `M${e} 0 L${e} ${steps[0].y - 44}`;
      const x = steps[0].x + 14;
      let y = 0;
      steps.forEach((s, i) => {
        const sy = s.y + 20;
        d += i
          ? ` C${x - 5} ${y + (sy - y) * 0.4} ${x + 5} ${y + (sy - y) * 0.7} ${x} ${sy}`
          : ` C${e} ${sy - 25} ${x} ${sy - 40} ${x} ${sy}`;
        d += ` ${loopDown(9, 1)}`;
        y = sy + 9 * ADVANCE;
      });
      return `${d} C${x} ${end.y - 20} ${end.x} ${end.y - 60} ${end.x} ${end.y}`;
    }

    const y = steps[0].y - 34;
    let d = `M${e} 0 C${e} ${y * 0.7} ${e} ${y} ${steps[0].x + 26} ${y} ${loopRight(19)}`;
    let x = steps[0].x + 26 + 19 * ADVANCE;
    steps.slice(1).forEach((s, i) => {
      const nx = s.x + 26;
      const dip = i % 2 ? -14 : 14;
      d += ` C${x + (nx - x) * 0.35} ${y + dip} ${x + (nx - x) * 0.65} ${y + dip} ${nx} ${y} ${loopRight(19)}`;
      x = nx + 19 * ADVANCE;
    });
    const last = steps[steps.length - 1];
    const turn = last.x + last.w + 6;
    const mid = y + (end.y - y) * 0.45;
    return `${d} C${turn} ${y} ${turn + 16} ${mid - 60} ${turn + 10} ${mid}
      C${turn + 4} ${mid + 60} ${end.x} ${end.y - 70} ${end.x} ${Math.min(end.y, h)}`;
  },
} satisfies Record<string, (c: RouteContext) => string>;

export type RouteName = keyof typeof routes;
