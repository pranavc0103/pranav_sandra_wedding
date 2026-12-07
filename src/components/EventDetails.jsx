import React, { useState, useEffect } from 'react';
import QRCode from 'qrcode';
import '../styles/EventDetails.css';

/**
 * DetailRow — A labelled row in the event card.
 */
function DetailRow({ icon, label, value, subValue, pending }) {
  return (
    <div className="event-detail">
      <span className="event-detail__icon" aria-hidden="true">{icon}</span>
      <div className="event-detail__content">
        <span className="event-detail__label">{label}</span>
        {pending ? (
          <span className="event-detail__value event-detail__value--pending">
            To be confirmed
          </span>
        ) : (
          <>
            <span className="event-detail__value">{value}</span>
            {subValue && (
              <span className="event-detail__sub">{subValue}</span>
            )}
          </>
        )}
      </div>
    </div>
  );
}

/**
 * LocationQRCode — Generates an elegant scalable SVG QR code for Google Maps.
 */
function LocationQRCode({ url, title }) {
  const [svgMarkup, setSvgMarkup] = useState('');

  useEffect(() => {
    if (!url) return;
    QRCode.toString(url, {
      type: 'svg',
      margin: 1,
      color: {
        dark: '#722F37',
        light: '#FFFFFF',
      },
    })
      .then(setSvgMarkup)
      .catch((err) => console.error('Failed to generate QR Code:', err));
  }, [url]);

  if (!url || !svgMarkup) return null;

  return (
    <div className="event-qr">
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        className="event-qr__link"
        title={`Scan or tap to open ${title} in Google Maps`}
        aria-label={`Open ${title} in Google Maps (opens in new tab)`}
      >
        <div
          className="event-qr__code"
          dangerouslySetInnerHTML={{ __html: svgMarkup }}
        />
      </a>
      <p className="event-qr__caption">
        <span className="event-qr__caption-scan">Scan QR Code or Tap</span>
        to open location in Google Maps
      </p>
    </div>
  );
}

/**
 * EventCard — Card for a single event (ceremony or reception).
 */
function EventCard({
  eyebrow,
  title,
  icon,
  dateLabel,
  timeLabel,
  venue,
  mapsUrl,
}) {
  const hasDate = !!dateLabel;
  const hasTime = !!timeLabel;
  const hasVenue = !!venue;
  const hasMaps = !!mapsUrl;

  return (
    <article className="event-card">
      <div className="event-card__header">
        <span className="event-card__header-icon" aria-hidden="true">{icon}</span>
        <div className="event-card__header-text">
          <span className="event-card__eyebrow">{eyebrow}</span>
          <h3 className="event-card__title">{title}</h3>
        </div>
      </div>

      <div className="event-card__body">
        <DetailRow
          icon="📅"
          label="Date"
          value={dateLabel}
          pending={!hasDate}
        />

        <DetailRow
          icon="🕐"
          label="Time"
          value={timeLabel}
          pending={!hasTime}
        />

        {hasVenue && (
          <DetailRow
            icon="🏛️"
            label="Venue"
            value={venue}
          />
        )}

        {hasMaps && (
          <LocationQRCode url={mapsUrl} title={title} />
        )}
      </div>
    </article>
  );
}

/**
 * EventDetails
 *
 * Displays ceremony and reception event cards side by side with:
 * - Date & Time
 * - Dynamic QR Codes linking to Google Maps locations
 * - Direct "Open in Google Maps" action buttons
 *
 * Props:
 *   config — the full weddingConfig object
 */
export default function EventDetails({ config }) {
  const { ceremony, reception } = config;

  return (
    <section
      className="events section section--cream"
      id="ceremony"
      aria-labelledby="events-title"
    >
      <div className="container">
        <div className="section-heading reveal">
          <span className="section-heading__eyebrow">The Celebration</span>
          <h2 className="section-heading__title" id="events-title">
            Wedding Details
          </h2>
          <p className="section-heading__subtitle">
            We look forward to celebrating with you on this special day.
          </p>
        </div>

        <div className="events__grid">
          <div className="reveal">
            <EventCard
              eyebrow="Wedding Ceremony"
              title="The Ceremony"
              icon="💍"
              dateLabel={ceremony.dateLabel}
              timeLabel={ceremony.timeLabel}
              venue={ceremony.venue}
              mapsUrl={ceremony.mapsUrl}
            />
          </div>

          <div className="reveal" style={{ '--reveal-delay': '0.15s' }}>
            <EventCard
              eyebrow="Reception"
              title="The Reception"
              icon="🥂"
              dateLabel={reception.dateLabel}
              timeLabel={reception.timeLabel}
              venue={reception.venue}
              mapsUrl={reception.mapsUrl}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
