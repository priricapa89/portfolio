import { Link, useLoaderData } from "react-router";
import { Panel, Tag } from "~/capital/components/Blocks";
import { DESKS } from "~/capital/data/desks";
import { listPublications } from "~/capital/data/publications.server";
import { listTheses } from "~/capital/data/theses.server";
import { formatDate } from "~/capital/lib/format";

export function loader() {
  return { theses: listTheses(), publications: listPublications() };
}

export function meta() {
  return [{ title: "Research and theses | Pricapa Capital" }, { name: "robots", content: "noindex, nofollow" }];
}

export default function Research() {
  const { theses, publications } = useLoaderData<typeof loader>();
  return (
    <>
      <div className="pcx-mast">
        <h1>Research and theses</h1>
        <p>Each thesis keeps its original wording and every revision.</p>
      </div>
      <div className="pcx-grid">
        <Panel title="Thesis register" wide="two">
          <ul className="pcx-list">
            {theses.map((t) => (
              <li key={t.id}>
                <Link to={`/capital/research/${t.id}`}>{t.id}: {t.title}</Link>
                <small>{t.subtitle} · Opened {formatDate(t.created)} · Revision {t.revision}</small>
                <Tag tone="gold">{t.status === "draft" ? "Draft" : t.status}</Tag>
              </li>
            ))}
          </ul>
        </Panel>
        <Panel title="Existing research">
          <ul className="pcx-list">
            {publications.map((p) => (
              <li key={p.to}>
                <Link to={p.to} reloadDocument={p.to.startsWith("/research/")}>{p.title}</Link>
                <small>{p.status} · {formatDate(p.date)}</small>
              </li>
            ))}
          </ul>
        </Panel>
        <Panel title="Research desks" wide="full">
          <ul className="pcx-slots">
            {DESKS.map((d) => (
              <li key={d.id}><span>{d.name}</span><small>{d.question}</small></li>
            ))}
          </ul>
        </Panel>
      </div>
    </>
  );
}
