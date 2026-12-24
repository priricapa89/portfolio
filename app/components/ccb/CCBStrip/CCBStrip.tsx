import "./CCBStrip.css";

// Photos taken beside the Claude Community Boston banner. Alt text says only what each photo shows.
const PHOTOS = [
  {
    src: "/events/ccb-room-banner-pair-2.webp",
    alt: "Two women standing side by side next to a red Claude Community Boston banner, with shelves of books behind them",
    w: 750,
    h: 1000,
    pos: "50% 30%",
  },
  {
    src: "/events/ccb-room-banner-trio.webp",
    alt: "Three people smiling next to a red Claude Community Boston banner in a bookstore",
    w: 750,
    h: 1000,
    pos: "50% 35%",
  },
  {
    src: "/events/ccb-room-banner-pair.webp",
    alt: "Two women posing next to a red Claude Community Boston banner in a bookstore",
    w: 667,
    h: 1000,
    pos: "50% 30%",
  },
];

/** Three portraits between the sections, so the page does not end in a long run of text. */
export function CCBStrip() {
  return (
    <section
      className="ccb-strip"
      aria-label="More photos from Claude Community Boston events"
    >
      <div className="ccb-wrap">
        <ul
          className="ccb-strip-grid"
          tabIndex={0}
          aria-label="Photos from Claude Community Boston events"
        >
          {PHOTOS.map((ph) => (
            <li key={ph.src}>
              <img
                src={ph.src}
                alt={ph.alt}
                width={ph.w}
                height={ph.h}
                loading="lazy"
                decoding="async"
                draggable={false}
                style={{ objectPosition: ph.pos }}
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
