import { CONCEPT_CAPTION } from "~/data/aiinfra/content";

/**
 * Cinematic hero. Everything is drawn in SVG, so there is no video to load and
 * the static frame is the fallback. Motion is CSS-only and switched off by
 * prefers-reduced-motion and on small screens (see aiinfra.css).
 *
 * Physical choices: low sun from the right, the day-night line crossing the
 * frame (a dawn-dusk orbit follows it), city lights only on the night side,
 * satellites tiny against Earth, and the laser link drawn as a labeled dashed
 * symbol because a beam is not visible in vacuum.
 */

// Deterministic pseudo-random numbers so server and client render the same SVG.
function rng(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const W = 1600;
const H = 900;
const EARTH = { cx: 1060, cy: 2060, r: 1500 };
const ORBIT_R = 1625;

const STARS = (() => {
  const r = rng(7);
  return Array.from({ length: 110 }, () => ({
    x: r() * W,
    y: r() * 640,
    s: 0.35 + r() * 0.9,
    o: 0.18 + r() * 0.55,
  }));
})();

const CITY_LIGHTS = (() => {
  const r = rng(21);
  const pts: { x: number; y: number; s: number; o: number }[] = [];
  // Clusters, like coastlines and river valleys, rather than uniform noise.
  const centers = Array.from({ length: 18 }, () => ({ x: 430 + r() * 470, y: 640 + r() * 230 }));
  centers.forEach((c) => {
    const n = 4 + Math.floor(r() * 9);
    for (let i = 0; i < n; i++) {
      pts.push({ x: c.x + (r() - 0.5) * 70, y: c.y + (r() - 0.5) * 34, s: 0.6 + r() * 1.3, o: 0.35 + r() * 0.6 });
    }
  });
  return pts;
})();

function onOrbit(x: number) {
  const dx = x - EARTH.cx;
  const y = EARTH.cy - Math.sqrt(ORBIT_R * ORBIT_R - dx * dx);
  const angle = (Math.atan2(dx, EARTH.cy - y) * 180) / Math.PI;
  return { x, y, angle };
}

const SATS = [690, 1150, 1240, 1430, 1560].map(onOrbit);
const LINK_A = SATS[1];
const LINK_B = SATS[2];
const LINK_LEN = Math.hypot(LINK_B.x - LINK_A.x, LINK_B.y - LINK_A.y);
const LINK_ANGLE = (Math.atan2(LINK_B.y - LINK_A.y, LINK_B.x - LINK_A.x) * 180) / Math.PI;

function Satellite({ x, y, angle }: { x: number; y: number; angle: number }) {
  return (
    <g transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${angle.toFixed(2)})`}>
      <rect x={-25} y={-2.6} width={17} height={5.2} fill="url(#aii-panel)" stroke="rgba(240,224,208,.55)" strokeWidth={0.6} />
      <rect x={8} y={-2.6} width={17} height={5.2} fill="url(#aii-panel)" stroke="rgba(240,224,208,.55)" strokeWidth={0.6} />
      <line x1={-8} y1={0} x2={8} y2={0} stroke="rgba(240,224,208,.6)" strokeWidth={0.8} />
      <rect x={-4} y={-4} width={8} height={8} fill="#efe3d6" />
      <rect x={-4} y={-4} width={8} height={3} fill="#fff7ee" />
    </g>
  );
}

export function OrbitalHero({
  eyebrow,
  title,
  body,
  primary,
  secondary,
  status,
}: {
  eyebrow: string;
  title: React.ReactNode;
  body: React.ReactNode;
  primary: { label: string; href: string };
  secondary: { label: string; href: string };
  status: string;
}) {
  return (
    <header className="aii-hero" aria-labelledby="aii-hero-title">
      <svg
        className="aii-hero-art"
        viewBox={`0 0 ${W} ${H}`}
        preserveAspectRatio="xMidYMax slice"
        role="img"
        aria-label="Conceptual illustration: Earth's curved edge at the boundary between day and night, seen from low orbit, with a few small satellites on a shared orbit and a dashed symbol for an optical link between two neighbors."
      >
        <defs>
          <radialGradient id="aii-space" cx="78%" cy="8%" r="95%">
            <stop offset="0" stopColor="#2a1f1a" />
            <stop offset="0.35" stopColor="#120d0c" />
            <stop offset="1" stopColor="#060507" />
          </radialGradient>
          <linearGradient id="aii-earth" gradientUnits="userSpaceOnUse" x1="420" y1="0" x2="1700" y2="0">
            <stop offset="0" stopColor="#040609" />
            <stop offset="0.38" stopColor="#060910" />
            <stop offset="0.47" stopColor="#141d28" />
            <stop offset="0.56" stopColor="#33475a" />
            <stop offset="0.75" stopColor="#557087" />
            <stop offset="1" stopColor="#7590a5" />
          </linearGradient>
          <linearGradient id="aii-limb" gradientUnits="userSpaceOnUse" x1="380" y1="0" x2="1700" y2="0">
            <stop offset="0" stopColor="#6f8fb0" stopOpacity="0.05" />
            <stop offset="0.4" stopColor="#6f8fb0" stopOpacity="0.12" />
            <stop offset="0.5" stopColor="#e8b898" stopOpacity="0.75" />
            <stop offset="0.62" stopColor="#bcd6ea" stopOpacity="0.8" />
            <stop offset="1" stopColor="#d6e8f4" stopOpacity="0.9" />
          </linearGradient>
          <linearGradient id="aii-panel" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#8c5442" />
            <stop offset="0.5" stopColor="#c68f71" />
            <stop offset="1" stopColor="#e2c3af" />
          </linearGradient>
          <radialGradient id="aii-sun" cx="100%" cy="0%" r="60%">
            <stop offset="0" stopColor="#f6dcc2" stopOpacity="0.32" />
            <stop offset="0.5" stopColor="#c68f71" stopOpacity="0.06" />
            <stop offset="1" stopColor="#000" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="aii-night-mask-g" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="1600" y2="0">
            <stop offset="0.5" stopColor="#fff" />
            <stop offset="0.6" stopColor="#000" />
          </linearGradient>
          <mask id="aii-night-mask">
            <rect width={W} height={H} fill="url(#aii-night-mask-g)" />
          </mask>
          <clipPath id="aii-earth-clip">
            <circle cx={EARTH.cx} cy={EARTH.cy} r={EARTH.r} />
          </clipPath>
          <filter id="aii-soft" x="-10%" y="-10%" width="120%" height="120%">
            <feGaussianBlur stdDeviation="6" />
          </filter>
          <filter id="aii-glow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="1.2" />
          </filter>
        </defs>

        <rect width={W} height={H} fill="url(#aii-space)" />
        <g className="aii-stars">
          {STARS.map((s, i) => (
            <circle key={i} cx={s.x.toFixed(1)} cy={s.y.toFixed(1)} r={s.s.toFixed(2)} fill="#f3e6da" opacity={s.o.toFixed(2)} />
          ))}
        </g>
        <rect width={W} height={H} fill="url(#aii-sun)" />

        <circle cx={EARTH.cx} cy={EARTH.cy} r={EARTH.r + 6} fill="none" stroke="url(#aii-limb)" strokeWidth={16} filter="url(#aii-soft)" />
        <circle cx={EARTH.cx} cy={EARTH.cy} r={EARTH.r} fill="url(#aii-earth)" />
        <circle cx={EARTH.cx} cy={EARTH.cy} r={EARTH.r + 1.5} fill="none" stroke="url(#aii-limb)" strokeWidth={2.2} />

        <g clipPath="url(#aii-earth-clip)">
          <g mask="url(#aii-night-mask)">
            <g className="aii-lights" filter="url(#aii-glow)">
              {CITY_LIGHTS.map((p, i) => (
                <circle key={i} cx={p.x.toFixed(1)} cy={p.y.toFixed(1)} r={p.s.toFixed(2)} fill="#f4c28e" opacity={p.o.toFixed(2)} />
              ))}
            </g>
          </g>
        </g>

        <g className="aii-orbit">
          <circle
            cx={EARTH.cx}
            cy={EARTH.cy}
            r={ORBIT_R}
            fill="none"
            stroke="rgba(226,195,175,.22)"
            strokeWidth={1}
            strokeDasharray="2 7"
          />
          {SATS.map((s, i) => (
            <Satellite key={i} {...s} />
          ))}
          <g transform={`translate(${LINK_A.x.toFixed(1)} ${LINK_A.y.toFixed(1)}) rotate(${LINK_ANGLE.toFixed(2)})`}>
            <line
              x1={28}
              y1={0}
              x2={LINK_LEN - 28}
              y2={0}
              stroke="#e2c3af"
              strokeWidth={1.1}
              strokeDasharray="5 4"
              opacity={0.85}
            />
            <circle className="aii-signal" cx={28} cy={0} r={2.4} fill="#fff2e4" style={{ ["--len" as string]: `${(LINK_LEN - 56).toFixed(0)}px` }} />
          </g>
          <text
            x={(LINK_A.x + LINK_B.x) / 2}
            y={(LINK_A.y + LINK_B.y) / 2 - 22}
            textAnchor="middle"
            className="aii-hero-svg-label"
          >
            OPTICAL LINK · SYMBOL
          </text>
        </g>
      </svg>
      <div className="aii-hero-scrim" aria-hidden="true" />

      <div className="aii-hero-inner">
        <p className="aii-eyebrow aii-eyebrow-dark">{eyebrow}</p>
        <h1 id="aii-hero-title">{title}</h1>
        <div className="aii-hero-body">{body}</div>
        <div className="aii-hero-ctas">
          <a className="aii-btn aii-btn-primary" href={primary.href}>
            {primary.label}
          </a>
          <a className="aii-btn aii-btn-ghost-dark" href={secondary.href}>
            {secondary.label}
            <span aria-hidden="true" className="aii-arrow">→</span>
          </a>
        </div>
        <p className="aii-hero-status">
          <span className="aii-dot" aria-hidden="true" />
          {status}
        </p>
      </div>
      <p className="aii-hero-caption">{CONCEPT_CAPTION}</p>
    </header>
  );
}
