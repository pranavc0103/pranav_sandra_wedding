import React from 'react';
import '../styles/InvitationClosing.css';

/**
 * InvitationClosing
 *
 * Elegant closing section of the invitation.
 * Shows the couple's names, closing message, and wedding date (if set).
 *
 * Props:
 *   config — the full weddingConfig object
 */
export default function InvitationClosing({ config }) {
  const { closing } = config;

  return (
    <section
      className="closing section section--ivory"
      id="closing"
      aria-label="Invitation Closing"
    >
      {/* Subtle radial glow */}
      <div className="closing__bg" aria-hidden="true" />

      {/* Side botanical elements (decorative only) */}
      <div className="closing__botanical closing__botanical--left" aria-hidden="true">
        <svg width="120" height="300" viewBox="0 0 120 300" fill="none">
          <path d="M10 290 Q30 240 50 200 Q70 160 90 100 Q110 60 100 20"
            stroke="#B8963E" strokeWidth="1" fill="none" strokeLinecap="round"/>
          <ellipse cx="60" cy="180" rx="30" ry="10" transform="rotate(-40 60 180)"
            fill="#7D8C6B"/>
          <ellipse cx="80" cy="140" rx="24" ry="8" transform="rotate(-55 80 140)"
            fill="#7D8C6B"/>
          <ellipse cx="45" cy="210" rx="20" ry="7" transform="rotate(-25 45 210)"
            fill="#B8963E" opacity="0.6"/>
          <circle cx="98" cy="92" r="6" fill="#C98585" opacity="0.7"/>
          <circle cx="98" cy="92" r="2.5" fill="#FAF7F2" opacity="0.9"/>
        </svg>
      </div>
      <div className="closing__botanical closing__botanical--right" aria-hidden="true">
        <svg width="120" height="300" viewBox="0 0 120 300" fill="none">
          <path d="M10 290 Q30 240 50 200 Q70 160 90 100 Q110 60 100 20"
            stroke="#B8963E" strokeWidth="1" fill="none" strokeLinecap="round"/>
          <ellipse cx="60" cy="180" rx="30" ry="10" transform="rotate(-40 60 180)"
            fill="#7D8C6B"/>
          <ellipse cx="80" cy="140" rx="24" ry="8" transform="rotate(-55 80 140)"
            fill="#7D8C6B"/>
          <ellipse cx="45" cy="210" rx="20" ry="7" transform="rotate(-25 45 210)"
            fill="#B8963E" opacity="0.6"/>
          <circle cx="98" cy="92" r="6" fill="#C98585" opacity="0.7"/>
          <circle cx="98" cy="92" r="2.5" fill="#FAF7F2" opacity="0.9"/>
        </svg>
      </div>

      <div className="container container--narrow">
        <div className="closing__inner reveal">
          {/* Top ornament */}
          <div className="closing__ornament" aria-hidden="true">❧</div>

          {/* Closing message */}
          {closing.message && (
            <p className="closing__message">{closing.message}</p>
          )}

          {closing.subMessage && (
            <p className="closing__sub-message">{closing.subMessage}</p>
          )}

          {/* Bottom ornament */}
          <div className="closing__ornament" aria-hidden="true">❧</div>
        </div>
      </div>
    </section>
  );
}

