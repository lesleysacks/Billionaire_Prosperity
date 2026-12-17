import { useEffect, useRef, useState } from "react";
import Icon from "./Icon.jsx";
import Media from "./Media.jsx";

const PHOTOS = [
  ["gallery-01.jpg", "A lone tree and farmhouse among Winelands fields"],
  ["gallery-02.jpg", "Sunrise over Cape Town's city bowl"],
  ["gallery-03.jpg", "Mountains meeting the sea along the Overberg coast"],
  ["gallery-04.jpg", "An open road winding towards the mountains"],
  ["gallery-05.jpg", "Dusk over the Helderberg mountains"],
  ["gallery-06.jpg", "Golden light across the hills near Stellenbosch"],
  ["gallery-07.jpg", "A shaded walk through an archway on a Cape estate"],
  ["gallery-08.jpg", "A glass of red wine overlooking the vineyards"],
  ["gallery-09.jpg", "Wine being poured at a tasting room"],
];

/** Photo grid that opens each picture in a <dialog> lightbox. */
export default function GalleryGrid() {
  const dialog = useRef(null);
  const [open, setOpen] = useState(-1);

  useEffect(() => {
    const d = dialog.current;
    if (!d) return;
    if (open >= 0 && !d.open) d.showModal();
    if (open < 0 && d.open) d.close();
  }, [open]);

  const step = (n) => setOpen((i) => (i + n + PHOTOS.length) % PHOTOS.length);

  return (
    <section className="section" aria-label="Photo gallery">
      <div className="container">
        <ul className="gallery">
          {PHOTOS.map(([file, alt], i) => (
            <li key={file} className={`gallery__item gallery__item--${i + 1}`}>
              <button type="button" className="gallery__btn" onClick={() => setOpen(i)} aria-label={`Open photo: ${alt}`}>
                <Media
                  variant="media--light media--center media--fill"
                  src={`assets/images/gallery/${file}`}
                  alt={alt}
                  loading="lazy"
                />
              </button>
            </li>
          ))}
        </ul>
        <p className="sample-note">Photos from Unsplash, used under the Unsplash licence. Credits are listed in the project docs.</p>
      </div>
      <dialog
        ref={dialog}
        className="lightbox"
        aria-label="Photo viewer"
        onClose={() => setOpen(-1)}
        onClick={(e) => e.target === dialog.current && setOpen(-1)}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") step(1);
          if (e.key === "ArrowLeft") step(-1);
        }}
      >
        {open >= 0 && (
          <>
            <img src={`assets/images/gallery/${PHOTOS[open][0]}`} alt={PHOTOS[open][1]} />
            <div className="lightbox__bar">
              <p>
                {open + 1} / {PHOTOS.length} · {PHOTOS[open][1]}
              </p>
              <div className="lightbox__btns">
                <button type="button" className="cal__nav cal__nav--light" onClick={() => step(-1)} aria-label="Previous photo">
                  <Icon n="chevron-left" />
                </button>
                <button type="button" className="cal__nav cal__nav--light" onClick={() => step(1)} aria-label="Next photo">
                  <Icon n="chevron-right" />
                </button>
                <button type="button" className="cal__nav cal__nav--light" onClick={() => setOpen(-1)} aria-label="Close">
                  <Icon n="close" />
                </button>
              </div>
            </div>
          </>
        )}
      </dialog>
    </section>
  );
}
