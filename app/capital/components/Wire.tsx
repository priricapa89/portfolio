import { Link } from "react-router";
import type { Publication, WireItem } from "../data/publications.server";
import { shortDate } from "../lib/format";

const EVIDENCE: Record<string, string> = {
  VF: "Verified fact",
  CC: "Company claim",
  IA: "Independent assessment",
  H: "Hypothesis",
};

/** News-style list of research already published on pricapa.com. */
export function Wire({ publications, wire }: { publications: Publication[]; wire: WireItem[] }) {
  return (
    <ol className="pcx-wire">
      {publications
        .filter((p) => p.kind !== "Industry intelligence, company claim")
        .map((p) => (
          <li key={p.to}>
            <time>{shortDate(p.date)}</time>
            <abbr title="PRICAPA research">PRI</abbr>
            <Link to={p.to} reloadDocument={p.to.startsWith("/research/")}>{p.title}</Link>
          </li>
        ))}
      {wire.map((w) => (
        <li key={w.id}>
          <time>{shortDate(w.date)}</time>
          <abbr title={EVIDENCE[w.evidence]}>{w.evidence}</abbr>
          <Link to={w.to}>{w.title}</Link>
        </li>
      ))}
    </ol>
  );
}
