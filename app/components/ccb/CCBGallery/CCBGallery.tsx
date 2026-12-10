import "./CCBGallery.css";

interface Tile {
  src: string;
  /** Only what the photo shows. No names. */
  alt: string;
  w: number;
  h: number;
  /** CSS object-position, so a crop keeps people in frame. */
  pos?: string;
  /** Desktop placement on the 6-column grid. */
  col: string;
  row: string;
  /** Shape on a phone: "wide" is two columns, "tall" is two rows. */
  shape: "wide" | "tall" | "std";
}

// Photos taken at the events. Reading order is the order below.
const TILES: Tile[] = [
  {
    src: "/events/ccb-room-group.webp",
    alt: "A large group of attendees standing in rows in a bookstore event room, most wearing orange lanyards, looking at the camera",
    w: 1800,
    h: 1013,
    pos: "50% 55%",
    col: "1 / span 6",
    row: "1 / span 5",
    shape: "wide",
  },
  {
    src: "/events/ccb-room-thumbs.webp",
    alt: "An attendee in a black t-shirt giving a thumbs up and holding a can of soda, in front of a red and navy patterned backdrop",
    w: 667,
    h: 1000,
    pos: "50% 30%",
    col: "1 / span 2",
    row: "6 / span 4",
    shape: "tall",
  },
  {
    src: "/events/ccb-room-audience.webp",
    alt: "Attendees seated close together in a bookstore, smiling and looking toward the front of the room",
    w: 1000,
    h: 667,
    col: "3 / span 2",
    row: "6 / span 2",
    shape: "std",
  },
  {
    src: "/events/ccb-room-hands.webp",
    alt: "Attendees seated in rows at a talk, some with laptops open, one raising a hand",
    w: 1000,
    h: 667,
    col: "5 / span 2",
    row: "6 / span 2",
    shape: "std",
  },
  {
    src: "/events/ccb-room-applause.webp",
    alt: "A packed room of seated attendees, several of them clapping",
    w: 1000,
    h: 667,
    col: "3 / span 2",
    row: "8 / span 2",
    shape: "std",
  },
  {
    src: "/events/ccb-room-phones.webp",
    alt: "Attendees seated in a bookstore, some holding up their phones toward the front of the room",
    w: 1000,
    h: 667,
    col: "5 / span 2",
    row: "8 / span 2",
    shape: "std",
  },
  {
    src: "/events/ccb-room-four.webp",
    alt: "Four attendees standing together and smiling, wearing orange lanyards, in a bookstore",
    w: 1000,
    h: 667,
    col: "1 / span 2",
    row: "10 / span 2",
    shape: "std",
  },
  {
    src: "/events/ccb-room-sofa.webp",
    alt: "Three attendees seated together on a sofa and smiling at the camera, one making a peace sign",
    w: 1000,
    h: 667,
    col: "3 / span 2",
    row: "10 / span 2",
    shape: "std",
  },
  {
    src: "/events/ccb-room-table.webp",
    alt: "Three attendees standing around a small high table with drinks and snacks, in front of a red and navy backdrop",
    w: 750,
    h: 1000,
    pos: "50% 40%",
    col: "5 / span 2",
    row: "10 / span 4",
    shape: "tall",
  },
  {
    src: "/events/ccb-room-chat.webp",
    alt: "Two attendees talking, one gesturing with her hand, with drinks on the table beside them",
    w: 1000,
    h: 667,
    col: "1 / span 2",
    row: "12 / span 2",
    shape: "std",
  },
  {
    src: "/events/ccb-room-banner-four.webp",
    alt: "Four people standing beside a red Claude Community Boston banner in a bookstore",
    w: 1000,
    h: 667,
    col: "3 / span 2",
    row: "12 / span 2",
    shape: "std",
  },
];

/** A dark gallery of photos from the events, placed on a fixed grid so no corner is left empty. */
export function CCBGallery() {
  return (
    <section
      className="ccb-gallery"
      id="photos"
      aria-labelledby="ccb-gallery-h"
    >
      <div className="ccb-wrap">
        <div className="ccb-gallery-head">
          <p className="ccb-eyebrow">Photos</p>
          <h2 id="ccb-gallery-h">
            From <em>the room.</em>
          </h2>
        </div>

        <ul className="ccb-gallery-grid">
          {TILES.map((tile, i) => (
            <li
              key={tile.src}
              className={`ccb-gallery-tile ccb-gallery-tile--${tile.shape}`}
              style={
                { "--col": tile.col, "--row": tile.row } as React.CSSProperties
              }
            >
              <img
                src={tile.src}
                alt={tile.alt}
                width={tile.w}
                height={tile.h}
                loading={i === 0 ? "eager" : "lazy"}
                decoding="async"
                draggable={false}
                style={tile.pos ? { objectPosition: tile.pos } : undefined}
              />
            </li>
          ))}
        </ul>

        <p className="ccb-gallery-note">
          Photos from Claude Community Boston events. Everyone in them agreed to
          be photographed at the event. If you are in one and would like it
          taken down, write to{" "}
          <a href="mailto:pricilla.ricapa@pricapa.com">
            pricilla.ricapa@pricapa.com
          </a>{" "}
          and I will remove it.
        </p>
      </div>
    </section>
  );
}
