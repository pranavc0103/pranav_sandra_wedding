# Pranav & Sandra — Wedding Invitation Website

A premium-quality, fully responsive static wedding invitation website built with React and Vite.

📋 [Project Plan](./PROJECT_PLAN.md) · 📝 [Changelog](./CHANGELOG.md)

---

## Technology Stack

- **Framework:** React 18
- **Build tool:** Vite
- **Styling:** Plain CSS with CSS custom properties
- **Fonts:** Google Fonts (Cormorant Garamond, Playfair Display, Great Vibes, Lato)
- **Maps:** Google Maps standard embed (no API key required)
- **Hosting:** Any static host (GitHub Pages, Netlify, Vercel)

---

## Prerequisites

- Node.js 18 or later
- npm 9 or later

---

## Running Locally

```bash
# Install dependencies (first time only)
npm install

# Start the development server
npm run dev
```

The site will be available at `http://localhost:5173`.

---

## Production Build

```bash
npm run build
```

Output is generated in the `dist/` folder. This folder contains the complete static website.

To preview the production build locally:

```bash
npm run preview
```

---

## How to Update Wedding Details

All wedding-specific information is centralized in one file:

**`src/data/weddingConfig.js`**

Open that file and fill in the values marked as `null` or `[PENDING]`. Each field has a comment explaining what it controls and how it affects the website.

Key fields to update:
- `groom.name` / `bride.name` — Names (already set to Pranav / Sandra)
- `ceremony.dateTimeISO` — Wedding date and time in ISO 8601 format with IST offset (`+05:30`)
- `ceremony.venue` / `ceremony.address` — Ceremony venue details
- `reception.venue` / `reception.address` / `reception.dateTimeISO` — Reception details
- `story.enabled` + `story.paragraphs` — Enable and populate the Our Story section
- `invitation.message` — The main invitation message shown in the hero section

---

## How to Manage "Our Story: A Decade of Togetherness" Timeline

All timeline content, milestones, time labels, quotes, and photographs are centralized in:

**`src/data/storyData.js`**

### 1. Where to Place Personal Photographs
Place all personal photographs for the story milestones into:
```
src/assets/story/
```
*(e.g., `school-days.jpg`, `wedding-meeting.jpg`, `friendship.jpg`, `bangalore.jpg`, `families-meeting.jpg`, etc.)*

### 2. How to Replace a Milestone's Placeholder Image
Open `src/data/storyData.js`:
1. Import your image at the top of the file:
   ```js
   import weddingMeetingPhoto from '../assets/story/wedding-meeting.jpg';
   ```
2. In the corresponding milestone object (e.g., `milestone-1`), assign it to the `images` array:
   ```js
   images: [
     {
       src: weddingMeetingPhoto,
       alt: 'Pranav and Sandra meeting at a wedding 10 years ago',
       caption: 'Where our story quietly began',
     },
   ],
   ```
3. Save the file. The placeholder will instantly be replaced by your photograph with automatic zoom/lightbox support.

### 3. Animated Timeline Illustrations & Personal Photographs
The timeline includes **9 custom, hand-crafted animated SVG illustrations** depicting the couple's journey across the years. When you have personal photographs you would like to display instead:
1. Import your photo and add it to the milestone's `images` array as shown above.
2. The website will seamlessly display your photo (with click-to-enlarge lightbox) in place of the illustration.
3. If an `images` array is empty, the custom animated illustration is shown by default.

### 4. How to Add Multiple Photographs to a Milestone
To show multiple photographs for a single milestone, simply add more objects to its `images` array:
```js
images: [
  { src: photoA, alt: 'First memory', caption: 'Our early days' },
  { src: photoB, alt: 'Another moment', caption: 'Special celebration' },
]
```
The website will automatically display a clean thumbnail switcher allowing guests to browse and enlarge each photo.

### 4. How to Edit Milestone Descriptions and Time Labels
In `src/data/storyData.js`, each milestone contains easily editable fields:
- `timeLabel`: The pill badge shown above the title (e.g., `'School Days'`, `'Around 10 Years Ago'`, `'2025'`, `'2026'`, `'Today'`).
- `title`: The milestone heading (e.g., `'The Wedding That Changed Everything'`).
- `tagline`: The romantic italicized subtitle.
- `paragraphs`: An array of narrative text strings.
- `caption`: The featured blockquote text shown beside the story.

---

## How to Add, Replace, or Remove Gallery Photographs

1. Place your `.jpg` or `.webp` photos in `src/assets/gallery/`
2. Open `src/data/galleryData.js`
3. Import each photo and add it to the array:

```js
import photo1 from '../assets/gallery/photo1.jpg';

export const galleryImages = [
  {
    src: photo1,
    alt: 'Pranav and Sandra at the beach',
    caption: 'Our first trip together',
  },
];
```

4. Save the file — the gallery updates automatically.

To **remove** a photo, delete its entry from the array and optionally delete the image file.

---

## How to Update Venue Locations and Map Links

In `src/data/weddingConfig.js`, update the `mapsUrl` field for each event:

```js
ceremony: {
  mapsUrl: 'https://maps.app.goo.gl/h8MS83LS3JUdFKQh8',
},
reception: {
  mapsUrl: 'https://maps.app.goo.gl/3ZNeWTWGWBGhAx7u6?g_st=aw',
},
```

The website will automatically generate high-resolution QR codes that guests can scan from desktop or tap on mobile devices to open Google Maps directly. Direct "Open in Google Maps ↗" buttons are also provided.

---

## Deployment

### GitHub Pages

1. Set `base` in `vite.config.js` to your repository name:
   ```js
   export default { base: '/your-repo-name/' }
   ```
2. Build the project: `npm run build`
3. Push the `dist/` folder contents to the `gh-pages` branch.

### Netlify / Vercel

- Build command: `npm run build`
- Publish directory: `dist`

> **Important:** Do not deploy publicly or publish personal photographs without explicit authorization.

---

## Folder Structure

```
pranav_sandra_wedding/
├── public/
│   └── favicon.svg
├── src/
│   ├── data/
│   │   ├── weddingConfig.js    ← Update wedding details here
│   │   └── galleryData.js      ← Add gallery photos here
│   ├── components/
│   ├── styles/
│   ├── assets/gallery/         ← Place photos here
│   ├── App.jsx
│   └── main.jsx
├── PROJECT_PLAN.md
├── CHANGELOG.md
└── README.md
```
