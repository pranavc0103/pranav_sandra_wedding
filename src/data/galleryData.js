/**
 * galleryData.js
 * ─────────────────────────────────────────────────────────────────────────────
 * Gallery photograph registry for Pranav & Sandra's Wedding Website.
 *
 * Imports all 36 personal photographs from `src/assets/gallery/` and assigns
 * each a proportion (`portrait-tall`, `portrait`, `landscape`, `small`) and
 * staggered offset (`none`, `down`, `up`, `left`, `right`, `center`) matching
 * its true image orientation for an asymmetric editorial photo wall.
 *
 * Note: Previous order is saved in Git commit 250d3a2 and can be restored
 * anytime with: git checkout 250d3a2 -- src/data/galleryData.js
 * ─────────────────────────────────────────────────────────────────────────────
 */

import photo1 from '../assets/gallery/photo1.jpg';
import photo2 from '../assets/gallery/photo2.jpeg';
import photo3 from '../assets/gallery/photo3.jpeg';
import photo4 from '../assets/gallery/photo4.JPG';
import photo5 from '../assets/gallery/photo5.jpg';
import photo6 from '../assets/gallery/photo6.jpg';
import photo7 from '../assets/gallery/photo7.JPG';
import photo8 from '../assets/gallery/photo8.jpeg';
import photo9 from '../assets/gallery/photo9.jpg';
import photo10 from '../assets/gallery/photo10.jpeg';
import photo11 from '../assets/gallery/photo11.jpg';
import photo12 from '../assets/gallery/photo12.jpg';
import photo13 from '../assets/gallery/photo13.jpeg';
import photo14 from '../assets/gallery/photo14.jpg';
import photo15 from '../assets/gallery/photo15.jpg';
import photo16 from '../assets/gallery/photo16.jpg';
import photo17 from '../assets/gallery/photo17.jpg';
import photo18 from '../assets/gallery/photo18.jpg';
import photo19 from '../assets/gallery/photo19.jpg';
import photo20 from '../assets/gallery/photo20.jpg';
import photo21 from '../assets/gallery/photo21.jpg';
import photo22 from '../assets/gallery/photo22.jpg';
import photo23 from '../assets/gallery/photo23.jpg';
import photo24 from '../assets/gallery/photo24.jpg';
import photo25 from '../assets/gallery/photo25.jpg';
import photo26 from '../assets/gallery/photo26.jpg';
import photo27 from '../assets/gallery/photo27.jpg';
import photo28 from '../assets/gallery/photo28.jpg';
import photo29 from '../assets/gallery/photo29.jpg';
import photo30 from '../assets/gallery/photo30.jpg';
import photo31 from '../assets/gallery/photo31.jpg';
import photo32 from '../assets/gallery/photo32.jpg';
import photo33 from '../assets/gallery/photo33.jpg';
import photo34 from '../assets/gallery/photo34.jpg';
import photo35 from '../assets/gallery/photo35.jpg';
import photo36 from '../assets/gallery/photo36.jpg';

export const galleryImages = [
  // First 5 photos kept in original positions
  { id: 1, src: photo1, alt: 'Pranav and Sandra — memory 1', size: 'portrait-tall', offset: 'none' },
  { id: 2, src: photo2, alt: 'Pranav and Sandra — memory 2', size: 'portrait', offset: 'down' },
  { id: 5, src: photo5, alt: 'Pranav and Sandra — memory 5', size: 'small', offset: 'center' },
  { id: 3, src: photo3, alt: 'Pranav and Sandra — memory 3', size: 'portrait-tall', offset: 'none' },
  { id: 6, src: photo6, alt: 'Pranav and Sandra — memory 6', size: 'landscape', offset: 'none' },

  // Shuffled remaining 31 photos (consecutive shots spread apart)
  { id: 19, src: photo19, alt: 'Pranav and Sandra — memory 19', size: 'portrait', offset: 'down' },
  // (Breathing space quote renders before id 27)
  { id: 27, src: photo27, alt: 'Pranav and Sandra — memory 27', size: 'small', offset: 'right' },
  { id: 11, src: photo11, alt: 'Pranav and Sandra — memory 11', size: 'portrait-tall', offset: 'none' },
  { id: 33, src: photo33, alt: 'Pranav and Sandra — memory 33', size: 'landscape', offset: 'none' },

  { id: 36, src: photo36, alt: 'Pranav and Sandra — memory 36', size: 'portrait-tall', offset: 'none' },
  { id: 14, src: photo14, alt: 'Pranav and Sandra — memory 14', size: 'portrait', offset: 'down' },
  { id: 22, src: photo22, alt: 'Pranav and Sandra — memory 22', size: 'small', offset: 'center' },
  { id: 7, src: photo7, alt: 'Pranav and Sandra — memory 7', size: 'portrait-tall', offset: 'none' },

  { id: 24, src: photo21, alt: 'Pranav and Sandra — memory 24', size: 'landscape', offset: 'none' },
  { id: 30, src: photo30, alt: 'Pranav and Sandra — memory 30', size: 'small', offset: 'left' },
  { id: 16, src: photo16, alt: 'Pranav and Sandra — memory 16', size: 'portrait-tall', offset: 'none' },

  { id: 28, src: photo28, alt: 'Pranav and Sandra — memory 28', size: 'portrait', offset: 'up' },
  { id: 9, src: photo9, alt: 'Pranav and Sandra — memory 9', size: 'landscape', offset: 'none' },
  { id: 4, src: photo4, alt: 'Pranav and Sandra — memory 4', size: 'portrait', offset: 'down' },

  // (Breathing space flourish renders before id 25)
  { id: 25, src: photo25, alt: 'Pranav and Sandra — memory 25', size: 'portrait-tall', offset: 'none' },
  { id: 21, src: photo24, alt: 'Pranav and Sandra — memory 21', size: 'landscape', offset: 'none' },

  { id: 15, src: photo15, alt: 'Pranav and Sandra — memory 15', size: 'landscape', offset: 'none' },
  { id: 23, src: photo23, alt: 'Pranav and Sandra — memory 23', size: 'portrait', offset: 'up' },
  { id: 8, src: photo8, alt: 'Pranav and Sandra — memory 8', size: 'portrait-tall', offset: 'none' },

  { id: 29, src: photo29, alt: 'Pranav and Sandra — memory 29', size: 'portrait', offset: 'down' },
  { id: 17, src: photo17, alt: 'Pranav and Sandra — memory 17', size: 'small', offset: 'right' },
  { id: 35, src: photo20, alt: 'Pranav and Sandra — memory 35', size: 'landscape', offset: 'none' },

  { id: 20, src: photo35, alt: 'Pranav and Sandra — memory 20', size: 'landscape', offset: 'none' },
  { id: 10, src: photo10, alt: 'Pranav and Sandra — memory 10', size: 'portrait-tall', offset: 'none' },
  { id: 26, src: photo31, alt: 'Pranav and Sandra — memory 26', size: 'small', offset: 'left' },

  { id: 18, src: photo18, alt: 'Pranav and Sandra — memory 18', size: 'portrait', offset: 'up' },
  { id: 12, src: photo12, alt: 'Pranav and Sandra — memory 12', size: 'portrait-tall', offset: 'none' },
  { id: 32, src: photo32, alt: 'Pranav and Sandra — memory 32', size: 'landscape', offset: 'none' },

  { id: 13, src: photo13, alt: 'Pranav and Sandra — memory 13', size: 'small', offset: 'center' },
  { id: 31, src: photo26, alt: 'Pranav and Sandra — memory 31', size: 'portrait-tall', offset: 'none' },
  { id: 34, src: photo34, alt: 'Pranav and Sandra — memory 34', size: 'landscape', offset: 'none' },
];

export default galleryImages;
