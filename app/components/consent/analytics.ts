/** Google Analytics loading and the visitor's stored choice. Browser only. */

export const GA_ID = "G-L42XYYXSN9";
const STORAGE_KEY = "pricapa-consent";
const VERSION = 1;

export type Choice = "granted" | "denied";

type AnalyticsWindow = Window & {
  dataLayer?: unknown[];
  gtag?: (...args: unknown[]) => void;
  __gaLoaded?: boolean;
} & Record<string, unknown>;

export function readChoice(): Choice | null {
  try {
    const saved = JSON.parse(window.localStorage.getItem(STORAGE_KEY) ?? "null");
    if (saved?.v === VERSION && (saved.analytics === "granted" || saved.analytics === "denied")) {
      return saved.analytics;
    }
  } catch {
    /* storage unavailable or unreadable: treat as no choice */
  }
  return null;
}

export function saveChoice(choice: Choice) {
  try {
    window.localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ analytics: choice, at: new Date().toISOString(), v: VERSION }),
    );
  } catch {
    /* ignore */
  }
}

/** Global Privacy Control or Do Not Track: leave analytics off and do not ask. */
export function browserSaysNoTracking() {
  const nav = navigator as Navigator & { globalPrivacyControl?: boolean };
  return nav.globalPrivacyControl === true || nav.doNotTrack === "1";
}

export function loadAnalytics() {
  const w = window as unknown as AnalyticsWindow;
  w[`ga-disable-${GA_ID}`] = false;
  if (w.__gaLoaded) return;
  w.__gaLoaded = true;
  w.dataLayer = w.dataLayer || [];
  w.gtag = function gtag() {
    // gtag.js expects the arguments object itself, not an array.
    // eslint-disable-next-line prefer-rest-params
    w.dataLayer!.push(arguments);
  };
  w.gtag("js", new Date());
  w.gtag("config", GA_ID, {
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
  });
  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
  document.head.appendChild(script);
}

/** Stop further hits and delete Analytics cookies, including ones set before this banner existed. */
export function removeAnalytics() {
  const w = window as unknown as AnalyticsWindow;
  w[`ga-disable-${GA_ID}`] = true;
  const host = window.location.hostname;
  const domains = ["", host, `.${host}`, `.${host.split(".").slice(-2).join(".")}`];
  for (const part of document.cookie.split(";")) {
    const name = part.split("=")[0].trim();
    if (name !== "_ga" && !name.startsWith("_ga_") && name !== "_gid") continue;
    for (const domain of domains) {
      document.cookie = `${name}=; Max-Age=0; path=/${domain ? `; domain=${domain}` : ""}`;
    }
  }
}
