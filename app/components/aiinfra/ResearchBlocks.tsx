import {
  KEY_FINDINGS,
  LIMITATIONS,
  MILESTONE_LABEL,
  ROADMAP,
  WHITE_PAPER,
  CENTRAL_QUESTION,
} from "~/data/aiinfra/content";
import { EVIDENCE_META, type Evidence } from "~/data/aiinfra/claims";
import { SOURCES, SOURCE_KIND_LABEL, type SourceKind } from "~/data/aiinfra/sources";
import { Cite, EvidenceLabel, PreliminaryTag, Reveal } from "./primitives";

/* ── Research article layout (featured white paper) ─────────────────── */

export function ResearchArticle() {
  const findingSources = Array.from(new Set(KEY_FINDINGS.flatMap((f) => f.sources)));
  return (
    <article className="aii-paper" aria-labelledby="aii-paper-title">
      <aside className="aii-paper-meta" aria-label="Publication details">
        <p className="aii-paper-kicker">Featured research</p>
        <dl>
          <div>
            <dt>Author</dt>
            <dd>{WHITE_PAPER.author}</dd>
          </div>
          <div>
            <dt>Status</dt>
            <dd>{WHITE_PAPER.status}</dd>
          </div>
          <div>
            <dt>Version</dt>
            <dd>{WHITE_PAPER.version}</dd>
          </div>
          <div>
            <dt>Review</dt>
            <dd>{WHITE_PAPER.review}</dd>
          </div>
        </dl>
        <a
          className="aii-btn aii-btn-outline"
          href="mailto:pricilla@pricapa.com?subject=Technical%20review%3A%20Orbital%20AI%20Infrastructure"
        >
          Offer a technical review
        </a>
        <p className="aii-paper-note">
          A public edition of the paper will be published here, free to read, after technical review. This page shows a research overview, not the paper itself.
        </p>
      </aside>

      <div className="aii-paper-body">
        <h3 id="aii-paper-title" className="aii-paper-title">
          {WHITE_PAPER.title}
        </h3>
        <p className="aii-paper-sub">{WHITE_PAPER.subtitle}</p>

        <h4>Abstract</h4>
        <p>{WHITE_PAPER.abstract}</p>

        <h4>Research question</h4>
        <p className="aii-paper-question">{CENTRAL_QUESTION}</p>

        <h4>Central thesis</h4>
        <p>
          {WHITE_PAPER.thesis} <EvidenceLabel code="H" />
        </p>

        <h4>Key findings so far</h4>
        <ol className="aii-findings">
          {KEY_FINDINGS.map((f, i) => (
            <li key={i}>
              <span className="aii-finding-tags">
                <EvidenceLabel code={f.evidence} />
                {f.preliminary && <PreliminaryTag />}
              </span>
              <span className="aii-finding-text">{f.text}</span>
              <Cite ids={f.sources} />
            </li>
          ))}
        </ol>

        <h4>Research limitations</h4>
        <ul className="aii-limits">
          {LIMITATIONS.map((l) => (
            <li key={l}>{l}</li>
          ))}
        </ul>

        <h4>Evidence classification</h4>
        <ul className="aii-ev-legend">
          {(Object.keys(EVIDENCE_META) as Evidence[]).map((code) => (
            <li key={code}>
              <EvidenceLabel code={code} />
              <span>{EVIDENCE_META[code].definition}</span>
            </li>
          ))}
        </ul>

        <h4>Sources for this overview</h4>
        <p className="aii-paper-sources">
          {findingSources.length} sources, listed with their type in the source list at the end of this page. <a href="#sources">Go to sources</a>
        </p>

        <h4>Publication status</h4>
        <p>
          Order of publication: the claims ledger first, then a public summary of the interconnect analysis after technical review, then a public summary of the economic model after validation. Nothing else is published until it clears the same bar.
        </p>
      </div>
    </article>
  );
}

/* ── Research timeline ──────────────────────────────────────────────── */

export function ResearchTimeline() {
  return (
    <ol className="aii-timeline">
      {ROADMAP.map((m, i) => (
        <Reveal as="li" key={m.title} className={`aii-tl-item aii-tl-${m.status}`}>
          <span className="aii-tl-n">{String(i + 1).padStart(2, "0")}</span>
          <div className="aii-tl-body">
            <div className="aii-tl-head">
              <h3>{m.title}</h3>
              <span className={`aii-tl-status aii-tl-status-${m.status}`}>{MILESTONE_LABEL[m.status]}</span>
            </div>
            <p>{m.text}</p>
          </div>
        </Reveal>
      ))}
    </ol>
  );
}

/* ── Follow CTA ─────────────────────────────────────────────────────── */

export function FollowCTA() {
  return (
    <div className="aii-follow">
      <h2 id="aii-follow-title">The future of intelligence is being built now.</h2>
      <p>Follow the research as it develops. Updates go out on Substack and LinkedIn; the research itself stays free to read here.</p>
      <div className="aii-follow-ctas">
        <a className="aii-btn aii-btn-primary" href="https://pricapa.substack.com" target="_blank" rel="noreferrer">
          Follow on Substack<span className="aii-visually-hidden"> (opens in a new tab)</span>
        </a>
        <a className="aii-btn aii-btn-ghost-dark" href="https://www.linkedin.com/in/pricilla-ricapa/" target="_blank" rel="noreferrer">
          Follow on LinkedIn<span className="aii-visually-hidden"> (opens in a new tab)</span>
        </a>
      </div>
    </div>
  );
}

/* ── Source list ────────────────────────────────────────────────────── */

export function SourceList() {
  const kinds = Array.from(new Set(SOURCES.map((s) => s.kind))) as SourceKind[];
  return (
    <div className="aii-sources-grid">
      {kinds.map((k) => (
        <div key={k}>
          <h3>{SOURCE_KIND_LABEL[k]}</h3>
          <ul>
            {SOURCES.filter((s) => s.kind === k).map((s) => (
              <li key={s.id}>
                <a href={s.url} target="_blank" rel="noreferrer">
                  {s.title}
                </a>
                <span>
                  {s.publisher} · {s.date}
                </span>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
