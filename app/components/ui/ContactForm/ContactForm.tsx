import { useEffect, useRef } from "react";
import { useFetcher } from "react-router";
import { useLang } from "~/i18n/LanguageContext";
import { Turnstile, useTurnstileSiteKey } from "../Turnstile/Turnstile";

interface ContactActionData {
  success?: boolean;
  error?: string;
  errorEs?: string;
}

const TOPICS: [value: string, en: string, es: string][] = [
  ["Speaking / Panel", "Speaking / Panel", "Conferencia / Panel"],
  ["Strategic Advisory", "Strategic Advisory", "Asesoría estratégica"],
  ["Content Collaboration", "Content Collaboration", "Colaboración de contenido"],
  ["PriFit", "PriFit", "PriFit"],
  ["Other", "Other", "Otro"],
];

interface ContactFormProps {
  /** Keeps field ids unique when the page form and the pop-up are both open. */
  idPrefix: string;
  className: string;
  groupClass: string;
  sentClass: string;
  errorClass: string;
}

/** The one contact form, used on the home page and in the pop-up. */
export function ContactForm({ idPrefix, className, groupClass, sentClass, errorClass }: ContactFormProps) {
  const fetcher = useFetcher<ContactActionData>();
  const { t, lang } = useLang();
  const turnstileSiteKey = useTurnstileSiteKey();
  const openedAt = useRef<number | null>(null);
  const elapsedRef = useRef<HTMLInputElement>(null);
  const submitted = fetcher.data?.success === true;
  const submitting = fetcher.state !== "idle";
  const sentRef = useRef<HTMLDivElement>(null);
  const id = (name: string) => `${idPrefix}-${name}`;

  // Start the clock once the form is on screen; the server drops sends that come too fast.
  useEffect(() => {
    openedAt.current = Date.now();
  }, []);

  function onSubmit() {
    if (elapsedRef.current && openedAt.current !== null) {
      elapsedRef.current.value = String(Date.now() - openedAt.current);
    }
  }

  // The send button disappears on success, so move focus to the confirmation.
  useEffect(() => {
    if (submitted) sentRef.current?.focus();
  }, [submitted]);

  return (
    <fetcher.Form method="post" action="/api/contact" className={className} onSubmit={onSubmit}>
      {/* Traps for bots: off screen, hidden from screen readers and skipped by Tab. */}
      <div className="form-hp" aria-hidden="true">
        <input type="text" name="hp_field" tabIndex={-1} autoComplete="off" />
        <label htmlFor={id("website")}>Website</label>
        <input type="text" id={id("website")} name="website" tabIndex={-1} autoComplete="off" />
      </div>
      <input type="hidden" name="form_elapsed" ref={elapsedRef} defaultValue="" />
      <div className={groupClass}>
        <label htmlFor={id("name")}>{t("Name", "Nombre")}</label>
        <input type="text" id={id("name")} name="name" autoComplete="name" maxLength={120} required />
      </div>
      <div className={groupClass}>
        <label htmlFor={id("email")}>{t("Email", "Correo")}</label>
        <input type="email" id={id("email")} name="email" autoComplete="email" maxLength={254} required />
      </div>
      <div className={groupClass}>
        <label htmlFor={id("topic")}>{t("Topic (optional)", "Tema (opcional)")}</label>
        <select id={id("topic")} name="interest">
          <option value="">{t("Choose a topic", "Elige un tema")}</option>
          {TOPICS.map(([value, en, es]) => (
            <option key={value} value={value}>
              {t(en, es)}
            </option>
          ))}
        </select>
      </div>
      <div className={groupClass}>
        <label htmlFor={id("message")}>{t("Message", "Mensaje")}</label>
        <textarea id={id("message")} name="message" maxLength={5000} required />
      </div>
      <div className="form-consent">
        <input type="checkbox" id={id("consent")} name="consent" value="yes" required />
        <label htmlFor={id("consent")}>
          {t("I agree that my details can be used to reply to me, as described in the ", "Acepto que se usen mis datos para responderme, como se describe en la ")}
          <a href="/privacy" target="_blank" rel="noopener">
            {t("privacy policy (opens in a new tab)", "política de privacidad (se abre en otra pestaña)")}
          </a>
          .
        </label>
      </div>
      {turnstileSiteKey && !submitted && (
        <Turnstile
          siteKey={turnstileSiteKey}
          lang={lang}
          resetSignal={fetcher.data?.error ? fetcher.data : undefined}
          className="form-turnstile"
        />
      )}
      {fetcher.data?.error && (
        <p className={errorClass} role="alert">
          {t(fetcher.data.error, fetcher.data.errorEs ?? fetcher.data.error)}
        </p>
      )}
      {submitted ? (
        <div className={sentClass} ref={sentRef} tabIndex={-1} role="status">
          {t(
            "Message sent. We'll get back to you within 48 hours. You can also write to us at ",
            "Mensaje enviado. Te responderemos en 48 horas. También puedes escribirnos a ",
          )}
          <a href="mailto:pricilla.ricapa@pricapa.com">pricilla.ricapa@pricapa.com</a>.
        </div>
      ) : (
        <button type="submit" className="btn-primary" disabled={submitting}>
          {submitting ? t("Sending…", "Enviando…") : t("Send message", "Enviar mensaje")}
        </button>
      )}
    </fetcher.Form>
  );
}
