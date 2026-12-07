/**
 * weddingConfig.js
 * ─────────────────────────────────────────────────────────────────────────────
 * CENTRAL CONFIGURATION FILE — All wedding details live here.
 * Update this file to change names, dates, venues, messages, and more.
 * Never hardcode wedding information directly in components.
 *
 * PENDING fields are marked with a comment. Set them to the correct value
 * when the information becomes available.
 *
 * DATE FORMAT:
 *   Use ISO 8601 format with the IST offset: "YYYY-MM-DDTHH:mm:ss+05:30"
 *   Example: "2027-02-14T10:30:00+05:30"
 *   This prevents ambiguous timezone parsing across browsers.
 * ─────────────────────────────────────────────────────────────────────────────
 */

export const weddingConfig = {

  // ── Couple ────────────────────────────────────────────────────────────────
  groom: {
    // Short name used in general sections (Countdown, Story, Closing, Footer)
    name: 'Pranav',
    // Full name shown in the main Hero Header only
    fullName: 'Pranav C',
    parents: 'Son of Chandran C & Sajitha M P',
  },
  bride: {
    // Short name used in general sections (Countdown, Story, Closing, Footer)
    name: 'Sandra',
    // Full name shown in the main Hero Header only
    fullName: 'Sandra K',
    parents: 'Daughter of Sathyan N & Mini K',
  },

  // ── Invitation message ────────────────────────────────────────────────────
  invitation: {
    // Short tagline shown in the hero
    tagline: 'Together with joyful hearts',
    // Main invitation message shown below the names
    // Set to null to use the default elegant placeholder
    message: null, // PENDING — Provide the invitation message text
    // Sub-message / closing thought in the hero
    subMessage: 'Join us as we celebrate the beginning of forever.',
  },

  // ── Ceremony ──────────────────────────────────────────────────────────────
  ceremony: {
    // ISO 8601 date and time in IST (+05:30).
    dateTimeISO: '2027-01-31T12:15:00+05:30',

    // Human-readable day label shown in event details, hero, closing & footer
    dateLabel: 'Sunday, 31st January 2027',

    // Ceremony auspicious timing
    timeLabel: '12:15 PM – 12:45 PM IST',

    // Google Maps location URL (encoded into QR code & directions button)
    mapsUrl: 'https://maps.app.goo.gl/h8MS83LS3JUdFKQh8',
    mapsDirectionsUrl: 'https://maps.app.goo.gl/h8MS83LS3JUdFKQh8',
  },

  // ── Reception ─────────────────────────────────────────────────────────────
  reception: {
    // ISO 8601 date and time in IST (+05:30)
    dateTimeISO: '2027-01-31T17:00:00+05:30',

    // Same date as ceremony
    dateLabel: 'Sunday, 31st January 2027',

    // Reception evening timing
    startTimeLabel: '5:00 PM',
    endTimeLabel: '9:00 PM IST',
    timeLabel: '5:00 PM – 9:00 PM IST',

    // Google Maps location URL (encoded into QR code & directions button)
    mapsUrl: 'https://maps.app.goo.gl/3ZNeWTWGWBGhAx7u6?g_st=aw',
    mapsDirectionsUrl: 'https://maps.app.goo.gl/3ZNeWTWGWBGhAx7u6?g_st=aw',
  },

  // ── Our Story section ─────────────────────────────────────────────────────
  story: {
    // Enabled now that story milestones are provided
    enabled: true,
  },

  // ── Closing section ───────────────────────────────────────────────────────
  closing: {
    message: 'With love and joy, we look forward to celebrating this beautiful milestone with you.',
    subMessage: 'Your presence will make our day truly special.',
  },

  // ── Footer ────────────────────────────────────────────────────────────────
  footer: {
    message: null, // Optional custom footer message; uses default if null
  },

  // ── Page metadata ─────────────────────────────────────────────────────────
  meta: {
    title: 'Pranav C & Sandra K — Wedding Invitation',
    description: 'Join us as we celebrate the wedding of Pranav C and Sandra K.',
    ogImageUrl: '/og-image.jpg', // Replace with actual social image before publishing
  },
};

export default weddingConfig;

