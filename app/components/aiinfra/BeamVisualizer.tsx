import { useId, useMemo, useState } from "react";
import {
  ASSUMPTIONS,
  WAIST_NOTE,
  distanceToSlider,
  formatDistance,
  formatLength,
  formatShare,
  linkBudget,
  sliderToDistance,
} from "~/data/aiinfra/linkBudget";
import { VIZ_CAPTION } from "~/data/aiinfra/content";
import { Cite, EvidenceLabel, PreliminaryTag } from "./primitives";

const PRESETS = [
  { id: "a", label: "Scenario A", sub: "1 km, neighbors", d: 1000 },
  { id: "b", label: "Scenario B", sub: "2,000 km, constellation scale", d: 2_000_000 },
];

/** Interactive range comparison: how a laser beam spreads with distance. */
export function BeamVisualizer() {
  const [distance, setDistance] = useState(1000);
  const slider = distanceToSlider(distance);
  const r = useMemo(() => linkBudget(distance), [distance]);
  const sliderId = useId();

  // Side view: envelope height grows with the log of beam size over aperture.
  const ratio = Math.max(1, r.beamDiameter / ASSUMPTIONS.aperture);
  const apertureH = 26;
  const spread = Math.min(1, Math.log10(ratio) / Math.log10(1200));
  const envH = apertureH + spread * 250;
  const x0 = 112;
  const x1 = 842;
  const cy = 170;

  // Footprint panel, to scale: the larger of beam and aperture gets radius R.
  const R = 112;
  const beamR = r.beamDiameter >= ASSUMPTIONS.aperture ? R : (R * r.beamDiameter) / ASSUMPTIONS.aperture;
  const apR = r.beamDiameter >= ASSUMPTIONS.aperture ? Math.max(0.9, (R * ASSUMPTIONS.aperture) / r.beamDiameter) : R;

  const presetActive = (d: number) => Math.abs(d - distance) / d < 0.01;

  return (
    <figure className="aii-beam" aria-labelledby="aii-beam-title">
      <div className="aii-beam-head">
        <h3 id="aii-beam-title">Beam spread between two satellites</h3>
        <PreliminaryTag />
      </div>

      <div className="aii-beam-controls" role="group" aria-label="Choose a distance">
        {PRESETS.map((p) => (
          <button
            key={p.id}
            type="button"
            className="aii-chip-btn"
            aria-pressed={presetActive(p.d)}
            onClick={() => setDistance(p.d)}
          >
            <span className="aii-chip-btn-main">{p.label}</span>
            <span className="aii-chip-btn-sub">{p.sub}</span>
          </button>
        ))}
        <div className="aii-range">
          <label htmlFor={sliderId}>Distance between satellites</label>
          <input
            id={sliderId}
            type="range"
            min={0}
            max={1000}
            step={1}
            value={slider}
            onChange={(e) => setDistance(sliderToDistance(Number(e.target.value)))}
            aria-valuetext={formatDistance(distance)}
          />
          <div className="aii-range-scale" aria-hidden="true">
            <span>100 m</span>
            <span>10 km</span>
            <span>1,000 km</span>
            <span>4,000 km</span>
          </div>
        </div>
      </div>

      <div className="aii-beam-stage">
        <svg viewBox="0 0 960 340" className="aii-beam-side" role="img" aria-label={`Side view. At ${formatDistance(distance)} the beam is about ${formatLength(r.beamDiameter)} wide at the receiver, against a 10 cm receiving aperture.`}>
          <defs>
            <linearGradient id="aii-beam-g" x1="0" x2="1" y1="0" y2="0">
              <stop offset="0" stopColor="#e2c3af" stopOpacity="0.55" />
              <stop offset="1" stopColor="#c68f71" stopOpacity={0.12 + 0.3 * (1 - spread)} />
            </linearGradient>
            <pattern id="aii-grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M40 0H0V40" fill="none" stroke="rgba(226,195,175,.06)" />
            </pattern>
          </defs>
          <rect width="960" height="340" fill="url(#aii-grid)" />
          <polygon
            className="aii-beam-env"
            points={`${x0},${cy - apertureH / 2} ${x1},${cy - envH / 2} ${x1},${cy + envH / 2} ${x0},${cy + apertureH / 2}`}
            fill="url(#aii-beam-g)"
            stroke="rgba(226,195,175,.55)"
            strokeDasharray="4 4"
          />
          <line x1={x0} y1={cy} x2={x1} y2={cy} stroke="rgba(255,242,228,.35)" strokeDasharray="2 6" />
          <circle className="aii-beam-signal" cx={x0} cy={cy} r={3} fill="#fff2e4" style={{ ["--len" as string]: `${x1 - x0}px` }} />

          {/* transmitter */}
          <g transform={`translate(${x0 - 40} ${cy})`}>
            <rect x={-12} y={-18} width={34} height={36} fill="#efe3d6" />
            <rect x={22} y={-apertureH / 2} width={18} height={apertureH} fill="#2b211d" stroke="#e2c3af" />
          </g>
          {/* receiver */}
          <g transform={`translate(${x1} ${cy})`}>
            <rect x={0} y={-apertureH / 2} width={18} height={apertureH} fill="#2b211d" stroke="#e2c3af" />
            <rect x={18} y={-18} width={34} height={36} fill="#efe3d6" />
          </g>
          <text x={22} y={cy + 64} className="aii-svg-label" textAnchor="start">TRANSMITTER</text>
          <text x={938} y={cy + 64} className="aii-svg-label" textAnchor="end">RECEIVER</text>
          <text x={(x0 + x1) / 2} y={36} className="aii-svg-label aii-svg-label-strong" textAnchor="middle">
            {formatDistance(distance)} · {r.regime.toUpperCase()}
          </text>
          <text x={(x0 + x1) / 2} y={318} className="aii-svg-note" textAnchor="middle">
            Beam envelope drawn as a symbol. A laser beam is not visible in vacuum. Path length not to scale.
          </text>
        </svg>

        <svg viewBox="0 0 300 300" className="aii-beam-foot" role="img" aria-label={`Footprint at the receiver, to scale: beam about ${formatLength(r.beamDiameter)} across, aperture 10 cm.`}>
          <rect width="300" height="300" fill="rgba(255,255,255,.02)" />
          <circle cx="150" cy="140" r={beamR} fill="rgba(198,143,113,.22)" stroke="#e2c3af" strokeDasharray="4 3" />
          <circle cx="150" cy="140" r={apR} fill="#fff2e4" stroke="#fff2e4" />
          <text x="150" y="276" className="aii-svg-label" textAnchor="middle">FOOTPRINT AT RECEIVER · TO SCALE</text>
          <text x="150" y="292" className="aii-svg-note" textAnchor="middle">
            Beam {formatLength(r.beamDiameter)} · aperture 10 cm
          </text>
        </svg>
      </div>

      <dl className="aii-beam-readout" aria-live="polite">
        <div>
          <dt>Distance</dt>
          <dd>{formatDistance(distance)}</dd>
        </div>
        <div>
          <dt>Beam diameter at receiver</dt>
          <dd>{formatLength(r.beamDiameter)}</dd>
        </div>
        <div>
          <dt>Light collected</dt>
          <dd>{formatShare(r.totalShare)}</dd>
        </div>
        <div>
          <dt>Geometric loss</dt>
          <dd>{r.lossDb.toFixed(1)} dB</dd>
        </div>
      </dl>

      <details className="aii-method">
        <summary>Inputs, formulas and sources</summary>
        <div className="aii-method-grid">
          <div>
            <h4>Inputs</h4>
            <ul>
              <li>Wavelength λ = 1550 nm (telecom C-band)</li>
              <li>Aperture D = 10 cm at both ends</li>
              <li>Beam waist radius w₀ = 4.5 cm (assumption)</li>
              <li>Beam perfectly centered on the receiver</li>
            </ul>
            <p>{WAIST_NOTE}</p>
          </div>
          <div>
            <h4>Formulas (Gaussian beam)</h4>
            <ul className="aii-mono">
              <li>Rayleigh range z_R = π·w₀² / λ ≈ {(r.rayleighRange / 1000).toFixed(1)} km</li>
              <li>Beam radius w(L) = w₀·√(1 + (L / z_R)²)</li>
              <li>Collected share η = (1 − e^(−2a²/w₀²)) · (1 − e^(−2a²/w(L)²)), a = D/2</li>
              <li>Loss = −10·log₁₀ η</li>
            </ul>
            <p>
              Cross-check: the far-field approximation (π·D² / 4λL)² gives {r.farFieldDb.toFixed(1)} dB at this distance; it does not apply inside the near field.
            </p>
          </div>
          <div>
            <h4>What this leaves out</h4>
            <p>
              Pointing error, optics and coupling losses, detector sensitivity and clipping diffraction. It shows geometry only and says nothing about how a link is found or held.
            </p>
            <p>
              <EvidenceLabel code="VF" /> Standard beam optics, checked by independent calculation. <PreliminaryTag /> Not yet reviewed by an optical engineer.
            </p>
            <p>
              <Cite ids={["google-suncatcher-paper"]} label="Related source" /> Google reports a near-field limit of about 5 km for 10 cm optics and a 1.6 Tbps bench link.
            </p>
          </div>
        </div>
      </details>
      <figcaption className="aii-caption">{VIZ_CAPTION}</figcaption>
    </figure>
  );
}
