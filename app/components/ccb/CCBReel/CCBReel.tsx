import { useEffect, useRef, useState } from "react";
import "./CCBReel.css";

interface Shot {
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

// Photos from the events. The alt text says only what the photo shows.
const SHOTS: Shot[] = [
  {
    src: "/events/ccb-workshop-audience.webp",
    alt: "Pricilla standing in front of a seated audience at a Claude Community workshop, with a slide about who is in the room on the screen behind her",
    pos: "50% 35%",
    lift: 0,
    float: 7.4,
    delay: -1,
    turn: -6,
  },
  {
    src: "/events/ccb-workshop-workflow.webp",
    alt: "Pricilla speaking and gesturing beside a screen that shows a workflow slide",
    pos: "55% 30%",
    lift: 34,
    float: 8.6,
    delay: -4,
    turn: 4,
  },
  {
    src: "/events/ccb-workshop-stage.webp",
    alt: "Pricilla smiling as she speaks next to a screen that shows a Boston title slide",
    pos: "45% 40%",
    lift: -10,
    float: 6.8,
    delay: -2.5,
    turn: -3,
  },
  {
    src: "/events/ccb-banner.webp",
    alt: "Pricilla smiling beside a red Claude Community Boston banner in a bookstore",
    pos: "45% 40%",
    lift: 26,
    float: 9.2,
    delay: -6,
    turn: 6,
  },
  {
    src: "/events/ccb-ambassador-kit.webp",
    alt: "Pricilla holding a Claude Community Ambassador welcome box on a sunny rooftop, with a cap, laptops and a notebook on the table",
    pos: "55% 35%",
    lift: 6,
    float: 7.9,
    delay: -3,
    turn: -4,
  },
];

/** The row is built three times in a line, so the slide can loop without a gap. */
const COPIES = 3;

/** Same photos for the back row, started two photos along so it never lines up with the front. */
const BACK = [...SHOTS.slice(2), ...SHOTS.slice(0, 2)];

function Card({ shot, alt, eager }: { shot: Shot; alt: boolean; eager?: boolean }) {
  return (
    <div
      className="ccb-reel-card"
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
 * Event photos drifting across the top of the page, like film. Nothing here is a link and
 * nothing needs a click or a drag. It stops for "reduce motion", when it is off screen, and
 * when someone presses the small pause button.
 */
export function CCBReel() {
  const [paused, setPaused] = useState(false);
  const [onScreen, setOnScreen] = useState(true);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = rootRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(([e]) => setOnScreen(e.isIntersecting), { threshold: 0 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const stopped = paused || !onScreen;

  return (
    <div ref={rootRef} className={`ccb-reel${stopped ? " is-stopped" : ""}`}>
      <div className="ccb-reel-row ccb-reel-row--back" aria-hidden="true">
        <div className="ccb-reel-track">
          {Array.from({ length: COPIES }, (_, c) =>
            BACK.map((s) => <Card key={`${c}-${s.src}`} shot={s} alt={false} />),
          )}
        </div>
      </div>

      <div
        className="ccb-reel-row ccb-reel-row--front"
        role="group"
        aria-label="Photos from Claude Community Boston events"
      >
        <div className="ccb-reel-track">
          {Array.from({ length: COPIES }, (_, c) => (
            <div
              key={c}
              className={c === 0 ? "ccb-reel-set" : "ccb-reel-set ccb-reel-copy"}
              aria-hidden={c === 0 ? undefined : true}
            >
              {SHOTS.map((s, i) => (
                <Card key={s.src} shot={s} alt={c === 0} eager={c === 0 && i < 3} />
              ))}
            </div>
          ))}
        </div>
      </div>

      <button
        type="button"
        className="ccb-reel-pause"
        aria-pressed={paused}
        aria-label={paused ? "Play the moving photos" : "Pause the moving photos"}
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
