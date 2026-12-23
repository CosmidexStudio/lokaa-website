const icons = {
  next: "M4 12h16M14 6l6 6-6 6",
  previous: "M20 12H4M10 6l-6 6 6 6",
  close: "M6 6l12 12M18 6L6 18",
};

/** Round icon button: moving along a row of pieces or photos, and closing. */
export function RoundButton({
  icon,
  label,
  onClick,
  disabled = false,
}: {
  icon: keyof typeof icons;
  label: string;
  onClick: () => void;
  disabled?: boolean;
}) {
  // aria-disabled, not disabled: the button keeps keyboard focus at the end of a row.
  return (
    <button
      type="button"
      aria-label={label}
      aria-disabled={disabled}
      onClick={onClick}
      className="grid size-14 cursor-pointer place-items-center rounded-full bg-forest text-ivory transition-colors duration-300 hover:bg-forest-deep aria-disabled:cursor-default aria-disabled:bg-sand aria-disabled:text-forest/50"
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        className="size-6"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      >
        <path d={icons[icon]} />
      </svg>
    </button>
  );
}
