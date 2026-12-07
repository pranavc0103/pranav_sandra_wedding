import React from 'react';
import '../styles/Footer.css';

/**
 * Footer
 *
 * Minimal, elegant footer with couple names and date.
 * No contact info, social links, or navigation.
 *
 * Props:
 *   config — the full weddingConfig object
 */
export default function Footer({ config }) {
  const { groom, bride, ceremony, footer } = config;
  const hasDate = !!ceremony.dateLabel;

  return (
    <footer className="footer" role="contentinfo">
      <div className="container">
        <p className="footer__ornament" aria-hidden="true">❦</p>

        <p className="footer__names">
          {groom.name} &amp; {bride.name}
        </p>

        {hasDate ? (
          <p className="footer__date">{ceremony.dateLabel}</p>
        ) : (
          <p className="footer__date">
            <em>Date to be announced</em>
          </p>
        )}

        {footer.message ? (
          <p className="footer__message">{footer.message}</p>
        ) : (
          <p className="footer__message">
            Together forever, with love.
          </p>
        )}
      </div>
    </footer>
  );
}

