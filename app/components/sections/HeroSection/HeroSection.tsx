import type { ReactNode } from "react";
import "./HeroSection.css";
import { useLang } from "~/i18n/LanguageContext";
import { PhotoReel, type ReelShot } from "~/components/ui/PhotoReel/PhotoReel";

/**
 * The top of the home page: a dark stage with the title, and event photos drifting below it.
 * Whatever is passed as children (the "In the room with" logos) sits in its own dark band under the photos,
 * with space between the two.
 */
export function HeroSection({ children }: { children?: ReactNode }) {
  const { t } = useLang();

  // Leadership photos only: on stage, on a panel, presenting, and one portrait.
  // The alt text says only what each photo shows.
  const shots: ReelShot[] = [
    {
      src: "/events/hero-davos-stage.webp",
      alt: t(
        "Pricilla Ricapa standing beside a podium on stage at the Imagination in Action AI Summit in Davos",
        "Pricilla Ricapa de pie junto a un podio en el escenario del AI Summit de Imagination in Action en Davos",
      ),
      pos: "50% 40%",
      lift: 2,
      float: 7.4,
      delay: -1,
      turn: -2,
    },
    {
      src: "/events/ccb-workshop-workflow.webp",
      alt: t(
        "Pricilla speaking to the room at the Claude Community Boston workshop, gesturing as she explains",
        "Pricilla hablando ante la sala en el taller de Claude Community Boston, gesticulando mientras explica",
      ),
      pos: "50% 30%",
      lift: 9,
      float: 8.6,
      delay: -4,
      turn: 2,
    },
    {
      src: "/events/hero-kresge-stage.webp",
      alt: t(
        "Pricilla standing on a stage at MIT Kresge Auditorium, with a Planet Action screen above her",
        "Pricilla de pie en un escenario del MIT Kresge Auditorium, con una pantalla de Planet Action encima",
      ),
      pos: "50% 45%",
      lift: 0,
      float: 6.8,
      delay: -2.5,
      turn: -2,
    },
    {
      src: "/events/hero-davos-backdrop.webp",
      alt: t(
        "Pricilla smiling in front of the Architects of the Global Future backdrop at the Davos AI Summit",
        "Pricilla sonriendo frente al panel Architects of the Global Future en el AI Summit de Davos",
      ),
      pos: "50% 55%",
      lift: 7,
      float: 9.2,
      delay: -6,
      turn: 2,
    },
    {
      src: "/events/hero-panel.webp",
      alt: t(
        "Pricilla seated on a panel with a small microphone clipped to her shirt",
        "Pricilla sentada en un panel, con un micrófono pequeño en la camisa",
      ),
      pos: "45% 35%",
      ratio: "4 / 3",
      lift: 3,
      float: 7.9,
      delay: -3,
      turn: -2,
    },
    {
      src: "/events/hero-iia.webp",
      alt: t(
        "Pricilla seated on a stage in front of an Imagination in Action sign",
        "Pricilla sentada en un escenario frente a un letrero de Imagination in Action",
      ),
      pos: "55% 40%",
      lift: 8,
      float: 8.2,
      delay: -5,
      turn: 2,
    },
    {
      src: "/events/hero-rooftop.webp",
      alt: t(
        "Pricilla smiling on a Boston rooftop, with the river and the city skyline behind her",
        "Pricilla sonriendo en una azotea de Boston, con el río y el horizonte de la ciudad detrás",
      ),
      pos: "50% 35%",
      lift: 1,
      float: 7.1,
      delay: -2,
      turn: -2,
    },
    {
      src: "/events/ccb-workshop-stage.webp",
      alt: t(
        "Pricilla presenting at the Claude Community Boston workshop, standing beside a screen",
        "Pricilla presentando en el taller de Claude Community Boston, de pie junto a una pantalla",
      ),
      pos: "50% 30%",
      lift: 6,
      float: 8.8,
      delay: -3.5,
      turn: 2,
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

      </div>

      {children && <div className="hero-rooms">{children}</div>}

      <div className="hero-after">
        <p className="hero-desc">
          {t(
            "Pricapa helps companies navigate AI transformation through strategic advisory, executive workshops and agentic AI solutions, connecting business priorities with practical execution.",
            "Pricapa ayuda a las empresas a navegar su transformación con IA mediante asesoría estratégica, talleres ejecutivos y soluciones de IA agéntica, conectando las prioridades del negocio con la ejecución práctica.",
          )}
        </p>
      </div>
    </section>
  );
}
