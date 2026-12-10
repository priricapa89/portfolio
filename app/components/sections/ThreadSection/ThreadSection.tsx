import { Link } from "react-router";
import "./ThreadSection.css";
import "../RoomSection/RoomSection.css";
import { SectionPill } from "../../ui/SectionPill/SectionPill";
import { useLang } from "~/i18n/LanguageContext";
import { InfrastructureCard } from "~/components/aiinfra/InfrastructureCard";
import "~/components/aiinfra/InfrastructureCard.css";
import { CapitalCard } from "./CapitalCard";

type Pair = [en: string, es: string];

interface Pillar {
  title: Pair;
  body: Pair;
  /** Optional photo for the card, e.g. "/my-photo.jpg". Without it the card shows a tinted panel. */
  image?: string;
  /** When set, the card links to this route (used for the Infrastructure research page). */
  to?: string;
  cta?: Pair;
}

const PILLARS: Pillar[] = [
  {
    title: ["Capital", "Capital"],
    body: ["Finance, investments and markets.", "Finanzas, inversiones y mercados."],
    image: "/pillars/capital.jpg",
    to: "/capital",
    cta: ["Explore Capital", "Explora Capital"],
  },
  {
    title: ["Intelligence", "Inteligencia"],
    body: ["AI, agents and architecture.", "IA, agentes y arquitectura."],
    image: "/pillars/intelligence.jpg",
    to: "#services",
    cta: ["See services and pricing", "Ver servicios y precios"],
  },
  {
    title: ["Infrastructure", "Infraestructura"],
    body: [
      "The physical systems powering intelligence: data centers, photonics and the economics of computing in orbit.",
      "Los sistemas físicos que impulsan la inteligencia: data centers, fotónica y la economía de computar en órbita.",
    ],
    image: "/pillars/infrastructure.jpg",
    to: "/AIinfra",
    cta: ["Explore the infrastructure", "Explora la infraestructura"],
  },
];

export function ThreadSection() {
  const { t, lang } = useLang();

  return (
    <section className="thread" id="thread">
      <div className="thread-top">
        <div className="thread-copy">
          <SectionPill>{t("The thread", "El hilo conductor")}</SectionPill>
          <h2>
            {lang === "es" ? (
              <>Inteligencia holística <em>y abundancia</em></>
            ) : (
              <>Holistic intelligence <em>and abundance</em></>
            )}
          </h2>
          <p className="thread-lead">
            {t(
              "Founded by a Peruvian-born economist with an operator’s perspective. Based in Boston.",
              "Fundada por una economista nacida en Perú, con mirada de operadora. Con base en Boston.",
            )}
          </p>
          <p>
            {t(
              "Our founder started in banking and credit rating, including Peru’s central bank. She then ran investor relations at Repsol Peru and managed treasury across several markets at Belcorp.",
              "Nuestra fundadora empezó en banca y clasificación de riesgo, incluido el banco central del Perú. Luego dirigió relación con inversionistas en Repsol Perú y gestionó la tesorería de varios mercados en Belcorp.",
            )}
          </p>
          <p>
            {t(
              "At Volvo Group she was Chief of Staff and originated Dr. Volvo, the company’s first AI diagnostic product. At Lumentum she led enterprise AI strategy, including a RAG system rolled out to teams across the company.",
              "En Volvo Group fue Chief of Staff y originó Dr. Volvo, el primer producto de diagnóstico con IA de la empresa. En Lumentum lideró la estrategia de IA empresarial, incluido un sistema RAG desplegado en equipos de toda la empresa.",
            )}
          </p>
          <Link className="btn-ghost thread-more" to="/about">
            {t("More about us →", "Más sobre nosotros →")}
          </Link>
        </div>
        <div className="thread-photo">
          <img
            src="/IIA-04-15-2025 - Profilepic.JPG"
            alt="Portrait of Pricilla Ricapa smiling with her arms crossed"
            loading="lazy"
          />
        </div>
      </div>
      <div className="thread-pillars">
        {PILLARS.map((pillar, i) => {
          if (pillar.title[0] === "Capital" && pillar.to && pillar.image && pillar.cta) {
            return (
              <CapitalCard
                key={pillar.title[0]}
                to={pillar.to}
                image={pillar.image}
                badge={t("Macro research", "Investigación macro")}
                label="Pricapa Capital"
                title={t(...pillar.title)}
                body={t(...pillar.body)}
                cta={t(...pillar.cta)}
              />
            );
          }
          if (pillar.to?.startsWith("#") && pillar.image && pillar.cta) {
            // Same page: jump to the services and prices.
            return (
              <a key={pillar.title[0]} href={pillar.to} className="thread-pillar infra-card">
                <div className="thread-media infra-card-media">
                  <img src={pillar.image} alt="" loading="lazy" />
                </div>
                <div className="thread-pillar-body infra-card-body">
                  <p className="infra-card-label">{t("AI services", "Servicios de IA")}</p>
                  <h3>{t(...pillar.title)}</h3>
                  <p>{t(...pillar.body)}</p>
                  <span className="infra-card-cta">
                    <span className="infra-card-cta-text">{t(...pillar.cta)}</span>
                    <span className="infra-card-arrow" aria-hidden="true">→</span>
                  </span>
                </div>
              </a>
            );
          }
          return pillar.to && pillar.image && pillar.cta ? (
            <InfrastructureCard
              key={pillar.title[0]}
              to={pillar.to}
              image={pillar.image}
              label={t("Research", "Investigación")}
              title={t(...pillar.title)}
              body={t(...pillar.body)}
              cta={t(...pillar.cta)}
            />
          ) : (
            <div className="thread-pillar" key={pillar.title[0]}>
              <div className="thread-media">
                {pillar.image ? (
                  <img src={pillar.image} alt="" loading="lazy" />
                ) : (
                  <span aria-hidden="true">0{i + 1}</span>
                )}
              </div>
              <div className="thread-pillar-body">
                <h3>{t(...pillar.title)}</h3>
                <p>{t(...pillar.body)}</p>
              </div>
            </div>
          );
        })}
      </div>
      <p className="swipe-hint" aria-hidden="true">{t("Swipe for more →", "Desliza para ver más →")}</p>
    </section>
  );
}
