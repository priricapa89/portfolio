import { Panel, Tag } from "~/capital/components/Blocks";
import { ALL_INSTRUMENTS } from "~/capital/data/instruments";
import { FEATURES } from "~/capital/lib/access";

export function meta() {
  return [{ title: "Methodology | Pricapa Capital" }, { name: "robots", content: "noindex, nofollow" }];
}

const CLASSES: [string, string][] = [
  ["Verified fact", "Checkable against a primary record."],
  ["Source observation", "What a named source reports. A company claim stays a company claim."],
  ["Estimate", "A figure we calculate with uncertainty."],
  ["Model assumption", "An input we choose and state."],
  ["Interpretation", "Our reading of the evidence."],
  ["Hypothesis", "A proposition still being tested."],
];

export default function About() {
  const sources = Array.from(new Set(ALL_INSTRUMENTS.map((i) => i.source)));
  return (
    <>
      <div className="pcx-mast">
        <h1>About and methodology</h1>
        <p>Pricapa Capital is an independent research project founded by Pricilla Ricapa, an economist and AI strategist.</p>
      </div>
      <div className="pcx-grid">
        <Panel title="Research standards" wide="two">
          <ul className="pcx-list">
            {CLASSES.map(([name, def]) => (
              <li key={name}>{name}<small>{def}</small></li>
            ))}
          </ul>
          <p className="pcx-note">
            Figures must trace to a source. Missing data is shown as missing. Published assumptions are revised by adding a version, never by overwriting. No AI-generated research is published without human review.
          </p>
        </Panel>
        <Panel title="Data sources">
          <ul className="pcx-list">
            {sources.map((s) => <li key={s}>{s}</li>)}
          </ul>
        </Panel>
        <Panel title="Institutional features" meta="Not yet available" wide="two">
          <ul className="pcx-slots">
            {Object.entries(FEATURES).filter(([, f]) => f.tier === "institutional").map(([k]) => (
              <li key={k}>
                <span>{k.replace(/([A-Z])/g, " $1").toLowerCase()}</span>
                <Tag>Planned</Tag>
              </li>
            ))}
          </ul>
        </Panel>
        <Panel title="Inquiries">
          <p className="pcx-note">Institutional and research inquiries go through the pricapa.com contact section.</p>
          <a href="/#contact" className="pcx-btn">Contact</a>
        </Panel>
      </div>
    </>
  );
}
