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

export { OrbitalSunlight } from "./OrbitalSunlight";
export { SpacecraftExplorer } from "./SpacecraftExplorer";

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
