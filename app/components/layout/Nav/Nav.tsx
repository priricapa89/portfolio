import { useState, useRef, useEffect } from "react";
import { Link } from "react-router";
import "./Nav.css";
import { LogoBrand } from "../../ui/LogoBrand/LogoBrand";
import { useContactModal } from "../../ui/ContactModal/ContactModalContext";
import { useLang } from "~/i18n/LanguageContext";
import { GALLERY_VISIBLE } from "~/data/gallery";

interface MenuLink {
  en: string;
  es: string;
  /** Hash links start with "/#" so they also work from /about. */
  href: string;
  /** Client-side route (rendered with <Link>). */
  route?: boolean;
  /** Opens in a new tab. */
  external?: boolean;
  /** Set to false to keep an entry in the file but hide it from the menu. */
  visible?: boolean;
  /** Highlighted entry with a small live indicator and animated underline. */
  featured?: boolean;
}

interface MenuGroup {
  en: string;
  es: string;
  links: MenuLink[];
  note?: { en: string; es: string };
}

// The whole business in one place. Add a line to add a link.
const MENU: MenuGroup[] = [
  {
    en: "Advisory and speaking",
    es: "Asesoría y conferencias",
    links: [
      { en: "Home", es: "Inicio", href: "/" },
      { en: "Ways to work together", es: "Formas de colaborar", href: "/#services" },
      { en: "Pricing", es: "Precios", href: "/#pricing" },
            { en: "NEMBC 2026 resources", es: "Recursos NEMBC 2026", href: "/nembc", route: true },
      { en: "Contact", es: "Contacto", href: "/#contact" },
    ],
  },
  {
    en: "Research",
    es: "Research",
    links: [
      { en: "AI Infrastructure", es: "Infraestructura de IA", href: "/AIinfra", route: true, featured: true },
      { en: "AI Capital", es: "AI Capital", href: "/capital", route: true },
      { en: "Research & writing", es: "Investigación y escritura", href: "/#topics" },
      { en: "Substack", es: "Substack", href: "https://pricapa.substack.com", external: true },
      { en: "LinkedIn", es: "LinkedIn", href: "https://www.linkedin.com/in/pricilla-ricapa/", external: true },
      { en: "In the room", es: "En la sala", href: "/#events" },
      { en: "Photo diary", es: "Diario de fotos", href: "/gallery", route: true, visible: GALLERY_VISIBLE },
    ],
  },
  {
    en: "About",
    es: "Acerca de",
    links: [
      { en: "About us", es: "Quiénes somos", href: "/about", route: true },
      { en: "Credentials", es: "Credenciales", href: "/#credentials" },
    ],
  },
  {
    en: "Other ventures",
    es: "Otros emprendimientos",
    links: [
      { en: "PriFit", es: "PriFit", href: "/prifit", external: true },
      { en: "Claude Community Boston", es: "Claude Community Boston", href: "/claude-community-boston", route: true },
    ],
    note: {
      en: "Independent volunteer initiative",
      es: "Iniciativa voluntaria independiente",
    },
  },
];

export function Nav({ mainId = "main" }: { mainId?: string }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const { openContactModal } = useContactModal();
  const { lang, setLang, t } = useLang();

  useEffect(() => {
    function onOutsideClick(e: MouseEvent) {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    }
    function onEscape(e: KeyboardEvent) {
      if (e.key === "Escape") setMenuOpen(false);
    }
    document.addEventListener("mousedown", onOutsideClick);
    document.addEventListener("keydown", onEscape);
    return () => {
      document.removeEventListener("mousedown", onOutsideClick);
      document.removeEventListener("keydown", onEscape);
    };
  }, []);

  const close = () => setMenuOpen(false);

  return (
    <>
    <a href={`#${mainId}`} className="skip-link">
      {t("Skip to content", "Saltar al contenido")}
    </a>
    <nav ref={navRef} aria-label="Main">
      <a href="/" className="nav-logo" aria-label={t("PRicapa.com, home", "PRicapa.com, inicio")}>
        <LogoBrand />
      </a>
      <ul className="nav-links">
        <li><a href="/">{t("Home", "Inicio")}</a></li>
        <li><a href="/#services">{t("Services", "Servicios")}</a></li>
        <li><a href="/#pricing">{t("Pricing", "Precios")}</a></li>
        <li><Link to="/about">{t("About", "Acerca de")}</Link></li>
        <li>
          <Link to="/AIinfra" viewTransition className="nav-top-featured">
            <span className="nav-featured-dot" aria-hidden="true" />
            {t("AI Infrastructure", "Infraestructura de IA")}
          </Link>
        </li>
        <li><Link to="/capital">AI Capital</Link></li>
        <li><Link to="/claude-community-boston" className="nav-community">{t("Claude Community", "Claude Community")}</Link></li>
      </ul>
      <div className="nav-right">
        <div className="nav-lang" role="group" aria-label={t("Language", "Idioma")}>
          <button type="button" aria-pressed={lang === "en"} onClick={() => setLang("en")}>EN</button>
          <button type="button" aria-pressed={lang === "es"} onClick={() => setLang("es")}>ES</button>
        </div>
        <button type="button" className="nav-book" onClick={openContactModal}>
          {t("Book a call", "Agenda una llamada")}
        </button>
        <button
          type="button"
          className={`nav-menu-btn${menuOpen ? " is-open" : ""}`}
          onClick={() => setMenuOpen((o) => !o)}
          aria-expanded={menuOpen}
          aria-controls="nav-panel"
        >
          <span className="nav-menu-icon" aria-hidden="true">
            <span />
            <span />
            <span />
          </span>
          {t("Menu", "Menú")}
        </button>
      </div>
      <div id="nav-panel" className={`nav-panel${menuOpen ? " is-open" : ""}`} hidden={!menuOpen}>
        <div className="nav-panel-grid">
          {MENU.map((group) => (
            <div className="nav-panel-group" key={group.en}>
              <div className="nav-panel-label">{t(group.en, group.es)}</div>
              {group.links
                .filter((link) => link.visible !== false)
                .map((link) =>
                  link.route ? (
                    <Link
                      key={link.href}
                      to={link.href}
                      onClick={close}
                      viewTransition={link.featured || undefined}
                      className={link.featured ? "nav-featured" : undefined}
                    >
                      {link.featured && <span className="nav-featured-dot" aria-hidden="true" />}
                      <span className="nav-featured-text">{t(link.en, link.es)}</span>
                      {link.featured && <span className="nav-featured-tag">{t("New research", "Investigación nueva")}</span>}
                    </Link>
                  ) : (
                    <a
                      key={link.href}
                      href={link.href}
                      onClick={close}
                      target={link.external ? "_blank" : undefined}
                      rel={link.external ? "noreferrer" : undefined}
                    >
                      {t(link.en, link.es)}
                    </a>
                  ),
                )}
              {group.note && (
                <span className="nav-panel-note">{t(group.note.en, group.note.es)}</span>
              )}
            </div>
          ))}
        </div>
      </div>
    </nav>
    </>
  );
}
