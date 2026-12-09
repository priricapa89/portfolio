import "./CCBMoments.css";

interface Moment {
  src: string;
  alt: string;
  caption: string;
  pos?: string;
}

// Captions say only what the photo shows.
const MOMENTS: Moment[] = [
  {
    src: "/events/ccb-workshop-audience.webp",
    alt: "Pricilla standing in front of a seated audience at a Claude Community workshop, with a slide about who is in the room on the screen behind her",
    caption: "Workshop, Boston",
    pos: "50% 35%",
  },
  {
    src: "/events/ccb-workshop-workflow.webp",
    alt: "Pricilla speaking and gesturing beside a screen that shows a workflow slide",
    caption: "Presenting at the workshop",
    pos: "55% 30%",
  },
  {
    src: "/events/ccb-workshop-stage.webp",
    alt: "Pricilla smiling as she speaks next to a screen that shows a Boston title slide",
    caption: "Hosting the workshop",
    pos: "45% 40%",
  },
  {
    src: "/events/ccb-banner.webp",
    alt: "Pricilla smiling beside a red Claude Community Boston banner in a bookstore",
    caption: "Claude Community Boston",
    pos: "45% 40%",
  },
  {
    src: "/events/ccb-ambassador-kit.webp",
    alt: "Pricilla holding a Claude Community Ambassador welcome box on a sunny rooftop, with a cap, laptops and a notebook on the table",
    caption: "Ambassador welcome kit",
    pos: "55% 35%",
  },
];

export function CCBMoments() {
  return (
    <section className="ccb-moments" id="moments" aria-labelledby="ccb-moments-h">
      <div className="ccb-wrap">
        <div className="ccb-moments-head">
          <p className="ccb-eyebrow">From the room</p>
          <h2 id="ccb-moments-h">Moments from Claude Community Boston</h2>
          <p className="ccb-moments-sub">
            Photos from workshops and gatherings in Boston.
          </p>
        </div>
        <ul className="ccb-moments-grid">
          {MOMENTS.map((m) => (
            <li key={m.src}>
              <figure>
                <img
                  src={m.src}
                  alt={m.alt}
                  loading="lazy"
                  decoding="async"
                  style={m.pos ? { objectPosition: m.pos } : undefined}
                />
                <figcaption>{m.caption}</figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
