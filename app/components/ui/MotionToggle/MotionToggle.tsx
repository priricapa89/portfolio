import { useSyncExternalStore } from "react";
import "./MotionToggle.css";
import { useLang } from "~/i18n/LanguageContext";

// Moving banners and looping animations stop while <html> has this class.
export const MOTION_PAUSED_CLASS = "motion-paused";
const listeners = new Set<() => void>();

function subscribe(onChange: () => void) {
  listeners.add(onChange);
  return () => {
    listeners.delete(onChange);
  };
}

const isPaused = () => document.documentElement.classList.contains(MOTION_PAUSED_CLASS);

/** Lets visitors stop anything that moves on its own. Every copy of the button stays in step. */
export function MotionToggle({ className }: { className?: string }) {
  const paused = useSyncExternalStore(subscribe, isPaused, () => false);
  const { t } = useLang();

  return (
    <button
      type="button"
      className={`motion-toggle${className ? ` ${className}` : ""}`}
      onClick={() => {
        document.documentElement.classList.toggle(MOTION_PAUSED_CLASS);
        listeners.forEach((listener) => listener());
      }}
    >
      {paused ? t("Play motion", "Reanudar movimiento") : t("Pause motion", "Pausar movimiento")}
    </button>
  );
}
