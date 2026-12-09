import { useEffect, useRef, useState } from "react";
import type { Evidence } from "~/data/aiinfra/claims";
import { CONCEPT_CAPTION } from "~/data/aiinfra/content";
import { useLazyScene } from "./three/useLazyScene";
import type { PartId, SpacecraftController } from "./three/spacecraftScene";
import { Cite, EvidenceLabel } from "./primitives";

interface Part {
  id: PartId;
  n: string;
  name: string;
  does: string;
  shown: { text: string; evidence: Evidence; sources: string[] }[];
  open: string;
}

/**
 * Explanations draw only on the dossier's sources. No dimensions, power
 * levels or part counts are given for the model, because none are published
 * for an orbital compute satellite of this kind.
 */
const PARTS: Part[] = [
  {
    id: "compute",
    n: "01",
    name: "Compute module",
    does: "Holds the accelerators, memory and networking that run the AI workload, inside a shielded, insulated section of the spacecraft.",
    shown: [
      {
        text: "Single accelerators have run AI models in orbit: one NVIDIA H100 on Starcloud-1, and four Google TPUs powered one at a time on Google's prototype.",
        evidence: "CC",
        sources: ["pulse2-starcloud", "techcrunch-suncatcher"],
      },
      {
        text: "In proton-beam ground tests, Google's TPU showed no hard failure up to 15 krad(Si), about 20 times its expected five-year dose.",
        evidence: "CC",
        sources: ["google-suncatcher-paper"],
      },
    ],
    open: "Years of operation without repair, and how much spare hardware that requires.",
  },
  {
    id: "arrays",
    n: "02",
    name: "Deployable solar arrays",
    does: "Fold for launch, unfold in orbit and turn sunlight into electricity. In a dawn-dusk orbit they face the Sun for most of the year.",
    shown: [
      {
        text: "Google estimates up to about 8 times the yearly energy of a mid-latitude ground panel in this orbit.",
        evidence: "CC",
        sources: ["google-suncatcher-paper"],
      },
      {
        text: "Arrays large enough for a data center are bigger than any assembled in space so far.",
        evidence: "IA",
        sources: ["gao"],
      },
    ],
    open: "Deploying and holding arrays of that size, and sizing them for the eclipse season shown above.",
  },
  {
    id: "radiators",
    n: "03",
    name: "Thermal radiators",
    does: "Nearly all the electricity the chips use becomes heat, and in vacuum the only way out is infrared radiation. Radiators sit edge-on to the Sun so they do not absorb sunlight.",
    shown: [
      {
        text: "An ideal two-sided plate at 20 °C rejects about 633 W per square metre, net, in Starcloud's model.",
        evidence: "CC",
        sources: ["starcloud-whitepaper"],
      },
      {
        text: "GAO calls heat rejection a major engineering challenge, unproven at scale. BCG's cost model implies about 250 W per square metre.",
        evidence: "IA",
        sources: ["gao", "bcg"],
      },
    ],
    open: "What a buildable radiator actually achieves. Published estimates differ by about 2.5 times.",
  },
  {
    id: "optical",
    n: "04",
    name: "Optical terminals",
    does: "Laser terminals on gimbals link the satellite to its neighbors and to relay networks. Each one must find, hold and recover its link on its own.",
    shown: [
      {
        text: "A free-space optical bench link carried 1.6 Tbps in total (800 Gbps each way).",
        evidence: "CC",
        sources: ["google-suncatcher-paper"],
      },
      {
        text: "A CubeSat with commercial transceivers sent 200 Gbps to a ground station.",
        evidence: "VF",
        sources: ["tbird"],
      },
    ],
    open: "A terabit-class link between free-flying compute satellites has not been demonstrated. Google plans a two-satellite test in 2027.",
  },
  {
    id: "structure",
    n: "05",
    name: "Structural connections",
    does: "Booms, hinges, struts and the launch adapter ring that deploy the arrays and radiators and keep the terminals steady relative to the body.",
    shown: [],
    open: "No operator has published the structure of an orbital compute satellite. How large flexible wings affect laser pointing is an open engineering question.",
  },
];

export function SpacecraftExplorer() {
  const [selected, setSelected] = useState<PartId>("compute");
  // The model only glows once a visitor picks a part, so the first view shows true colours.
  const [touched, setTouched] = useState(false);
  const pick = (id: PartId) => {
    setSelected(id);
    setTouched(true);
  };
  const [playing, setPlaying] = useState(true);
  const pins = useRef<Record<PartId, HTMLElement | null>>({ compute: null, arrays: null, radiators: null, optical: null, structure: null });

  const { wrapRef, canvasRef, handle, status } = useLazyScene<SpacecraftController>(async (canvas) => {
    const { mountSpacecraftScene } = await import("./three/spacecraftScene");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) setPlaying(false);
    return mountSpacecraftScene(canvas, pins.current, pick, { playing: !reduced });
  });

  useEffect(() => {
    handle.current?.select(touched ? selected : null);
  }, [selected, touched, status, handle]);
  useEffect(() => {
    handle.current?.setPlaying(playing);
  }, [playing, status, handle]);

  const part = PARTS.find((p) => p.id === selected)!;

  return (
    <figure className="aii-viz aii-viz-craft" aria-labelledby="aii-craft-title">
      <div className="aii-viz-title aii-viz-head">
        <p className="aii-eyebrow aii-eyebrow-dark">Architecture · Conceptual</p>
        <h3 id="aii-craft-title">Orbital compute architecture</h3>
        <p className="aii-viz-sub">The parts a solar-powered compute satellite would need. Select a part to see what has been demonstrated and what has not.</p>
        <div className="aii-viz-tags">
          <span className="aii-tag-concept">Conceptual model · not a built design</span>
        </div>
      </div>
      <div className="aii-viz-stage" ref={wrapRef}>
        <canvas ref={canvasRef} className={`aii-viz-canvas${status === "ready" ? " is-ready" : ""}`} aria-hidden="true" />
        <div className="aii-viz-poster aii-viz-poster-craft" aria-hidden="true" />
        <div className="aii-viz-overlay">
          {status === "unsupported" && <p className="aii-viz-msg">3D view needs WebGL. The part list still works.</p>}
          {status === "error" && <p className="aii-viz-msg">The 3D view could not load. The part list still works.</p>}
          {status === "loading" && <p className="aii-viz-msg">Loading 3D model…</p>}
        </div>
        {status === "ready" &&
          PARTS.map((p) => (
            <button
              key={p.id}
              type="button"
              ref={(el) => {
                pins.current[p.id] = el;
              }}
              className={`aii-pin${selected === p.id ? " is-active" : ""}`}
              onClick={() => pick(p.id)}
              aria-label={`${p.n} ${p.name}: show details`}
              tabIndex={-1}
            >
              <span className="aii-pin-dot">{p.n}</span>{" "}
              <span className="aii-pin-label">{p.name}</span>
            </button>
          ))}
        <p className="aii-viz-hint" aria-hidden="true">Drag to rotate · click a part</p>
        <button type="button" className="aii-mini-btn aii-viz-pause" onClick={() => setPlaying((v) => !v)} aria-pressed={!playing}>
          {playing ? "Pause motion" : "Play motion"}
        </button>
      </div>

      <div className="aii-viz-panel aii-craft-panel">
        <div className="aii-part-list" role="tablist" aria-label="Spacecraft parts">
          {PARTS.map((p) => (
            <button
              key={p.id}
              type="button"
              role="tab"
              id={`aii-part-tab-${p.id}`}
              aria-selected={selected === p.id}
              aria-controls="aii-part-detail"
              className="aii-part-tab"
              onClick={() => pick(p.id)}
            >
              <span>{p.n}</span>
              {p.name}
            </button>
          ))}
        </div>
        <div id="aii-part-detail" className="aii-part-detail" role="tabpanel" aria-labelledby={`aii-part-tab-${part.id}`} aria-live="polite">
          <h4>{part.name}</h4>
          <p className="aii-part-does">{part.does}</p>
          <div className="aii-part-cols">
            <div>
              <p className="aii-part-h">What has been shown</p>
              {part.shown.length === 0 ? (
                <p className="aii-part-none">Nothing specific to orbital compute in the sources read.</p>
              ) : (
                <ul>
                  {part.shown.map((s) => (
                    <li key={s.text}>
                      <EvidenceLabel code={s.evidence} compact /> {s.text} <Cite ids={s.sources} />
                    </li>
                  ))}
                </ul>
              )}
            </div>
            <div>
              <p className="aii-part-h">Still open</p>
              <p className="aii-part-open">
                <span className="aii-tag-open">Unresolved</span> {part.open}
              </p>
            </div>
          </div>
        </div>
        <p className="aii-caption">{CONCEPT_CAPTION} Generic parts and proportions; no dimensions or power levels are implied. Earth imagery: NASA, public domain.</p>
      </div>
    </figure>
  );
}
