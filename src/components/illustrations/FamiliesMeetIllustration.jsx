import React from 'react';
import { C } from './CharacterComponents';
import '../../styles/illustrations.css';

/**
 * FamiliesMeetIllustration.jsx
 * ─────────────────────────────────────────────────────────────────────────────
 * Milestone 07: "Two Families, One Beautiful Beginning" (2026)
 *
 * SCENE:
 * Inside a traditional Kerala ancestral home (Tharavadu), both families meet
 * formally for the first time with traditional warmth, respect, and joy.
 *
 * COMPOSITION:
 * - Left side (3 figures): Pranav's family (Father, Mother, Brother) in traditional
 *   Kerala Kasavu attire, hands joined in respectful Namaste greeting.
 * - Right side (3 figures): Sandra's family (Father, Mother, Sister) in matching
 *   Kasavu attire, reciprocating the warm Namaste greeting.
 * - Center Midground: The couple (Pranav & Sandra, rendered slightly smaller)
 *   standing closely together, watching their two families unite in blessing.
 * - Center Foreground: A grand traditional Kerala brass lamp (Nilavilakku) lit
 *   and flickering with golden oil flames over a floral Pookalam.
 * - Traditional decor: Carved wooden pillars, overhead beams, mango leaf toran,
 *   fragrant jasmine garlands, and polished terracotta floor.
 * ─────────────────────────────────────────────────────────────────────────────
 */
export default function FamiliesMeetIllustration() {
  return (
    <svg
      viewBox="0 0 500 380"
      width="100%"
      height="100%"
      xmlns="http://www.w3.org/2000/svg"
      className="families-meet-illustration"
      aria-label="Illustration of Pranav and Sandra's families meeting in a traditional Kerala home with hands joined in namaste around a lit nilavilakku brass lamp"
    >
      <defs>
        {/* Warm sandalwood wall gradient */}
        <linearGradient id="fmWallGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FBF4EA" />
          <stop offset="60%" stopColor="#F1E2CE" />
          <stop offset="100%" stopColor="#DFC8AB" />
        </linearGradient>

        {/* Polished Terracotta Floor Gradient */}
        <linearGradient id="fmFloorGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#BA7D5A" />
          <stop offset="35%" stopColor="#AC704E" />
          <stop offset="100%" stopColor="#8C5336" />
        </linearGradient>

        {/* Rich Carved Teakwood Gradient */}
        <linearGradient id="fmWoodGrad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#4A250D" />
          <stop offset="30%" stopColor="#693717" />
          <stop offset="70%" stopColor="#5A2E11" />
          <stop offset="100%" stopColor="#3E1D08" />
        </linearGradient>

        {/* Shimmering Kerala Kasavu Gold Gradient */}
        <linearGradient id="fmKasavuGold" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#C09B3A" />
          <stop offset="45%" stopColor="#F5DC88" />
          <stop offset="75%" stopColor="#D4A843" />
          <stop offset="100%" stopColor="#9E7B28" />
        </linearGradient>

        {/* Nilavilakku Brass Metal Gradient */}
        <linearGradient id="fmBrassGrad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#9C7724" />
          <stop offset="30%" stopColor="#E8C96A" />
          <stop offset="70%" stopColor="#D4A843" />
          <stop offset="100%" stopColor="#7E5F16" />
        </linearGradient>

        {/* Sacred Diya Flame Radial Glow */}
        <radialGradient id="fmFlameGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFFEE8" stopOpacity="1" />
          <stop offset="30%" stopColor="#FFDE6A" stopOpacity="0.85" />
          <stop offset="70%" stopColor="#FF9E42" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#FF851B" stopOpacity="0" />
        </radialGradient>

        {/* Room Ambient Halo from Center Nilavilakku */}
        <radialGradient id="fmLampAura" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFE8B0" stopOpacity="0.7" />
          <stop offset="50%" stopColor="#FBD594" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#F7C87D" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* ── 1. ARCHITECTURE: WALLS & AMBIENCE ──────────────────────────────── */}
      <rect width="500" height="380" fill="url(#fmWallGrad)" />

      {/* Traditional Kerala wooden latticed doorway / Charupadi panel in center background */}
      <g transform="translate(195, 80)">
        {/* Doorway frame */}
        <rect x="0" y="0" width="110" height="180" rx="3" fill="#D7C2A5" opacity="0.4" />
        <path
          d="M5,0 L105,0 L105,175 L5,175 Z"
          fill="none"
          stroke="#7E4720"
          strokeWidth="3.5"
        />
        {/* Inner traditional Kerala curved arch top */}
        <path
          d="M10,40 Q55,-5 100,40"
          fill="none"
          stroke="#7E4720"
          strokeWidth="3"
        />
        {/* Traditional wooden lattice bars */}
        {Array.from({ length: 8 }).map((_, i) => (
          <line
            key={`lat-v-${i}`}
            x1={18 + i * 11}
            y1="40"
            x2={18 + i * 11}
            y2="175"
            stroke="#9C5A2B"
            strokeWidth="1.2"
            opacity="0.6"
          />
        ))}
        {Array.from({ length: 9 }).map((_, i) => (
          <line
            key={`lat-h-${i}`}
            x1="10"
            y1={48 + i * 14}
            x2="100"
            y2={48 + i * 14}
            stroke="#9C5A2B"
            strokeWidth="1.2"
            opacity="0.6"
          />
        ))}
      </g>

      {/* Terracotta Floor Tiles */}
      <rect x="0" y="278" width="500" height="102" fill="url(#fmFloorGrad)" />
      {/* Perspective tile joint lines */}
      <line x1="0" y1="298" x2="500" y2="298" stroke="#7A4227" strokeWidth="1" opacity="0.6" />
      <line x1="0" y1="322" x2="500" y2="322" stroke="#6F3920" strokeWidth="1.2" opacity="0.7" />
      <line x1="0" y1="350" x2="500" y2="350" stroke="#63311A" strokeWidth="1.4" opacity="0.8" />
      {/* Vertical tile joint accents */}
      {[-80, -20, 40, 100, 160, 220, 280, 340, 400, 460, 520].map((vx, idx) => (
        <line
          key={`tile-v-${idx}`}
          x1={vx + 15}
          y1="278"
          x2={vx + (idx % 2 === 0 ? 35 : -5)}
          y2="380"
          stroke="#7A4227"
          strokeWidth="0.8"
          opacity="0.35"
        />
      ))}

      {/* ── 2. CARVED WOODEN BEAMS & FLUTED PILLARS ──────────────────────── */}
      {/* Overhead Heavy Teakwood Ceiling Beam */}
      <rect x="0" y="0" width="500" height="34" fill="url(#fmWoodGrad)" />
      <rect x="0" y="28" width="500" height="5" fill="#3D1D08" />
      {/* Beam Carving Motifs */}
      {Array.from({ length: 25 }).map((_, i) => (
        <circle key={`beam-dot-${i}`} cx={12 + i * 20} cy="16" r="2.5" fill="#9C5C2C" opacity="0.75" />
      ))}

      {/* Left Traditional Wooden Pillar */}
      <g transform="translate(8, 28)">
        <rect x="0" y="0" width="18" height="252" fill="url(#fmWoodGrad)" />
        {/* Pillar base & capital */}
        <rect x="-4" y="0" width="26" height="14" fill="#9C7724" />
        <rect x="-3" y="10" width="24" height="4" fill="#D4A843" />
        <rect x="-4" y="238" width="26" height="14" fill="#9C7724" />
        <rect x="-2" y="235" width="22" height="4" fill="#D4A843" />
        {/* Fluting lines */}
        <line x1="5" y1="16" x2="5" y2="236" stroke="#3E1D08" strokeWidth="0.8" />
        <line x1="9" y1="16" x2="9" y2="236" stroke="#8E4E20" strokeWidth="0.8" />
        <line x1="13" y1="16" x2="13" y2="236" stroke="#3E1D08" strokeWidth="0.8" />
      </g>

      {/* Right Traditional Wooden Pillar */}
      <g transform="translate(474, 28)">
        <rect x="0" y="0" width="18" height="252" fill="url(#fmWoodGrad)" />
        <rect x="-4" y="0" width="26" height="14" fill="#9C7724" />
        <rect x="-3" y="10" width="24" height="4" fill="#D4A843" />
        <rect x="-4" y="238" width="26" height="14" fill="#9C7724" />
        <rect x="-2" y="235" width="22" height="4" fill="#D4A843" />
        <line x1="5" y1="16" x2="5" y2="236" stroke="#3E1D08" strokeWidth="0.8" />
        <line x1="9" y1="16" x2="9" y2="236" stroke="#8E4E20" strokeWidth="0.8" />
        <line x1="13" y1="16" x2="13" y2="236" stroke="#3E1D08" strokeWidth="0.8" />
      </g>

      {/* Traditional Kuruthola & Mango Leaf Toran across beam */}
      <g>
        <path
          d="M0,33 Q125,52 250,38 Q375,52 500,33"
          fill="none"
          stroke="#D4A843"
          strokeWidth="1.2"
        />
        {Array.from({ length: 21 }).map((_, i) => {
          const x = 16 + i * 23;
          const y = 34 + Math.sin((i / 20) * Math.PI) * 12;
          return (
            <g key={`leaf-${i}`} transform={`translate(${x}, ${y})`}>
              <path
                d="M0,0 Q-3,10 0,16 Q3,10 0,0"
                fill={i % 2 === 0 ? C.leaf : C.leafLight}
              />
            </g>
          );
        })}
      </g>

      {/* Hanging Jasmine & Marigold Garlands by the pillars */}
      <g transform="translate(28, 34)">
        {Array.from({ length: 14 }).map((_, i) => (
          <circle
            key={`jas-l-${i}`}
            cx="0"
            cy={i * 12 + 6}
            r={i % 3 === 0 ? 3.5 : 2.8}
            fill={i % 3 === 0 ? '#E68A65' : C.jasmine}
          />
        ))}
      </g>
      <g transform="translate(472, 34)">
        {Array.from({ length: 14 }).map((_, i) => (
          <circle
            key={`jas-r-${i}`}
            cx="0"
            cy={i * 12 + 6}
            r={i % 3 === 0 ? 3.5 : 2.8}
            fill={i % 3 === 0 ? '#E68A65' : C.jasmine}
          />
        ))}
      </g>

      {/* ── 3. SHADOWS FOR ALL CHARACTERS ─────────────────────────────────── */}
      {/* Left Family Shadows */}
      <ellipse cx="40" cy="298" rx="16" ry="4.2" fill="#302B2B" opacity="0.2" />
      <ellipse cx="85" cy="296" rx="18" ry="4.5" fill="#302B2B" opacity="0.22" />
      <ellipse cx="140" cy="298" rx="17" ry="4.2" fill="#302B2B" opacity="0.2" />
      {/* Center Couple Shadows (smaller, midground) */}
      <ellipse cx="230" cy="286" rx="13" ry="3.5" fill="#302B2B" opacity="0.18" />
      <ellipse cx="270" cy="286" rx="13" ry="3.5" fill="#302B2B" opacity="0.18" />
      {/* Right Family Shadows */}
      <ellipse cx="360" cy="298" rx="17" ry="4.2" fill="#302B2B" opacity="0.2" />
      <ellipse cx="415" cy="296" rx="18" ry="4.5" fill="#302B2B" opacity="0.22" />
      <ellipse cx="460" cy="298" rx="16" ry="4.2" fill="#302B2B" opacity="0.2" />

      {/* ── 4. CENTER MIDGROUND: THE COUPLE (PRANAV & SANDRA) ──────────────── */}
      {/* Rendered slightly smaller, standing together happily watching families meet */}
      <g transform="translate(230, 202) scale(0.92)">
        {/* Pranav: Traditional white jubba & kasavu mundu */}
        {/* Mundu */}
        <path d="M-13,38 L-14,78 L14,78 L13,38 Z" fill={C.munduWhite} />
        {/* Kasavu Gold border */}
        <rect x="-14" y="74" width="28" height="4" fill="url(#fmKasavuGold)" />
        <line x1="-13" y1="52" x2="13" y2="52" stroke="#E3DAC7" strokeWidth="0.8" />
        <ellipse cx="-6" cy="80" rx="6" ry="2.2" fill={C.skin} />
        <ellipse cx="6" cy="80" rx="6" ry="2.2" fill={C.skin} />

        {/* White jubba / shirt */}
        <path d="M-12,0 L-13,39 L13,39 L12,0 Z" fill={C.softWhite} />
        <ellipse cx="0" cy="2" rx="5.5" ry="2.8" fill={C.softWhite} stroke="#DDD" strokeWidth="0.6" />
        <line x1="0" y1="5" x2="0" y2="28" stroke="#DDD" strokeWidth="0.7" />

        {/* Left arm turned gently inward holding Sandra's hand */}
        <path d="M-12,2 L-17,26 L-10,34" stroke={C.softWhite} strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <ellipse cx="-10" cy="35" rx="3.2" ry="4" fill={C.skin} />

        {/* Right arm at side */}
        <path d="M12,2 L18,22 L14,32" stroke={C.softWhite} strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <ellipse cx="14" cy="33" rx="3.2" ry="4" fill={C.skin} />

        {/* Pranav's Head */}
        <g transform="translate(0, -26)">
          <rect x="-4.5" y="20" width="9" height="9" rx="1.5" fill={C.skin} />
          <ellipse cx="0" cy="9" rx="12" ry="14" fill={C.skin} />
          <ellipse cx="0" cy="-3" rx="12.5" ry="8" fill={C.hair} />
          <path d="M-12.5,-1 Q-14,-7 -8,-11 Q0,-16 8,-11 Q14,-7 12.5,-1" fill={C.hair} />
          <ellipse cx="-12" cy="9" rx="2.5" ry="3.5" fill={C.skin} />
          <ellipse cx="12" cy="9" rx="2.5" ry="3.5" fill={C.skin} />
          {/* Eyes smiling */}
          <path d="M-6,7 Q-3.5,4 -1,7" stroke="#302B2B" strokeWidth="1.2" fill="none" strokeLinecap="round" />
          <path d="M2,7 Q4.5,4 7,7" stroke="#302B2B" strokeWidth="1.2" fill="none" strokeLinecap="round" />
          <path d="M-3,17 Q0,21 3.5,17" stroke="#B86F50" strokeWidth="1.2" fill="none" strokeLinecap="round" />
        </g>
      </g>

      <g transform="translate(270, 202) scale(0.92)">
        {/* Sandra: Traditional Kerala Kasavu Saree with gold border & maroon blouse */}
        {/* Kasavu saree drape */}
        <path d="M-13,20 Q-17,48 -15,78 L15,78 Q17,48 13,20 Z" fill={C.munduWhite} />
        {/* Kasavu gold wide border */}
        <path d="M-15,74 Q0,78 15,74 L15,78 Q0,82 -15,78 Z" fill="url(#fmKasavuGold)" />
        {/* Pallu gold diagonal drape */}
        <path d="M-4,0 Q6,20 12,46" stroke="url(#fmKasavuGold)" strokeWidth="3.5" fill="none" strokeLinecap="round" />
        <ellipse cx="-5" cy="80" rx="5.5" ry="2.2" fill={C.skin} />
        <ellipse cx="5" cy="80" rx="5.5" ry="2.2" fill={C.skin} />

        {/* Maroon blouse */}
        <path d="M-12,0 L-13,21 L13,21 L12,0 Z" fill={C.sareeRed} />
        {/* Gold necklace */}
        <path d="M-7,2 Q0,9 7,2" stroke={C.gold} strokeWidth="1.6" fill="none" />
        <circle cx="0" cy="8" r="1.8" fill={C.gold} />

        {/* Arms */}
        <path d="M-12,2 L-17,20 L-12,30" stroke={C.sareeRed} strokeWidth="7.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <ellipse cx="-12" cy="31" rx="3" ry="3.8" fill={C.skin} />
        <circle cx="-12" cy="29" r="3.2" stroke={C.gold} strokeWidth="1" fill="none" />

        <path d="M12,2 L18,22 L12,33" stroke={C.sareeRed} strokeWidth="7.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <ellipse cx="12" cy="34" rx="3" ry="3.8" fill={C.skin} />
        <circle cx="12" cy="32" r="3.2" stroke={C.gold} strokeWidth="1" fill="none" />

        {/* Sandra's Head with traditional Jasmine flowers in hair */}
        <g transform="translate(0, -26)">
          {/* Hair plait draping on side */}
          <path d="M11,0 Q17,18 14,40" stroke={C.hair} strokeWidth="7" fill="none" strokeLinecap="round" />
          {/* Jasmine flowers woven in hair */}
          <circle cx="13" cy="14" r="2.2" fill={C.jasmine} />
          <circle cx="15" cy="22" r="2.2" fill={C.jasmine} />
          <circle cx="14" cy="30" r="2.2" fill={C.jasmine} />

          <rect x="-4" y="20" width="8" height="9" rx="1.5" fill={C.skin} />
          <ellipse cx="0" cy="9" rx="11.5" ry="14" fill={C.skin} />
          <ellipse cx="0" cy="-3" rx="12" ry="7.5" fill={C.hair} />
          <path d="M-12,-1 Q-13,-7 -7,-11 Q0,-15 7,-11 Q13,-7 12,-1" fill={C.hair} />
          <circle cx="-11" cy="11" r="1.5" fill={C.gold} />
          <circle cx="11" cy="11" r="1.5" fill={C.gold} />
          <circle cx="0" cy="1" r="1.3" fill="#C0392B" />
          {/* Eyes smiling */}
          <path d="M-6,7 Q-3.5,4 -1,7" stroke="#302B2B" strokeWidth="1.2" fill="none" strokeLinecap="round" />
          <path d="M2,7 Q4.5,4 7,7" stroke="#302B2B" strokeWidth="1.2" fill="none" strokeLinecap="round" />
          <path d="M-3,17 Q0,21 3.5,17" stroke="#B86F50" strokeWidth="1.2" fill="none" strokeLinecap="round" />
        </g>
      </g>

      {/* ── 5. LEFT SIDE: PRANAV'S FAMILY (3 Figures) ─────────────────────── */}
      {/* LEFT 1: Pranav's Younger Brother / Sibling */}
      <g transform="translate(40, 218) scale(1.12)">
        {/* Kasavu mundu */}
        <path d="M-13,38 L-14,78 L14,78 L13,38 Z" fill={C.munduWhite} />
        <rect x="-14" y="74" width="28" height="4" fill="url(#fmKasavuGold)" />
        <ellipse cx="-6" cy="80" rx="6" ry="2.2" fill={C.skin} />
        <ellipse cx="6" cy="80" rx="6" ry="2.2" fill={C.skin} />

        {/* White shirt */}
        <path d="M-12,0 L-13,39 L13,39 L12,0 Z" fill={C.softWhite} />
        <ellipse cx="0" cy="2" rx="5" ry="2.5" fill={C.softWhite} stroke="#DDD" strokeWidth="0.6" />

        {/* Hands folded together in Namaste greeting facing Sandra's family */}
        <path d="M-12,2 L-2,18 L6,22" stroke={C.softWhite} strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <path d="M12,2 L14,16 L7,22" stroke={C.softWhite} strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        {/* Joined Namaste hands */}
        <ellipse cx="7" cy="22" rx="3.5" ry="4.5" fill={C.skin} />

        {/* Head */}
        <g transform="translate(0, -26)">
          <rect x="-4.5" y="20" width="9" height="9" rx="1.5" fill={C.skin} />
          <ellipse cx="0" cy="9" rx="11.5" ry="13.5" fill={C.skin} />
          <ellipse cx="0" cy="-3" rx="12" ry="7" fill={C.hair} />
          <path d="M-12,-1 Q-13,-6 -7,-10 Q0,-14 7,-10 Q13,-6 12,-1" fill={C.hair} />
          <path d="M-6,7 Q-3.5,4 -1,7" stroke="#302B2B" strokeWidth="1.2" fill="none" strokeLinecap="round" />
          <path d="M2,7 Q4.5,4 7,7" stroke="#302B2B" strokeWidth="1.2" fill="none" strokeLinecap="round" />
          <path d="M-3,17 Q0,21 3.5,17" stroke="#B86F50" strokeWidth="1.2" fill="none" strokeLinecap="round" />
        </g>
      </g>

      {/* LEFT 2: Pranav's Father (Dignified Senior, Kasavu mundu & melmundu, Namaste) */}
      <g transform="translate(85, 212) scale(1.18)">
        {/* Mundu */}
        <path d="M-14,38 L-15,79 L15,79 L14,38 Z" fill={C.munduWhite} />
        <rect x="-15" y="74" width="30" height="5" fill="url(#fmKasavuGold)" />
        <ellipse cx="-7" cy="81" rx="6.5" ry="2.4" fill={C.skin} />
        <ellipse cx="7" cy="81" rx="6.5" ry="2.4" fill={C.skin} />

        {/* Cream Jubba */}
        <path d="M-13,0 L-14,40 L14,40 L13,0 Z" fill={C.munduWhite} />
        {/* Melmundu (traditional upper cloth with gold border draped over shoulder) */}
        <path d="M-11,0 Q-4,18 2,40" stroke="url(#fmKasavuGold)" strokeWidth="4.5" fill="none" strokeLinecap="round" />
        <path d="M-9,0 Q-2,18 4,40" stroke={C.munduWhite} strokeWidth="3" fill="none" strokeLinecap="round" />

        {/* Both arms extended forward in formal Anjali Mudra / Namaste */}
        <path d="M-13,2 L-2,18 L8,24" stroke={C.munduWhite} strokeWidth="8.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <path d="M13,2 L15,16 L9,24" stroke={C.munduWhite} strokeWidth="8.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        {/* Folded Palms / Namaste */}
        <ellipse cx="9" cy="24" rx="4" ry="5.5" fill={C.skin} />
        <circle cx="9" cy="22" r="1.5" fill={C.gold} opacity="0.6" />

        {/* Father's Head: Distinguished salt-and-pepper hair, warm smile */}
        <g transform="translate(0, -27)">
          <rect x="-5" y="21" width="10" height="9" rx="1.5" fill={C.skin} />
          <ellipse cx="0" cy="10" rx="12.5" ry="14.5" fill={C.skin} />
          {/* Hair with distinguished silver highlights */}
          <ellipse cx="0" cy="-3" rx="13" ry="7.5" fill="#2C201C" />
          <path d="M-13,0 Q-14,-6 -8,-11 Q0,-15 8,-11 Q14,-6 13,0" fill="#2C201C" />
          <path d="M-6,-9 Q0,-13 6,-9" stroke="#9E908A" strokeWidth="1.2" fill="none" opacity="0.6" />
          {/* Dignified mustache & smile */}
          <path d="M-5,16 Q0,14 5,16" stroke="#2C201C" strokeWidth="1.8" strokeLinecap="round" fill="none" />
          <path d="M-3,19 Q0,22 4,19" stroke="#B86F50" strokeWidth="1.2" fill="none" strokeLinecap="round" />
          {/* Warm eyes & subtle smile lines */}
          <path d="M-7,7 Q-4,4 -1,7" stroke="#302B2B" strokeWidth="1.3" fill="none" strokeLinecap="round" />
          <path d="M2,7 Q5,4 8,7" stroke="#302B2B" strokeWidth="1.3" fill="none" strokeLinecap="round" />
        </g>
      </g>

      {/* LEFT 3: Pranav's Mother (Kasavu saree, jasmine bun, Namaste) */}
      <g transform="translate(140, 222) scale(1.12)">
        {/* Kasavu saree pleats */}
        <path d="M-13,20 Q-18,48 -16,78 L16,78 Q18,48 13,20 Z" fill={C.munduWhite} />
        <path d="M-16,74 Q0,78 16,74 L16,78 Q0,82 -16,78 Z" fill="url(#fmKasavuGold)" />
        {/* Pallu gold border drape */}
        <path d="M-5,0 Q8,20 12,46" stroke="url(#fmKasavuGold)" strokeWidth="4.5" fill="none" strokeLinecap="round" />

        {/* Traditional red/maroon blouse */}
        <path d="M-12,0 L-13,22 L13,22 L12,0 Z" fill={C.sareeRed} />
        {/* Traditional gold necklace */}
        <path d="M-8,2 Q0,10 8,2" stroke={C.gold} strokeWidth="2.2" fill="none" />
        <circle cx="0" cy="9" r="2.2" fill={C.gold} />

        {/* Hands folded in gracious Namaste */}
        <path d="M-12,2 L-2,18 L7,22" stroke={C.sareeRed} strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <path d="M12,2 L14,16 L8,22" stroke={C.sareeRed} strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <ellipse cx="8" cy="22" rx="3.5" ry="5" fill={C.skin} />
        {/* Gold bangles */}
        <circle cx="2" cy="18" r="3.5" stroke={C.gold} strokeWidth="1.2" fill="none" />
        <circle cx="12" cy="18" r="3.5" stroke={C.gold} strokeWidth="1.2" fill="none" />

        {/* Mother's Head: Traditional Kerala hair bun circled with Jasmine */}
        <g transform="translate(0, -26)">
          {/* Hair Bun with Jasmine garland */}
          <circle cx="-13" cy="4" r="7" fill={C.hair} />
          {/* Ring of white jasmine buds */}
          {Array.from({ length: 8 }).map((_, i) => {
            const angle = (i / 8) * Math.PI * 2;
            return (
              <circle
                key={`jas-bun-${i}`}
                cx={-13 + Math.cos(angle) * 7.5}
                cy={4 + Math.sin(angle) * 7.5}
                r="1.8"
                fill={C.jasmine}
              />
            );
          })}

          <rect x="-4.5" y="20" width="9" height="9" rx="1.5" fill={C.skin} />
          <ellipse cx="0" cy="9" rx="12" ry="14" fill={C.skin} />
          <ellipse cx="0" cy="-3" rx="12.5" ry="7.5" fill={C.hair} />
          <path d="M-12,-1 Q-13,-6 -7,-10 Q0,-14 7,-10 Q13,-6 12,-1" fill={C.hair} />
          {/* Red Bindi */}
          <circle cx="0" cy="0" r="1.6" fill="#C0392B" />
          <circle cx="11.5" cy="10" r="1.8" fill={C.gold} />
          {/* Kind smiling eyes */}
          <path d="M-6,7 Q-3.5,4 -1,7" stroke="#302B2B" strokeWidth="1.2" fill="none" strokeLinecap="round" />
          <path d="M2,7 Q4.5,4 7,7" stroke="#302B2B" strokeWidth="1.2" fill="none" strokeLinecap="round" />
          <path d="M-3,17 Q0,21 3.5,17" stroke="#B86F50" strokeWidth="1.3" fill="none" strokeLinecap="round" />
        </g>
      </g>

      {/* ── 6. RIGHT SIDE: SANDRA'S FAMILY (3 Figures) ────────────────────── */}
      {/* RIGHT 1: Sandra's Mother (Kasavu saree with green blouse, jasmine, Namaste) */}
      <g transform="translate(360, 222) scale(1.12)">
        {/* Kasavu saree pleats */}
        <path d="M-13,20 Q-18,48 -16,78 L16,78 Q18,48 13,20 Z" fill={C.munduWhite} />
        <path d="M-16,74 Q0,78 16,74 L16,78 Q0,82 -16,78 Z" fill="url(#fmKasavuGold)" />
        {/* Gold border pallu drape */}
        <path d="M5,0 Q-8,20 -12,46" stroke="url(#fmKasavuGold)" strokeWidth="4.5" fill="none" strokeLinecap="round" />

        {/* Traditional bottle green blouse */}
        <path d="M-12,0 L-13,22 L13,22 L12,0 Z" fill="#2E5A3D" />
        <path d="M-8,2 Q0,10 8,2" stroke={C.gold} strokeWidth="2.2" fill="none" />
        <circle cx="0" cy="9" r="2.2" fill={C.gold} />

        {/* Hands folded in Namaste facing Pranav's family */}
        <path d="M12,2 L2,18 L-7,22" stroke="#2E5A3D" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <path d="M-12,2 L-14,16 L-8,22" stroke="#2E5A3D" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <ellipse cx="-8" cy="22" rx="3.5" ry="5" fill={C.skin} />
        {/* Gold bangles */}
        <circle cx="-2" cy="18" r="3.5" stroke={C.gold} strokeWidth="1.2" fill="none" />
        <circle cx="-12" cy="18" r="3.5" stroke={C.gold} strokeWidth="1.2" fill="none" />

        {/* Mother's Head with Jasmine bun */}
        <g transform="translate(0, -26)">
          <circle cx="13" cy="4" r="7" fill={C.hair} />
          {Array.from({ length: 8 }).map((_, i) => {
            const angle = (i / 8) * Math.PI * 2;
            return (
              <circle
                key={`jas-bun-r-${i}`}
                cx={13 + Math.cos(angle) * 7.5}
                cy={4 + Math.sin(angle) * 7.5}
                r="1.8"
                fill={C.jasmine}
              />
            );
          })}

          <rect x="-4.5" y="20" width="9" height="9" rx="1.5" fill={C.skin} />
          <ellipse cx="0" cy="9" rx="12" ry="14" fill={C.skin} />
          <ellipse cx="0" cy="-3" rx="12.5" ry="7.5" fill={C.hair} />
          <path d="M-12,-1 Q-13,-6 -7,-10 Q0,-14 7,-10 Q13,-6 12,-1" fill={C.hair} />
          <circle cx="0" cy="0" r="1.6" fill="#C0392B" />
          <circle cx="-11.5" cy="10" r="1.8" fill={C.gold} />
          {/* Eyes & warm maternal smile */}
          <path d="M-6,7 Q-3.5,4 -1,7" stroke="#302B2B" strokeWidth="1.2" fill="none" strokeLinecap="round" />
          <path d="M2,7 Q4.5,4 7,7" stroke="#302B2B" strokeWidth="1.2" fill="none" strokeLinecap="round" />
          <path d="M-3.5,17 Q0,21 3,17" stroke="#B86F50" strokeWidth="1.3" fill="none" strokeLinecap="round" />
        </g>
      </g>

      {/* RIGHT 2: Sandra's Father (Kasavu mundu & shirt, Namaste) */}
      <g transform="translate(415, 212) scale(1.18)">
        {/* Mundu */}
        <path d="M-14,38 L-15,79 L15,79 L14,38 Z" fill={C.munduWhite} />
        <rect x="-15" y="74" width="30" height="5" fill="url(#fmKasavuGold)" />
        <ellipse cx="-7" cy="81" rx="6.5" ry="2.4" fill={C.skin} />
        <ellipse cx="7" cy="81" rx="6.5" ry="2.4" fill={C.skin} />

        {/* White Kurta / Jubba */}
        <path d="M-13,0 L-14,40 L14,40 L13,0 Z" fill={C.munduWhite} />
        {/* Melmundu drape */}
        <path d="M11,0 Q4,18 -2,40" stroke="url(#fmKasavuGold)" strokeWidth="4.5" fill="none" strokeLinecap="round" />
        <path d="M9,0 Q2,18 -4,40" stroke={C.munduWhite} strokeWidth="3" fill="none" strokeLinecap="round" />

        {/* Arms extended in respectful Namaste */}
        <path d="M13,2 L2,18 L-8,24" stroke={C.munduWhite} strokeWidth="8.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <path d="M-13,2 L-15,16 L-9,24" stroke={C.munduWhite} strokeWidth="8.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <ellipse cx="-9" cy="24" rx="4" ry="5.5" fill={C.skin} />
        <circle cx="-9" cy="22" r="1.5" fill={C.gold} opacity="0.6" />

        {/* Head */}
        <g transform="translate(0, -27)">
          <rect x="-5" y="21" width="10" height="9" rx="1.5" fill={C.skin} />
          <ellipse cx="0" cy="10" rx="12.5" ry="14.5" fill={C.skin} />
          <ellipse cx="0" cy="-3" rx="13" ry="7.5" fill="#241B18" />
          <path d="M-13,0 Q-14,-6 -8,-11 Q0,-15 8,-11 Q14,-6 13,0" fill="#241B18" />
          <path d="M-5,-9 Q0,-13 5,-9" stroke="#9E908A" strokeWidth="1.2" fill="none" opacity="0.5" />
          <path d="M-5,16 Q0,14 5,16" stroke="#241B18" strokeWidth="1.8" strokeLinecap="round" fill="none" />
          <path d="M-3,19 Q0,22 4,19" stroke="#B86F50" strokeWidth="1.2" fill="none" strokeLinecap="round" />
          <path d="M-7,7 Q-4,4 -1,7" stroke="#302B2B" strokeWidth="1.3" fill="none" strokeLinecap="round" />
          <path d="M2,7 Q5,4 8,7" stroke="#302B2B" strokeWidth="1.3" fill="none" strokeLinecap="round" />
        </g>
      </g>

      {/* RIGHT 3: Sandra's Sister / Sibling */}
      <g transform="translate(460, 218) scale(1.12)">
        {/* Kasavu pavada / skirt */}
        <path d="M-13,36 L-14,78 L14,78 L13,36 Z" fill={C.munduWhite} />
        <rect x="-14" y="74" width="28" height="4" fill="url(#fmKasavuGold)" />
        <ellipse cx="-6" cy="80" rx="6" ry="2.2" fill={C.skin} />
        <ellipse cx="6" cy="80" rx="6" ry="2.2" fill={C.skin} />

        {/* Coral/Peach traditional blouse */}
        <path d="M-11,0 L-13,37 L13,37 L11,0 Z" fill={C.peach} />
        <path d="M-4,0 Q0,5 4,0" stroke="#C96843" strokeWidth="1" fill="none" />

        {/* Hands folded in Namaste */}
        <path d="M12,2 L2,18 L-6,22" stroke={C.peach} strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <path d="M-12,2 L-14,16 L-7,22" stroke={C.peach} strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <ellipse cx="-7" cy="22" rx="3.5" ry="4.5" fill={C.skin} />
        <circle cx="-10" cy="18" r="3.2" stroke={C.gold} strokeWidth="1" fill="none" />

        {/* Head with Jasmine string */}
        <g transform="translate(0, -26)">
          <path d="M-10,0 Q-16,16 -13,36" stroke={C.hair} strokeWidth="6" fill="none" strokeLinecap="round" />
          <circle cx="-13" cy="16" r="2" fill={C.jasmine} />
          <circle cx="-14" cy="24" r="2" fill={C.jasmine} />

          <rect x="-4.5" y="20" width="9" height="9" rx="1.5" fill={C.skin} />
          <ellipse cx="0" cy="9" rx="11.5" ry="13.5" fill={C.skin} />
          <ellipse cx="0" cy="-3" rx="12" ry="7" fill={C.hair} />
          <path d="M-12,-1 Q-13,-6 -7,-10 Q0,-14 7,-10 Q13,-6 12,-1" fill={C.hair} />
          <circle cx="11" cy="10" r="1.5" fill={C.gold} />
          <path d="M-6,7 Q-3.5,4 -1,7" stroke="#302B2B" strokeWidth="1.2" fill="none" strokeLinecap="round" />
          <path d="M2,7 Q4.5,4 7,7" stroke="#302B2B" strokeWidth="1.2" fill="none" strokeLinecap="round" />
          <path d="M-3,17 Q0,21 3.5,17" stroke="#B86F50" strokeWidth="1.2" fill="none" strokeLinecap="round" />
        </g>
      </g>

      {/* ── 7. CENTER FOREGROUND: GRAND NILAVILAKKU & POOKALAM ───────────── */}
      {/* Auspicious Pookalam (Floral Carpet) on floor around Nilavilakku base */}
      <g transform="translate(250, 356)">
        {/* Outer Marigold Ring */}
        <ellipse cx="0" cy="0" rx="46" ry="12" fill="#E67E22" opacity="0.85" />
        {/* Middle Jasmine Ring */}
        <ellipse cx="0" cy="0" rx="36" ry="9.5" fill={C.jasmine} />
        {/* Inner Rose Petals Ring */}
        <ellipse cx="0" cy="0" rx="26" ry="7" fill={C.sareeRed} />
        {/* Center Golden Core */}
        <ellipse cx="0" cy="0" rx="16" ry="4.5" fill="#F1C40F" />
      </g>

      {/* Traditional Green Banana Leaves Flanking the Pookalam */}
      <g transform="translate(182, 344) rotate(-8)">
        <path d="M0,0 Q24,-12 44,-2 Q24,8 0,0" fill={C.leaf} />
        <line x1="0" y1="0" x2="44" y2="-2" stroke="#6AAE82" strokeWidth="0.8" />
      </g>
      <g transform="translate(274, 342) rotate(8)">
        <path d="M0,0 Q20,-12 44,-2 Q20,8 0,0" fill={C.leaf} />
        <line x1="0" y1="0" x2="44" y2="-2" stroke="#6AAE82" strokeWidth="0.8" />
      </g>

      {/* Nilavilakku Ambient Halo Glow */}
      <circle cx="250" cy="275" r="70" fill="url(#fmLampAura)" className="anim-pulse" />

      {/* Traditional Brass Nilavilakku (Detailed Kerala Lamp) */}
      <g transform="translate(250, 355)">
        {/* Cast shadow under lamp */}
        <ellipse cx="0" cy="2" rx="18" ry="4.5" fill="#302B2B" opacity="0.3" />

        {/* Tiered Brass Base (Adithattu) */}
        <ellipse cx="0" cy="0" rx="17" ry="5.5" fill="url(#fmBrassGrad)" />
        <ellipse cx="0" cy="-4" rx="14" ry="4.5" fill="#D4A843" />
        <ellipse cx="0" cy="-8" rx="11" ry="3.8" fill="url(#fmBrassGrad)" />

        {/* Fluted Central Stem (Thandu) */}
        <path d="M-4,-8 L-3,-52 L3,-52 L4,-8 Z" fill="url(#fmBrassGrad)" />
        {/* Brass decorative rings / beads on stem */}
        <ellipse cx="0" cy="-22" rx="6.5" ry="2.2" fill="#F5DC88" />
        <ellipse cx="0" cy="-36" rx="6.5" ry="2.2" fill="#F5DC88" />
        <ellipse cx="0" cy="-52" rx="8" ry="2.5" fill="#D4A843" />

        {/* Oil Reservoir Dish (Thattu) */}
        <ellipse cx="0" cy="-55" rx="19" ry="5.5" fill="url(#fmBrassGrad)" />
        <ellipse cx="0" cy="-57" rx="16" ry="4" fill="#6B5018" />
        {/* Auspicious Gingelly / Coconut Oil inside dish */}
        <ellipse cx="0" cy="-56.5" rx="15" ry="3.5" fill="#E8B943" opacity="0.8" />

        {/* Crown Pinnacle / Bud Top (Makudam) */}
        <path d="M-3,-58 L0,-72 L3,-58 Z" fill="url(#fmBrassGrad)" />
        <circle cx="0" cy="-73" r="2" fill="#F5DC88" />

        {/* ── FLICKERING GOLDEN FLAMES (ANIMATED) ────────────────────────── */}
        <g className="anim-flicker">
          {/* Center Main Flame */}
          <g transform="translate(0, -78)">
            <circle cx="0" cy="0" r="14" fill="url(#fmFlameGlow)" />
            {/* Outer flame */}
            <path d="M0,-14 Q5,-4 3,0 Q0,4 -3,0 Q-5,-4 0,-14" fill="#FF9A22" />
            {/* Inner brilliant core flame */}
            <path d="M0,-10 Q3,-3 1.8,0 Q0,2.5 -1.8,0 Q-3,-3 0,-10" fill="#FFFDF2" />
          </g>

          {/* Left Wick Flame */}
          <g transform="translate(-16, -60)">
            <circle cx="0" cy="0" r="9" fill="url(#fmFlameGlow)" />
            <path d="M0,-9 Q3,-3 2,0 Q0,2.5 -2,0 Q-3,-3 0,-9" fill="#FF9A22" />
            <path d="M0,-6 Q2,-2 1,0 Q0,1.5 -1,0 Q-2,-2 0,-6" fill="#FFFDF2" />
          </g>

          {/* Right Wick Flame */}
          <g transform="translate(16, -60)">
            <circle cx="0" cy="0" r="9" fill="url(#fmFlameGlow)" />
            <path d="M0,-9 Q3,-3 2,0 Q0,2.5 -2,0 Q-3,-3 0,-9" fill="#FF9A22" />
            <path d="M0,-6 Q2,-2 1,0 Q0,1.5 -1,0 Q-2,-2 0,-6" fill="#FFFDF2" />
          </g>
        </g>
      </g>
    </svg>
  );
}
