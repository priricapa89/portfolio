import "./ContactSection.css";
import { SectionPill } from "../../ui/SectionPill/SectionPill";
import { ContactForm } from "../../ui/ContactForm/ContactForm";
import { useLang } from "~/i18n/LanguageContext";

export function ContactSection() {
  const { t } = useLang();

  return (
    <section className="contact" id="contact">
      <SectionPill>{t("Contact", "Contacto")}</SectionPill>
      <div className="contact-grid">
        <div className="contact-info">
          <h2>
            {t("Let's work ", "Trabajemos ")}
            <em>{t("together", "juntos")}</em>
          </h2>
          <p>
            {t(
              "Whether you're booking a talk, exploring advisory work, or collaborating on content, we'd love to hear from you. We typically reply within 48 hours.",
              "Si quieres reservar una charla, explorar una asesoría o colaborar en contenido, nos encantará saber de ti. Solemos responder en 48 horas.",
            )}
          </p>
        </div>
        <ContactForm
          idPrefix="contact"
          className="contact-form"
          groupClass="form-group"
          sentClass="contact-sent"
          errorClass="contact-sent contact-error"
        />
      </div>
    </section>
  );
}
