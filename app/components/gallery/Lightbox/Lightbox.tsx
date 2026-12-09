import { useEffect, useRef } from "react";
import "./Lightbox.css";
import type { LightboxState } from "../types";

export function Lightbox({ state, onClose }: { state: LightboxState | null; onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const open = state !== null;

  // Move focus into the dialog, keep it there, and give it back when the dialog closes.
  // Escape is handled by the gallery page.
  useEffect(() => {
    if (!open) return;
    const previous = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    function holdFocus(e: KeyboardEvent) {
      // The close button is the only control, so Tab stays on it.
      if (e.key === "Tab") {
        e.preventDefault();
        closeRef.current?.focus();
      }
    }
    document.addEventListener("keydown", holdFocus);
    return () => {
      document.removeEventListener("keydown", holdFocus);
      previous?.focus();
    };
  }, [open]);

  if (!state) return null;

  return (
    <div
      className="lb"
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div className="lb-wrap" role="dialog" aria-modal="true" aria-label={state.cap}>
        <button type="button" ref={closeRef} className="lb-close" onClick={onClose} aria-label="Close photo">
          <span aria-hidden="true">✕</span>
        </button>
        <img src={state.src} alt={state.alt} />
        <div className="lb-info">
          <div className="lb-cap">{state.cap}</div>
          <div className="lb-ctx">{state.ctx}</div>
        </div>
      </div>
    </div>
  );
}
