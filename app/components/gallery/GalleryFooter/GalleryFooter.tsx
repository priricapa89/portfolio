import "./GalleryFooter.css";
import { Link } from "react-router";
import { LogoBrand } from "../../ui/LogoBrand/LogoBrand";
import { LegalLinks } from "~/components/legal/LegalLinks";

export function GalleryFooter() {
  return (
    <footer className="gfooter">
      <div className="gfooter-logo">
        <LogoBrand />
      </div>
      <LegalLinks />
      <Link to="/">← Back to main site</Link>
    </footer>
  );
}
