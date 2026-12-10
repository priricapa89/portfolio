import { useState } from "react";
import { Link } from "react-router";
import "../GalleryTeaser/GalleryTeaser.css";
import "../EventsSection/EventsSection.css";
import "./RoomSection.css";
import { SectionHeader } from "../../ui/SectionHeader/SectionHeader";
import { galleryEvents, GALLERY_VISIBLE } from "~/data/gallery";
import { events } from "~/data/events";
import { ROOM_PHOTOS } from "~/data/room-photos";
import { useLang } from "~/i18n/LanguageContext";

// Only events with a photo get a card. The rest are in the full list.
const PHOTO_EVENTS = galleryEvents.filter((ev) => ev.image).slice(0, 3);

/** Photos and the event list in one section. Replaces GalleryTeaser + EventsSection on the home page. */
export function RoomSection() {
  const [open, setOpen] = useState(false);
  const { t, lang } = useLang();

  // The last card in the phone swipe row opens the full list and brings it into view.
  const showAll = () => {
    setOpen(true);
    window.setTimeout(() => {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      document.getElementById("room-events")?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
    }, 60);
  };

  return (
    <section className="gallery room" id="events">
      <span id="gallery" className="room-anchor" aria-hidden="true" />
      <SectionHeader
        pill={t("In the room", "En la sala")}
        heading={
          lang === "es" ? (
            <>Dónde hemos estado <em>en la sala</em></>
          ) : (
            <>Where we’ve been <em>in the room</em></>
          )
        }
        intro={t(
          "Events and conversations on the future of AI and quantum that our founder has taken part in.",
          "Eventos y conversaciones sobre el futuro de la IA y la computación cuántica en los que ha participado nuestra fundadora.",
        )}
      />

      <div className="event-preview-grid">
        {PHOTO_EVENTS.map((ev) => {
          const card = (
            <>
              <div className="ep-thumb" style={{ background: ev.gradient }}>
                <span className="ep-year">{ev.year}</span>
                {ev.image ? (
                  <img src={ev.image} alt={ev.imageAlt} loading="lazy" />
                ) : (
                  <span className="ep-noimg" aria-hidden="true">{ev.title}</span>
                )}
              </div>
              <div className="ep-info">
                <div className="ep-label">{ev.label}</div>
                <div className="ep-title">{ev.title}</div>
                <div className="ep-sub">{ev.sub}</div>
                <div className="ep-count">{ev.count}</div>
              </div>
            </>
          );
          return GALLERY_VISIBLE ? (
            <Link to={ev.to} className="event-preview-card" key={ev.to}>{card}</Link>
          ) : (
            <div className="event-preview-card is-static" key={ev.to}>{card}</div>
          );
        })}
        <button
          type="button"
          className="event-preview-card ep-more"
          aria-expanded={open}
          aria-controls="room-events"
          onClick={showAll}
        >
          <img
            className="ep-more-img"
            src="/events/boston-river-railing.webp"
            alt=""
            width={1050}
            height={1400}
            loading="lazy"
            decoding="async"
          />
          <span className="ep-more-scrim" aria-hidden="true" />
          <span className="ep-more-top">
            <span className="ep-more-num">{t("All", "Todos")}</span>
            <span className="ep-more-word">{t("the events", "los eventos")}</span>
          </span>
          <span className="ep-more-cta">
            {t("See them all", "Ver todos")} <span aria-hidden="true">→</span>
          </span>
        </button>
      </div>

      <p className="swipe-hint" aria-hidden="true">{t("Swipe for more →", "Desliza para ver más →")}</p>

      <h3 className="room-more-h">{t("More from the room", "Más desde la sala")}</h3>
      <div className="room-more">
        {ROOM_PHOTOS.map((ph) => (
          <figure className="room-photo" key={ph.src}>
            <a
              className="room-photo-link"
              href={ph.href}
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                src={ph.src}
                alt={t(...ph.alt)}
                loading="lazy"
                decoding="async"
                style={ph.pos ? { objectPosition: ph.pos } : undefined}
              />
              <span className="room-photo-ig" aria-hidden="true">
                {t("See the post", "Ver el post")} <span>↗</span>
              </span>
              <span className="room-photo-sr">
                {" "}
                {ph.profile
                  ? t("(opens Pricilla's LinkedIn profile in a new tab)", "(abre el perfil de LinkedIn de Pricilla en una pestaña nueva)")
                  : t("(opens the LinkedIn post in a new tab)", "(abre el post de LinkedIn en una pestaña nueva)")}
              </span>
            </a>
            <figcaption>
              <strong>{ph.title}</strong>
              {ph.place && <span>{ph.place}</span>}
            </figcaption>
          </figure>
        ))}
      </div>

      <div className="room-actions">
        <button
          type="button"
          className="btn-ghost room-toggle"
          aria-expanded={open}
          aria-controls="room-events"
          onClick={() => setOpen((o) => !o)}
        >
          {open
            ? t("Hide the event list", "Ocultar la lista de eventos")
            : t("See all the events", "Ver todos los eventos")}
          <span className={`room-chevron${open ? " is-open" : ""}`} aria-hidden="true" />
        </button>
        {GALLERY_VISIBLE && (
          <Link to="/gallery" className="btn-primary">
            {t("View full photo diary →", "Ver el diario de fotos →")}
          </Link>
        )}
      </div>

      <div id="room-events" className="events-list room-events" hidden={!open}>
        {events.map((ev, i) => (
          <div className="event-row" key={i}>
            <div className="event-year">{ev.when}</div>
            <div>
              <div className="event-name">
                {ev.href ? (
                  <a href={ev.href} target="_blank" rel="noopener noreferrer">{ev.name}</a>
                ) : (
                  ev.name
                )}
              </div>
              <div className="event-detail">
                {ev.role && <strong>{lang === "es" ? ev.role[1] : ev.role[0]} · </strong>}
                {ev.detail}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
