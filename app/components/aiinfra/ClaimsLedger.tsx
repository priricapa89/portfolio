import { useId, useMemo, useState } from "react";
import {
  CLAIMS,
  EVIDENCE_META,
  LEDGER_LAST_CHECKED,
  PROGRAMS,
  STAGE_LABEL,
  type Evidence,
  type Stage,
} from "~/data/aiinfra/claims";
import { Cite, EvidenceLabel } from "./primitives";

const ALL = "all";
const EVIDENCE: Evidence[] = ["VF", "CC", "IA", "H"];
const STAGES = Object.keys(STAGE_LABEL) as Stage[];
const YEARS = Array.from(new Set(CLAIMS.map((c) => c.date.slice(0, 4)))).sort().reverse();

function formatDate(d: string) {
  const [y, m, day] = d.split("-");
  if (!m) return y;
  const month = new Date(Date.UTC(Number(y), Number(m) - 1, 1)).toLocaleString("en-US", { month: "short", timeZone: "UTC" });
  return day ? `${month} ${Number(day)}, ${y}` : `${month} ${y}`;
}

/** Evidence-based ledger with filters. Labels are never changed by filtering. */
export function ClaimsLedger() {
  const [program, setProgram] = useState(ALL);
  const [stage, setStage] = useState(ALL);
  const [year, setYear] = useState(ALL);
  const [evidence, setEvidence] = useState<Set<Evidence>>(new Set(EVIDENCE));
  const [expanded, setExpanded] = useState(false);
  const PREVIEW = 8;
  const ids = { program: useId(), stage: useId(), year: useId() };

  const rows = useMemo(
    () =>
      CLAIMS.filter(
        (c) =>
          (program === ALL || c.program === program) &&
          (stage === ALL || c.stage === stage) &&
          (year === ALL || c.date.startsWith(year)) &&
          evidence.has(c.evidence),
      ).sort((a, b) => b.date.localeCompare(a.date)),
    [program, stage, year, evidence],
  );

  function toggle(code: Evidence) {
    setEvidence((prev) => {
      const next = new Set(prev);
      if (next.has(code) && next.size > 1) next.delete(code);
      else next.add(code);
      return next;
    });
  }

  function reset() {
    setProgram(ALL);
    setStage(ALL);
    setYear(ALL);
    setEvidence(new Set(EVIDENCE));
  }

  return (
    <div className="aii-ledger">
      <div className="aii-ledger-legend" role="group" aria-label="Filter by evidence type">
        {EVIDENCE.map((code) => (
          <button
            key={code}
            type="button"
            className="aii-legend-btn"
            aria-pressed={evidence.has(code)}
            onClick={() => toggle(code)}
          >
            <EvidenceLabel code={code} />
            <span className="aii-legend-def">{EVIDENCE_META[code].definition}</span>
          </button>
        ))}
      </div>

      <div className="aii-ledger-filters">
        <div>
          <label htmlFor={ids.program}>Company or program</label>
          <select id={ids.program} value={program} onChange={(e) => setProgram(e.target.value)}>
            <option value={ALL}>All</option>
            {PROGRAMS.map((p) => (
              <option key={p} value={p}>
                {p}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor={ids.stage}>Demonstrated or announced</label>
          <select id={ids.stage} value={stage} onChange={(e) => setStage(e.target.value)}>
            <option value={ALL}>All stages</option>
            {STAGES.map((s) => (
              <option key={s} value={s}>
                {STAGE_LABEL[s]}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor={ids.year}>Date</label>
          <select id={ids.year} value={year} onChange={(e) => setYear(e.target.value)}>
            <option value={ALL}>All years</option>
            {YEARS.map((y) => (
              <option key={y} value={y}>
                {y}
              </option>
            ))}
          </select>
        </div>
        <button type="button" className="aii-link-btn" onClick={reset}>
          Reset filters
        </button>
      </div>

      <p className="aii-ledger-count" aria-live="polite">
        Showing {rows.length} of {CLAIMS.length} entries · Sources last checked {formatDate(LEDGER_LAST_CHECKED)}
      </p>

      <table className="aii-ledger-table">
        <caption className="aii-visually-hidden">Claims about orbital computing, with evidence type, stage, date and source</caption>
        <thead>
          <tr>
            <th scope="col">Evidence</th>
            <th scope="col">Program</th>
            <th scope="col">Claim</th>
            <th scope="col">Stage</th>
            <th scope="col">Date</th>
          </tr>
        </thead>
        <tbody>
          {(expanded ? rows : rows.slice(0, PREVIEW)).map((c) => (
            <tr key={c.id}>
              <td data-label="Evidence">
                <EvidenceLabel code={c.evidence} />
              </td>
              <td data-label="Program" className="aii-ledger-program">
                {c.program}
              </td>
              <td data-label="Claim">
                <p className="aii-ledger-claim">{c.claim}</p>
                {c.note && <p className="aii-ledger-note">{c.note}</p>}
                <Cite ids={c.sources} />
              </td>
              <td data-label="Stage">
                <span className={`aii-stage aii-stage-${c.stage}`}>{STAGE_LABEL[c.stage]}</span>
              </td>
              <td data-label="Date" className="aii-ledger-date">
                {formatDate(c.date)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {rows.length === 0 && <p className="aii-ledger-empty">No entries match these filters.</p>}
      {rows.length > PREVIEW && (
        <button type="button" className="aii-btn aii-btn-outline aii-ledger-more" aria-expanded={expanded} onClick={() => setExpanded((e) => !e)}>
          {expanded ? "Show fewer entries" : `Show all ${rows.length} entries`}
        </button>
      )}
    </div>
  );
}
