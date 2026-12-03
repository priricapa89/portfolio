import { useState } from "react";
import {
  CONCEPT_CAPTION,
  COST_VIEWS,
  ECON_SCENARIOS,
  ECON_VARIABLES,
  GROUND_CONSTRAINTS,
  IMPACT_ROWS,
  INTENSITY,
  LAYERS,
  ORBITAL_FACTORS,
  RESEARCH_QUESTIONS,
  SCOPE_LIMITS,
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
      <Reveal className="aii-econ-views aii-econ-views-wide">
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

      <Reveal className="aii-time">
        <p className="aii-eyebrow">The differentiated question</p>
        <p className="aii-time-q">What is the value of time to first usable megawatt?</p>
        <p className="aii-time-text">
          Ground compute is cheaper per megawatt and can wait years for a grid connection. Orbital compute is more expensive per megawatt and is not limited by interconnection queues, if launch cadence holds. The cost studies above compare cost per megawatt. This research asks what the wait itself is worth. <EvidenceLabel code="H" />
        </p>
        <div className="aii-model-card" role="note" aria-label="Economic model status">
          <div className="aii-model-head">
            <span className="aii-model-title">Grid-wait-adjusted economic model</span>
            <span className="aii-tl-status aii-tl-status-planned">Unpublished until reviewed</span>
          </div>
          <p>
            The detailed model, its assumptions and sensitivity analyses stay unpublished until outside reviewers have checked them. What is public: the question, the variables below with sourced reference points, and the scenarios the model compares.
          </p>
          <p className="aii-model-scen-k">Scenarios compared</p>
          <ul>
            {ECON_SCENARIOS.map((sc) => (
              <li key={sc.name}>
                <strong>{sc.name}.</strong> {sc.note}
              </li>
            ))}
          </ul>
        </div>
      </Reveal>

      <Reveal className="aii-econ-vars">
        <div className="aii-econ-vars-head">
          <h3>The variables</h3>
          <p>
            What the comparison has to account for, with public reference points. These are inputs, not results: nothing here shows that orbital computing is cheaper, and the published assessments above find it is not today.
          </p>
        </div>
        <ol className="aii-vars">
          {ECON_VARIABLES.map((v, i) => (
            <li key={v.name}>
              <span className="aii-vars-n">{String(i + 1).padStart(2, "0")}</span>
              <div className="aii-vars-name">
                <h4>{v.name}</h4>
                <p>{v.why}</p>
              </div>
              <div className="aii-vars-ref">
                <p className="aii-vars-k">Public reference point</p>
                <p>{v.reference}</p>
                {v.sources.length > 0 && <Cite ids={v.sources} />}
              </div>
            </li>
          ))}
        </ol>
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
    <>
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
          <p className="aii-eyebrow">Founder &amp; Research Lead</p>
          <h2 id="aii-about-title">Pricilla Ricapa</h2>
          <p className="aii-about-lead">
            Pricilla Ricapa is an economist and technology strategist working at the intersection of AI infrastructure, photonics, energy economics and emerging computing architectures.
          </p>
          <p>Her experience spans enterprise AI transformation, photonics, multinational finance and strategic development.</p>
          <p>
            This independent research initiative examines the technical, economic and environmental conditions that could shape the next generation of AI infrastructure, including computing beyond Earth.
          </p>
          <p>
            The research combines published engineering findings, first-principles analysis and economic modeling, with interdisciplinary technical validation as a core part of its development.
          </p>
          <a className="aii-btn aii-btn-outline" href="/about">
            More about Pricilla
          </a>
        </div>
      </div>

      <div className="aii-scope" id="scope" aria-labelledby="aii-scope-title">
        <h3 id="aii-scope-title">Research scope &amp; limitations</h3>
        <ul className="aii-limits">
          {SCOPE_LIMITS.map((l) => (
            <li key={l}>{l}</li>
          ))}
        </ul>
        <p className="aii-scope-link">
          <a href="#validation">See the validation roadmap</a>
        </p>
      </div>
    </>
  );
}
