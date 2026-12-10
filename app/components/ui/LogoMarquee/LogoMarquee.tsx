import "./LogoMarquee.css";
import { MARQUEE_COPIES, useMarquee } from "./useMarquee";

export interface MarqueeItem {
  name: string;
  /** Logo file in /public/logos. Without it the name is shown as text. */
  src?: string;
  /** Tile background, for logo files that carry their own background color. */
  bg?: string;
}

interface LogoMarqueeProps {
  label: string;
  note?: string;
  items: MarqueeItem[];
  /** Seconds for one full loop. */
  duration?: number;
}

/**
 * A slow moving strip of logos. People can also drag or swipe it.
 * Logo files are shown as supplied, never recolored.
 */
export function LogoMarquee({ label, note, items, duration = 40 }: LogoMarqueeProps) {
  const windowRef = useMarquee<HTMLDivElement>(duration);

  const renderItems = (copy: number) =>
    items.map((item) => (
      <li
        className="logo-tile"
        key={`${item.name}-${copy}`}
        style={item.bg ? { background: item.bg } : undefined}
        aria-hidden={copy > 0 || undefined}
      >
        {item.src ? (
          <img src={item.src} alt={copy > 0 ? "" : item.name} loading="lazy" draggable={false} />
        ) : (
          <span>{item.name}</span>
        )}
      </li>
    ));

  return (
    <div className="logo-marquee">
      <div className="logo-marquee-head">
        <span className="logo-marquee-label">{label}</span>
        {note && <span className="logo-marquee-note">{note}</span>}
      </div>
      <div className="logo-marquee-window" ref={windowRef} role="group" aria-label={label} tabIndex={0}>
        <ul className="logo-marquee-track">
          {Array.from({ length: MARQUEE_COPIES }, (_, copy) => renderItems(copy))}
        </ul>
      </div>
    </div>
  );
}
