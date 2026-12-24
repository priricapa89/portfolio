import { useEffect, useRef } from "react";

/**
 * How many times the list is repeated inside a marquee. The row scrolls
 * sideways by itself, and people can also drag it with a mouse, swipe it,
 * use the trackpad or the arrow keys. The copies are identical, so the
 * position can jump by one list length without anyone seeing it.
 */
export const MARQUEE_COPIES = 6;

/**
 * Makes a row of tiles slide by itself and lets people move it by hand.
 * The row slides to the left. With `reverse` it slides to the right.
 * The element it is attached to is the scrolling window. Its first child is
 * the list of tiles (MARQUEE_COPIES copies of the same items).
 *
 * Pauses while the pointer is over the row, while a keyboard user is inside
 * it, while someone drags, swipes or scrolls, and when it is off screen.
 * With "reduce motion" on, nothing moves by itself (the CSS shows the list
 * wrapped instead).
 */
export function useMarquee<T extends HTMLElement>(secondsPerLoop: number, reverse = false) {
  const ref = useRef<T>(null);

  useEffect(() => {
    const el = ref.current;
    const track = el?.firstElementChild as HTMLElement | null | undefined;
    if (!el || !track) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let period = 0; // width of one copy of the list
    let pos = 0; // scroll position kept as a decimal, so slow speeds work
    let speed = 0;
    let raf = 0;
    let last = 0;
    let visible = true;
    let hovering = false;
    let focused = false;
    let dragging = false;
    let idleUntil = 0;
    let startX = 0;
    let startScroll = 0;
    let moved = false;
    let captured = false;
    let swallowClick = false;

    const measure = () => {
      const kids = track.children;
      const per = kids.length / MARQUEE_COPIES;
      if (!per || per !== Math.floor(per)) return;
      const next = (kids[per] as HTMLElement).offsetLeft - (kids[0] as HTMLElement).offsetLeft;
      if (next <= 0) return; // the copies are hidden (keyboard mode), so keep the old size
      // Keep the same place in the loop if the size changes.
      const phase = period ? (pos - period) / period : 0;
      period = next;
      speed = period / Math.max(secondsPerLoop, 1);
      pos = period + phase * period;
      el.scrollLeft = pos;
    };

    /** Keeps the position inside [period, 3 * period). Returns how far it jumped. */
    const wrap = () => {
      if (!period) return 0;
      let shift = 0;
      while (pos >= period * 3) {
        pos -= period;
        shift -= period;
      }
      while (pos < period) {
        pos += period;
        shift += period;
      }
      if (shift) el.scrollLeft = pos;
      return shift;
    };

    const pauseFor = (ms: number) => {
      idleUntil = performance.now() + ms;
    };

    const tick = (now: number) => {
      raf = requestAnimationFrame(tick);
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (!period || !visible || hovering || focused || dragging || now < idleUntil || document.hidden) return;
      pos += (reverse ? -speed : speed) * dt;
      wrap();
      el.scrollLeft = pos;
    };

    const onScroll = () => {
      // Our own steps differ from the real position by less than a pixel.
      // A bigger difference means a person moved the row.
      if (Math.abs(el.scrollLeft - pos) > 1.5) {
        pos = el.scrollLeft;
        const shift = wrap();
        if (dragging) startScroll += shift;
      }
    };

    const onPointerDown = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || e.button !== 0) return;
      dragging = true;
      moved = false;
      captured = false;
      startX = e.clientX;
      startScroll = el.scrollLeft;
    };
    const onPointerMove = (e: PointerEvent) => {
      if (!dragging) return;
      const dx = e.clientX - startX;
      if (!moved && Math.abs(dx) > 4) {
        moved = true;
        el.classList.add("is-dragging");
        // Only now take over the pointer, so a plain click still reaches the tile.
        el.setPointerCapture(e.pointerId);
        captured = true;
      }
      if (moved) el.scrollLeft = startScroll - dx;
    };
    const endDrag = (e: PointerEvent) => {
      if (!dragging) return;
      dragging = false;
      el.classList.remove("is-dragging");
      if (captured && el.hasPointerCapture(e.pointerId)) el.releasePointerCapture(e.pointerId);
      if (moved) {
        swallowClick = true;
        window.setTimeout(() => (swallowClick = false), 0);
      }
      pauseFor(1200);
    };
    const onClickCapture = (e: MouseEvent) => {
      if (!swallowClick) return;
      e.preventDefault();
      e.stopPropagation();
      swallowClick = false;
    };
    const onDragStart = (e: Event) => e.preventDefault();

    const onEnter = (e: PointerEvent) => {
      if (e.pointerType === "mouse") hovering = true;
    };
    const onLeave = (e: PointerEvent) => {
      if (e.pointerType === "mouse") hovering = false;
    };
    const onTouch = () => pauseFor(3000);
    const onWheel = () => pauseFor(2500);
    const onKey = () => pauseFor(4000);
    const onFocusIn = (e: FocusEvent) => {
      const t = e.target as HTMLElement;
      focused = t.matches(":focus-visible");
    };
    const onFocusOut = (e: FocusEvent) => {
      // Still inside the row (moving from one tile to the next)? Keep waiting.
      if (!(e.relatedTarget instanceof Node && el.contains(e.relatedTarget))) focused = false;
    };

    const io = new IntersectionObserver(([entry]) => (visible = entry.isIntersecting), { threshold: 0.01 });
    const ro = new ResizeObserver(measure);

    measure();
    io.observe(el);
    ro.observe(el);
    el.addEventListener("scroll", onScroll, { passive: true });
    el.addEventListener("pointerdown", onPointerDown);
    el.addEventListener("pointermove", onPointerMove);
    el.addEventListener("pointerup", endDrag);
    el.addEventListener("pointercancel", endDrag);
    el.addEventListener("pointerenter", onEnter);
    el.addEventListener("pointerleave", onLeave);
    el.addEventListener("click", onClickCapture, true);
    el.addEventListener("dragstart", onDragStart);
    el.addEventListener("touchstart", onTouch, { passive: true });
    el.addEventListener("touchmove", onTouch, { passive: true });
    el.addEventListener("touchend", onTouch, { passive: true });
    el.addEventListener("wheel", onWheel, { passive: true });
    el.addEventListener("keydown", onKey);
    el.addEventListener("focusin", onFocusIn);
    el.addEventListener("focusout", onFocusOut);
    raf = requestAnimationFrame((now) => {
      last = now;
      raf = requestAnimationFrame(tick);
    });

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      el.removeEventListener("scroll", onScroll);
      el.removeEventListener("pointerdown", onPointerDown);
      el.removeEventListener("pointermove", onPointerMove);
      el.removeEventListener("pointerup", endDrag);
      el.removeEventListener("pointercancel", endDrag);
      el.removeEventListener("pointerenter", onEnter);
      el.removeEventListener("pointerleave", onLeave);
      el.removeEventListener("click", onClickCapture, true);
      el.removeEventListener("dragstart", onDragStart);
      el.removeEventListener("touchstart", onTouch);
      el.removeEventListener("touchmove", onTouch);
      el.removeEventListener("touchend", onTouch);
      el.removeEventListener("wheel", onWheel);
      el.removeEventListener("keydown", onKey);
      el.removeEventListener("focusin", onFocusIn);
      el.removeEventListener("focusout", onFocusOut);
    };
  }, [secondsPerLoop, reverse]);

  return ref;
}
