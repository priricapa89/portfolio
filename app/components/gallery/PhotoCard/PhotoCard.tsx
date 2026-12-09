import "./PhotoCard.css";
import type { Photo, LightboxState } from "../types";
import { TagList } from "../../ui/TagList/TagList";

export function PhotoCard({ photo, onZoom }: { photo: Photo; onZoom: (state: LightboxState) => void }) {
  const { imgSrc, imgAlt = "", cap, ctx, tags = [], featured, wide } = photo;

  return (
    <div className={`pc${featured ? " feat" : ""}${!imgSrc && wide ? " text-wide" : ""}`}>
      {imgSrc && (
        <div className={`pimg${wide ? " wide" : ""}`}>
          <img src={imgSrc} alt={imgAlt} />
          <button
            type="button"
            className="pzoom"
            onClick={() => onZoom({ src: imgSrc, alt: imgAlt, cap, ctx })}
            aria-label={`Enlarge photo: ${cap}`}
          >
            <span aria-hidden="true">⛶</span>
          </button>
        </div>
      )}
      <div className="pinfo">
        <h3 className="pcap">{cap}</h3>
        <p className="pctx">{ctx}</p>
        {tags.length > 0 && (
          <TagList tags={tags} className="ptags" tagClassName="ptag" />
        )}
      </div>
    </div>
  );
}
