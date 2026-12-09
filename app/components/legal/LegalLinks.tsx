import { Link } from "react-router";
import "./LegalLinks.css";
import { useLang } from "~/i18n/LanguageContext";
import { CookieSettingsButton } from "~/components/consent/ConsentContext";

/** Policy links and the cookie settings control, used in every footer. */
export function LegalLinks() {
  const { t } = useLang();
  return (
    <div className="legal-links" role="navigation" aria-label={t("Legal", "Legal")}>
      <Link to="/privacy">{t("Privacy", "Privacidad")}</Link>
      <Link to="/terms">{t("Terms", "Términos")}</Link>
      <Link to="/cookies">{t("Cookies", "Cookies")}</Link>
      <Link to="/refunds">{t("Refunds", "Reembolsos")}</Link>
      <Link to="/image-copyright">{t("Image copyright", "Créditos de imágenes")}</Link>
      <CookieSettingsButton />
    </div>
  );
}
