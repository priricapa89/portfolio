import { createContext, useContext, useEffect, useRef, useState } from "react";
import { Link } from "react-router";
import "./Consent.css";
import { useLang } from "~/i18n/LanguageContext";
import {
  loadAnalytics,
  removeAnalytics,
  readChoice,
  saveChoice,
  browserSaysNoTracking,
  type Choice,
} from "./analytics";

interface ConsentValue {
  /** Reopen the banner so a visitor can change their mind. */
  openSettings: () => void;
}

const ConsentContext = createContext<ConsentValue>({ openSettings: () => {} });

export function useConsent() {
  return useContext(ConsentContext);
}

/**
 * Google Analytics stays off until the visitor accepts it. The banner is not
 * modal: the page stays usable, and ignoring the banner means "no".
 */
export function ConsentProvider({ children }: { children: React.ReactNode }) {
  const { t } = useLang();
  const [open, setOpen] = useState(false);
  const [choice, setChoice] = useState<Choice | null>(null);
  const [reopened, setReopened] = useState(false);
  const bannerRef = useRef<HTMLDivElement>(null);
  const openerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const saved = readChoice();
    setChoice(saved);
    if (saved === "granted") {
      loadAnalytics();
      return;
    }
    removeAnalytics();
    if (!saved && !browserSaysNoTracking()) setOpen(true);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("has-consent-banner", open);
    if (open && reopened) bannerRef.current?.focus();
  }, [open, reopened]);

  function decide(next: Choice) {
    saveChoice(next);
    setChoice(next);
    if (next === "granted") loadAnalytics();
    else removeAnalytics();
    setOpen(false);
    setReopened(false);
    openerRef.current?.focus();
    openerRef.current = null;
  }

  function openSettings() {
    openerRef.current = document.activeElement as HTMLElement | null;
    setReopened(true);
    setOpen(true);
    bannerRef.current?.focus();
  }

  return (
    <ConsentContext.Provider value={{ openSettings }}>
      {open && (
        <div
          className="consent"
          role="region"
          aria-label={t("Cookie choices", "Opciones de cookies")}
          ref={bannerRef}
          tabIndex={-1}
        >
          <p>
            {t(
              "Analytics cookies stay off unless you accept.",
              "Las cookies de analítica quedan apagadas si no aceptas.",
            )}{" "}
            <Link to="/cookies">{t("Cookie policy", "Política de cookies")}</Link>
          </p>
          {reopened && (
            <p className="consent-state">
              {choice === "granted"
                ? t("Analytics is on for this browser.", "La analítica está activada en este navegador.")
                : t("Analytics is off for this browser.", "La analítica está desactivada en este navegador.")}
            </p>
          )}
          <div className="consent-actions">
            <button type="button" aria-label={t("Accept analytics", "Aceptar analítica")} onClick={() => decide("granted")}>
              {t("Accept", "Aceptar")}
            </button>
            <button type="button" aria-label={t("Reject analytics", "Rechazar analítica")} onClick={() => decide("denied")}>
              {t("Reject", "Rechazar")}
            </button>
          </div>
        </div>
      )}
      {children}
    </ConsentContext.Provider>
  );
}

export function CookieSettingsButton({ className }: { className?: string }) {
  const { openSettings } = useConsent();
  const { t } = useLang();
  return (
    <button type="button" className={className ?? "cookie-settings-btn"} onClick={openSettings}>
      {t("Cookie settings", "Configurar cookies")}
    </button>
  );
}
