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

  // Photos already used on this site: event photos of Pricilla, and moments from Claude Community Boston.
  // The alt text says only what each photo shows.
  const shots: ReelShot[] = [
    {
      src: "/events/hero-davos.webp",
      alt: t(
        "Pricilla Ricapa on a walkway in Davos, with a World Economic Forum Annual Meeting banner behind her",
        "Pricilla Ricapa en una pasarela de Davos, con un cartel del Foro Económico Mundial detrás",
      ),
      pos: "30% 40%",
      lift: 2,
      float: 7.4,
      delay: -1,
      turn: -3,
    },
    {
      src: "/events/ccb-room-banner-pair.webp",
      alt: t(
        "Two women posing next to a red Claude Community Boston banner in a bookstore",
        "Dos mujeres posando junto a un banner rojo de Claude Community Boston en una librería",
      ),
      pos: "50% 25%",
      lift: 10,
      float: 8.6,
      delay: -4,
      turn: 2,
    },
    {
      src: "/events/hero-tedx.webp",
      alt: t("Pricilla smiling beside a large handmade globe", "Pricilla sonriendo junto a un globo terráqueo grande hecho a mano"),
      pos: "50% 30%",
      lift: 0,
      float: 6.8,
      delay: -2.5,
      turn: -2,
    },
    {
      src: "/events/ccb-room-boston-slide.webp",
      alt: t(
        "A man and a woman smiling together in front of a screen that shows a Boston title slide",
        "Un hombre y una mujer sonriendo juntos frente a una pantalla con una diapositiva de título sobre Boston",
      ),
      pos: "50% 30%",
      lift: 8,
      float: 9.2,
      delay: -6,
      turn: 3,
    },
    {
      src: "/events/mit-future-fest.webp",
      alt: t(
        "Pricilla smiling in front of an MIT Future Fest backdrop, wearing a festival badge",
        "Pricilla sonriendo frente a un panel de MIT Future Fest, con la credencial del festival",
      ),
      pos: "60% 25%",
      lift: 1,
      float: 7.9,
      delay: -3,
      turn: -2,
    },
    {
      src: "/events/ccb-room-banner-four.webp",
      alt: t(
        "Four people standing beside a red Claude Community Boston banner in a bookstore",
        "Cuatro personas de pie junto a un banner rojo de Claude Community Boston en una librería",
      ),
      pos: "35% 35%",
      ratio: "3 / 2",
      lift: 9,
      float: 8.2,
      delay: -5,
      turn: 2,
    },
    {
      src: "/events/hero-iia.webp",
      alt: t(
        "Pricilla seated on a stage in front of an Imagination in Action sign",
        "Pricilla sentada en un escenario frente a un letrero de Imagination in Action",
      ),
      pos: "55% 40%",
      lift: 3,
      float: 7.1,
      delay: -2,
      turn: -2,
    },
    {
      src: "/events/ccb-room-pink-slide.webp",
      alt: t(
        "Two women standing side by side in front of a screen showing a pink slide, in a bookstore event room",
        "Dos mujeres de pie, una al lado de la otra, frente a una pantalla con una diapositiva rosa, en una sala de eventos de una librería",
      ),
      pos: "50% 25%",
      lift: 7,
      float: 8.8,
      delay: -3.5,
      turn: 2,
    },
    {
      src: "/events/hero-davos-forum.webp",
      alt: t(
        "Pricilla smiling in front of an Architects of the Global Future backdrop in Davos",
        "Pricilla sonriendo frente a un panel de Architects of the Global Future en Davos",
      ),
      pos: "50% 30%",
      lift: 0,
      float: 7.6,
      delay: -1.5,
      turn: -2,
    },
    {
      src: "/events/boston-river-railing.webp",
      alt: t(
        "Pricilla smiling by the river in Boston, with the city skyline behind her",
        "Pricilla sonriendo junto al río en Boston, con el horizonte de la ciudad detrás",
      ),
      pos: "55% 35%",
      lift: 6,
      float: 9,
      delay: -4.5,
      turn: 2,
    },
    {
      src: "/events/ccb-room-audience.webp",
      alt: t(
        "Attendees seated close together in a bookstore, smiling and looking toward the front of the room",
        "Personas asistentes sentadas muy juntas en una librería, sonriendo y mirando al frente de la sala",
      ),
      pos: "50% 45%",
      ratio: "3 / 2",
      lift: 1,
      float: 7.3,
      delay: -2.8,
      turn: -2,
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
            "I help companies navigate AI transformation through strategic advisory, executive workshops and agentic AI solutions, connecting business priorities with practical execution.",
            "Ayudo a empresas a navegar su transformación con IA mediante asesoría estratégica, talleres ejecutivos y soluciones de IA agéntica, conectando las prioridades del negocio con la ejecución práctica.",
          )}
        </p>
      </div>
    </section>
  );
}
