import BrandMark from "@/components/resume/BrandMark";
import { MAP_CENTER } from "@/data/navigation";

/*
 * Google's plain embed: English labels (hl=en), no API key or billing. The map is centred on the location and can't be
 * moved (see .ftmap in site.css), so our own pin, drawn over the middle of the box, always marks the right spot.
 */
const [LAT, LNG] = MAP_CENTER;
const EMBED = `https://maps.google.com/maps?ll=${LAT},${LNG}&z=12&hl=en&output=embed`;
const OPEN = `https://www.google.com/maps/search/?api=1&query=${LAT},${LNG}`;

/** Footer map of Islamabad (#ftmap). The iframe loads only when it comes near the viewport. */
export default function FooterMap({ place }: { place: string }) {
  return (
    <div className="ftmap" id="ftmap">
      <iframe src={EMBED} title="Map of Islamabad, Pakistan" loading="lazy" referrerPolicy="strict-origin-when-cross-origin" tabIndex={-1} />
      <span className="ftpin" aria-hidden="true">
        <BrandMark />
      </span>
      <a className="ftml" href={OPEN} target="_blank" rel="noopener noreferrer" aria-label={`Open ${place} in Google Maps`}>
        {place}
      </a>
    </div>
  );
}
