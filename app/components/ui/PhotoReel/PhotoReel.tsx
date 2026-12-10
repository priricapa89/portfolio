import { useEffect, useRef, useState } from "react";
import "./PhotoReel.css";

export interface ReelShot {
  src: string;
  alt: string;
  /** CSS object-position, so a crop keeps her in frame. */
  pos: string;
  /** Static height offset, so the row is not a straight line. */
  lift: number;
  /** Seconds for one float. Different per photo so they never move together. */
  float: number;
  /** Starting point of the float and the slow zoom, in seconds. Negative so it is already moving on load. */
  delay: number;
  /** Resting angle in degrees. */
  turn: number;
}

/** The row is built three times in a line, so the slide can loop without a gap. */
const COPIES = 3;

function Card({
  shot,
  alt,
  eager,
}: {
  shot: ReelShot;
  alt: boolean;
  eager?: boolean;
}) {
  return (
    <div
      className="photo-reel-card"
      style={
        {
          "--lift": `${shot.lift}px`,
          "--fd": `${shot.float}s`,
          "--fl": `${shot.delay}s`,
          "--ry": `${shot.turn}deg`,
        } as React.CSSProperties
      }
    >
      <img
        src={shot.src}
        alt={alt ? shot.alt : ""}
        width={1050}
        height={1400}
        draggable={false}
        loading={eager ? "eager" : "lazy"}
        decoding="async"
        style={{ objectPosition: shot.pos }}
      />
    </div>
  );
}

/**
 * Photos drifting across the top of a page, like film. Nothing here is a link and
 * nothing needs a click or a drag. Scrolling the page pushes the photos sideways, so they move
 * faster while someone scrolls. It stops for "reduce motion", when it is off screen, and
 * when someone presses the small pause button.
 */
export function PhotoReel({
  shots,
  label,
  playLabel = "Play the moving photos",
  pauseLabel = "Pause the moving photos",
}: {
  shots: ReelShot[];
  /** Names the group of photos for screen readers. */
  label: string;
  playLabel?: string;
  pauseLabel?: string;
}) {
  // Same photos for the back row, started two photos along so it never lines up with the front.
  const back = [...shots.slice(2), ...shots.slice(0, 2)];
  const [paused, setPaused] = useState(false);
  const [onScreen, setOnScreen] = useState(true);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = rootRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      ([e]) => setOnScreen(e.isIntersecting),
      { threshold: 0 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Scrolling pushes the rows sideways. The value is written straight to the element, not to state.
  useEffect(() => {
    if (!onScreen || typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const y = Math.min(Math.max(window.scrollY, 0), 1400);
      rootRef.current?.style.setProperty("--scroll", String(y));
    };
    const onScroll = () => {
      if (!raf) raf = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, [onScreen]);

  const stopped = paused || !onScreen;

  return (
    <div
      ref={rootRef}
      className={`photo-reel${stopped ? " is-stopped" : ""}`}
      // The same speed whatever the number of photos: about 5.6 seconds for each one.
      style={
        {
          "--slide": `${(shots.length * 5.6).toFixed(1)}s`,
        } as React.CSSProperties
      }
    >
      <div className="photo-reel-row photo-reel-row--back" aria-hidden="true">
        <div className="photo-reel-shift">
          <div className="photo-reel-track">
            {Array.from({ length: COPIES }, (_, c) =>
              back.map((s) => (
                <Card key={`${c}-${s.src}`} shot={s} alt={false} />
              )),
            )}
          </div>
        </div>
      </div>

      <div
        className="photo-reel-row photo-reel-row--front"
        role="group"
        aria-label={label}
      >
        <div className="photo-reel-shift">
          <div className="photo-reel-track">
            {Array.from({ length: COPIES }, (_, c) => (
              <div
                key={c}
                className={
                  c === 0 ? "photo-reel-set" : "photo-reel-set photo-reel-copy"
                }
                aria-hidden={c === 0 ? undefined : true}
              >
                {shots.map((s, i) => (
                  <Card
                    key={s.src}
                    shot={s}
                    alt={c === 0}
                    eager={c === 0 && i < 3}
                  />
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>

      <button
        type="button"
        className="photo-reel-pause"
        aria-pressed={paused}
        aria-label={paused ? playLabel : pauseLabel}
        onClick={() => setPaused((p) => !p)}
      >
        {paused ? (
          <svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true">
            <path d="M8 5.5v13l11-6.5z" fill="currentColor" />
          </svg>
        ) : (
          <svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true">
            <path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" fill="currentColor" />
          </svg>
        )}
      </button>
    </div>
  );
}
