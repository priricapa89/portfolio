import type { ReactNode } from "react";
import "./HeroSection.css";
import { useLang } from "~/i18n/LanguageContext";
import { PhotoReel, type ReelShot } from "~/components/ui/PhotoReel/PhotoReel";

/**
 * The top of the home page: a dark stage with the title and photos from events drifting behind it.
 * Whatever is passed as children (the "In the room with" logos) sits along the bottom of the photos.
 */
export function HeroSection({ children }: { children?: ReactNode }) {
  const { t } = useLang();

  // Photos already used on this site. The alt text says only what the photo shows.
  const shots: ReelShot[] = [
    {
      src: "/events/hero-davos.webp",
      alt: t(
        "Pricilla Ricapa on a walkway in Davos, with a World Economic Forum Annual Meeting banner behind her",
        "Pricilla Ricapa en una pasarela de Davos, con un cartel del Foro Económico Mundial detrás",
      ),
      pos: "30% 55%",
      lift: 0,
      float: 7.4,
      delay: -1,
      turn: -6,
    },
    {
      src: "/events/mit-future-fest.webp",
      alt: t(
        "Pricilla smiling in front of an MIT Future Fest backdrop, wearing a festival badge",
        "Pricilla sonriendo frente a un panel de MIT Future Fest, con la credencial del festival",
      ),
      pos: "60% 30%",
      lift: 34,
      float: 8.6,
      delay: -4,
      turn: 4,
    },
    {
      src: "/events/hero-tedx.webp",
      alt: t("Pricilla smiling beside a large handmade globe", "Pricilla sonriendo junto a un globo terráqueo grande hecho a mano"),
      pos: "50% 30%",
      lift: -10,
      float: 6.8,
      delay: -2.5,
      turn: -3,
    },
    {
      src: "/events/hero-iia.webp",
      alt: t(
        "Pricilla seated on a stage in front of an Imagination in Action sign",
        "Pricilla sentada en un escenario frente a un letrero de Imagination in Action",
      ),
      pos: "55% 45%",
      lift: 26,
      float: 9.2,
      delay: -6,
      turn: 6,
    },
    {
      src: "/events/massrobotics.webp",
      alt: t(
        "Pricilla seated on a sofa beside a small humanoid robot, under a MassRobotics sign",
        "Pricilla sentada en un sofá junto a un pequeño robot humanoide, bajo el letrero de MassRobotics",
      ),
      pos: "60% 55%",
      lift: 6,
      float: 7.9,
      delay: -3,
      turn: -4,
    },
    {
      src: "/events/gai-world.webp",
      alt: t(
        "Pricilla wearing a conference badge in front of a GAI World backdrop",
        "Pricilla con la credencial de la conferencia frente a un panel de GAI World",
      ),
      pos: "50% 45%",
      lift: 20,
      float: 8.2,
      delay: -5,
      turn: 5,
    },
    {
      src: "/events/hero-davos-forum.webp",
      alt: t(
        "Pricilla in front of an Architects of the Global Future backdrop in Davos",
        "Pricilla frente a un panel de Architects of the Global Future en Davos",
      ),
      pos: "50% 30%",
      lift: -4,
      float: 7.1,
      delay: -2,
      turn: -5,
    },
  ];

  return (
    <section className="hero hero--reel" id="home" aria-labelledby="hero-title">
      <div className="hero-stage">
        <PhotoReel
          shots={shots}
          label={t("Photos from events where Pricilla has spoken or taken part", "Fotos de eventos en los que Pricilla ha hablado o participado")}
          playLabel={t("Play the moving photos", "Reanudar las fotos en movimiento")}
          pauseLabel={t("Pause the moving photos", "Pausar las fotos en movimiento")}
        />

        <div className="hero-stage-text">
          <h1 id="hero-title">
            {t("From AI strategy to real ", "De la estrategia de IA a la ")}
            <span className="hl">{t("execution", "ejecución real")}</span>
          </h1>
          <p className="hero-sub">{t("Make AI work for your business.", "Haz que la IA funcione para tu negocio.")}</p>
          <div className="hero-btns">
            <a href="#services" className="btn-primary">
              {t("Explore services", "Ver servicios")}
            </a>
            <a href="#pricing" className="btn-ghost">
              {t("View pricing", "Ver precios")}
            </a>
          </div>
        </div>

        {children && <div className="hero-dock">{children}</div>}
      </div>

      <div className="hero-after">
        <p className="hero-desc">
          {t(
            "I help companies navigate AI transformation through strategic advisory, executive workshops and agentic AI solutions, connecting business priorities with practical execution.",
            "Ayudo a empresas a navegar su transformación con IA mediante asesoría estratégica, talleres ejecutivos y soluciones de IA agéntica, conectando las prioridades del negocio con la ejecución práctica.",
          )}
        </p>
      </div>
    </section>
  );
}
