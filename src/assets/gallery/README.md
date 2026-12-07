# Photo Gallery Assets Directory

Place your personal photographs in this folder (`src/assets/gallery/`).

### Recommended Guidelines:
- **Formats**: `.jpg`, `.jpeg`, `.webp`, or `.png`
- **Resolution**: Between 1200px to 2000px wide for crisp display on Retina screens without slowing page load.
- **Orientation mix**: A balanced combination of:
  - **Portrait (Vertical)**: Ideal for traditional outfits, full-length poses, single & couple portraits.
  - **Landscape (Horizontal)**: Ideal for beach, travel, group photos, and scenic backdrops.
  - **Square / Medium**: Ideal for candids, close-ups, chai dates, and details.
  - **Hero Highlights (Featured)**: Your favorite 3–4 showstopper photos.

### How to use your uploaded photos:
Open `src/data/galleryData.js`, import your files:
```javascript
import photo1 from '../assets/gallery/photo-01.jpg';
import photo2 from '../assets/gallery/photo-02.jpg';
// ...
```
And replace the `src` property of each item!

