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
  /** Shape of the card, as a CSS aspect-ratio. Portrait 3 / 4 unless set. Wide photos use "3 / 2". */
  ratio?: string;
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
          aspectRatio: shot.ratio,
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
 * Photos drifting across the top of a page, like film. Nothing here is a link.
 * A finger, a mouse or a trackpad can push the row left or right, and it glides on a little after
 * the finger lifts. Scrolling the page makes the photos slide faster while someone scrolls.
 * It stops for "reduce motion", when it is off screen, and when someone presses the small pause button.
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
  const frontRef = useRef<HTMLDivElement>(null);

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

  // Scrolling the page speeds the drift up while someone scrolls, then it eases back to normal.
  // The faster the scroll, the faster the photos slide.
  useEffect(() => {
    const root = rootRef.current;
    // Not while the pause button is on: changing the speed of a paused animation every frame keeps it
    // waiting to start, so the photos would stay frozen for a second or two after pressing play.
    if (!root || !onScreen || paused || typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const slides = () =>
      root
        .getAnimations({ subtree: true })
        .filter((a) => (a as CSSAnimation).animationName === "photo-reel-slide");
    const apply = (rate: number) => {
      for (const a of slides()) a.playbackRate = rate;
    };

    let raf = 0;
    let rate = 1;
    let vel = 0; // pixels per second, taken from the scroll events
    let lastY = window.scrollY;
    let lastT = performance.now();

    const tick = (now: number) => {
      const idle = now - lastT > 90; // no scroll event for a moment
      const speed = idle ? 0 : vel;
      // Up to about five times faster. Quick to speed up, slow to settle.
      const target = 1 + Math.min(speed / 340, 4);
      rate += (target - rate) * (target > rate ? 0.3 : 0.035);
      if (idle && rate < 1.02) {
        rate = 1;
        apply(1);
        raf = 0;
        return;
      }
      apply(rate);
      raf = window.requestAnimationFrame(tick);
    };
    const onScroll = () => {
      const now = performance.now();
      const y = window.scrollY;
      const dt = now - lastT;
      // The first event after a pause has no speed yet.
      vel = dt > 0 && dt < 200 ? (Math.abs(y - lastY) / dt) * 1000 : 0;
      lastY = y;
      lastT = now;
      if (!raf) raf = window.requestAnimationFrame(tick);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (raf) window.cancelAnimationFrame(raf);
      apply(1);
    };
  }, [onScreen, paused]);

  // A finger, mouse or trackpad moves the row. The slide is a CSS animation, so a push is a jump in
  // the animation's clock: the same distance in time as the row would have drifted. Vertical swipes are
  // left to the page (touch-action: pan-y in the CSS), so the page still scrolls from here.
  useEffect(() => {
    const root = rootRef.current;
    const row = frontRef.current;
    if (!root || !row || typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let anims: Animation[] = [];
    const collect = () => {
      anims = root
        .getAnimations({ subtree: true })
        .filter((a) => (a as CSSAnimation).animationName === "photo-reel-slide");
    };
    // Moves the photos by dx pixels, in the direction of the finger.
    const shift = (dx: number) => {
      for (const a of anims) {
        const eff = a.effect as KeyframeEffect | null;
        const track = eff?.target as HTMLElement | null;
        if (!eff || !track) continue;
        const timing = eff.getComputedTiming();
        const D = Number(timing.duration);
        const loop = track.offsetWidth / COPIES; // one full set of photos, in pixels
        if (!D || !loop) continue;
        // The back row sits further away, so it follows more slowly. It already drifts the other way.
        const far = !!track.closest(".photo-reel-row--back");
        const sign = timing.direction === "reverse" ? 1 : -1;
        const dt = sign * (far ? 0.45 : 1) * dx * (D / loop);
        const now = Number(a.currentTime ?? 0);
        // Keep the clock inside the running part of the loop, so it never falls before the start.
        a.currentTime = ((((now + dt) % D) + D) % D) + D;
      }
    };

    let raf = 0;
    let wheelTimer = 0;
    let pointer = -1;
    let startX = 0;
    let lastX = 0;
    let lastT = 0;
    let vel = 0; // pixels per millisecond
    let moved = false;

    const settle = () => root.classList.remove("is-dragging", "is-grabbing");
    const stopGlide = () => {
      if (raf) window.cancelAnimationFrame(raf);
      raf = 0;
    };
    const glide = (v0: number) => {
      let v = Math.max(-4, Math.min(4, v0));
      let last = performance.now();
      const step = (now: number) => {
        const dt = Math.min(now - last, 50);
        last = now;
        shift(v * dt);
        v *= Math.exp(-dt / 380);
        if (Math.abs(v) > 0.03) {
          raf = window.requestAnimationFrame(step);
        } else {
          raf = 0;
          settle();
        }
      };
      raf = window.requestAnimationFrame(step);
    };

    const onDown = (e: PointerEvent) => {
      if (pointer !== -1) return;
      if (e.pointerType === "mouse" && e.button !== 0) return;
      stopGlide();
      collect();
      pointer = e.pointerId;
      startX = lastX = e.clientX;
      lastT = performance.now();
      vel = 0;
      moved = false;
      try {
        row.setPointerCapture(e.pointerId);
      } catch {
        /* the pointer may already be gone */
      }
    };
    const onMove = (e: PointerEvent) => {
      if (e.pointerId !== pointer) return;
      const now = performance.now();
      if (!moved) {
        // A small slop, so a tap does not count as a drag.
        if (Math.abs(e.clientX - startX) < 4) return;
        moved = true;
        root.classList.add("is-dragging", "is-grabbing");
      }
      const dx = e.clientX - lastX;
      const dt = Math.max(now - lastT, 1);
      shift(dx);
      vel = vel * 0.6 + (dx / dt) * 0.4;
      lastX = e.clientX;
      lastT = now;
    };
    const onUp = (e: PointerEvent) => {
      if (e.pointerId !== pointer) return;
      pointer = -1;
      root.classList.remove("is-grabbing");
      if (!moved) {
        // Only a tap, or the page took the touch for a vertical scroll. Nothing to glide.
        settle();
        return;
      }
      // Glide on only if the finger was still moving when it lifted.
      if (e.type === "pointerup" && performance.now() - lastT < 80 && Math.abs(vel) > 0.05) {
        glide(vel);
      } else {
        settle();
      }
    };

    // Two fingers on a trackpad, or a sideways wheel: move the photos, leave the browser's back swipe alone.
    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaX) <= Math.abs(e.deltaY) || e.deltaX === 0) return;
      e.preventDefault();
      stopGlide();
      if (!root.classList.contains("is-dragging")) {
        collect();
        root.classList.add("is-dragging");
      }
      shift(-e.deltaX);
      window.clearTimeout(wheelTimer);
      wheelTimer = window.setTimeout(settle, 450);
    };

    row.addEventListener("pointerdown", onDown);
    row.addEventListener("pointermove", onMove);
    row.addEventListener("pointerup", onUp);
    row.addEventListener("pointercancel", onUp);
    row.addEventListener("wheel", onWheel, { passive: false });
    return () => {
      row.removeEventListener("pointerdown", onDown);
      row.removeEventListener("pointermove", onMove);
      row.removeEventListener("pointerup", onUp);
      row.removeEventListener("pointercancel", onUp);
      row.removeEventListener("wheel", onWheel);
      stopGlide();
      window.clearTimeout(wheelTimer);
      settle();
    };
  }, []);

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
        ref={frontRef}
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
