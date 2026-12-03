import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

export interface SectionLink {
  id: string;
  n: string;
  label: string;
  sub?: string;
}

/**
 * Page contents for /AIinfra: a fixed button that always shows where you are,
 * and a full-screen index to jump to any section. Keyboard: Escape closes,
 * focus moves into the index and back to the button.
 */
export function SectionMenu({ sections }: { sections: SectionLink[] }) {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const [current, setCurrent] = useState<string | null>(null);
  const btnRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  // Current section = the last one whose top has passed 40% of the viewport.
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const line = window.innerHeight * 0.4;
      let cur: string | null = null;
      for (const sec of sections) {
        const el = document.getElementById(sec.id);
        if (el && el.getBoundingClientRect().top <= line) cur = sec.id;
      }
      setCurrent(cur);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [sections]);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const first = panelRef.current?.querySelector<HTMLElement>("a, button");
    first?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        btnRef.current?.focus();
      }
      if (e.key === "Tab" && panelRef.current) {
        const items = Array.from(panelRef.current.querySelectorAll<HTMLElement>("a, button"));
        const i = items.indexOf(document.activeElement as HTMLElement);
        if (e.shiftKey && i <= 0) {
          e.preventDefault();
          items[items.length - 1].focus();
        } else if (!e.shiftKey && i === items.length - 1) {
          e.preventDefault();
          items[0].focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  function go(e: React.MouseEvent, id: string) {
    e.preventDefault();
    setOpen(false);
    const el = id === "top" ? document.body : document.getElementById(id);
    const smooth = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    requestAnimationFrame(() => {
      if (id === "top") window.scrollTo({ top: 0, behavior: smooth ? "smooth" : "auto" });
      else el?.scrollIntoView({ behavior: smooth ? "smooth" : "auto", block: "start" });
      history.replaceState(null, "", id === "top" ? location.pathname : `#${id}`);
      const target = id === "top" ? document.getElementById("aii-hero-title") : el?.querySelector<HTMLElement>("h2, h3");
      if (target) {
        target.setAttribute("tabindex", "-1");
        target.focus({ preventScroll: true });
      }
    });
  }

  const cur = sections.find((s) => s.id === current);

  // Rendered into <body> so no transformed or filtered ancestor can clip a fixed element.
  if (!mounted) return null;
  return createPortal(
    <div className="aii aii-toc-root">
      <button
        ref={btnRef}
        type="button"
        className={`aii-toc-btn${open ? " is-open" : ""}`}
        aria-expanded={open}
        aria-controls="aii-toc"
        onClick={() => setOpen((o) => !o)}
      >
        <span className="aii-toc-burger" aria-hidden="true">
          <span />
          <span />
          <span />
        </span>
        <span className="aii-toc-btn-text">
          <span className="aii-toc-btn-k">Contents</span>
          <span className="aii-toc-btn-cur" aria-live="polite">
            {cur ? `${cur.n} · ${cur.label}` : "AI Infrastructure"}
          </span>
        </span>
      </button>

      <div
        id="aii-toc"
        ref={panelRef}
        className={`aii-toc${open ? " is-open" : ""}`}
        role="dialog"
        aria-modal="true"
        aria-label="Page contents"
        hidden={!open}
      >
        <div className="aii-toc-inner">
          <div className="aii-toc-head">
            <p className="aii-eyebrow aii-eyebrow-dark">PRICAPA Research / AI Infrastructure</p>
            <button type="button" className="aii-toc-close" onClick={() => { setOpen(false); btnRef.current?.focus(); }}>
              Close <span aria-hidden="true">×</span>
            </button>
          </div>
          {/* Not a <nav> element: the site stylesheet styles every <nav> as the fixed top bar. */}
          <div role="navigation" aria-label="Sections of this page">
            <ol className="aii-toc-list">
              <li>
                <a href="#top" onClick={(e) => go(e, "top")} className={current === null ? "is-current" : ""}>
                  <span className="aii-toc-n">00</span>
                  <span className="aii-toc-label">Start</span>
                </a>
              </li>
              {sections.map((s, i) => (
                <li key={s.id} style={{ ["--i" as string]: i + 1 }}>
                  <a href={`#${s.id}`} onClick={(e) => go(e, s.id)} className={current === s.id ? "is-current" : ""} aria-current={current === s.id ? "location" : undefined}>
                    <span className="aii-toc-n">{s.n}</span>
                    <span className="aii-toc-label">
                      {s.label}
                      {s.sub && <small>{s.sub}</small>}
                    </span>
                  </a>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </div>,
    document.body,
  );
}
