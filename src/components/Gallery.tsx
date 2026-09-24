import { useEffect, useState } from "react";
import { galleryPhotos } from "../data";

export const Gallery=()=> {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const showPrev = () =>
    setActiveIndex((i) => (i === null ? null : (i - 1 + galleryPhotos.length) % galleryPhotos.length));
  const showNext = () =>
    setActiveIndex((i) => (i === null ? null : (i + 1) % galleryPhotos.length));

  useEffect(() => {
    if (activeIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveIndex(null);
      if (e.key === "ArrowLeft") showPrev();
      if (e.key === "ArrowRight") showNext();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activeIndex]);

  return (
    <>
      <div className="gallery-grid">
        {galleryPhotos.map((photo, index) => (
          <button
            key={photo.src}
            className="gallery-item"
            onClick={() => setActiveIndex(index)}
            aria-label={`Ver foto ampliada: ${photo.alt}`}
          >
            <img src={photo.src} alt={photo.alt} loading="lazy" />
          </button>
        ))}
      </div>

      {activeIndex !== null && (
        <div className="lightbox-backdrop" onClick={() => setActiveIndex(null)}>
          <button className="lightbox-close" onClick={() => setActiveIndex(null)} aria-label="Cerrar">×</button>
          <button
            className="lightbox-nav lightbox-prev"
            onClick={(e) => { e.stopPropagation(); showPrev(); }}
            aria-label="Foto anterior"
          >
            ‹
          </button>
          <img
            className="lightbox-image"
            src={galleryPhotos[activeIndex].src}
            alt={galleryPhotos[activeIndex].alt}
            onClick={(e) => e.stopPropagation()}
          />
          <button
            className="lightbox-nav lightbox-next"
            onClick={(e) => { e.stopPropagation(); showNext(); }}
            aria-label="Foto siguiente"
          >
            ›
          </button>
        </div>
      )}
    </>
  );
}