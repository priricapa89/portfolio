import { useEffect, useRef } from "react";
import { useRouteLoaderData } from "react-router";

// Cloudflare Turnstile: a check that a person, not a bot, is sending the form.
// It renders only when the site has a Turnstile site key (see the root loader),
// and the script loads only on pages that show a form.

interface TurnstileApi {
  render: (el: HTMLElement, options: Record<string, unknown>) => string;
  reset: (id: string) => void;
  remove: (id: string) => void;
}

declare global {
  interface Window {
    turnstile?: TurnstileApi;
  }
}

const SCRIPT_SRC = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
let scriptPromise: Promise<TurnstileApi> | null = null;

function loadTurnstile() {
  if (window.turnstile) return Promise.resolve(window.turnstile);
  if (!scriptPromise) {
    scriptPromise = new Promise((resolve, reject) => {
      const script = document.createElement("script");
      script.src = SCRIPT_SRC;
      script.async = true;
      script.onload = () => (window.turnstile ? resolve(window.turnstile) : reject(new Error("Turnstile missing")));
      script.onerror = () => {
        scriptPromise = null;
        reject(new Error("Turnstile failed to load"));
      };
      document.head.appendChild(script);
    });
  }
  return scriptPromise;
}

/** The public site key from the root loader, or null when Turnstile is off. */
export function useTurnstileSiteKey() {
  const data = useRouteLoaderData("root") as { turnstileSiteKey?: string | null } | undefined;
  return data?.turnstileSiteKey ?? null;
}

interface TurnstileProps {
  siteKey: string;
  lang: "en" | "es";
  /** Change this value to get a fresh check, for example after a failed send. */
  resetSignal?: unknown;
  className?: string;
}

/**
 * Must sit inside the <form>: the widget adds a hidden "cf-turnstile-response"
 * field there, which the server checks with Cloudflare.
 */
export function Turnstile({ siteKey, lang, resetSignal, className }: TurnstileProps) {
  const ref = useRef<HTMLDivElement>(null);
  const widgetId = useRef<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    loadTurnstile()
      .then((api) => {
        if (cancelled || !ref.current) return;
        widgetId.current = api.render(ref.current, {
          sitekey: siteKey,
          language: lang,
          theme: "light",
          size: "flexible",
        });
      })
      .catch((error) => console.error(error));
    return () => {
      cancelled = true;
      if (widgetId.current && window.turnstile) window.turnstile.remove(widgetId.current);
      widgetId.current = null;
    };
  }, [siteKey, lang]);

  useEffect(() => {
    if (resetSignal && widgetId.current && window.turnstile) window.turnstile.reset(widgetId.current);
  }, [resetSignal]);

  return <div ref={ref} className={className} />;
}
