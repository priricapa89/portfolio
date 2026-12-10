import { COLLAB_AREAS, COLLAB_PEOPLE, VALIDATION, VALIDATION_LABEL } from "~/data/aiinfra/industry";
import { Reveal } from "./primitives";

const REVIEW_MAIL =
  "mailto:pricilla.ricapa@pricapa.com?subject=Independent%20review%3A%20Orbital%20AI%20Infrastructure";
const COLLAB_MAIL = "mailto:pricilla.ricapa@pricapa.com?subject=Collaboration%3A%20AI%20Infrastructure%20research";

/** Statuses come from industry.ts and are never set to "validated" without a completed outside review. */
export function ValidationRoadmap() {
  const done = VALIDATION.filter((v) => v.status === "validated").length;
  return (
    <div className="aii-val" id="validation">
      <Reveal className="aii-val-head">
        <p className="aii-eyebrow">Independent validation</p>
        <h3>What outside specialists need to check</h3>
        <p>
          Five reviews, in order of priority. {done === 0 ? "None has started yet." : `${done} of ${VALIDATION.length} validated.`} A component is marked validated only after an independent specialist has reviewed it.
        </p>
      </Reveal>
      <ol className="aii-val-list">
        {VALIDATION.map((v, i) => (
          <Reveal as="li" key={v.title} className={`aii-val-item aii-val-${v.status}`}>
            <span className="aii-val-n">{i + 1}</span>
            <div className="aii-val-body">
              <div className="aii-val-top">
                <h4>{v.title}</h4>
                <span className={`aii-val-status aii-val-status-${v.status}`}>{VALIDATION_LABEL[v.status]}</span>
              </div>
              <p>{v.scope}</p>
              <p className="aii-val-who">Reviewer sought: {v.reviewer}</p>
            </div>
          </Reveal>
        ))}
      </ol>
      <Reveal className="aii-val-invite">
        <p>
          <strong>Qualified in one of these areas?</strong> Reviews can be as small as one component. Reviewers are credited only with their permission.
        </p>
        <a className="aii-btn aii-btn-outline" href={REVIEW_MAIL}>
          Offer a review
        </a>
      </Reveal>
    </div>
  );
}

export function Collaborate() {
  return (
    <div className="aii-collab">
      <Reveal className="aii-collab-head">
        <p className="aii-eyebrow">Collaborate</p>
        <h2 id="aii-collab-title">
          Help shape the next generation of <em>AI infrastructure.</em>
        </h2>
        <p className="aii-lede">
          This research sits at the intersection of disciplines that rarely operate within the same conversation.
        </p>
      </Reveal>
      <div className="aii-collab-grid">
        <Reveal className="aii-collab-col">
          <h3>We are interested in connecting with</h3>
          <ul>
            {COLLAB_PEOPLE.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
        </Reveal>
        <Reveal className="aii-collab-col">
          <h3>Potential areas of collaboration</h3>
          <ul>
            {COLLAB_AREAS.map((a) => (
              <li key={a}>{a}</li>
            ))}
          </ul>
        </Reveal>
      </div>
      <Reveal className="aii-collab-cta">
        <a className="aii-btn aii-btn-primary" href={COLLAB_MAIL}>
          pricilla.ricapa@pricapa.com <span className="aii-arrow" aria-hidden="true">→</span>
        </a>
      </Reveal>
    </div>
  );
}
