import { data, useLoaderData } from "react-router";
import { Panel, Tag } from "~/capital/components/Blocks";
import { CLAIM_LABEL, getThesis, type Statement } from "~/capital/data/theses.server";
import { formatDate } from "~/capital/lib/format";

export function loader({ params }: { params: { id?: string } }) {
  const thesis = getThesis(params.id ?? "");
  if (!thesis) throw data("Not found", { status: 404 });
  return { thesis, claimLabels: CLAIM_LABEL };
}

export function meta({ params }: { params: { id?: string } }) {
  return [{ title: `${params.id?.toUpperCase()} | Pricapa Capital` }, { name: "robots", content: "noindex, nofollow" }];
}

export default function ThesisPage() {
  const { thesis, claimLabels } = useLoaderData<typeof loader>();
  const current = thesis.revisions[thesis.revisions.length - 1];

  const list = (items: Statement[], empty = "Not yet published.") =>
    items.length ? (
      <ul className="pcx-list">
        {items.map((s) => (
          <li key={s.text}>
            {s.text}
            <small>
              {claimLabels[s.claim]} · {s.sources.length ? s.sources.join(", ") : "no source attached"}
              {s.reviewed ? "" : " · UNREVIEWED DRAFT"}
            </small>
          </li>
        ))}
      </ul>
    ) : (
      <p className="pcx-empty">{empty}</p>
    );

  return (
    <>
      <div className="pcx-mast">
        <p className="pcx-meta">{thesis.id}</p>
        <h1>{thesis.title}</h1>
        <p>{thesis.subtitle}</p>
        <p><Tag tone="gold">{thesis.status === "draft" ? "Draft" : thesis.status}</Tag> <Tag>Final assessment: none</Tag></p>
      </div>
      {thesis.draftsVisible && <p className="pcx-banner">Showing unreviewed drafts (development only).</p>}
      <div className="pcx-grid">
        <Panel title="Original hypothesis" wide="two">
          {current.hypothesis.text ? list([current.hypothesis]) : <p className="pcx-empty">Drafted, awaiting review.</p>}
        </Panel>
        <Panel title="Revision history">
          <ul className="pcx-list">
            {thesis.revisions.map((r) => (
              <li key={r.revision}>Revision {r.revision}<small>{formatDate(r.date)} · {r.changeNote}</small></li>
            ))}
          </ul>
        </Panel>
        <Panel title="Workstreams" meta="What will be investigated" wide="full">
          <ol className="pcx-slots">
            {thesis.workstreams.map((w) => (
              <li key={w}><span>{w}</span><small>Not started</small></li>
            ))}
          </ol>
        </Panel>
        {current.scenarios.map((s) => (
          <Panel key={s.kind} title={`${s.kind[0].toUpperCase()}${s.kind.slice(1)} case`}>
            <h3>Assumptions</h3>{list(s.assumptions)}
            <h3>Supporting evidence</h3>{list(s.evidence, "None attached.")}
            <h3>Indicators to measure</h3>{list(s.indicators)}
            <h3>What would invalidate it</h3>{list(s.invalidation)}
          </Panel>
        ))}
        <Panel title="Supporting evidence">{list(current.supporting, "None attached.")}</Panel>
        <Panel title="Contradicting evidence">{list(current.contradicting, "None attached.")}</Panel>
        <Panel title="Catalysts">{list(current.catalysts)}</Panel>
        <Panel title="A note on method" wide="full">
          <p className="pcx-note">
            A technology can work and still be a poor investment at the price paid. Technical progress, business returns and valuation are assessed separately, and whether a thesis was right is recorded apart from whether any trade made money.
          </p>
        </Panel>
      </div>
    </>
  );
}
