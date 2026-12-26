import "./CCBHero.css";
import { CCBReel } from "../CCBReel/CCBReel";

export function CCBHero() {
  return (
    <section className="ccb-hero" aria-labelledby="ccb-title">
      <div className="ccb-stage">
        <div className="ccb-stage-text">
          <p className="ccb-eyebrow">PRICAPA · Boston, Massachusetts</p>
          <h1 id="ccb-title" className="ccb-hero-h1">
            Claude Community Boston
          </h1>
          <p className="ccb-hero-lede">Help shape what we build next.</p>
        </div>

        <CCBReel />
      </div>

      <div className="ccb-hero-after">
        <p className="ccb-hero-body">
          Hands-on workshops and build days for people in Boston who are
          building with Claude. Tell us what you are working on and what would
          be worth your evening, and it shapes what we run next.
        </p>
        <div className="ccb-hero-actions">
          <a href="#shape" className="ccb-btn ccb-btn--solid">
            Help shape future events
          </a>
          <a href="#events" className="ccb-btn ccb-btn--ghost">
            See upcoming events
          </a>
        </div>
        <div className="ccb-note ccb-hero-note">
          <p>
            This page is not an Anthropic registration or ticketing page.
            Event registration takes place through the official Claude
            Community Luma calendar.
          </p>
        </div>
      </div>
    </section>
  );
}
