import { site } from "@/lib/site";

/**
 * A plain, interactive Google Map of the store's neighbourhood.
 * Give it a position and size via className (e.g. "absolute inset-0" or "relative h-96").
 */
export function LocationMap({ className = "" }: { className?: string }) {
  const src = `https://maps.google.com/maps?q=${encodeURIComponent(site.location.mapQuery)}&z=16&output=embed`;

  return (
    <div className={`overflow-hidden bg-sand ${className}`}>
      <iframe
        title={`Map showing ${site.location.area}, ${site.location.city}`}
        src={src}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        allowFullScreen
        className="absolute inset-0 h-full w-full border-0"
      />
    </div>
  );
}
