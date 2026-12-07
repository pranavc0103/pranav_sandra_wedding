import React, { useEffect, useRef } from 'react';
import '../styles/HeroSection.css';

/**
 * BotanicalSvg — Inline SVG floral corner ornament.
 * No external images needed. Pure CSS-coloured vector.
 */
function BotanicalSvg() {
  return (
    <svg
      width="260"
      height="260"
      viewBox="0 0 260 260"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Stems */}
      <path d="M20 240 Q40 180 60 140 Q80 100 120 60" stroke="#B8963E" strokeWidth="1.2" fill="none" strokeLinecap="round"/>
      <path d="M15 230 Q50 190 90 160 Q130 130 160 80" stroke="#B8963E" strokeWidth="0.8" fill="none" strokeLinecap="round" strokeDasharray="4 3"/>

      {/* Large leaf cluster */}
      <ellipse cx="85" cy="115" rx="28" ry="12" transform="rotate(-40 85 115)" fill="#7D8C6B" opacity="0.6"/>
      <ellipse cx="100" cy="95" rx="22" ry="9" transform="rotate(-55 100 95)" fill="#7D8C6B" opacity="0.5"/>
      <ellipse cx="65" cy="130" rx="20" ry="8" transform="rotate(-25 65 130)" fill="#B8963E" opacity="0.35"/>

      {/* Small leaves */}
      <ellipse cx="140" cy="70" rx="16" ry="6" transform="rotate(-65 140 70)" fill="#7D8C6B" opacity="0.5"/>
      <ellipse cx="55" cy="150" rx="14" ry="5" transform="rotate(-15 55 150)" fill="#7D8C6B" opacity="0.4"/>

      {/* Flower */}
      <circle cx="118" cy="58" r="6" fill="#C98585" opacity="0.7"/>
      <circle cx="128" cy="50" r="4" fill="#C98585" opacity="0.5"/>
      <circle cx="108" cy="50" r="3.5" fill="#C98585" opacity="0.5"/>
      <circle cx="118" cy="58" r="2.5" fill="#FAF7F2" opacity="0.9"/>

      {/* Tiny berries / dots */}
      <circle cx="45" cy="168" r="3" fill="#B8963E" opacity="0.5"/>
      <circle cx="38" cy="178" r="2" fill="#B8963E" opacity="0.4"/>
      <circle cx="52" cy="175" r="2" fill="#B8963E" opacity="0.4"/>
    </svg>
  );
}

/**
 * HeroSection
 *
 * The opening screen of the wedding invitation. Displays:
 * - Couple names (from config)
 * - Tagline and invitation message
 * - Wedding date (or pending state)
 * - CTA buttons to scroll to ceremony and reception details
 *
 * Props:
 *   config — the full weddingConfig object
 */
export default function HeroSection({ config }) {
  const { groom, bride, ceremony, invitation } = config;
  const sectionRef = useRef(null);

  // Smooth scroll helper
  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  // Derive date display
  const hasDate = !!ceremony.dateLabel;
  const dateDisplay = hasDate
    ? ceremony.dateLabel
    : null;

  return (
    <section className="hero" aria-label="Wedding invitation header">
      {/* Background gradient */}
      <div className="hero__bg-pattern" aria-hidden="true" />

      {/* Corner botanical ornaments */}
      <div className="hero__botanical hero__botanical--tl" aria-hidden="true">
        <BotanicalSvg />
      </div>
      <div className="hero__botanical hero__botanical--tr" aria-hidden="true">
        <BotanicalSvg />
      </div>
      <div className="hero__botanical hero__botanical--bl" aria-hidden="true">
        <BotanicalSvg />
      </div>
      <div className="hero__botanical hero__botanical--br" aria-hidden="true">
        <BotanicalSvg />
      </div>

      <div className="hero__content">
        {/* Eyebrow */}
        <span className="hero__eyebrow">Wedding Invitation</span>

        {/* Names & Lineage (Full names with initials shown in Header only) */}
        <h1 className="hero__names" aria-label={`${groom.fullName || groom.name} and ${bride.fullName || bride.name}`}>
          <span className="hero__person">
            <span className="hero__name">{groom.fullName || groom.name}</span>
            {groom.parents && (
              <span className="hero__parents">{groom.parents}</span>
            )}
          </span>
          <span className="hero__ampersand" aria-hidden="true">&amp;</span>
          <span className="hero__person">
            <span className="hero__name">{bride.fullName || bride.name}</span>
            {bride.parents && (
              <span className="hero__parents">{bride.parents}</span>
            )}
          </span>
        </h1>

        {/* Highlighted Wedding Date (prominently below names) */}
        <div className="hero__date-highlight" role="region" aria-label="Wedding Date">
          <span className="hero__date-ornament" aria-hidden="true">✦</span>
          <time className="hero__date-text" dateTime="2027-01-31">
            {dateDisplay || 'Date to be announced'}
          </time>
          <span className="hero__date-ornament" aria-hidden="true">✦</span>
        </div>

        {/* Tagline */}
        {invitation.tagline && (
          <p className="hero__tagline">{invitation.tagline}</p>
        )}

        {/* Ornament divider */}
        <div className="hero__divider" aria-hidden="true">
          <div className="hero__divider-line" />
          <span className="hero__divider-ornament">❦</span>
          <div className="hero__divider-line" />
        </div>

        {/* Invitation message */}
        {invitation.subMessage && (
          <p className="hero__message">{invitation.subMessage}</p>
        )}

        {/* CTA */}
        <div className="hero__cta">
          <button
            className="btn btn--primary"
            onClick={() => scrollTo('ceremony')}
            type="button"
          >
            Ceremony Details
          </button>
          <button
            className="btn btn--outline"
            onClick={() => scrollTo('story')}
            type="button"
          >
            Our Story
          </button>
          <button
            className="btn btn--outline"
            onClick={() => scrollTo('gallery')}
            type="button"
          >
            View Gallery
          </button>
        </div>
      </div>
    </section>
  );
}

