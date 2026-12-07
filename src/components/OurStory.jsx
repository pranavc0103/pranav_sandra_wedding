import React, { useState } from 'react';
import '../styles/OurStory.css';
import { storyData } from '../data/storyData';
import LightboxModal from './LightboxModal';

/**
 * MemoryPlaceholder
 * Elegant editorial placeholder shown before photographs/illustrations are supplied.
 */
function MemoryPlaceholder({ title, timeLabel }) {
  return (
    <div
      className="story-photo-frame story-photo-frame--placeholder"
      aria-label={`Memory placeholder for ${title}`}
    >
      <div className="story-placeholder-inner">
        <div className="story-placeholder-icon" aria-hidden="true">
          <svg
            width="52"
            height="52"
            viewBox="0 0 52 52"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <rect
              x="6"
              y="10"
              width="40"
              height="32"
              rx="4"
              stroke="#B8963E"
              strokeWidth="1.5"
              strokeDasharray="4 3"
            />
            <circle cx="19" cy="21" r="4.5" stroke="#C98585" strokeWidth="1.3" />
            <path
              d="M10 38 L22 26 L30 34 L36 28 L42 38"
              stroke="#7D8C6B"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
        <span className="story-placeholder-time">{timeLabel}</span>
        <p className="story-placeholder-label">Memory Illustration</p>
        <p className="story-placeholder-hint">
          {title}
        </p>
      </div>
    </div>
  );
}

/**
 * MemoryImage
 * Renders actual milestone photograph(s) with lightbox zoom & thumbnail switcher.
 */
function MemoryImage({ images, title, onOpenLightbox }) {
  const [activeIdx, setActiveIdx] = useState(0);

  if (!images || images.length === 0) {
    return null;
  }

  const currentImg = images[activeIdx] || images[0];

  return (
    <div className="story-photo-frame story-photo-frame--has-image">
      <button
        type="button"
        className="story-photo-button"
        onClick={() => onOpenLightbox(images, activeIdx)}
        aria-label={`Enlarge photo: ${currentImg.alt || title}`}
      >
        <img
          src={currentImg.src}
          alt={currentImg.alt || title}
          loading="lazy"
          className="story-photo-img"
        />
      </button>

      {/* Multiple photos thumbnail switcher */}
      {images.length > 1 && (
        <div
          className="story-photo-thumbs"
          role="tablist"
          aria-label="Milestone photographs"
        >
          {images.map((img, idx) => (
            <button
              key={idx}
              type="button"
              className={`story-photo-thumb ${idx === activeIdx ? 'is-active' : ''}`}
              onClick={() => setActiveIdx(idx)}
              aria-label={`View photo ${idx + 1} of ${images.length}`}
            >
              <img src={img.src} alt="" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

/**
 * OurStory
 *
 * Chronological visual timeline presenting the couple's ten-year journey:
 * - Prologue (School Days - junior & senior who never knew each other)
 * - 7 Chronological Milestones
 * - Interactive Lightbox support
 * - Elegant memory placeholders
 * - Emotional closing: "Our Forever Begins"
 */
export default function OurStory({ config }) {
  const [lightbox, setLightbox] = useState({
    isOpen: false,
    images: [],
    index: 0,
  });

  // Guard: if config explicitly disables story, hide section
  if (config?.story?.enabled === false) {
    return null;
  }

  const {
    sectionTitle,
    sectionSubtitle,
    sectionQuote,
    prologue,
    milestones,
    closing,
  } = storyData;

  const openLightbox = (images, index) => {
    setLightbox({
      isOpen: true,
      images,
      index,
    });
  };

  const closeLightbox = () => {
    setLightbox((prev) => ({ ...prev, isOpen: false }));
  };

  const navigateLightbox = (newIndex) => {
    setLightbox((prev) => ({ ...prev, index: newIndex }));
  };

  return (
    <section
      className="story section section--ivory"
      id="story"
      aria-labelledby="story-heading"
    >
      <div className="container">
        {/* Section Heading */}
        <div className="section-heading reveal">
          <span className="section-heading__eyebrow">{sectionTitle}</span>
          <h2 className="section-heading__title" id="story-heading">
            {sectionSubtitle}
          </h2>
          {sectionQuote && (
            <p className="story-lead-quote">
              &ldquo;{sectionQuote}&rdquo;
            </p>
          )}
        </div>

        {/* ── PROLOGUE: Before Our Paths Crossed ───────────────────────────── */}
        {prologue && (
          <div className="story-prologue reveal" id="prologue">
            <div className="story-prologue__card">
              <div className="story-prologue__header">
                <span className="story-badge story-badge--gold">
                  {prologue.timeLabel}
                </span>
                <span className="story-prologue__eyebrow">
                  Prologue &bull; School Days
                </span>
                <h3 className="story-prologue__title">{prologue.title}</h3>
                {prologue.tagline && (
                  <p className="story-prologue__tagline">{prologue.tagline}</p>
                )}
              </div>

              <div className="story-prologue__grid">
                <div className="story-prologue__content">
                  {prologue.paragraphs.map((p, i) => (
                    <p key={i} className="story-prologue__p">
                      {p}
                    </p>
                  ))}

                  {prologue.caption && (
                    <blockquote className="story-quote-box">
                      <span className="story-quote-mark" aria-hidden="true">&ldquo;</span>
                      <p className="story-quote-text">{prologue.caption}</p>
                    </blockquote>
                  )}
                </div>

                <div className="story-prologue__media">
                  {prologue.images && prologue.images.length > 0 ? (
                    <MemoryImage
                      images={prologue.images}
                      title={prologue.title}
                      onOpenLightbox={openLightbox}
                    />
                  ) : (
                    <MemoryPlaceholder
                      title={prologue.title}
                      timeLabel={prologue.timeLabel}
                    />
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ── TIMELINE: 7 Milestones ────────────────────────────────────────── */}
        <div className="story-timeline" aria-label="Our Story Milestones">
          {/* Central Connecting Track */}
          <div className="story-timeline__track" aria-hidden="true" />

          {milestones.map((item, index) => {
            const isEven = index % 2 === 1; // Alternating layout
            const hasRealImages = item.images && item.images.length > 0;

            return (
              <article
                key={item.id}
                className={`story-milestone reveal ${isEven ? 'story-milestone--even' : 'story-milestone--odd'}`}
                id={item.id}
              >
                {/* Central Milestone Node */}
                <div className="story-milestone__node" aria-hidden="true">
                  <span className="story-milestone__node-num">{item.number}</span>
                </div>

                {/* Narrative Text Column */}
                <div className="story-milestone__content-col">
                  <div className="story-milestone__card">
                    <div className="story-milestone__header">
                      <span className="story-badge">{item.timeLabel}</span>
                      <h3 className="story-milestone__title">{item.title}</h3>
                      {item.tagline && (
                        <p className="story-milestone__tagline">
                          {item.tagline}
                        </p>
                      )}
                    </div>

                    <div className="story-milestone__body">
                      {item.paragraphs.map((p, pIdx) => (
                        <p key={pIdx} className="story-milestone__p">
                          {p}
                        </p>
                      ))}

                      {item.caption && (
                        <blockquote className="story-quote-box">
                          <span className="story-quote-mark" aria-hidden="true">&ldquo;</span>
                          <p className="story-quote-text">{item.caption}</p>
                        </blockquote>
                      )}
                    </div>
                  </div>
                </div>

                {/* Dedicated Photograph Column */}
                <div className="story-milestone__media-col">
                  {hasRealImages ? (
                    <MemoryImage
                      images={item.images}
                      title={item.title}
                      onOpenLightbox={openLightbox}
                    />
                  ) : (
                    <MemoryPlaceholder
                      title={item.title}
                      timeLabel={item.timeLabel}
                    />
                  )}
                </div>
              </article>
            );
          })}
        </div>

        {/* ── CLOSING: "Our Forever Begins" ─────────────────────────────────── */}
        {closing && (
          <div className="story-closing reveal">
            <div className="story-closing__card">
              <span className="story-closing__ornament" aria-hidden="true">❧</span>
              <p className="story-closing__lead">{closing.messageLead}</p>
              <h3 className="story-closing__highlight">
                {closing.highlight}
              </h3>
              <div className="story-closing__divider" aria-hidden="true">
                <span className="story-closing__line" />
                <span className="story-closing__star">✦</span>
                <span className="story-closing__line" />
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Lightbox for milestone photographs */}
      {lightbox.isOpen && (
        <LightboxModal
          images={lightbox.images}
          index={lightbox.index}
          onClose={closeLightbox}
          onNav={navigateLightbox}
        />
      )}
    </section>
  );
}
