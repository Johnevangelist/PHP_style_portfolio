import { useState } from "react";
import { X, ChevronLeft, ChevronRight, ZoomIn } from "lucide-react";
import styles from "./gallery-section.module.css";
import type { GalleryPhoto } from "~/data/gallery";

interface GallerySectionProps {
  photos: GalleryPhoto[];
}

export function GallerySection({ photos }: GallerySectionProps) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [filter, setFilter] = useState<string>("All");

  const categories = ["All", ...Array.from(new Set(photos.map((p) => p.category).filter(Boolean))) as string[]];

  const filtered = filter === "All" ? photos : photos.filter((p) => p.category === filter);

  const openLightbox = (index: number) => setLightboxIndex(index);
  const closeLightbox = () => setLightboxIndex(null);

  const goNext = () => {
    if (lightboxIndex === null) return;
    setLightboxIndex((lightboxIndex + 1) % filtered.length);
  };

  const goPrev = () => {
    if (lightboxIndex === null) return;
    setLightboxIndex((lightboxIndex - 1 + filtered.length) % filtered.length);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") goNext();
    if (e.key === "ArrowLeft") goPrev();
    if (e.key === "Escape") closeLightbox();
  };

  return (
    <>
      {categories.length > 1 && (
        <div className={styles.filters}>
          {categories.map((cat) => (
            <button
              key={cat}
              className={filter === cat ? styles.filterActive : styles.filter}
              onClick={() => setFilter(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
      )}

      <div className={styles.grid}>
        {filtered.map((photo, index) => (
          <button
            key={photo.id}
            className={styles.cell}
            onClick={() => openLightbox(index)}
            aria-label={`View ${photo.alt}`}
          >
            <img src={photo.src} alt={photo.alt} loading="lazy" />
            <div className={styles.overlay}>
              <ZoomIn size={28} />
            </div>
          </button>
        ))}
      </div>

      {lightboxIndex !== null && (
        <div
          className={styles.lightbox}
          role="dialog"
          aria-modal="true"
          tabIndex={0}
          onKeyDown={handleKeyDown}
          onClick={closeLightbox}
        >
          <button className={styles.closeBtn} onClick={closeLightbox} aria-label="Close">
            <X size={28} />
          </button>
          <button
            className={`${styles.navBtn} ${styles.prevBtn}`}
            onClick={(e) => { e.stopPropagation(); goPrev(); }}
            aria-label="Previous photo"
          >
            <ChevronLeft size={36} />
          </button>
          <div className={styles.lightboxImg} onClick={(e) => e.stopPropagation()}>
            <img
              src={filtered[lightboxIndex].src}
              alt={filtered[lightboxIndex].alt}
            />
            <p className={styles.caption}>{filtered[lightboxIndex].alt}</p>
          </div>
          <button
            className={`${styles.navBtn} ${styles.nextBtn}`}
            onClick={(e) => { e.stopPropagation(); goNext(); }}
            aria-label="Next photo"
          >
            <ChevronRight size={36} />
          </button>
          <span className={styles.counter}>
            {lightboxIndex + 1} / {filtered.length}
          </span>
        </div>
      )}
    </>
  );
}
