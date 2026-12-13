/**
 * Care at a glance, drawn in the style of garment care-label symbols.
 * Decorative line art; each symbol is labelled in text beside it.
 */

const stroke = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2.2,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

function Cross() {
  return (
    <g {...stroke} className="text-butter">
      <path d="M12 12 L68 68" />
      <path d="M68 12 L12 68" />
    </g>
  );
}

const symbols = [
  {
    label: "Wash cool, by hand",
    icon: (
      <>
        {/* wash basin with water line and a hand */}
        <path {...stroke} d="M10 30 L18 66 H62 L70 30" />
        <path {...stroke} d="M10 30 Q 20 24 30 30 T 50 30 T 70 30" />
        <path {...stroke} d="M30 50 V40 M36 50 V37 M42 50 V38 M48 50 V41 M30 50 Q 30 58 40 58 Q 50 58 50 47" />
      </>
    ),
  },
  {
    label: "Dry flat, in the shade",
    icon: (
      <>
        <rect {...stroke} x="12" y="12" width="56" height="56" rx="2" />
        <path {...stroke} d="M24 40 H56" />
      </>
    ),
  },
  {
    label: "No tumble dryer",
    icon: (
      <>
        <rect {...stroke} x="12" y="12" width="56" height="56" rx="2" />
        <circle {...stroke} cx="40" cy="40" r="18" />
        <Cross />
      </>
    ),
  },
  {
    label: "No bleach",
    icon: (
      <>
        <path {...stroke} d="M40 12 L70 66 H10 Z" />
        <Cross />
      </>
    ),
  },
  {
    label: "Fold, don't hang",
    icon: (
      <>
        {/* hanger */}
        <path {...stroke} d="M40 30 V24 A6 6 0 1 1 46 18" />
        <path {...stroke} d="M40 30 L10 54 H70 Z" />
        <Cross />
      </>
    ),
  },
];

export function CareSymbols() {
  return (
    <ul className="grid grid-cols-2 gap-x-6 gap-y-12 sm:grid-cols-3 lg:grid-cols-5">
      {symbols.map((s) => (
        <li key={s.label} className="flex flex-col items-center text-center">
          <svg viewBox="0 0 80 80" aria-hidden="true" className="size-20 text-ivory md:size-24">
            {s.icon}
          </svg>
          <p className="mt-5 font-serif text-xl leading-tight md:text-2xl">{s.label}</p>
        </li>
      ))}
    </ul>
  );
}
