import React from 'react';
import '../styles/VenueMap.css';

/**
 * buildEmbedUrl
 *
 * Constructs a Google Maps embed URL from a URL-encoded query string.
 * Uses the standard embed format that does NOT require an API key.
 * Returns null if query is not provided.
 */
function buildEmbedUrl(query) {
  if (!query) return null;
  return `https://maps.google.com/maps?q=${encodeURIComponent(query)}&output=embed`;
}

/**
 * MapCard — Map embed and address info for a single venue.
 */
function MapCard({ eyebrow, venueName, address, embedQuery, directionsUrl }) {
  const embedUrl = buildEmbedUrl(embedQuery);
  const hasMapData = !!embedUrl;
  const hasVenue = !!venueName;
  const hasDirections = !!directionsUrl;

  // If neither a venue name nor embed query is set, don't render this card at all
  if (!hasVenue && !hasMapData) return null;

  return (
    <article className="map-card">
      <div className="map-card__header">
        <span className="map-card__eyebrow">{eyebrow}</span>
        {hasVenue && (
          <h3 className="map-card__title">{venueName}</h3>
        )}
        {address && (
          <address className="map-card__address">{address}</address>
        )}
      </div>

      {hasMapData ? (
        <div className="map-card__embed">
          <iframe
            src={embedUrl}
            title={`Map showing ${venueName || 'venue location'}`}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>
      ) : (
        <div className="map-card__pending" aria-label="Location to be announced">
          <span className="map-card__pending-icon" aria-hidden="true">📍</span>
          <p className="map-card__pending-text">Location to be announced</p>
          <p className="map-card__pending-sub">Map will appear once address is confirmed</p>
        </div>
      )}

      {hasDirections && (
        <div className="map-card__footer">
          <a
            href={directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn--gold"
            aria-label={`Open directions to ${venueName || 'venue'} in Google Maps (opens in new tab)`}
          >
            <span aria-hidden="true">↗</span>
            Open in Maps
          </a>
        </div>
      )}
    </article>
  );
}

/**
 * VenueMap
 *
 * Renders Google Maps embeds for ceremony and reception venues.
 * Each venue is shown independently — if neither is configured,
 * this section is not rendered at all.
 *
 * Props:
 *   config — the full weddingConfig object
 */
export default function VenueMap({ config }) {
  const { ceremony, reception } = config;

  const hasCeremonyData = !!(ceremony.venue || ceremony.mapsEmbedQuery);
  const hasReceptionData = !!(reception.venue || reception.mapsEmbedQuery);

  // Don't render section if no venue info at all
  if (!hasCeremonyData && !hasReceptionData) return null;

  return (
    <section
      className="venue-map section section--ivory"
      id="venue"
      aria-labelledby="venue-title"
    >
      <div className="container">
        <div className="section-heading reveal">
          <span className="section-heading__eyebrow">Find Us</span>
          <h2 className="section-heading__title" id="venue-title">
            Venue Locations
          </h2>
          <p className="section-heading__subtitle">
            We can't wait to see you there.
          </p>
        </div>

        <div className="venue-map__grid">
          {hasCeremonyData && (
            <div className="reveal">
              <MapCard
                eyebrow="Ceremony Venue"
                venueName={ceremony.venue}
                address={ceremony.address}
                embedQuery={ceremony.mapsEmbedQuery}
                directionsUrl={ceremony.mapsDirectionsUrl}
              />
            </div>
          )}

          {hasReceptionData && (
            <div className="reveal">
              <MapCard
                eyebrow="Reception Venue"
                venueName={reception.venue}
                address={reception.address}
                embedQuery={reception.mapsEmbedQuery}
                directionsUrl={reception.mapsDirectionsUrl}
              />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

