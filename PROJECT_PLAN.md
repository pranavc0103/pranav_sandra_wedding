# PROJECT PLAN — Pranav & Sandra Wedding Invitation Website

> This document is the **primary source of truth** for the project.  
> Update it whenever a requirement, design decision, file, feature, or status changes.

---

## 1. Project Overview

A premium-quality, fully responsive static wedding invitation website for **Pranav** and **Sandra**. The site is personal, romantic, and elegant, designed to feel like a beautiful digital wedding stationery experience. It is a one-page scrollable application with distinct named sections.

**Purpose:** Share the wedding invitation with guests digitally — provide event details, venue information, a gallery, and a live countdown.

**Excluded features (do not reintroduce):**
- Family names or family invitation messages
- RSVP forms or functionality
- Contact forms or contact details
- Travel information
- Accommodation details
- Dress-code instructions
- Social media links
- Any backend, database, or authentication

---

## 2. Wedding Information

### ✅ Confirmed
| Field | Value |
|-------|-------|
| Groom's name | Pranav (Header full name: Pranav C) |
| Groom's parents | Son of Chandran C & Sajitha M P (Header only) |
| Bride's name | Sandra (Header full name: Sandra K) |
| Bride's parents | Daughter of Sathyan N & Mini K (Header only) |
| Name presentation rule | Full names with initials in Header only; all subsequent sections display "Pranav & Sandra" |
| Wedding ceremony date | 31/01/2027 (Sunday, 31st January 2027) |
| Wedding ceremony timing | 12:15 PM – 12:45 PM IST |
| Reception date | 31/01/2027 (Sunday, 31st January 2027) |
| Reception timing | 5:00 PM – 9:00 PM IST |
| Countdown target date | `2027-01-31T12:15:00+05:30` (Asia/Kolkata) |
| Wedding location link | `https://maps.app.goo.gl/h8MS83LS3JUdFKQh8` (interactive QR Code) |
| Reception location link | `https://maps.app.goo.gl/3ZNeWTWGWBGhAx7u6?g_st=aw` (interactive QR Code) |
| Hero wedding date highlight | Prominently placed directly below names in gold-framed theme badge |
| Location presentation | Interactive Burgundy QR Codes + Direct "Open in Google Maps" buttons (Address section removed per client instruction) |

### ⏳ Pending — awaiting confirmation from client
| Field | Placeholder used |
|-------|-----------------|
| Couple's story / introduction | `null` (section hidden until configured) |
| Couple photographs | Decorative placeholder (SVG floral) |
| Gallery photographs | Empty / placeholder state shown |
| Main invitation message | Generic elegant placeholder |

### 📋 Information Handling Rules
- Sections with no confirmed info are **hidden** or display a **neutral non-misleading placeholder**.
- The countdown timer shows a **placeholder state** when no date is configured.
- Maps section is **hidden per venue** until a valid address/link is provided.
- Gallery shows a **tasteful empty state** until real photos are added.

---

## 3. Website Sections

| # | Section | Status | Notes |
|---|---------|--------|-------|
| 1 | Hero / Invitation | ✅ Implemented | Full names in header, lineage, highlighted date, CTA |
| 2 | Countdown Timer | ✅ Implemented | Active countdown targeting 31/01/2027 12:15 PM IST |
| 3 | Ceremony & Reception Details | ✅ Implemented | Confirmed timings, interactive SVG QR codes for Google Maps |
| 4 | Our Story – A Decade of Togetherness | ✅ Implemented | Prologue + 8 chronological milestones (including shared circle of friends & family union), memory photo frames, lightbox & closing |
| 5 | Photo Gallery | ✅ Implemented | Grid layout with full-screen lightbox |
| 6 | Invitation Closing | ✅ Implemented | Elegant closing message & date |
| 7 | Footer | ✅ Implemented | Minimal footer with names and date |

---

### Our Story – Milestones Architecture
- **Prologue:** *Before Our Paths Crossed* (School Days — junior and senior in the same high school who never knew each other)
- **Milestone 1:** *The Wedding That Changed Everything* (Around 10 Years Ago — first meeting at a wedding)
- **Milestone 2:** *From Strangers to Friends* (Our Friendship — natural connection through conversations)
- **Milestone 3:** *When Friendship Became Love* (When Love Began — deeper bond and realization)
- **Milestone 4:** *Two Careers, Two Different Paths* (New Beginnings — starting IT careers at different locations)
- **Milestone 5:** *Life Brings Us Closer* (2025 — both working in the same location)
- **Milestone 6:** *When Each Other’s Friends Became Common Friends* (Our Friends — joint perspective: each other's friends naturally becoming common friends to both of us)
- **Milestone 7:** *Two Families, One Beautiful Beginning* (2026 — families met and united)
- **Milestone 8:** *Ten Years Later, Forever Begins* (Today — preparing for own wedding surrounded by family and friends)
- **Emotional Closing:** *"Our Forever Begins"* special visual plaque with highlight typography.

---

## 4. Design System

### Color Palette
| Token | Value | Usage |
|-------|-------|-------|
| `--ivory` | `#FAF7F2` | Main background |
| `--cream` | `#F5EFE0` | Section alternates, cards |
| `--burgundy` | `#722F37` | Primary accent, headings |
| `--burgundy-light` | `#9B4D52` | Hover states |
| `--rose` | `#C98585` | Secondary accent |
| `--rose-light` | `#E8C4C0` | Subtle highlights |
| `--sage` | `#7D8C6B` | Botanical accents |
| `--gold` | `#B8963E` | Decorative dividers, ornaments |
| `--gold-light` | `#D4AF6E` | Shimmer effects |
| `--charcoal` | `#2C2C2C` | Body text |
| `--warm-gray` | `#8C8278` | Muted text, captions |
| `--white` | `#FFFFFF` | Card surfaces |

### Typography
| Role | Font | Fallback |
|------|------|---------|
| Couple names, section headings | `Cormorant Garamond` (serif) | Georgia, serif |
| Sub-headings, labels | `Playfair Display` (serif) | Times New Roman, serif |
| Body text, details | `Lato` (sans-serif) | Arial, sans-serif |
| Decorative script | `Great Vibes` (cursive) | cursive |

All fonts loaded via Google Fonts. No self-hosting required.

### Spacing & Layout
- Max content width: `1100px`
- Section vertical padding: `80px` desktop, `48px` mobile
- Border radius: `4px` for cards, `2px` for buttons
- Grid gaps: `24px` standard, `16px` compact

### Visual Style
- Warm ivory/cream base
- Sparse botanical/floral SVG ornaments (inline, no external dependencies)
- Generous whitespace
- Subtle fade-in animations (`opacity` + `translateY`, respects `prefers-reduced-motion`)
- Thin gold/burgundy divider lines
- No heavy gradients, no drop shadows except subtle card lifts

---

## 5. Technology Stack

| Layer | Choice | Reason |
|-------|--------|--------|
| Framework | React 18 | Modern component model, ecosystem |
| Build tool | Vite | Fast HMR, optimized production build |
| Styling | Plain CSS (CSS custom properties) | No runtime overhead, maintainable |
| Fonts | Google Fonts CDN | Zero build complexity |
| Maps | Standard Google Maps embed URL (no API key) | No secrets, works as static embed |
| State | React `useState`, `useEffect` | No external state library needed |
| Deployment | Static HTML/JS/CSS (Vite `build`) | GitHub Pages, Netlify, Vercel compatible |

**No additional dependencies** beyond the Vite React scaffold. This keeps the bundle lean.

---

## 6. File & Folder Structure

```
pranav_sandra_wedding/
├── public/
│   ├── favicon.svg              # Wedding ring / floral favicon
│   └── og-image.jpg             # Social sharing image (placeholder)
├── src/
│   ├── data/
│   │   ├── weddingConfig.js     # ★ Central configuration — all wedding details here
│   │   └── galleryData.js       # Gallery photo list and captions
│   ├── components/
│   │   ├── HeroSection.jsx
│   │   ├── OurStory.jsx
│   │   ├── illustrations/       # 9 animated SVG story illustrations
│   │   │   ├── CharacterComponents.jsx
│   │   │   ├── SchoolDaysIllustration.jsx
│   │   │   ├── FirstMeetingIllustration.jsx
│   │   │   ├── FriendshipIllustration.jsx
│   │   │   ├── LoveBeginsIllustration.jsx
│   │   │   ├── CareerPathsIllustration.jsx
│   │   │   ├── SameWorkplaceIllustration.jsx
│   │   │   ├── FriendsBecomeFamilyIllustration.jsx
│   │   │   ├── FamiliesMeetIllustration.jsx
│   │   │   ├── WeddingIllustration.jsx
│   │   │   └── index.js
│   │   ├── CountdownTimer.jsx
│   │   ├── EventDetails.jsx
│   │   ├── VenueMap.jsx
│   │   ├── PhotoGallery.jsx
│   │   ├── LightboxModal.jsx
│   │   ├── InvitationClosing.jsx
│   │   └── Footer.jsx
│   ├── styles/
│   │   ├── global.css           # CSS reset, custom properties, base styles
│   │   ├── HeroSection.css
│   │   ├── OurStory.css
│   │   ├── illustrations.css    # SVG animation keyframes & reduced-motion rules
│   │   ├── CountdownTimer.css
│   │   ├── EventDetails.css
│   │   ├── VenueMap.css
│   │   ├── PhotoGallery.css
│   │   ├── LightboxModal.css
│   │   ├── InvitationClosing.css
│   │   └── Footer.css
│   ├── assets/
│   │   └── gallery/             # Place couple photos here (jpg/webp)
│   ├── App.jsx
│   └── main.jsx
├── index.html                   # Vite entry point with meta tags
├── vite.config.js
├── package.json
├── PROJECT_PLAN.md              # ← You are here
├── CHANGELOG.md
└── README.md
```

---

## 7. Countdown Timer Logic

- **Timezone:** `Asia/Kolkata` (IST, UTC+5:30)
- **Implementation:** `Intl.DateTimeFormat` + manual calculation — no timezone libraries needed
- **Target:** `weddingConfig.js` → `ceremony.dateTimeISO` (ISO 8601 string with offset)
- **Guard:** If date is null/invalid, show placeholder, do not render misleading timer
- **Completion:** When target ≤ now, show "The special day is here!" message
- **Cleanup:** `clearInterval` on component unmount via `useEffect` return

---

## 8. Google Maps Integration

- Uses standard Google Maps embed URL: `https://maps.google.com/maps?q=ENCODED_ADDRESS&output=embed`
- No API key required for basic embeds
- Directions link: `https://www.google.com/maps/dir/?api=1&destination=ENCODED_ADDRESS`
- Opens in new tab with `rel="noopener noreferrer"`
- Each venue (ceremony / reception) independently configured
- Map hidden when address not configured; "Location to be announced" shown instead

---

## 9. Image & Asset Management

- **Gallery images** placed in `src/assets/gallery/`
- **Registered** in `src/data/galleryData.js` with `{ src, alt, caption }`
- Vite handles asset fingerprinting and optimization
- `loading="lazy"` on all gallery `<img>` tags
- Lightbox modal for full-size view with keyboard nav (Escape, ArrowLeft, ArrowRight)
- If gallery array is empty, an elegant "Photos coming soon" placeholder is shown

---

## 10. Responsive Design

| Breakpoint | Width | Layout notes |
|------------|-------|-------------|
| Mobile | `< 480px` | Single column, stacked elements, reduced padding |
| Tablet | `480px – 768px` | 2-column where appropriate |
| Laptop | `768px – 1024px` | Full layout, some adjustments |
| Desktop | `> 1024px` | Full layout, max-width container |

- No horizontal overflow
- Touch-friendly interactive targets (min 44px)
- Font sizes fluid via `clamp()`
- `prefers-reduced-motion` media query applied to all animations

---

## 11. Accessibility

- Semantic HTML (`<main>`, `<section>`, `<nav>`, `<article>`, `<footer>`, `<header>`)
- All images have descriptive `alt` text
- Lightbox has ARIA `role="dialog"`, `aria-label`, focus trap
- Keyboard navigation: Escape closes lightbox, arrows navigate gallery
- Sufficient color contrast (minimum 4.5:1 for body text)
- Skip-to-content link (visually hidden, focusable)

---

## 12. SEO & Social Sharing

Configured in `index.html`:
- `<title>Pranav & Sandra — Wedding Invitation</title>`
- `<meta name="description" content="...">`
- Open Graph tags (`og:title`, `og:description`, `og:image`, `og:type`)
- Twitter Card tags
- Favicon (SVG)

---

## 13. Feature Progress Tracker

- [x] Project scaffold (Vite + React)
- [x] Documentation (PROJECT_PLAN, CHANGELOG, README)
- [x] Centralized wedding config (`weddingConfig.js`)
- [x] Gallery data file (`galleryData.js`)
- [x] Global CSS design system
- [x] HeroSection component
- [x] CountdownTimer component (functional, timezone-aware)
- [x] OurStory timeline component ("Our Story – A Decade of Togetherness")
- [x] Prologue (School Days) + 8 Chronological Milestones
- [x] 9 Custom Animated SVG Illustrations (clean 2D editorial flat-vector style with CSS keyframes & accessible motion)
- [x] Dedicated memory photo frames with Lightbox integration & illustration fallback
- [x] Emotional timeline closing ("Our Forever Begins")
- [x] Centralized timeline story data in `src/data/storyData.js`
- [x] Couple story text confirmed and implemented
- [ ] Milestone personal photographs (ready to drop into `src/assets/story/`)
- [ ] Gallery photographs (pending from client)
- [ ] Production deployment (pending client authorization)

---

## 14. Known Limitations & Pending Items

1. **Personal milestone photographs** — elegant editorial memory placeholders are active; photos can be added anytime in `src/assets/story/` and imported in `storyData.js`
2. **Gallery photographs** — empty state shown with instructions
3. **OG image** (`public/og-image.jpg`) is a placeholder — replace before publishing
4. **Favicon** is an inline SVG ring — can be replaced with a custom design

---

## 15. Important Decisions & Rationale

| Decision | Reason |
|----------|--------|
| Plain CSS over Tailwind/CSS Modules | Zero build complexity, human-readable, easy for client to understand |
| No external animation library | Keeps bundle minimal; CSS transitions are sufficient |
| No Google Maps API key | Avoids secret management; standard embed URL is sufficient for static preview |
| `Cormorant Garamond` for headings | Pairs elegance with legibility; widely used in premium wedding design |
| Sections hidden when data missing | Prevents misleading or unfinished content from appearing to guests |
| ISO 8601 date with offset for countdown | Prevents ambiguous browser date parsing; Kolkata timezone explicit |

