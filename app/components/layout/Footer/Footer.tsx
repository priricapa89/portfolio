import { Link } from "react-router";
import "./Footer.css";
import { useLang } from "~/i18n/LanguageContext";
import { LegalLinks } from "~/components/legal/LegalLinks";

export function Footer() {
  const { t } = useLang();

  return (
    <footer className="site-footer">
      <div className="footer-cols">
        <div className="footer-brand">
          <div className="footer-wordmark">PRICAPA</div>
          <p>
            {t(
              "Independent strategy and advisory. Boston.",
              "Estrategia y asesoría independiente. Boston.",
            )}
          </p>
          <a className="footer-mail" href="mailto:pricilla.ricapa@pricapa.com">
            pricilla.ricapa@pricapa.com
          </a>
        </div>
        <div className="footer-col">
          <h2>{t("Advisory and speaking", "Asesoría y conferencias")}</h2>
          <a href="/#services">{t("Services", "Servicios")}</a>
          <a href="/#pricing">{t("Pricing", "Precios")}</a>
          <a href="/#services">{t("Speaking", "Conferencias")}</a>
          <a href="/#contact">{t("Contact", "Contacto")}</a>
        </div>
        <div className="footer-col">
          <h2>Research</h2>
          <Link to="/AIinfra">{t("AI Infrastructure", "Infraestructura de IA")}</Link>
          <a href="https://pricapa.substack.com" target="_blank" rel="noreferrer">
            Substack
          </a>
          <a href="https://www.linkedin.com/in/pricilla-ricapa/" target="_blank" rel="noreferrer">
            LinkedIn
          </a>
          <a href="/#topics">{t("Research & writing", "Investigación y escritura")}</a>
        </div>
        <div className="footer-col">
          <h2>{t("About", "Acerca de")}</h2>
          <Link to="/about">{t("About us", "Quiénes somos")}</Link>
          <a href="/#credentials">{t("Credentials", "Credenciales")}</a>
          <a href="/#events">In the room</a>
        </div>
        <div className="footer-col">
          <h2>{t("Other projects", "Otros proyectos")}</h2>
          <a href="/prifit" target="_blank" rel="noreferrer">
            PriFit
          </a>
          <Link to="/claude-community-boston">Claude Community Boston</Link>
          <span className="footer-note">
            {t(
              "Independent volunteer initiative. Not an Anthropic site.",
              "Iniciativa voluntaria independiente. No es un sitio de Anthropic.",
            )}
          </span>
        </div>
      </div>
      <div className="footer-bar">
        <p>
          {t(
            "Pricapa is the independent advisory practice of Pricilla Ricapa, Boston, Massachusetts, USA.",
            "Pricapa es la práctica independiente de asesoría de Pricilla Ricapa, Boston, Massachusetts, EE. UU.",
          )}
        </p>
        <LegalLinks />
        <span>© 2026 Pricapa</span>
      </div>
    </footer>
  );
}
