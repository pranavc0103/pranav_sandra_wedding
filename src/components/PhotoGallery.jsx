import React, { useState, useCallback } from 'react';
import '../styles/PhotoGallery.css';
import LightboxModal from './LightboxModal';

/**
 * PhotoGallery
 *
 * An asymmetric editorial photo wall:
 * - Majority portrait (tall & classic), some landscapes, and really small accent frames.
 * - Intentional vacant spaces & staggered offsets (no rigid brick puzzle).
 * - Fully responsive: 4 columns on desktop, 3 on tablet, 2 cascading columns on mobile.
 * - Pure photos with subtle fine-art frames and smooth full-screen viewer on tap.
 */
export default function PhotoGallery({ images = [] }) {
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const openLightbox = useCallback((index) => {
    setLightboxIndex(index);
  }, []);

  const closeLightbox = useCallback(() => {
    setLightboxIndex(null);
  }, []);

  const navigateLightbox = useCallback((newIndex) => {
    setLightboxIndex(newIndex);
  }, []);

  const hasPhotos = images && images.length > 0;

  return (
    <section
      className="gallery section section--ivory"
      id="gallery"
      aria-labelledby="gallery-title"
    >
      <div className="container gallery__container">
        {/* ── Section Header ────────────────────────────────────────────── */}
        <div className="section-heading gallery__heading reveal">
          <span className="gallery__eyebrow">Memories in Time</span>
          <h2 className="section-heading__title gallery__title" id="gallery-title">
            Our Photo Gallery
          </h2>
          <p className="gallery__subtitle">
            A visual tapestry of our favorite moments, shared smiles, and the journey that brought us here.
          </p>

          {/* Elegant Gold Flourish */}
          <div className="gallery__ornament" aria-hidden="true">
            <svg width="100" height="20" viewBox="0 0 100 20" fill="none">
              <path
                d="M4 10H38M62 10H96"
                stroke="var(--color-gold)"
                strokeWidth="1"
                strokeLinecap="round"
              />
              <circle cx="50" cy="10" r="3" fill="var(--color-gold)" />
              <circle cx="42" cy="10" r="1.8" fill="var(--color-rose)" />
              <circle cx="58" cy="10" r="1.8" fill="var(--color-rose)" />
            </svg>
          </div>
        </div>

        {hasPhotos ? (
          /* ── Staggered Asymmetric Editorial Mosaic ───────────────────── */
          <div
            className="gallery__editorial-grid"
            id="gallery-mosaic-grid"
            role="list"
            aria-label={`${images.length} photographs`}
          >
            {images.map((photo, index) => {
              const size = photo.size || 'portrait';
              const offset = photo.offset || 'none';
              const sizeClass = `gallery-card--${size}`;
              const offsetClass = `gallery-card--offset-${offset}`;

              return (
                <React.Fragment key={photo.id || index}>
                  {/* Intentional Artistic Vacant Breathing Space at rhythmic intervals */}
                  {index === 6 && (
                    <div
                      className="gallery__breathing-space gallery__breathing-space--quote"
                      aria-hidden="true"
                    >
                      <span className="gallery__breathing-monogram">P &amp; S</span>
                      <span className="gallery__breathing-text">
                        Ten Years of Love &amp; Laughter
                      </span>
                    </div>
                  )}

                  {index === 19 && (
                    <div
                      className="gallery__breathing-space gallery__breathing-space--flourish"
                      aria-hidden="true"
                    >
                      <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
                        <circle
                          cx="20"
                          cy="20"
                          r="18"
                          stroke="var(--color-gold)"
                          strokeWidth="0.75"
                          strokeDasharray="2 3"
                        />
                        <path
                          d="M20 12 C20 16, 24 18, 24 22 C24 25, 20 27, 20 27 C20 27, 16 25, 16 22 C16 18, 20 16, 20 12 Z"
                          fill="none"
                          stroke="var(--color-gold-light)"
                          strokeWidth="1"
                        />
                      </svg>
                    </div>
                  )}

                  {index === 35 && (
                    <div
                      className="gallery__breathing-space gallery__breathing-space--quote"
                      aria-hidden="true"
                    >
                      <span className="gallery__breathing-monogram">❦</span>
                      <span className="gallery__breathing-text">
                        Forever Begins
                      </span>
                    </div>
                  )}

                  {/* Photo Card */}
                  <div
                    role="listitem"
                    className={`gallery-card ${sizeClass} ${offsetClass} reveal`}
                    onClick={() => openLightbox(index)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        openLightbox(index);
                      }
                    }}
                    tabIndex={0}
                    aria-label={`View photo ${index + 1}`}
                    style={{ '--reveal-delay': `${Math.min(index * 0.025, 0.35)}s` }}
                  >
                    <div className="gallery-card__frame">
                      <img
                        className="gallery-card__img"
                        src={photo.src}
                        alt={photo.alt || `Wedding photo ${index + 1}`}
                        loading="lazy"
                        decoding="async"
                      />
                    </div>
                  </div>
                </React.Fragment>
              );
            })}
          </div>
        ) : (
          /* ── Empty State ─────────────────────────────────────────────── */
          <div className="gallery__empty" role="status" aria-live="polite">
            <span className="gallery__empty-icon" aria-hidden="true">📷</span>
            <p className="gallery__empty-title">Photos Coming Soon</p>
            <p className="gallery__empty-text">
              Photographs of Pranav and Sandra will appear here.
              Add photos to <code>src/assets/gallery/</code> and register them
              in <code>src/data/galleryData.js</code>.
            </p>
          </div>
        )}
      </div>

      {/* ── Fullscreen Lightbox Modal ────────────────────────────────────── */}
      {lightboxIndex !== null && hasPhotos && (
        <LightboxModal
          images={images}
          index={lightboxIndex}
          onClose={closeLightbox}
          onNav={navigateLightbox}
        />
      )}
    </section>
  );
}
