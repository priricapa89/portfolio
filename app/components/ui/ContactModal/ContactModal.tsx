import { useEffect, useRef } from "react";
import "./ContactModal.css";
import { ContactForm } from "../ContactForm/ContactForm";
import { useLang } from "~/i18n/LanguageContext";

interface ContactModalProps {
  onClose: () => void;
}

const FOCUSABLE = 'a[href], button:not([disabled]), input:not([tabindex="-1"]), select, textarea';

export function ContactModal({ onClose }: ContactModalProps) {
  const { t } = useLang();
  const modalRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef(onClose);
  closeRef.current = onClose;

  // Move focus into the dialog, keep Tab inside it, and give focus back on close.
  useEffect(() => {
    const opener = document.activeElement as HTMLElement | null;
    modalRef.current?.focus();

    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") closeRef.current();
      if (e.key !== "Tab" || !modalRef.current) return;
      const items = [...modalRef.current.querySelectorAll<HTMLElement>(FOCUSABLE)];
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      const active = document.activeElement;
      const outside = !modalRef.current.contains(active);
      if (e.shiftKey && (active === first || active === modalRef.current || outside)) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && (active === last || outside)) {
        e.preventDefault();
        first.focus();
      }
    }
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      opener?.focus();
    };
  }, []);

  return (
    <div className="cmodal-backdrop" onMouseDown={onClose}>
      <div
        className="cmodal"
        ref={modalRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="cmodal-title"
        tabIndex={-1}
        onMouseDown={(e) => e.stopPropagation()}
      >
        <button type="button" className="cmodal-close" onClick={onClose} aria-label={t("Close", "Cerrar")}>
          <span aria-hidden="true">✕</span>
        </button>
        <div className="cmodal-inner">
          <div className="cmodal-info">
            <h2 id="cmodal-title">
              {t("Let's work ", "Trabajemos ")}
              <em>{t("together", "juntos")}</em>
            </h2>
            <p>
              {t(
                "Whether you're booking a talk, exploring advisory work, or collaborating on content, we'd love to hear from you. We typically reply within 48 hours.",
                "Si quieres reservar una charla, explorar una asesoría o colaborar en contenido, nos encantará saber de ti. Solemos responder en 48 horas.",
              )}
            </p>
            <div className="cmodal-links">
              <a href="https://www.linkedin.com/in/pricilla-ricapa/" target="_blank" rel="noreferrer">
                LinkedIn: Pricilla Ricapa
              </a>
              <a href="https://www.instagram.com/pri_ricapa/" target="_blank" rel="noreferrer">
                Instagram: @pri_ricapa
              </a>
            </div>
          </div>
          <ContactForm
            idPrefix="cm"
            className="cmodal-form"
            groupClass="cmodal-group"
            sentClass="cmodal-sent"
            errorClass="cmodal-error"
          />
        </div>
      </div>
    </div>
  );
}
