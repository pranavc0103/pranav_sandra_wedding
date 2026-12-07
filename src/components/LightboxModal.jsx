import React, { useCallback, useEffect, useRef } from 'react';
import '../styles/LightboxModal.css';

/**
 * LightboxModal
 *
 * Full-screen distraction-free photo viewer.
 * - Pure photo focus: no clutter, no location/date overlays.
 * - Keyboard navigation (Escape, ArrowLeft, ArrowRight).
 * - Mobile touch swipe gestures.
 * - Interactive bottom filmstrip for easy hopping.
 */
export default function LightboxModal({ images, index, onClose, onNav }) {
  const image = images[index];
  const total = images.length;
  const touchStartX = useRef(0);
  const touchEndX = useRef(0);
  const filmstripRef = useRef(null);

  const handlePrev = useCallback(() => {
    onNav((index - 1 + total) % total);
  }, [index, total, onNav]);

  const handleNext = useCallback(() => {
    onNav((index + 1) % total);
  }, [index, total, onNav]);

  // Keyboard navigation
  const handleKeyDown = useCallback(
    (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') handlePrev();
      if (e.key === 'ArrowRight') handleNext();
    },
    [onClose, handlePrev, handleNext]
  );

  // Prevent background scrolling while modal is open
  useEffect(() => {
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = originalOverflow;
    };
  }, []);

  // Auto-scroll active thumbnail into view
  useEffect(() => {
    if (filmstripRef.current) {
      const activeThumb = filmstripRef.current.querySelector(
        `[data-thumb-index="${index}"]`
      );
      if (activeThumb) {
        activeThumb.scrollIntoView({
          behavior: 'smooth',
          block: 'nearest',
          inline: 'center',
        });
      }
    }
  }, [index]);

  // Touch swipe handling for mobile
  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchMove = (e) => {
    touchEndX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = () => {
    const diff = touchStartX.current - touchEndX.current;
    const minSwipeDistance = 50;

    if (Math.abs(diff) > minSwipeDistance) {
      if (diff > 0) {
        handleNext(); // swipe left -> next
      } else {
        handlePrev(); // swipe right -> prev
      }
    }
  };

  if (!image) return null;

  return (
    <div
      className="lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={`Photo ${index + 1} of ${total}`}
      onKeyDown={handleKeyDown}
      tabIndex={-1}
      ref={(el) => el?.focus()}
    >
      {/* Backdrop click to close */}
      <div
        className="lightbox__backdrop"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Top Header Bar */}
      <header className="lightbox__header">
        <div className="lightbox__counter" aria-live="polite">
          <span className="lightbox__counter-current">
            {String(index + 1).padStart(2, '0')}
          </span>
          <span className="lightbox__counter-divider">/</span>
          <span className="lightbox__counter-total">
            {String(total).padStart(2, '0')}
          </span>
        </div>

        <button
          className="lightbox__close"
          onClick={onClose}
          aria-label="Close photo viewer"
          type="button"
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>
      </header>

      {/* Center Main Stage (Image + Controls) */}
      <div
        className="lightbox__stage"
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        {total > 1 && (
          <button
            className="lightbox__nav-btn lightbox__nav-btn--prev"
            onClick={handlePrev}
            aria-label="Previous photograph"
            type="button"
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polyline points="15 18 9 12 15 6" />
            </svg>
          </button>
        )}

        <div className="lightbox__img-container">
          <img
            key={image.src}
            className="lightbox__img"
            src={image.src}
            alt={image.alt || `Wedding photo ${index + 1}`}
            draggable={false}
          />
        </div>

        {total > 1 && (
          <button
            className="lightbox__nav-btn lightbox__nav-btn--next"
            onClick={handleNext}
            aria-label="Next photograph"
            type="button"
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </button>
        )}
      </div>

      {/* Bottom Filmstrip Thumbnails */}
      {total > 1 && (
        <footer className="lightbox__footer">
          <div
            className="lightbox__filmstrip"
            ref={filmstripRef}
            role="tablist"
            aria-label="Photo thumbnails"
          >
            {images.map((thumb, idx) => (
              <button
                key={thumb.id || idx}
                type="button"
                role="tab"
                data-thumb-index={idx}
                aria-selected={idx === index}
                aria-label={`Jump to photo ${idx + 1}`}
                className={`lightbox__thumb ${idx === index ? 'lightbox__thumb--active' : ''}`}
                onClick={() => onNav(idx)}
              >
                <img
                  src={thumb.src}
                  alt=""
                  loading="lazy"
                  className="lightbox__thumb-img"
                />
              </button>
            ))}
          </div>
        </footer>
      )}
    </div>
  );
}
