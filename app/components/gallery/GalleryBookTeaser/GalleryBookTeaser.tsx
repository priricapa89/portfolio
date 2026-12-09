import "./GalleryBookTeaser.css";

export function GalleryBookTeaser() {
  return (
    <section className="book-sec">
      <div className="book-grid">
        <div>
          <div className="pill">Coming Soon</div>
          <h2>
            The book is <span className="warm-hl">coming.</span>
          </h2>
          <p className="book-sec-desc">
            A work in progress on the decade we&apos;re living through: AI,
            quantum, capital, and what it means to be human in an era of machine
            cognition. More details soon.
          </p>
        </div>
        <div>
          <div className="book-cover-gal">
            <div className="bci">
              <div className="bc-tag">PRicapa.com</div>
              <div className="bc-title">
                Title
                <br />
                <em>coming soon</em>
              </div>
              <div className="bc-sub">Pricilla Ricapa</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
