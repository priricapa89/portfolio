import { Link } from "react-router";
import "~/components/aiinfra/InfrastructureCard.css";
import "./CapitalCard.css";

/**
 * Homepage entry point to /capital, built like the Infrastructure card: the whole
 * card is one link. The digit wall and the orbit are decoration only. The digits
 * are made up for the look, carry no labels and are not market data. Both stop under
 * reduced motion.
 */

// Fixed seed so the server and the browser draw the same digits.
function seeded(seed: number) {
  let x = seed;
  return () => {
    x = (x * 1664525 + 1013904223) % 4294967296;
    return x / 4294967296;
  };
}

const rnd = seeded(11);
const COLUMNS = Array.from({ length: 10 }, (_, i) => ({
  left: i * 10.5 - 4,
  duration: 16 + rnd() * 14,
  delay: -rnd() * 20,
  opacity: 0.4 + rnd() * 0.4,
  digits: Array.from({ length: 16 }, () => String(Math.floor(1000 + rnd() * 9000))),
}));

export function CapitalCard({
  image,
  badge,
  label,
  title,
  body,
  cta,
  to = "/capital",
}: {
  image: string;
  badge: string;
  label: string;
  title: string;
  body: string;
  cta: string;
  to?: string;
}) {
  return (
    <Link to={to} prefetch="intent" className="thread-pillar infra-card cap-card">
      <div className="thread-media infra-card-media">
        <img src={image} alt="" loading="lazy" />
        <span className="cap-shade" aria-hidden="true" />
        <div className="cap-wall" aria-hidden="true">
          <div className="cap-plane">
            {COLUMNS.map((col, i) => (
              <div
                className="cap-col"
                key={i}
                style={{
                  left: `${col.left}%`,
                  opacity: col.opacity,
                  animationDuration: `${col.duration}s`,
                  animationDelay: `${col.delay}s`,
                }}
              >
                {[...col.digits, ...col.digits].map((d, j) => (
                  <span key={j}>{d}</span>
                ))}
              </div>
            ))}
          </div>
        </div>
        <svg className="infra-card-orbit cap-orbit" viewBox="0 0 400 300" aria-hidden="true" focusable="false">
          <g transform="translate(200 150) rotate(12)">
            <ellipse rx="158" ry="48" fill="none" stroke="rgba(255,240,226,.6)" strokeWidth="1" strokeDasharray="2 5" />
            <g transform="scale(1 0.3038)">
              <g className="cap-bead">
                <circle cx="158" cy="0" r="5" fill="#fff4ea" />
                <circle cx="158" cy="0" r="11" fill="none" stroke="rgba(255,240,226,.55)" />
              </g>
              <g className="cap-bead cap-bead-2">
                <circle cx="-158" cy="0" r="3" fill="#f3d3b8" />
              </g>
            </g>
          </g>
        </svg>
        <span className="infra-card-badge">{badge}</span>
      </div>
      <div className="thread-pillar-body infra-card-body">
        <p className="infra-card-label">{label}</p>
        <h3>{title}</h3>
        <p>{body}</p>
        <span className="infra-card-cta">
          <span className="infra-card-cta-text">{cta}</span>
          <span className="infra-card-arrow" aria-hidden="true">→</span>
        </span>
      </div>
    </Link>
  );
}
