import { Link } from "react-router";
import "./InfrastructureCard.css";

/**
 * Homepage entry point to /AIinfra. The whole card is one link, so it works
 * with keyboard, screen readers and middle-click. The orbit and the light on
 * the optical line are decorative CSS animations, off under reduced motion.
 */
export function InfrastructureCard({
  image,
  label,
  title,
  body,
  cta,
  to = "/AIinfra",
}: {
  image: string;
  label: string;
  title: string;
  body: string;
  cta: string;
  to?: string;
}) {
  return (
    <Link to={to} viewTransition prefetch="intent" className="thread-pillar infra-card">
      <div className="thread-media infra-card-media">
        <img src={image} alt="" loading="lazy" />
        <svg className="infra-card-orbit" viewBox="0 0 400 300" aria-hidden="true" focusable="false">
          <g transform="translate(200 150) rotate(-14)">
            <ellipse rx="150" ry="46" fill="none" stroke="rgba(255,240,226,.55)" strokeWidth="1" strokeDasharray="2 5" />
            <g transform="scale(1 0.3067)">
              <g className="infra-card-sat">
                <circle cx="150" cy="0" r="4.2" fill="#fff4ea" />
                <circle cx="150" cy="0" r="9" fill="none" stroke="rgba(255,240,226,.55)" className="infra-card-halo" />
              </g>
            </g>
          </g>
          <line x1="24" y1="262" x2="376" y2="262" stroke="rgba(255,240,226,.35)" strokeWidth="1" />
          <circle className="infra-card-signal" cx="24" cy="262" r="2.6" fill="#fff4ea" />
        </svg>
        <span className="infra-card-badge">Flagship research</span>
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
