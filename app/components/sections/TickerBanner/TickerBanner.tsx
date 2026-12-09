import "./TickerBanner.css";
import { MotionToggle } from "../../ui/MotionToggle/MotionToggle";
import { useLang } from "~/i18n/LanguageContext";

const TICKER_ITEMS = [
  "WEF Davos 2025",
  "MIT",
  "Harvard",
  "TEDxMIT & TEDxBoston",
  "IEEE",
  "Quantum & AI Impact Series",
  "Dassault Systèmes",
];

export function TickerBanner() {
  // Duplicate items to create the seamless loop effect. The copy is hidden from screen readers.
  const items = [...TICKER_ITEMS, ...TICKER_ITEMS];
  const { t } = useLang();

  return (
    <div className="ticker-wrap" role="group" aria-label={t("Events I have attended", "Eventos a los que he asistido")}>
      <div className="ticker">
        {items.map((item, i) => (
          <span className="ticker-item" key={i} aria-hidden={i >= TICKER_ITEMS.length || undefined}>
            <b aria-hidden="true">✦</b> {item}
          </span>
        ))}
      </div>
      <MotionToggle className="ticker-toggle" />
    </div>
  );
}
