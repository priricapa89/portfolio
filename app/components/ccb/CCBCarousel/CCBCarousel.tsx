import { useCallback, useEffect, useRef, useState } from "react";
import "./CCBCarousel.css";
import { IG_POSTS } from "~/data/instagram";

interface Moment {
  src: string;
  alt: string;
  caption: string;
  /** CSS object-position, so a crop keeps her in frame. */
  pos?: string;
  /** Her Instagram post for this photo. */
  href: string;
}

// Captions say only what the photo shows. The first photo is the one speaking to the room.
const MOMENTS: Moment[] = [
  {
    src: "/events/ccb-workshop-audience.webp",
    alt: "Pricilla standing in front of a seated audience at a Claude Community workshop, with a slide about who is in the room on the screen behind her",
    caption: "Workshop, Boston",
    pos: "50% 35%",
    href: IG_POSTS.ccbFirstWorkshop,
  },
  {
    src: "/events/ccb-workshop-workflow.webp",
    alt: "Pricilla speaking and gesturing beside a screen that shows a workflow slide",
    caption: "Presenting at the workshop",
    pos: "55% 30%",
    href: IG_POSTS.ccbFirstWorkshop,
  },
  {
    src: "/events/ccb-workshop-stage.webp",
    alt: "Pricilla smiling as she speaks next to a screen that shows a Boston title slide",
    caption: "Hosting the workshop",
    pos: "45% 40%",
    href: IG_POSTS.ccbFirstWorkshop,
  },
  {
    src: "/events/ccb-banner.webp",
    alt: "Pricilla smiling beside a red Claude Community Boston banner in a bookstore",
    caption: "Claude Community Boston",
    pos: "45% 40%",
    href: IG_POSTS.ccbFirstWorkshop,
  },
  {
    src: "/events/ccb-ambassador-kit.webp",
    alt: "Pricilla holding a Claude Community Ambassador welcome box on a sunny rooftop, with a cap, laptops and a notebook on the table",
    caption: "Ambassador welcome kit",
    pos: "55% 35%",
    href: IG_POSTS.ambassadorKit,
  },
];

const N = MOMENTS.length;
const INTERVAL_MS = 4800;
const SWIPE_PX = 45;

const mod = (i: number) => ((i % N) + N) % N;

/** Where slide i sits relative to the one in front: 0 is the centre, -1 and 1 are its neighbours. */
function offsetOf(i: number, active: number) {
  let d = mod(i - active);
  if (d > N / 2) d -= N;
  return d;
}

/**
 * Photos from the events, in a 3D row at the top of the page. The photo in front is a link to
 * the matching Instagram post. It moves by itself, and people can swipe or drag it, use the
 * arrows or the dots, or pause it. With "reduce motion" on it never moves by itself.
 */
export function CCBCarousel() {
  const [pos, setPos] = useState({ active: 0, prev: 0 });
  const [playing, setPlaying] = useState(true);
  const [held, setHeld] = useState(false);
  const [onScreen, setOnScreen] = useState(true);
  const [reduce, setReduce] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<HTMLDivElement>(null);
  const drag = useRef({ id: -1, x: 0, moved: false });
  const touchTimer = useRef<number | undefined>(undefined);
  const { active, prev } = pos;

  const go = useCallback((i: number) => setPos((p) => ({ prev: p.active, active: mod(i) })), []);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduce(mq.matches);
    const on = () => setReduce(mq.matches);
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setOnScreen(e.isIntersecting), { threshold: 0.25 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => () => window.clearTimeout(touchTimer.current), []);

  const running = playing && !held && onScreen && !reduce;
  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => {
      if (!document.hidden) setPos((p) => ({ prev: p.active, active: mod(p.active + 1) }));
    }, INTERVAL_MS);
    return () => window.clearInterval(id);
  }, [running, active]);

  // Pointer: swipe or drag to change photo, tap a side photo to bring it forward, tilt on hover.
  const onPointerDown = (e: React.PointerEvent) => {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    drag.current = { id: e.pointerId, x: e.clientX, moved: false };
    if (e.pointerType !== "mouse") {
      setHeld(true);
      window.clearTimeout(touchTimer.current);
    }
  };
  const onPointerMove = (e: React.PointerEvent) => {
    const d = drag.current;
    if (d.id === e.pointerId && Math.abs(e.clientX - d.x) > 8) d.moved = true;
    if (e.pointerType === "mouse" && !reduce && sceneRef.current) {
      const r = e.currentTarget.getBoundingClientRect();
      sceneRef.current.style.setProperty("--tx", String(((e.clientX - r.left) / r.width - 0.5) * 2));
      sceneRef.current.style.setProperty("--ty", String(((e.clientY - r.top) / r.height - 0.5) * 2));
    }
  };
  const finishPointer = (e: React.PointerEvent) => {
    const d = drag.current;
    if (d.id !== e.pointerId) return;
    const dx = e.clientX - d.x;
    if (Math.abs(dx) > SWIPE_PX) go(active + (dx < 0 ? 1 : -1));
    d.id = -1;
    if (e.pointerType !== "mouse") {
      touchTimer.current = window.setTimeout(() => setHeld(false), 4000);
    }
    // A drag must not also count as a click on the photo underneath.
    window.setTimeout(() => (d.moved = false), 0);
  };
  const onEnter = (e: React.PointerEvent) => {
    if (e.pointerType === "mouse") setHeld(true);
  };
  const onLeave = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    setHeld(false);
    sceneRef.current?.style.setProperty("--tx", "0");
    sceneRef.current?.style.setProperty("--ty", "0");
  };
  const onFocusIn = (e: React.FocusEvent) => {
    if ((e.target as HTMLElement).matches(":focus-visible")) setHeld(true);
  };
  const onFocusOut = (e: React.FocusEvent) => {
    if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setHeld(false);
  };
  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") go(active + 1);
    else if (e.key === "ArrowLeft") go(active - 1);
  };

  return (
    <div
      className="ccb-car"
      ref={rootRef}
      role="group"
      aria-roledescription="carousel"
      aria-label="Photos from Claude Community Boston events"
      onKeyDown={onKeyDown}
      onFocus={onFocusIn}
      onBlur={onFocusOut}
    >
      <div
        className="ccb-car-stage"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={finishPointer}
        onPointerCancel={finishPointer}
        onPointerEnter={onEnter}
        onPointerLeave={onLeave}
      >
        <div className="ccb-car-scene" ref={sceneRef}>
          {MOMENTS.map((m, i) => {
            const d = offsetOf(i, active);
            const isActive = d === 0;
            const jumped = Math.abs(d - offsetOf(i, prev)) > 2;
            return (
              <a
                key={m.src}
                className={`ccb-car-slide${isActive ? " is-active" : ""}${jumped ? " is-jump" : ""}`}
                style={{ "--d": d, "--ad": Math.abs(d) } as React.CSSProperties}
                href={m.href}
                target="_blank"
                rel="noopener noreferrer"
                tabIndex={isActive ? 0 : -1}
                aria-hidden={isActive ? undefined : true}
                aria-roledescription="slide"
                onClick={(e) => {
                  if (drag.current.moved) {
                    e.preventDefault();
                    return;
                  }
                  if (!isActive) {
                    e.preventDefault();
                    go(i);
                  }
                }}
                draggable={false}
              >
                <img
                  src={m.src}
                  alt={isActive ? m.alt : ""}
                  width={1050}
                  height={1400}
                  draggable={false}
                  loading={i === 0 ? "eager" : "lazy"}
                  {...(i === 0 ? { fetchPriority: "high" as const } : {})}
                  decoding="async"
                  style={m.pos ? { objectPosition: m.pos } : undefined}
                />
                <span className="ccb-car-ig" aria-hidden="true">
                  Instagram <span>↗</span>
                </span>
                {isActive && <span className="ccb-sr-only"> (opens the Instagram post in a new tab)</span>}
              </a>
            );
          })}
        </div>
      </div>

      <p className="ccb-car-caption" aria-live="polite">
        <span className="ccb-car-count">
          {String(active + 1).padStart(2, "0")} / {String(N).padStart(2, "0")}
        </span>
        <span>{MOMENTS[active].caption}</span>
      </p>

      <div className="ccb-car-controls">
        <button type="button" className="ccb-car-btn" onClick={() => go(active - 1)} aria-label="Previous photo">
          <span aria-hidden="true">‹</span>
        </button>
        <div className="ccb-car-dots">
          {MOMENTS.map((m, i) => (
            <button
              key={m.src}
              type="button"
              className="ccb-car-dot"
              aria-label={`Photo ${i + 1} of ${N}`}
              aria-current={i === active ? "true" : undefined}
              onClick={() => go(i)}
            />
          ))}
        </div>
        <button type="button" className="ccb-car-btn" onClick={() => go(active + 1)} aria-label="Next photo">
          <span aria-hidden="true">›</span>
        </button>
        {!reduce && (
          <button
            type="button"
            className="ccb-car-btn ccb-car-play"
            onClick={() => setPlaying((p) => !p)}
            aria-label={playing ? "Pause the slideshow" : "Play the slideshow"}
          >
            {playing ? (
              <svg viewBox="0 0 16 16" width="12" height="12" aria-hidden="true">
                <rect x="3" y="2" width="3.4" height="12" fill="currentColor" />
                <rect x="9.6" y="2" width="3.4" height="12" fill="currentColor" />
              </svg>
            ) : (
              <svg viewBox="0 0 16 16" width="12" height="12" aria-hidden="true">
                <path d="M4 2 L14 8 L4 14 Z" fill="currentColor" />
              </svg>
            )}
          </button>
        )}
      </div>
    </div>
  );
}
