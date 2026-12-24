// Bot protection for the contact form (and the PriFit waitlist, which posts to it). Server only.
//
// Three layers:
//   1. Honeypot fields that people never see. Anything typed there means a bot.
//   2. A time check: the page reports how long the form was open. Bots that post
//      straight to the endpoint send nothing, and scripted fills are faster than people.
//   3. Cloudflare Turnstile, switched on only when both TURNSTILE_SITE_KEY and
//      TURNSTILE_SECRET_KEY are set in the host's environment variables.

import { clean } from "~/utils/forms.server";

/** Field names of the hidden traps. "website" looks like a real field to a bot. */
export const HONEYPOT_FIELDS = ["hp_field", "website"] as const;

/** Name of the field that carries how long the form was open, in milliseconds. */
export const ELAPSED_FIELD = "form_elapsed";

/** Faster than this, a person cannot have filled in the form. */
const MIN_FILL_MS = 3000;

const SITEVERIFY_URL = "https://challenges.cloudflare.com/turnstile/v0/siteverify";

/** True when the submission tripped a trap and should be dropped without telling the sender. */
export function looksLikeBot(formData: FormData) {
  if (HONEYPOT_FIELDS.some((field) => clean(formData.get(field), 200))) return true;

  const elapsed = Number(clean(formData.get(ELAPSED_FIELD), 20));
  if (!Number.isFinite(elapsed) || elapsed < MIN_FILL_MS) return true;

  return false;
}

/** Turnstile runs only when both keys are present, so the site works before they are added. */
export function turnstileEnabled() {
  return Boolean(process.env.TURNSTILE_SITE_KEY && process.env.TURNSTILE_SECRET_KEY);
}

/** The public site key for the browser widget, or null when Turnstile is off. */
export function turnstileSiteKey() {
  return turnstileEnabled() ? (process.env.TURNSTILE_SITE_KEY as string) : null;
}

/** Checks the Turnstile token with Cloudflare. Returns true when Turnstile is off. */
export async function verifyTurnstile(formData: FormData, request: Request) {
  if (!turnstileEnabled()) return true;

  const token = clean(formData.get("cf-turnstile-response"), 2048);
  if (!token) return false;

  const body = new URLSearchParams({
    secret: process.env.TURNSTILE_SECRET_KEY as string,
    response: token,
  });
  const ip =
    request.headers.get("x-nf-client-connection-ip") ||
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  if (ip) body.set("remoteip", ip);

  try {
    const res = await fetch(SITEVERIFY_URL, { method: "POST", body });
    const data = (await res.json()) as { success?: boolean; "error-codes"?: string[] };
    if (!data.success) console.warn("Turnstile rejected a submission:", data["error-codes"]);
    return data.success === true;
  } catch (error) {
    console.error("Turnstile check failed:", error);
    return false;
  }
}
