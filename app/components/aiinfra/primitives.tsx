import { useEffect, useRef, useState } from "react";
import { EVIDENCE_META, type Evidence } from "~/data/aiinfra/claims";
import { getSource } from "~/data/aiinfra/sources";

/** Evidence tag: letter code plus name. Color is never the only signal. */
export function EvidenceLabel({
  code,
  compact = false,
}: {
  code: Evidence;
  compact?: boolean;
}) {
  const meta = EVIDENCE_META[code];
  return (
    <span className={`aii-ev aii-ev-${code.toLowerCase()}`} title={`${meta.name}: ${meta.definition}`}>
      <abbr title={meta.name} className="aii-ev-code">
        {code}
      </abbr>
      {!compact && <span className="aii-ev-name">{meta.name}</span>}
    </span>
  );
}

export function PreliminaryTag() {
  return (
    <span className="aii-prelim" title="Not yet reviewed by an outside specialist">
      Preliminary
    </span>
  );
}

/** Inline source links. Each id must exist in sources.ts. */
export function Cite({ ids, label = "Source" }: { ids: string[]; label?: string }) {
  return (
    <span className="aii-cite">
      <span className="aii-cite-label">{ids.length > 1 ? `${label}s` : label}:</span>{" "}
      {ids.map((id, i) => {
        const s = getSource(id);
        return (
          <span key={id}>
            {i > 0 && <span aria-hidden="true">, </span>}
            <a href={s.url} target="_blank" rel="noreferrer" title={s.title}>
              {s.publisher}
              <span className="aii-visually-hidden"> (opens in a new tab)</span>
            </a>
          </span>
        );
      })}
    </span>
  );
}

/**
 * Adds `is-in` to an element when it scrolls into view. Content is visible
 * without JavaScript; the hidden start state only applies once the page has
 * opted in with data-motion="on" on the page root.
 */
export function useReveal<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || inView) return;
    if (!("IntersectionObserver" in window)) {
      setInView(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setInView(true);
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -12% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [inView]);
  return { ref, className: inView ? "aii-rv is-in" : "aii-rv" };
}

export function Reveal({
  as: Tag = "div",
  className = "",
  children,
  id,
}: {
  as?: "div" | "section" | "article" | "header" | "li";
  className?: string;
  children: React.ReactNode;
  id?: string;
}) {
  const { ref, className: rv } = useReveal<HTMLElement>();
  const Comp = Tag as React.ElementType;
  return (
    <Comp ref={ref} className={`${rv} ${className}`.trim()} id={id}>
      {children}
    </Comp>
  );
}

export function Eyebrow({ children }: { children: React.ReactNode }) {
  return <p className="aii-eyebrow">{children}</p>;
}
