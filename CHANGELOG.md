# CHANGELOG — Pranav & Sandra Wedding Website

All meaningful changes are recorded here in reverse chronological order.

---

## [0.9.4] — 2026-11-05

### Updated Attire in First Meeting and Parents' Features in Families Meeting

**Changes:**
- **Milestone 01 (`first-meeting.jpg`)**:
  - Pranav is now rendered wearing a stylish **brown collared button-up shirt** and smart trousers (clean-shaven, fair skin, lean, dark wavy hair).
  - Sandra is now rendered wearing a radiant **pink churidar salwar suit** with dupatta and gold earrings (fair skin, lean, long dark hair with jasmine flowers).
  - Night South Indian wedding reception setting with warm fairy lights, marigolds, and glowing brass Nilavilakku lamps.
- **Milestone 07 (`families-meet.jpg`)**:
  - Sandra's Father (right side): Updated to have **full black hair**, a **neat black beard & mustache**, a **colored shirt (amber/tan, non-white)**, and **wearing formal pants/trousers (not a mundu)**.
  - Pranav's Father (left side): Updated to have **full black hair**, a **neat black mustache only (clean-shaven chin, no beard)**, a **colored shirt (sage green, non-white)**, and trousers.
  - The couple in the center remains consistent: Pranav in **blue shirt and brown pants** (clean-shaven) and Sandra in **white churidar**.
  - Traditional Kerala home interior setting with teak wooden pillars, hanging jasmine garlands, and central glowing Nilavilakku lamp with flower petals.

**Files modified:**
- `src/assets/story/first-meeting.jpg`
- `src/assets/story/families-meet.jpg`
- `src/data/storyData.js`
- `CHANGELOG.md`

**Testing performed:**
- Production build verified with `npm run build` (`✓ built in 1.06s` with 0 errors).
- Vite development server hot-reloaded cleanly at [http://localhost:5173/](http://localhost:5173/).

---

## [0.9.3] — 2026-11-05

### Standardized Character Features & Updated Families Meeting Attire

**Changes:**
- Standardized character features across all 9 timeline illustrations for complete visual consistency:
  - **Pranav**: Lean build, fair skin tone, short dark wavy hair, and **100% clean-shaven (no beard or stubble)** across every illustration.
  - **Sandra**: Lean build, fair skin tone, and **long dark hair** across every illustration.
- Updated **Milestone 07 (`families-meet.jpg`)**:
  - Pranav is now rendered wearing a **crisp blue shirt and brown pants**.
  - Sandra is rendered wearing an elegant **white churidar**.
  - Both families are gathered in a traditional Kerala home with teak pillars and glowing brass Nilavilakku lamp exchanging respectful greetings.
- Replaced the party scene in **Milestone 06 (`friends-become-family.jpg`)** with the clean-shaven version of Pranav so he is consistently beard-free.
- Updated **Prologue (`school-days.jpg`)** with consistent clean-shaven senior student Pranav and long-haired junior student Sandra.
- Updated accessibility alt text in `src/data/storyData.js` to match the exact character outfits.

**Files modified:**
- `src/assets/story/families-meet.jpg`
- `src/assets/story/school-days.jpg`
- `src/assets/story/friends-become-family.jpg`
- `src/data/storyData.js`
- `CHANGELOG.md`

**Testing performed:**
- Production build verified with `npm run build` (`✓ built in 1.11s` with 0 errors).
- Vite development server hot-reloaded cleanly at [http://localhost:5173/](http://localhost:5173/).

---

## [0.9.2] — 2026-11-05

### Streamlined & Shortened "Our Story" Paragraphs for Effortless Reading

**Changes:**
- Shortened narrative paragraphs across the Prologue and all 8 milestones to 2 crisp, evocative sentences each.
- Eliminated redundant narrative repetition between paragraphs and blockquote captions, reducing visual reading fatigue.
- Preserved the full emotional arc, key facts, milestones, and shared couple voice while making the section fast, engaging, and memorable to skim or read in 1–2 minutes.
- Refined each milestone's featured quote/caption to be punchy and romantic.

**Files modified:**
- `src/data/storyData.js`
- `CHANGELOG.md`

**Testing performed:**
- Production build verified with `npm run build` (`✓ built in 1.04s` with 0 errors).
- Vite development server hot-reloaded cleanly at [http://localhost:5173/](http://localhost:5173/).

---

## [0.9.1] — 2026-11-05

### Replaced Raw SVG Code in UI with High-Res Vector Editorial Illustration Images

**Changes:**
- Preserved all code files in `src/components/illustrations/` and `src/styles/illustrations.css` on disk as requested.
- Completely removed the inline JSX SVG components and custom SVG layout frames from the UI in [`OurStory.jsx`](file:///home/pranavc/pranav_sandra_wedding/src/components/OurStory.jsx), eliminating layout glitches and rendering inconsistencies.
- Generated and added 9 high-resolution 2D modern flat vector editorial illustration images in authentic storybook aesthetic to [`src/assets/story/`](file:///home/pranavc/pranav_sandra_wedding/src/assets/story/):
  1. `school-days.jpg` — School corridor with arched windows, maroon & white uniforms, male senior and female junior walking in opposite directions.
  2. `first-meeting.jpg` — Kerala night wedding reception with glowing fairy lights, marigolds, Nilavilakku, and their first glance.
  3. `friendship.jpg` — Sunlit park bench scene with coffee cups, smiling, and laughing naturally.
  4. `love-begins.jpg` — Romantic evening stroll beneath a vintage street lamp with blossom petals.
  5. `career-paths.jpg` — Dual IT workspace showing individual growth across different city skylines.
  6. `same-workplace.jpg` — Corporate tech campus atrium in 2025 where both happily reunite at the same work location.
  7. `friends-become-family.jpg` — Terrace celebration where both circles of friends blend into one united group.
  8. `families-meet.jpg` — Traditional Kerala home with central Nilavilakku lamp where both families meet in Kasavu attire with Namaste greetings.
  9. `wedding-day.jpg` — Newlyweds on the floral Kerala Mandap stage holding hands with garlands, kasavu attire, and petal shower.
- Registered all 9 illustrations in [`storyData.js`](file:///home/pranavc/pranav_sandra_wedding/src/data/storyData.js) under each milestone’s `images` array with descriptive captions and alt text.
- Re-enabled interactive zoom, hover overlay, and full-screen Lightbox modal browsing across all timeline illustrations.

**Testing performed:**
- Production build verified with `npm run build` (`✓ built in 1.02s` with 0 errors).
- Vite development server verified with HMR updates active at [http://localhost:5173/](http://localhost:5173/).

---

## [0.9.0] — 2026-11-05

### Added 9 Custom Animated SVG Illustrations to "Our Story" Timeline

**Changes:**
- Designed and engineered 9 custom, hand-crafted 2D flat-vector SVG illustrations embedded directly into the timeline:
  1. **Prologue — `SchoolDaysIllustration`**: Sunlit school corridor with perspective tiles, arched windows, notice board, and male (senior) and female (junior) walking in opposite directions in authentic maroon & white uniforms without interacting.
  2. **Milestone 01 — `FirstMeetingIllustration`**: South Indian wedding at night with twinkling starlight, warm hanging fairy lights, marigold garlands, traditional Nilavilakku lamps with flickering flames, and the couple noticing each other for the first time.
  3. **Milestone 02 — `FriendshipIllustration`**: Sunny park scene with drifting clouds, a wooden bench, coffee cups with gentle steam, falling leaves, and Pranav & Sandra talking, laughing, and building a natural friendship.
  4. **Milestone 03 — `LoveBeginsIllustration`**: Romantic twilight evening stroll side by side along a path beneath an ambient street lamp, drifting cherry blossom petals, and a floating pulsing heart.
  5. **Milestone 04 — `CareerPathsIllustration`**: Split-screen composition showing separate IT workplaces (Kochi & Bengaluru skylines) with laptops, glowing screens, blinking code cursors, desk succulents, and a connecting distance arc.
  6. **Milestone 05 — `SameWorkplaceIllustration`**: Modern corporate tech campus corridor in 2025 where both reunite at the same work location, complete with ID badges, recessed light strips, and joyful reunion energy.
  7. **Milestone 06 — `FriendsBecomeFamilyIllustration`**: Warm casual gathering with party festoon lights, balloons, and confetti where both of their respective circles of friends blend into one shared circle of close friends.
  8. **Milestone 07 — `FamiliesMeetIllustration`**: Traditional Kerala ancestral home interior (2026) featuring teak pillars, central flickering Nilavilakku, Pookalam floral carpet, and both families meeting in traditional Kasavu attire with warm Namaste greetings.
  9. **Milestone 08 — `WeddingIllustration`**: Pranav & Sandra as newlyweds on a traditional Kerala Mandap stage adorned with jasmine and red roses, traditional Kasavu mundu and bridal saree with temple jewelry, twin Nilavilakku lamps, and cascading flower petal shower.
- **Character Consistency System**: Created `CharacterComponents.jsx` providing uniform skin tone (`#F4C79A`), hairstyle, proportions, and outfits across all 9 scenes.
- **CSS Animation Engine**: Created `illustrations.css` with keyframe animations (`blink`, `hairSway`, `floatPetal`, `walk`, `flicker`, `screenGlow`, `drift`, `pulse`) and full `@media (prefers-reduced-motion: reduce)` accessibility support.
- **Seamless Fallback**: Timeline automatically renders the animated SVG illustrations for each milestone, while maintaining support for real photos with lightbox when added to `src/assets/story/`.

**Files created/modified:**
- `src/styles/illustrations.css` (new)
- `src/components/illustrations/CharacterComponents.jsx` (new)
- `src/components/illustrations/SchoolDaysIllustration.jsx` (new)
- `src/components/illustrations/FirstMeetingIllustration.jsx` (new)
- `src/components/illustrations/FriendshipIllustration.jsx` (new)
- `src/components/illustrations/LoveBeginsIllustration.jsx` (new)
- `src/components/illustrations/CareerPathsIllustration.jsx` (new)
- `src/components/illustrations/SameWorkplaceIllustration.jsx` (new)
- `src/components/illustrations/FriendsBecomeFamilyIllustration.jsx` (new)
- `src/components/illustrations/FamiliesMeetIllustration.jsx` (new)
- `src/components/illustrations/WeddingIllustration.jsx` (new)
- `src/components/illustrations/index.js` (new)
- `src/components/OurStory.jsx`
- `src/styles/OurStory.css`
- `PROJECT_PLAN.md`
- `CHANGELOG.md`

**Testing performed:**
- Production build verified with `npm run build` (`✓ built in 1.20s` with 0 errors).
- Hot module replacement confirmed active and functioning on Vite dev server at [http://localhost:5173/](http://localhost:5173/).

---

## [0.8.2] — 2026-11-05

### Converted Friends Milestone to Shared Couple Voice

**Changes:**
- Removed one-sided first-person language ("my friends", "her friends", "me") from Milestone 06 so the website speaks in a balanced, joint voice suitable for both Pranav and Sandra sharing the link with their respective circles.
- Rewrote the narrative to express mutual and generic phrasing:
  - Title: *When Each Other’s Friends Became Common Friends*
  - Tagline: *A journey where friendships naturally crossed over*
  - Time Label: `Our Friends`
  - Narrative: *“As our relationship deepened, something truly special happened with the people closest to us. Over time, each other’s friends naturally became common friends to both of us. Without any effort, people who were once close to only one of us became dearest friends to both of us, filling our journey with shared laughter, celebrations, and friendships that belong to the two of us together.”*
  - Featured Quote: *“Over time, each other’s friends became common friends. Having the people closest to us become friends to both of us made our journey so much warmer and more meaningful.”*

**Files modified:**
- `src/data/storyData.js`
- `PROJECT_PLAN.md`
- `CHANGELOG.md`

**Testing performed:**
- Production build verified with `npm run build` (success).
- Live dev server verified with HMR update at [http://localhost:5173/](http://localhost:5173/).

---

## [0.8.1] — 2026-11-05

### Refined Friends Milestone: "My Friends Became Hers, Her Friends Became Mine"

**Changes:**
- Refined the wording of Milestone 06 to capture the exact relationship dynamic:
  - Rather than two groups of friends meeting each other, the story highlights that *Pranav’s friends welcomed Sandra and became her friends, and Sandra’s friends embraced Pranav and became his friends*.
  - Title: *When Each Other’s Friends Became Our Own*
  - Tagline: *My friends became hers, and her friends became mine*
  - Time Label: `Our Friends`
  - Featured Quote: *"My friends became her friends, and her friends became my friends. Having each other’s friends become our own made our journey so much warmer and more meaningful."*
- Updated the closing message lead accordingly.

**Files modified:**
- `src/data/storyData.js`
- `PROJECT_PLAN.md`
- `CHANGELOG.md`

**Testing performed:**
- Production build verified with `npm run build` (success).
- Live dev server verified with HMR update at [http://localhost:5173/](http://localhost:5173/).

---

## [0.8.0] — 2026-11-05

### Added "When Our Friends Became Friends" Milestone to Our Story

**Changes:**
- Added a dedicated milestone celebrating how their friend circles merged:
  - **Milestone 06:** *When Our Friends Became Friends* (`Shared Circles`)
  - Narrative describes how Pranav and Sandra's separate circles of friends met, bonded, and became each other’s close friends, forming one warm chosen family.
  - Dedicated memory photograph area with full lightbox support, ready for photos with friends.
- Renumbered subsequent milestones:
  - **Milestone 07:** *Two Families, One Beautiful Beginning* (`2026`)
  - **Milestone 08:** *Ten Years Later, Forever Begins* (`Today`)
- Updated the emotional closing message to celebrate both their shared circle of friends and their families uniting.
- Maintained alternating left/right layout on desktop and responsive vertical timeline on mobile.

**Files modified:**
- `src/data/storyData.js`
- `PROJECT_PLAN.md`
- `CHANGELOG.md`

**Testing performed:**
- Production build verified with `npm run build` (success, built in 1.18s).
- Live dev server verified with HMR update at [http://localhost:5173/](http://localhost:5173/).

---

## [0.7.0] — 2026-11-05

### "Our Story – A Decade of Togetherness" Timeline Feature Implemented

**Changes:**
- Implemented the complete "Our Story – A Decade of Togetherness" visual chronological timeline section.
- Added Prologue (*Before Our Paths Crossed* — School Days) highlighting the shared high school background as junior & senior without knowing each other.
- Added all 7 chronological milestones:
  1. *The Wedding That Changed Everything* (Around 10 Years Ago)
  2. *From Strangers to Friends* (Our Friendship)
  3. *When Friendship Became Love* (When Love Began)
  4. *Two Careers, Two Different Paths* (New Beginnings)
  5. *Life Brings Us Closer* (2025 — working in the same location)
  6. *Two Families, One Beautiful Beginning* (2026)
  7. *Ten Years Later, Forever Begins* (Today)
- Designed an alternating left-right desktop timeline layout with central connecting track and milestone nodes, adapting to a clean vertical timeline on mobile devices.
- Created dedicated photograph frames for every milestone and the prologue, with editorial memory placeholders and support for single or multiple photos.
- Integrated full-screen zoom using the reusable `LightboxModal` component with keyboard navigation and focus management.
- Implemented special closing card with highlighted typography: "**Our Forever Begins**".
- Centralized all story content, time labels, captions, and photo bindings in `src/data/storyData.js`.
- Created asset folder `src/assets/story/` for personal milestone photographs.
- Added "Our Story" CTA jump button in the Hero section and positioned the story section after event details.

**Files modified/created:**
- `src/data/storyData.js` (created)
- `src/assets/story/` (created)
- `src/components/OurStory.jsx` (implemented)
- `src/styles/OurStory.css` (implemented)
- `src/components/HeroSection.jsx` (added Our Story CTA button)
- `src/data/weddingConfig.js` (enabled story)
- `src/App.jsx` (ordered story section after event details)
- `PROJECT_PLAN.md`
- `CHANGELOG.md`
- `README.md`

**Testing performed:**
- Production build verified with `npm run build` (success, 0 errors, built in 1.03s).
- Verified local dev server at `http://localhost:5173/` (HTTP 200 OK).
- Tested responsive alternating layout on desktop and clean vertical collapse on mobile.
- Verified scroll-reveal animations and reduced-motion fallback.

**Outstanding:**
- Personal milestone photographs can be dropped into `src/assets/story/` whenever ready.
- Gallery photographs (pending from client).

---

## [0.6.0] — 2026-11-04

### Header-Only Full Names & Scroll String Removed

**Changes:**
- Confined initials and full names (**Pranav C** and **Sandra K**) strictly to the Hero Header.
- Reverted all subsequent sections (Countdown Timer, Our Story, Invitation Closing, and Footer) to display **"Pranav & Sandra"** without initials.
- Removed the "Scroll" text string and animated arrow indicator from below the "Ceremony Details" and "View Gallery" CTA buttons in the Hero section.
- Cleaned up obsolete CSS rules and keyframes for the scroll indicator.

**Files modified:**
- `src/data/weddingConfig.js`
- `src/components/HeroSection.jsx`
- `src/styles/HeroSection.css`
- `PROJECT_PLAN.md`
- `CHANGELOG.md`

**Testing performed:**
- Production build verified with `npm run build` (success, 0 errors).
- Dev server HMR verified.
- Confirmed "Pranav C & Sandra K" in header and "Pranav & Sandra" in Countdown, Story, Closing, and Footer.

**Outstanding:**
- Couple photographs, story, and gallery photos pending from client.

---

## [0.5.0] — 2026-11-04

### Full Names & Parentage Lineage Added to Header

**Changes:**
- Note: Family names/parentage were previously excluded by default in project guidelines, but added per client's latest explicit instruction.
- Updated couple's full names to **Pranav C** and **Sandra K**.
- Added parentage lineage in the Hero section:
  - Groom: *Son of Chandran C & Sajitha M P*
  - Bride: *Daughter of Sathyan N & Mini K*
- Typographically balanced with romantic cursive names followed by elegant, italicized serif lineage subheadings (`Cormorant Garamond`).
- Updated metadata and site references to reflect full names.

**Files modified:**
- `src/data/weddingConfig.js`
- `src/components/HeroSection.jsx`
- `src/styles/HeroSection.css`
- `PROJECT_PLAN.md`
- `CHANGELOG.md`

**Testing performed:**
- Production build verified with `npm run build` (success, 0 errors).
- Dev server HMR verified.
- Visual hierarchy and responsive layout tested across mobile and desktop breakpoints.

**Outstanding:**
- Couple photographs, story, and gallery photos pending from client.

---

## [0.4.0] — 2026-11-04

### Hero Date Prominence Enhanced & Reception Date/Timing Confirmed

**Changes:**
- Promoted and enlarged the wedding date display in the Hero section, positioning it immediately below the couple's names.
- Styled the Hero date badge as a luxury stationery plaque/pill with a warm cream/ivory background, 1.5px gold border, subtle inset highlight, gold star accents (`✦`), and rich burgundy serif typography (`clamp(1.25rem, 3.5vw, 1.95rem)`).
- Confirmed Reception date set to **Sunday, 31st January 2027** (same day as ceremony).
- Confirmed Reception timing set to **5:00 PM – 9:00 PM IST**.
- Updated `EventDetails.jsx` and `EventCard` to display the confirmed reception date and timing alongside the Google Maps QR code.
- Removed pending date/time placeholders for the Reception.

**Files modified:**
- `src/data/weddingConfig.js`
- `src/components/HeroSection.jsx`
- `src/styles/HeroSection.css`
- `src/components/EventDetails.jsx`
- `PROJECT_PLAN.md`
- `CHANGELOG.md`

**Testing performed:**
- Production build verified with `npm run build` (success, 0 errors).
- Dev server HMR verified.
- Tested responsive scaling of the highlighted date across mobile, tablet, and desktop viewports.

**Outstanding:**
- Couple photographs, story, and gallery photos pending from client.

---

## [0.3.0] — 2026-11-04

### Google Maps QR Codes Added & Address Section Removed

**Changes:**
- Integrated client-supplied Google Maps locations:
  - Wedding location: `https://maps.app.goo.gl/h8MS83LS3JUdFKQh8`
  - Reception location: `https://maps.app.goo.gl/3ZNeWTWGWBGhAx7u6?g_st=aw`
- Added interactive high-resolution SVG QR codes directly to both Ceremony and Reception cards using `qrcode`.
- Configured burgundy (`#722F37`) styling for QR code paths with ivory/white frames matching the stationery aesthetic.
- Added click/tap action on the QR codes and direct "Open in Google Maps ↗" buttons for seamless mobile and desktop navigation.
- Removed the address section and address text fields per client instruction.
- Removed `VenueMap` standalone section from `src/App.jsx`.

**Files modified:**
- `package.json` (installed `qrcode`)
- `src/data/weddingConfig.js`
- `src/components/EventDetails.jsx`
- `src/styles/EventDetails.css`
- `src/App.jsx`
- `PROJECT_PLAN.md`
- `CHANGELOG.md`

**Testing performed:**
- Production build verified with `npm run build` (success, 0 errors).
- Tested QR code generation for both Google Maps links.
- Verified responsive layout and touch targets on mobile/desktop breakpoints.
- Dev server HMR verified.

**Outstanding:**
- Reception date and start/end timing pending from client.
- Couple photographs, story, and gallery photos pending from client.

---

## [0.2.1] — 2026-11-04

### Ceremony Timing Correction

**Changes:**
- Corrected ceremony auspicious timing to **12:15 PM – 12:45 PM IST** (previously 12:15 PM – 12:30 PM IST).
- Ceremony details card updated via centralized configuration.

**Files modified:**
- `src/data/weddingConfig.js`
- `PROJECT_PLAN.md`
- `CHANGELOG.md`

**Testing performed:**
- Production build verified with `npm run build` (success).
- Dev server HMR verified.

**Outstanding:**
- Ceremony venue name and address pending from client.
- Reception date, timing, and venue details pending from client.
- Couple photographs, story, and gallery photos pending from client.

---

## [0.2.0] — 2026-11-04

### Wedding Ceremony Date & Timing Updated

**Changes:**
- Confirmed wedding ceremony date set to **31/01/2027** (`Sunday, 31st January 2027`).
- Confirmed wedding ceremony auspicious timing set to **12:15 PM – 12:30 PM IST**.
- Countdown timer target set to `2027-01-31T12:15:00+05:30` (Asia/Kolkata timezone).
- The live countdown timer is now fully operational in real time counting down days, hours, minutes, and seconds.
- Date and timing reflected across all relevant sections: Hero section, Countdown section, Ceremony details card, Invitation Closing, and Footer.

**Files modified:**
- `src/data/weddingConfig.js`
- `PROJECT_PLAN.md`
- `CHANGELOG.md`

**Testing performed:**
- Production build verified with `npm run build` (success).
- Countdown calculation and timezone-aware target verified.
- Hot Module Replacement (HMR) verified on local dev server.

**Outstanding:**
- Ceremony venue name and address pending from client.
- Reception date, timing, and venue details pending from client.
- Couple photographs, story, and gallery photos pending from client.

---

## [0.1.0] — 2026-11-04

### Initial Implementation

**Changes:**
- Project scaffolded with Vite + React (react template)
- Documentation created: `PROJECT_PLAN.md`, `CHANGELOG.md`, `README.md`
- Centralized wedding configuration: `src/data/weddingConfig.js`
- Gallery data file: `src/data/galleryData.js`
- Global CSS design system: `src/styles/global.css`
- All 9 website sections implemented as React components:
  - `HeroSection` — Names, tagline, invitation message, date, CTA
  - `CountdownTimer` — Real-time, IST timezone, placeholder when date not set
  - `OurStory` — Conditional render, hidden when story not configured
  - `EventDetails` — Ceremony + Reception cards with venue details
  - `VenueMap` — Google Maps embed, conditional per venue
  - `PhotoGallery` — Grid layout, lightbox, keyboard nav, lazy loading
  - `LightboxModal` — Accessible dialog, focus trap, Escape/arrow keys
  - `InvitationClosing` — Elegant closing message
  - `Footer` — Minimal, names and date
- `index.html` updated with page title, meta description, Open Graph, Twitter Card, Google Fonts
- Favicon added (inline SVG heart)
- Responsive CSS for mobile (< 480px), tablet (480–768px), laptop (768–1024px), desktop (> 1024px)
- `prefers-reduced-motion` support on all animations

**Files created:**
- `PROJECT_PLAN.md`
- `CHANGELOG.md`
- `README.md`
- `index.html` (modified from Vite default)
- `src/data/weddingConfig.js`
- `src/data/galleryData.js`
- `src/styles/global.css`
- `src/styles/HeroSection.css`
- `src/styles/OurStory.css`
- `src/styles/CountdownTimer.css`
- `src/styles/EventDetails.css`
- `src/styles/VenueMap.css`
- `src/styles/PhotoGallery.css`
- `src/styles/LightboxModal.css`
- `src/styles/InvitationClosing.css`
- `src/styles/Footer.css`
- `src/components/HeroSection.jsx`
- `src/components/OurStory.jsx`
- `src/components/CountdownTimer.jsx`
- `src/components/EventDetails.jsx`
- `src/components/VenueMap.jsx`
- `src/components/PhotoGallery.jsx`
- `src/components/LightboxModal.jsx`
- `src/components/InvitationClosing.jsx`
- `src/components/Footer.jsx`
- `src/App.jsx` (replaced Vite default)
- `src/main.jsx` (minor update for strict mode)

**Files removed:**
- `src/App.css` (Vite default — replaced by design system)
- `src/index.css` (Vite default — replaced by `global.css`)
- `src/assets/react.svg` (Vite default — not needed)
- `public/vite.svg` (Vite default — replaced by favicon)

**Testing performed:**
- Build succeeded (`npm run build`)
- Dev server started (`npm run dev`)
- All 9 sections render in browser
- Countdown shows placeholder state (no date configured)
- Maps hidden (no addresses configured)
- Gallery shows empty state (no photos configured)
- Our Story hidden (no story configured)
- No avoidable console errors observed

**Outstanding:**
- Wedding date, venue addresses, photographs, and story pending from client
- Production deployment pending client authorization

