import type { CSSProperties } from "react";
import { BotanicalSprig } from "./BotanicalSprig";

type PhotoGalleryProps = {
  src: string;
  alt: string;
  caption?: string;
  className?: string;
  shape?: "organic" | "arch" | "oval" | "torn";
  objectPosition?: string;
  aspectRatio?: string;
  priority?: boolean;
};

/** Foto enmarcada reutilizable. El recorte se adapta al espacio disponible. */
export function PhotoGallery({
  src,
  alt,
  caption,
  className = "",
  shape = "organic",
  objectPosition = "center",
  aspectRatio = "4 / 5",
  priority = false,
}: PhotoGalleryProps) {
  const style = { "--couple-photo-ratio": aspectRatio } as CSSProperties;

  return (
    <figure className={`couple-photo couple-photo--${shape} ${className}`} style={style}>
      <div className="couple-photo-frame">
        <div className="couple-photo-cutout">
          <img
            src={src}
            alt={alt}
            style={{ objectPosition }}
            loading={priority ? "eager" : "lazy"}
            fetchPriority={priority ? "high" : "auto"}
            decoding="async"
          />
        </div>
        {shape !== "torn" && <BotanicalSprig className="couple-photo-sprig" />}
      </div>
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}
