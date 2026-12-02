import { useState } from "react";
import {
  CONCEPT_CAPTION,
  COST_VIEWS,
  ECON_FACTORS,
  GROUND_CONSTRAINTS,
  IMPACT_ROWS,
  INTENSITY,
  LAYERS,
  ORBITAL_FACTORS,
  RESEARCH_QUESTIONS,
  TIME_MODEL_INPUTS,
  type Factor,
} from "~/data/aiinfra/content";
import { Cite, EvidenceLabel, Reveal } from "./primitives";

/* ── 01 · Interactive infrastructure layers ─────────────────────────── */

export function InfrastructureLayers() {
  const [active, setActive] = useState(LAYERS[0].id);
  const layer = LAYERS.find((l) => l.id === active) ?? LAYERS[0];
  // Shown top to bottom with capital on top and energy at the base.
  const stack = [...LAYERS].reverse();

  return (
    <div className="aii-layers">
      <div className="aii-layer-stack" role="group" aria-label="Infrastructure layers. Select one to read about it.">
        {stack.map((l) => (
          <button
            key={l.id}
            type="button"
            className={`aii-layer-btn${l.id === active ? " is-active" : ""}`}
            aria-pressed={l.id === active}
            aria-controls="aii-layer-panel"
            onClick={() => setActive(l.id)}
          >
            <span className="aii-layer-n">{l.n}</span>
            <span className="aii-layer-name">{l.name}</span>
            <span className="aii-layer-line" aria-hidden="true" />
          </button>
        ))}
      </div>
      <div id="aii-layer-panel" className="aii-layer-panel" aria-live="polite">
        <p className="aii-layer-panel-n">Layer {layer.n}</p>
        <h3>{layer.name}</h3>
        <p className="aii-layer-role">{layer.role}</p>
        <dl>
          <div>
            <dt>What constrains it</dt>
            <dd>{layer.constraint}</dd>
          </div>
          {layer.fact && (
            <div>
              <dt>One sourced fact</dt>
              <dd>
                <EvidenceLabel code={layer.fact.evidence} compact /> {layer.fact.text} <Cite ids={layer.fact.sources} />
              </dd>
            </div>
          )}
          <div>
            <dt>Why it matters economically</dt>
            <dd>{layer.economics}</dd>
          </div>
        </dl>
      </div>
    </div>
  );
}

/* ── 02 · Earth to orbit ────────────────────────────────────────────── */

function FactorList({ items, tone }: { items: Factor[]; tone: "ground" | "orbit" }) {
  return (
    <ul className={`aii-factors aii-factors-${tone}`}>
      {items.map((f) => (
        <li key={f.name}>
          <div className="aii-factor-head">
            <h4>{f.name}</h4>
            <span className="aii-factor-status">{f.status}</span>
          </div>
          <p>
            <EvidenceLabel code={f.evidence} compact /> {f.text}
          </p>
          <Cite ids={f.sources} />
        </li>
      ))}
    </ul>
  );
}

export function EarthToOrbit() {
  return (
    <div className="aii-e2o">
      <Reveal className="aii-e2o-col">
        <p className="aii-col-label">On the ground</p>
        <h3>Documented constraints</h3>
        <FactorList items={GROUND_CONSTRAINTS} tone="ground" />
      </Reveal>
      <Reveal className="aii-e2o-col aii-e2o-orbit">
        <p className="aii-col-label">In orbit</p>
        <h3>What is shown, and what is not</h3>
        <FactorList items={ORBITAL_FACTORS} tone="orbit" />
      </Reveal>
    </div>
  );
}

/** Dawn-dusk orbit geometry: why the orbit sees near-continuous sunlight. */
export function DawnDuskDiagram() {
  return (
    <figure className="aii-diagram">
      <svg viewBox="0 0 520 340" role="img" aria-label="Diagram: the Sun to the right, Earth half lit, and a dawn-dusk orbit seen edge-on along the boundary between day and night, so the satellite stays in sunlight for most of each orbit.">
        <defs>
          <linearGradient id="aii-dd-earth" x1="0" x2="1">
            <stop offset="0.5" stopColor="#1b2531" />
            <stop offset="0.5" stopColor="#6d879b" />
          </linearGradient>
        </defs>
        <g stroke="#c68f71" strokeWidth="1.2" opacity="0.8">
          {[90, 130, 170, 210, 250].map((y) => (
            <line key={y} x1="500" y1={y} x2="410" y2={y}/>
          ))}
        </g>
        <text x="458" y="70" className="aii-svg-label" textAnchor="middle">SUNLIGHT</text>
        <circle cx="230" cy="170" r="92" fill="url(#aii-dd-earth)" stroke="rgba(226,195,175,.4)" />
        <ellipse cx="230" cy="170" rx="22" ry="140" fill="none" stroke="#e2c3af" strokeDasharray="5 4" />
        <rect x="222" y="22" width="16" height="8" fill="#efe3d6" />
        <text x="252" y="30" className="aii-svg-label">SATELLITE</text>
        <text x="138" y="320" className="aii-svg-label" textAnchor="middle">NIGHT</text>
        <text x="322" y="320" className="aii-svg-label" textAnchor="middle">DAY</text>
        <text x="230" y="335" className="aii-svg-note" textAnchor="middle">Orbit seen edge-on, following the day-night line</text>
      </svg>
      <figcaption className="aii-caption">
        Simplified geometry, not to scale. Near-continuous sunlight is a property of this orbit, though orbits near 650 km are not entirely free of eclipse. <Cite ids={["google-suncatcher-paper", "researchsquare"]} />
      </figcaption>
    </figure>
  );
}

/** Generic compute satellite parts, drawn from public descriptions. */
export function ArchitectureDiagram() {
  return (
    <figure className="aii-diagram">
      <svg viewBox="0 0 520 340" role="img" aria-label="Conceptual diagram of a compute satellite: solar arrays facing the Sun, a compute module in the middle, a radiator edge-on to the Sun, and optical terminals linking to a neighbor.">
        <g>
          <rect x="30" y="140" width="130" height="44" fill="rgba(198,143,113,.35)" stroke="#e2c3af" />
          <rect x="360" y="140" width="130" height="44" fill="rgba(198,143,113,.35)" stroke="#e2c3af" />
          {[0, 1, 2, 3].map((i) => (
            <line key={`a${i}`} x1={56 + i * 26} y1="140" x2={56 + i * 26} y2="184" stroke="rgba(226,195,175,.4)" />
          ))}
          {[0, 1, 2, 3].map((i) => (
            <line key={`b${i}`} x1={386 + i * 26} y1="140" x2={386 + i * 26} y2="184" stroke="rgba(226,195,175,.4)" />
          ))}
          <line x1="160" y1="162" x2="215" y2="162" stroke="#e2c3af" />
          <line x1="305" y1="162" x2="360" y2="162" stroke="#e2c3af" />
          <rect x="215" y="128" width="90" height="68" fill="#efe3d6" />
          <rect x="250" y="196" width="20" height="90" fill="#3c2c26" stroke="#e2c3af" />
          <circle cx="215" cy="128" r="6" fill="#2b211d" stroke="#e2c3af" />
          <circle cx="305" cy="128" r="6" fill="#2b211d" stroke="#e2c3af" />
        </g>
        <text x="95" y="128" className="aii-svg-label" textAnchor="middle">SOLAR ARRAY</text>
        <text x="425" y="128" className="aii-svg-label" textAnchor="middle">SOLAR ARRAY</text>
        <text x="260" y="168" className="aii-svg-label aii-svg-dark" textAnchor="middle">COMPUTE</text>
        <text x="300" y="256" className="aii-svg-label">RADIATOR, EDGE-ON TO SUN</text>
        <text x="260" y="104" className="aii-svg-label" textAnchor="middle">OPTICAL TERMINALS</text>
        <text x="260" y="330" className="aii-svg-note" textAnchor="middle">Generic parts, not any company's design</text>
      </svg>
      <figcaption className="aii-caption">{CONCEPT_CAPTION}</figcaption>
    </figure>
  );
}

/* ── 03 · Research questions ────────────────────────────────────────── */

export function ResearchQuestions() {
  return (
    <ol className="aii-questions">
      {RESEARCH_QUESTIONS.map((q) => (
        <Reveal as="li" key={q.n}>
          <span className="aii-q-n">{q.n}</span>
          <div>
            <h3>{q.title}</h3>
            <p>{q.question}</p>
            <span className="aii-q-tag">Research question, not a conclusion</span>
          </div>
        </Reveal>
      ))}
    </ol>
  );
}

/* ── 07 · Economics ─────────────────────────────────────────────────── */

export function EconomicsBlock() {
  return (
    <div className="aii-econ">
      <div className="aii-econ-grid">
        <Reveal className="aii-econ-factors">
          <h3>What goes into the comparison</h3>
          <ul>
            {ECON_FACTORS.map((f) => (
              <li key={f.name}>
                <span>{f.name}</span>
                <small>{f.note}</small>
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal className="aii-econ-views">
          <h3>What independent and company analyses say</h3>
          <ul>
            {COST_VIEWS.map((v) => (
              <li key={v.who}>
                <p className="aii-econ-who">{v.who}</p>
                <p>{v.view}</p>
                <Cite ids={v.sources} />
              </li>
            ))}
          </ul>
          <p className="aii-econ-note">
            Estimates of today's launch price range from about $600 to $3,600 per kg, depending on whether they use list price at full payload or price per kilogram actually flown.
          </p>
        </Reveal>
      </div>

      <Reveal className="aii-time">
        <p className="aii-eyebrow">The differentiated question</p>
        <p className="aii-time-q">What is the value of time to first usable megawatt?</p>
        <p className="aii-time-text">
          Ground compute is cheaper per megawatt and can wait years for a grid connection. Orbital compute is more expensive per megawatt and is not limited by interconnection queues, if launch cadence holds. The cost studies above compare cost per megawatt. This research asks what the wait itself is worth. <EvidenceLabel code="H" />
        </p>
        <div className="aii-model-card" role="note" aria-label="Economic model status">
          <div className="aii-model-head">
            <span className="aii-model-title">Grid-wait-adjusted economic model</span>
            <span className="aii-tl-status aii-tl-status-planned">Planned</span>
          </div>
          <p>This interactive model will be published only after validation, with every input sourced and every assumption visible. Planned inputs:</p>
          <ul>
            {TIME_MODEL_INPUTS.map((i) => (
              <li key={i}>{i}</li>
            ))}
          </ul>
        </div>
      </Reveal>
    </div>
  );
}

/* ── 08 · Environment ───────────────────────────────────────────────── */

export function EnvironmentBlock() {
  const max = 220;
  return (
    <div className="aii-env">
      <figure className="aii-env-chart">
        <p className="aii-chart-title">Orbit is 1.5 to 5.8 times the ground baseline in both studies</p>
        <ul className="aii-bars" aria-label="Lifecycle carbon intensity, grams of CO2 equivalent per kilowatt-hour">
          {INTENSITY.map((b, i) => (
            <li key={b.label} className={i === 0 ? "is-base" : i < 3 ? "is-a" : "is-b"}>
              <span className="aii-bar-label">
                {b.label}
                <small>{b.study}</small>
              </span>
              <span className="aii-bar-track">
                <span className="aii-bar-base" style={{ left: `${(34 / max) * 100}%` }} aria-hidden="true" />
                <span className="aii-bar" style={{ width: `${(b.value / max) * 100}%` }} />
                <span className="aii-bar-value">{b.value.toFixed(0)}</span>
              </span>
            </li>
          ))}
        </ul>
        <p className="aii-bars-key" aria-hidden="true">Dashed line: ground baseline, 34</p>
        <figcaption className="aii-caption">
          Lifecycle carbon intensity, gCO2e per kWh, five-year missions, as reported by each study under its own assumptions. Both studies use a low-carbon ground grid of about 34 gCO2e per kWh; against a more carbon-intensive grid the comparison could change. <Cite ids={["saarland", "indiana", "researchsquare"]} />
        </figcaption>
      </figure>

      <div className="aii-impact">
        <div className="aii-impact-legend" aria-hidden="true">
          <span><i className="aii-sw aii-sw-q" /> Quantified in the studies read</span>
          <span><i className="aii-sw aii-sw-u" /> Not yet measured</span>
        </div>
        <table className="aii-impact-table">
          <caption className="aii-visually-hidden">Environmental impacts on the ground and in orbit, and whether each is quantified</caption>
          <thead>
            <tr>
              <th scope="col">Impact</th>
              <th scope="col">Ground</th>
              <th scope="col">Orbit</th>
              <th scope="col">Evidence</th>
            </tr>
          </thead>
          <tbody>
            {IMPACT_ROWS.map((r) => (
              <tr key={r.impact} className={r.quantified ? "is-q" : "is-u"}>
                <th scope="row">{r.impact}</th>
                <td data-label="Ground">{r.ground}</td>
                <td data-label="Orbit">
                  {r.orbit}
                  {!r.quantified && <span className="aii-unmeasured">Not yet measured</span>}
                </td>
                <td data-label="Evidence">
                  <Cite ids={r.sources} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/* ── 10 · About ─────────────────────────────────────────────────────── */

export function AboutResearch() {
  return (
    <div className="aii-about">
      <div className="aii-about-photo">
        <img
          src="/IIA-04-15-2025 - Profilepic.JPG"
          alt="Portrait of Pricilla Ricapa"
          loading="lazy"
          decoding="async"
          width={640}
          height={800}
        />
      </div>
      <div className="aii-about-copy">
        <p className="aii-eyebrow">Founder and researcher</p>
        <h2 id="aii-about-title">Pricilla Ricapa</h2>
        <p className="aii-about-lead">
          I approach AI infrastructure through the lens of economics, finance and business strategy, informed by experience in photonics and enterprise AI transformation.
        </p>
        <p>
          My interest lies in understanding not only what emerging technologies can do, but the economic systems, infrastructure and capital allocation decisions required to make them viable.
        </p>
        <p>
          This initiative is built to combine independent research with technical review from people working closer to the engineering. That review has not started yet, which is why some findings on this page are marked preliminary.
        </p>
        <p className="aii-about-note">
          I am an economist and strategic researcher, not an aerospace or optical engineer. There is no research team, company or prototype behind this page.
        </p>
        <a className="aii-btn aii-btn-outline" href="/about">
          More about me
        </a>
      </div>
    </div>
  );
}
