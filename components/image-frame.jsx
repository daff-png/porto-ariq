"use client";

import { useRef, useState } from "react";

export default function ImageFrame({ image, portrait = false }) {
  const dialog = useRef(null);
  const [failed, setFailed] = useState(false);

  return (
    <figure
      className="frame"
      style={{ aspectRatio: portrait ? "4 / 5" : "4 / 3" }}
    >
      {image.src && !failed ? (
        <>
          <button
            type="button"
            className="zoom"
            aria-label={`Enlarge: ${image.alt}`}
            onClick={() => dialog.current.showModal()}
          >
            <img
              src={image.src}
              alt={image.alt}
              loading={portrait ? "eager" : "lazy"}
              decoding="async"
              onError={() => setFailed(true)}
            />
          </button>
          <dialog
            ref={dialog}
            className="lightbox"
            aria-label={image.alt}
            onClick={() => dialog.current.close()}
          >
            <img src={image.src} alt={image.alt} loading="lazy" />
            <button type="button" className="button">
              Close
            </button>
          </dialog>
        </>
      ) : (
        <figcaption className="meta">{image.label}</figcaption>
      )}
    </figure>
  );
}
