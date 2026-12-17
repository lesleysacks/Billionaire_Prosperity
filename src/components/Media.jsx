import { useEffect, useRef, useState } from "react";
import Icon from "./Icon.jsx";

/**
 * Photo frame with a styled placeholder when the file is missing.
 * Mirrors the markup the CSS was written for (.media, .media__placeholder).
 */
export default function Media({ variant = "", style, className = "", caption, ...img }) {
  const reveal = !variant.includes("media--fill") ? "media--reveal" : "";
  const ref = useRef(null);
  const [missing, setMissing] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (el && el.complete && el.naturalWidth === 0) setMissing(true);
  }, []);

  return (
    <div className={`media ${variant} ${reveal} ${className} ${missing ? "is-missing" : ""}`.replace(/\s+/g, " ").trim()} style={style}>
      {!missing && <img ref={ref} decoding="async" {...img} onError={() => setMissing(true)} />}
      <div
        className="media__placeholder"
        aria-hidden={missing ? undefined : "true"}
        role={missing && img.alt ? "img" : undefined}
        aria-label={missing && img.alt ? img.alt : undefined}
      >
        <span className="media__frame" aria-hidden="true"></span>
        <Icon n="image" className="media__icon" />
        <span className="media__label">Photo coming soon</span>
      </div>
      {caption && <span className="media__credit">{caption}</span>}
    </div>
  );
}
