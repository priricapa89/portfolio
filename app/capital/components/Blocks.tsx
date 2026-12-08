import type { ReactNode } from "react";
import { Link } from "react-router";

export function Panel({
  title,
  meta,
  to,
  wide,
  area,
  children,
}: {
  title: string;
  meta?: string;
  to?: string;
  wide?: "full" | "two";
  /** Named position in the terminal grid. */
  area?: string;
  children: ReactNode;
}) {
  const id = `p-${title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
  return (
    <section className={`pcx-panel${wide ? ` pcx-${wide}` : ""}${area ? ` pcx-a-${area}` : ""}`} aria-labelledby={id}>
      <header className="pcx-panel-head">
        <h2 id={id}>{title}</h2>
        {meta && <span>{meta}</span>}
        {to && (
          <Link to={to} className="pcx-more" aria-label={`Open ${title}`}>
            OPEN &gt;
          </Link>
        )}
      </header>
      {children}
    </section>
  );
}

export function Tag({ tone = "muted", children }: { tone?: "muted" | "ok" | "warn" | "gold"; children: ReactNode }) {
  return <span className={`pcx-tag pcx-tag-${tone}`}>{children}</span>;
}
