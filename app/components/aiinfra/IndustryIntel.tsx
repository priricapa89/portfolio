import { useState } from "react";
import { STAGE_LABEL } from "~/data/aiinfra/claims";
import { ARCH_COMPARE, ARCH_CONCLUSION, KYBER, LANDSCAPE, PUBLISHED_INTEL } from "~/data/aiinfra/industry";
import { Cite, EvidenceLabel, Reveal } from "./primitives";

/* ── Featured development ───────────────────────────────────────────── */

export function KyberFeature() {
  return (
    <Reveal as="article" className="aii-intel-feature">
      <header className="aii-intel-feature-head">
        <div className="aii-intel-meta">
          <time dateTime={KYBER.date}>{KYBER.dateLabel}</time>
          <span className="aii-intel-program">{KYBER.program}</span>
        </div>
        <h3 id="aii-kyber-title">
          <span className="aii-intel-name">{KYBER.name}</span>
          {KYBER.headline}
        </h3>
        <div className="aii-intel-tags">
          <EvidenceLabel code={KYBER.evidence} />
          <span className={`aii-stage aii-stage-${KYBER.stage}`}>{STAGE_LABEL[KYBER.stage]}</span>
          <span className="aii-intel-not">Not an independently demonstrated deployment</span>
        </div>
      </header>

      <div className="aii-intel-feature-body">
        <div>
          <p className="aii-intel-summary">{KYBER.summary}</p>
          <dl className="aii-intel-specs">
            {KYBER.announced.map((a) => (
              <div key={a.k}>
                <dt>{a.k}</dt>
                <dd>{a.v}</dd>
              </div>
            ))}
          </dl>
          <p className="aii-intel-gap">
            <strong>Not established.</strong> {KYBER.notEstablished}
          </p>
          <Cite ids={KYBER.sources} />
        </div>
        <aside className="aii-intel-why" aria-label="Why it matters to this research">
          <p className="aii-eyebrow aii-eyebrow-dark">Why it matters to this research</p>
          <ol>
            {KYBER.why.map((w) => (
              <li key={w.slice(0, 24)}>{w}</li>
            ))}
          </ol>
        </aside>
      </div>
    </Reveal>
  );
}

/* ── One satellite or many ──────────────────────────────────────────── */

function ArchSchematic({ viewBox, idp, label, className }: { viewBox: string; idp: string; label: string; className: string }) {
  // 18 compute blades with 4 GPUs each, per NVIDIA's published design. Everything else is schematic.
  const blades = Array.from({ length: 18 }, (_, i) => i);
  const sats = [
    { x: 600, y: 92 },
    { x: 760, y: 70 },
    { x: 900, y: 120 },
    { x: 690, y: 214 },
    { x: 850, y: 232 },
  ];
  const links: [number, number][] = [
    [0, 1],
    [1, 2],
    [0, 3],
    [1, 3],
    [1, 4],
    [2, 4],
    [3, 4],
  ];
  return (
    <svg
      className={`aii-arch-svg ${className}`}
      viewBox={viewBox}
      role="img"
      aria-label={label}
    >
      <defs>
        <pattern id={`${idp}-rad`} width="6" height="6" patternUnits="userSpaceOnUse">
          <path d="M0 6 L6 0" stroke="rgba(226,195,175,.35)" strokeWidth="1" />
        </pattern>
        <linearGradient id={`${idp}-cell`} x1="0" x2="1">
          <stop offset="0" stopColor="#1b2640" />
          <stop offset="1" stopColor="#243453" />
        </linearGradient>
      </defs>

      {/* Left: integrated */}
      <text x="24" y="28" className="aii-svg-label aii-svg-label-strong">ONE SPACECRAFT · ONE NVLINK DOMAIN</text>
      {/* solar wings */}
      <rect x="24" y="118" width="70" height="104" fill={`url(#${idp}-cell)`} stroke="rgba(226,195,175,.35)" />
      <rect x="406" y="118" width="70" height="104" fill={`url(#${idp}-cell)`} stroke="rgba(226,195,175,.35)" />
      <line x1="94" y1="170" x2="112" y2="170" stroke="#c68f71" />
      <line x1="388" y1="170" x2="406" y2="170" stroke="#c68f71" />
      {/* radiators, edge-on to the Sun in practice */}
      <rect x="150" y="52" width="200" height="34" fill={`url(#${idp}-rad)`} stroke="rgba(226,195,175,.35)" />
      <rect x="150" y="254" width="200" height="34" fill={`url(#${idp}-rad)`} stroke="rgba(226,195,175,.35)" />
      <text x="250" y="48" className="aii-svg-note" textAnchor="middle">RADIATOR</text>
      <text x="250" y="304" className="aii-svg-note" textAnchor="middle">RADIATOR</text>
      {/* body */}
      <rect x="112" y="96" width="276" height="148" rx="4" fill="#171210" stroke="#e2c3af" strokeOpacity=".55" />
      <rect x="124" y="164" width="252" height="10" fill="#c68f71" opacity=".85" />
      <text x="250" y="190" className="aii-svg-note" textAnchor="middle">NVLINK MIDPLANE</text>
      {blades.map((b) => {
        const row = b < 9 ? 0 : 1;
        const col = b % 9;
        const x = 128 + col * 27.5;
        const y = row === 0 ? 108 : 198;
        return (
          <g key={b}>
            <rect x={x} y={y} width="21" height="42" fill="#241b17" stroke="rgba(226,195,175,.4)" />
            {[0, 1, 2, 3].map((g) => (
              <rect key={g} x={x + 5} y={y + 4 + g * 9.5} width="11" height="6" fill="#efe3d6" opacity=".85" />
            ))}
          </g>
        );
      })}
      <text x="250" y="324" className="aii-svg-note aii-arch-long" textAnchor="middle">18 blades · 72 GPUs · 36 CPUs, as published by NVIDIA</text>

      <line x1="512" y1="40" x2="512" y2="300" stroke="rgba(226,195,175,.18)" />

      {/* Right: distributed */}
      <text x="548" y="28" className="aii-svg-label aii-svg-label-strong">MANY SPACECRAFT · LINKED BY LASER</text>
      {links.map(([a, b]) => (
        <line
          key={`${a}-${b}`}
          className="aii-arch-link"
          x1={sats[a].x}
          y1={sats[a].y}
          x2={sats[b].x}
          y2={sats[b].y}
          stroke="#e2c3af"
          strokeOpacity=".7"
          strokeDasharray="3 6"
        />
      ))}
      {sats.map((s, i) => (
        <g key={i} transform={`translate(${s.x} ${s.y})`}>
          <rect x="-34" y="-9" width="22" height="18" fill={`url(#${idp}-cell)`} stroke="rgba(226,195,175,.35)" />
          <rect x="12" y="-9" width="22" height="18" fill={`url(#${idp}-cell)`} stroke="rgba(226,195,175,.35)" />
          <rect x="-12" y="-12" width="24" height="24" rx="2" fill="#171210" stroke="#e2c3af" strokeOpacity=".7" />
          <circle r="3" fill="#c68f71" />
        </g>
      ))}
      <text x="744" y="290" className="aii-svg-note aii-arch-long" textAnchor="middle">Terabit links between free-flying compute satellites: not demonstrated</text>
      <text x="744" y="310" className="aii-svg-note aii-arch-long" textAnchor="middle">Dashed lines are symbols; a laser beam is not visible in vacuum</text>
    </svg>
  );
}

export function ArchitectureCompare() {
  return (
    <Reveal className="aii-arch">
      <div className="aii-arch-head">
        <p className="aii-eyebrow aii-eyebrow-dark">Analysis</p>
        <h3>One satellite or many: two different problems</h3>
        <p>
          An integrated system puts the fast connections inside one spacecraft. Distributed computing puts them between spacecraft. Progress on the first does not show that the second works.
        </p>
      </div>
      <figure className="aii-arch-fig">
        <ArchSchematic
          viewBox="0 0 980 330"
          idp="aii-sw"
          className="aii-arch-svg-wide"
          label="Schematic. Left: one spacecraft holding 18 compute blades of four GPUs each, joined by one NVLink midplane. Right: five spacecraft joined by laser links drawn as dashed lines."
        />
        <ArchSchematic
          viewBox="0 0 506 332"
          idp="aii-sl"
          className="aii-arch-svg-half"
          label="Schematic: one spacecraft holding 18 compute blades of four GPUs each, joined by one NVLink midplane."
        />
        <ArchSchematic
          viewBox="520 0 460 332"
          idp="aii-sr"
          className="aii-arch-svg-half"
          label="Schematic: five spacecraft joined by laser links drawn as dashed lines."
        />
        <figcaption className="aii-caption">
          <span className="aii-arch-mobile-note">
            One spacecraft: 18 blades, 72 GPUs and 36 CPUs, as published by NVIDIA. Many spacecraft: terabit links between free-flying compute satellites have not been demonstrated; dashed lines are symbols, since a laser beam is not visible in vacuum.{" "}
          </span>
          Schematic, not to scale. Layout is illustrative except the blade and GPU counts.
        </figcaption>
      </figure>
      <div className="aii-arch-table" role="table" aria-label="Integrated single-satellite compared with distributed multi-satellite computing">
        <div className="aii-arch-row aii-arch-row-head" role="row">
          <span role="columnheader">
            <span className="aii-visually-hidden">Aspect</span>
          </span>
          <span role="columnheader">Integrated: one satellite</span>
          <span role="columnheader">Distributed: many satellites</span>
          <span role="columnheader" className="aii-visually-hidden">Sources</span>
        </div>
        {ARCH_COMPARE.map((r) => (
          <div className="aii-arch-row" role="row" key={r.aspect}>
            <span role="rowheader" className="aii-arch-aspect">
              {r.aspect}
            </span>
            <span role="cell" data-col="One satellite">
              {r.single}
            </span>
            <span role="cell" data-col="Many satellites">
              {r.distributed}
            </span>
            <span role="cell" className="aii-arch-src">
              <Cite ids={r.sources} />
            </span>
          </div>
        ))}
      </div>
      <p className="aii-arch-conclusion">
        {ARCH_CONCLUSION} <EvidenceLabel code="H" />
      </p>
    </Reveal>
  );
}

/* ── Developments timeline ──────────────────────────────────────────── */

export function IntelTimeline() {
  const [all, setAll] = useState(false);
  const shown = all ? PUBLISHED_INTEL : PUBLISHED_INTEL.slice(0, 6);
  return (
    <Reveal className="aii-intel-tl-wrap">
      <h3 className="aii-intel-sub">Developments timeline</h3>
      <ol className="aii-intel-tl">
        {shown.map((e) => (
          <li key={e.id} className={e.id === "kyber" ? "is-featured" : ""}>
            <time dateTime={e.date}>{e.dateLabel}</time>
            <div>
              <p className="aii-intel-tl-program">{e.program}</p>
              <h4>{e.title}</h4>
              <p>{e.summary}</p>
              <p className="aii-intel-tl-why">
                <span>Why it matters:</span> {e.why}
              </p>
              <div className="aii-intel-tl-foot">
                <EvidenceLabel code={e.evidence} />
                <span className={`aii-stage aii-stage-${e.stage}`}>{STAGE_LABEL[e.stage]}</span>
                <Cite ids={e.sources} />
              </div>
            </div>
          </li>
        ))}
      </ol>
      {PUBLISHED_INTEL.length > 6 && (
        <button type="button" className="aii-link-btn aii-link-btn-dark" onClick={() => setAll((a) => !a)} aria-expanded={all}>
          {all ? "Show fewer" : `Show all ${PUBLISHED_INTEL.length} developments`}
        </button>
      )}
    </Reveal>
  );
}

/* ── Competitive landscape ──────────────────────────────────────────── */

export function Landscape() {
  return (
    <Reveal className="aii-land">
      <h3 className="aii-intel-sub">Competitive landscape</h3>
      <p className="aii-land-note">The furthest stage each program has reached in public sources. Names are shown as text; no logos are used, and no relationship with any company is implied.</p>
      <div className="aii-land-table" role="table" aria-label="Orbital compute programs">
        <div className="aii-land-row aii-land-row-head" role="row">
          <span role="columnheader">Program</span>
          <span role="columnheader">Role</span>
          <span role="columnheader">Furthest public stage</span>
          <span role="columnheader">Compute in orbit</span>
          <span role="columnheader">Links between satellites</span>
        </div>
        {LANDSCAPE.map((r) => (
          <div className="aii-land-row" role="row" key={r.program}>
            <span role="cell" className="aii-land-program">
              {r.program}
              <Cite ids={r.sources} />
            </span>
            <span role="cell" data-col="Role">{r.role}</span>
            <span role="cell" data-col="Furthest stage">{r.furthest}</span>
            <span role="cell" data-col="Compute">{r.compute}</span>
            <span role="cell" data-col="Links">{r.links}</span>
          </div>
        ))}
      </div>
    </Reveal>
  );
}
