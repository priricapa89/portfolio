import { useEffect, useId, useMemo, useState } from "react";
import { dayLabel, sunlight } from "~/data/aiinfra/orbit";
import { useLazyScene } from "./three/useLazyScene";
import type { SunlightController } from "./three/sunlightScene";
import { Cite, EvidenceLabel, PreliminaryTag } from "./primitives";

const PRESETS = [
  { label: "March equinox", day: 80 },
  { label: "June solstice", day: 172 },
  { label: "September equinox", day: 266 },
  { label: "December solstice", day: 355 },
];

/**
 * Orbital sunlight: a 3D Earth lit by the Sun, a dawn-dusk orbit and Earth's
 * shadow, with the eclipse numbers computed from the same parameters.
 */
export function OrbitalSunlight() {
  const [altitude, setAltitude] = useState(650);
  const [day, setDay] = useState(172);
  const [playing, setPlaying] = useState(true);
  const [shadow, setShadow] = useState(false);
  const ids = { alt: useId(), day: useId() };
  const r = useMemo(() => sunlight(altitude, day), [altitude, day]);

  const { wrapRef, canvasRef, handle, status } = useLazyScene<SunlightController>(async (canvas) => {
    const { mountSunlightScene } = await import("./three/sunlightScene");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) setPlaying(false);
    return mountSunlightScene(canvas, setShadow, { playing: !reduced });
  });

  useEffect(() => {
    handle.current?.setParams(altitude, day);
  }, [altitude, day, status, handle]);
  useEffect(() => {
    handle.current?.setPlaying(playing);
  }, [playing, status, handle]);

  const season = r.season ? `${dayLabel(r.season[0])} to ${dayLabel(r.season[1])}` : "None";

  return (
    <figure className="aii-viz aii-viz-sun" aria-labelledby="aii-sun-title">
      <div className="aii-viz-title aii-viz-head">
        <p className="aii-eyebrow aii-eyebrow-dark">Energy · Orbital sunlight</p>
        <h3 id="aii-sun-title">Orbital sunlight</h3>
        <p className="aii-viz-sub">How much of each orbit a dawn-dusk satellite spends in sunlight, through the year.</p>
        <div className="aii-viz-tags">
          <span className="aii-tag-concept">Calculated, not observed</span>
          <PreliminaryTag />
        </div>
      </div>
      <div className="aii-viz-stage" ref={wrapRef}>
        <canvas ref={canvasRef} className={`aii-viz-canvas${status === "ready" ? " is-ready" : ""}`} aria-hidden="true" />
        <div className="aii-viz-poster aii-viz-poster-sun" aria-hidden="true" />
        <div className="aii-viz-overlay">
          <p className={`aii-viz-live${shadow ? " is-shadow" : ""}`} aria-live="polite">
            <span className="aii-viz-live-dot" aria-hidden="true" />
            Satellite now: {shadow ? "in Earth's shadow" : "in sunlight"}
          </p>
          <ul className="aii-viz-key" aria-hidden="true">
            <li><i className="k-lit" /> Orbit in sunlight</li>
            <li><i className="k-dark" /> Orbit in Earth's shadow</li>
            <li><i className="k-shadow" /> Earth's shadow</li>
          </ul>
          {status === "unsupported" && <p className="aii-viz-msg">3D view needs WebGL. The numbers below still apply.</p>}
          {status === "error" && <p className="aii-viz-msg">The 3D view could not load. The numbers below still apply.</p>}
          {status === "loading" && <p className="aii-viz-msg">Loading 3D view…</p>}
        </div>
        <p className="aii-viz-hint" aria-hidden="true">Drag to rotate · Earth and orbit to scale · satellite enlarged</p>
      </div>

      <div className="aii-viz-panel">
        <div className="aii-viz-controls">
          <div className="aii-range aii-range-light">
            <label htmlFor={ids.day}>
              Date <strong>{dayLabel(day)}</strong>
            </label>
            <input id={ids.day} type="range" min={1} max={365} value={day} onChange={(e) => setDay(Number(e.target.value))} aria-valuetext={dayLabel(day)} />
            <div className="aii-preset-row" role="group" aria-label="Jump to a date">
              {PRESETS.map((p) => (
                <button key={p.day} type="button" className="aii-mini-btn" aria-pressed={day === p.day} onClick={() => setDay(p.day)}>
                  {p.label}
                </button>
              ))}
            </div>
          </div>
          <div className="aii-range aii-range-light">
            <label htmlFor={ids.alt}>
              Altitude <strong>{altitude} km</strong>
            </label>
            <input id={ids.alt} type="range" min={500} max={1200} step={10} value={altitude} onChange={(e) => setAltitude(Number(e.target.value))} aria-valuetext={`${altitude} kilometres`} />
            <button type="button" className="aii-mini-btn aii-play" onClick={() => setPlaying((p) => !p)} aria-pressed={!playing}>
              {playing ? "Pause motion" : "Play motion"}
            </button>
          </div>
        </div>

        <dl className="aii-viz-readout" aria-live="polite">
          <div>
            <dt>Shadow per orbit, this date</dt>
            <dd>
              {r.eclipseMinutes > 0 ? `${r.eclipseMinutes.toFixed(1)} min` : "None"}
              <small>{(r.eclipseFraction * 100).toFixed(1)}% of a {r.period.toFixed(1)}-minute orbit</small>
            </dd>
          </div>
          <div>
            <dt>Eclipse season</dt>
            <dd>
              {season}
              <small>Longest shadow {r.maxEclipseMinutes.toFixed(1)} min per orbit</small>
            </dd>
          </div>
          <div>
            <dt>Time in shadow, whole year</dt>
            <dd>
              {(r.annualShadow * 100).toFixed(1)}%
              <small>{(100 - r.annualShadow * 100).toFixed(1)}% of the year in sunlight</small>
            </dd>
          </div>
          <div>
            <dt>Sun angle to orbit plane</dt>
            <dd>
              {r.beta.toFixed(1)}°
              <small>Shadow starts below {r.criticalBeta.toFixed(1)}°</small>
            </dd>
          </div>
        </dl>

        <p className="aii-viz-takeaway">
          A dawn-dusk orbit is not in permanent sunlight. At 650 km it crosses Earth's shadow for about three months a year, up to about 20 minutes per orbit, which is about 4% of the year. Power and thermal systems have to be sized for that season, not for the average.
        </p>

        <details className="aii-method aii-method-light">
          <summary>Assumptions, formulas and sources</summary>
          <div className="aii-method-grid">
            <div>
              <h4>Assumptions</h4>
              <ul>
                <li>Circular sun-synchronous orbit, inclination {r.inclination.toFixed(2)}° from Earth's oblateness (J2)</li>
                <li>Ascending node at 18:00 local time, held fixed. With the node at 06:00 the eclipse season moves to the December side of the year.</li>
                <li>Earth's shadow as a cylinder: no penumbra, no atmospheric refraction</li>
                <li>Solar declination δ ≈ 23.44°·sin(2π(d − 80)/365)</li>
              </ul>
            </div>
            <div>
              <h4>Formulas</h4>
              <ul className="aii-mono">
                <li>β = asin(sin(i + δ))</li>
                <li>Shadow if |β| &lt; β* = asin(R / (R + h))</li>
                <li>Eclipse share = acos(√(h² + 2Rh) / ((R + h)·cos β)) / π</li>
                <li>Period T = 2π·√((R + h)³ / μ)</li>
              </ul>
            </div>
            <div>
              <h4>Evidence</h4>
              <p>
                <EvidenceLabel code="VF" /> Standard orbital geometry, checked by an independent calculation. <PreliminaryTag /> Not yet reviewed by an orbital-mechanics specialist.
              </p>
              <p>
                <Cite ids={["google-suncatcher-paper", "researchsquare"]} label="Related source" /> Google proposes a dawn-dusk orbit for near-constant sunlight; the preprint notes such orbits are not entirely free of eclipse.
              </p>
              <p>Earth imagery: NASA Blue Marble and Black Marble, public domain.</p>
            </div>
          </div>
        </details>
      </div>
      <figcaption className="aii-visually-hidden">
        Interactive 3D view of Earth, the Sun and a dawn-dusk orbit. On {dayLabel(day)} at {altitude} km the satellite spends {r.eclipseMinutes.toFixed(1)} minutes per orbit in Earth's shadow.
      </figcaption>
    </figure>
  );
}
