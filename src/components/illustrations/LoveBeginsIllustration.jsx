import React from 'react';
import '../../styles/illustrations.css';
import {
  C,
  MaleHead,
  FemaleHead,
  MaleBodyCasual,
  FemaleBodyCasual,
} from './CharacterComponents';

/**
 * LoveBeginsIllustration
 * ─────────────────────────────────────────────────────────────────────────────
 * Milestone 03: When Love Began
 *
 * SCENE: Evening outdoor walk. The couple is walking side by side, same
 * direction, close but not quite touching hands. Romantic mood with an
 * evening gradient sky, tree silhouettes, glowing street lamp with warm
 * ground reflection, floating petals, and a subtle floating heart.
 * ─────────────────────────────────────────────────────────────────────────────
 */
export function LoveBeginsIllustration() {
  return (
    <svg
      viewBox="0 0 500 380"
      width="100%"
      height="100%"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Pranav and Sandra taking an evening walk under the street lamp as friendship turns into love"
    >
      <defs>
        {/* Evening twilight gradient */}
        <linearGradient id="loveSkyGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#1C1838" />
          <stop offset="30%" stopColor="#35244E" />
          <stop offset="55%" stopColor="#6E3358" />
          <stop offset="75%" stopColor="#AF4D5B" />
          <stop offset="90%" stopColor="#E07D63" />
          <stop offset="100%" stopColor="#F5B880" />
        </linearGradient>

        {/* Ambient park path gradient */}
        <linearGradient id="lovePathGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#4A3D4E" />
          <stop offset="50%" stopColor="#3C3042" />
          <stop offset="100%" stopColor="#2D2333" />
        </linearGradient>

        {/* Grassy verge gradient */}
        <linearGradient id="loveGrassGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#252A2E" />
          <stop offset="100%" stopColor="#151A1C" />
        </linearGradient>

        {/* Street lamp glow radial gradients */}
        <radialGradient id="lampBulbGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFFDF0" stopOpacity="1" />
          <stop offset="40%" stopColor="#FFE585" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#F7B23B" stopOpacity="0" />
        </radialGradient>

        <radialGradient id="lampWideHalo" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFEAA7" stopOpacity="0.55" />
          <stop offset="35%" stopColor="#FDCB6E" stopOpacity="0.25" />
          <stop offset="70%" stopColor="#E17055" stopOpacity="0.08" />
          <stop offset="100%" stopColor="#6C5CE7" stopOpacity="0" />
        </radialGradient>

        {/* Warm ambient ground reflection from street lamp */}
        <radialGradient id="lampGroundReflection" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFDE8A" stopOpacity="0.48" />
          <stop offset="35%" stopColor="#F6B26B" stopOpacity="0.25" />
          <stop offset="70%" stopColor="#D97750" stopOpacity="0.08" />
          <stop offset="100%" stopColor="#3C3042" stopOpacity="0" />
        </radialGradient>

        {/* Crescent moon glow */}
        <radialGradient id="moonGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFFEE8" stopOpacity="0.4" />
          <stop offset="100%" stopColor="#FFFEE8" stopOpacity="0" />
        </radialGradient>

        {/* Heart gradient */}
        <linearGradient id="loveHeartGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FF7A8A" />
          <stop offset="100%" stopColor="#E65265" />
        </linearGradient>

        {/* Petal gradient */}
        <linearGradient id="petalGrad1" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFAAA6" />
          <stop offset="100%" stopColor="#E77F75" />
        </linearGradient>

        <linearGradient id="petalGrad2" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FAD390" />
          <stop offset="100%" stopColor="#E68A65" />
        </linearGradient>
      </defs>

      {/* ── 1. Sky & Celestial Elements ────────────────────────────────────── */}
      <rect width="500" height="380" fill="url(#loveSkyGrad)" />

      {/* Twinkling evening stars */}
      <circle cx="85" cy="42" r="1.3" fill="#FFFDF9" opacity="0.8" className="anim-twinkle-1" />
      <circle cx="160" cy="65" r="1.1" fill="#FFFDF9" opacity="0.7" className="anim-twinkle-2" />
      <circle cx="230" cy="38" r="1.5" fill="#FFFDF9" opacity="0.85" className="anim-twinkle-3" />
      <circle cx="280" cy="80" r="1.2" fill="#FFEAA7" opacity="0.75" className="anim-twinkle-1" />
      <circle cx="340" cy="48" r="1.4" fill="#FFFDF9" opacity="0.8" className="anim-twinkle-2" />
      <circle cx="430" cy="35" r="1.2" fill="#FFFDF9" opacity="0.7" className="anim-twinkle-3" />
      <circle cx="120" cy="95" r="0.9" fill="#FFFDF9" opacity="0.6" className="anim-twinkle-1" />

      {/* Crescent Moon */}
      <g transform="translate(68, 52)">
        <circle cx="0" cy="0" r="18" fill="url(#moonGlow)" />
        <path
          d="M 6,-10 A 11,11 0 0,0 -4,9 A 12,12 0 1,1 6,-10 Z"
          fill="#FFFEE8"
          opacity="0.9"
        />
      </g>

      {/* ── 2. Distant Hills & Tree Silhouettes ────────────────────────────── */}
      {/* Far hills */}
      <path
        d="M 0,225 Q 90,195 200,210 Q 320,225 420,198 Q 470,186 500,192 L 500,270 L 0,270 Z"
        fill="#261C39"
        opacity="0.75"
      />

      {/* Midground tree silhouettes */}
      <path
        d="M 0,245 
           Q 25,200 65,225 
           Q 105,195 145,230 
           Q 185,210 220,240 
           Q 265,215 310,245 
           Q 355,220 400,245 
           Q 445,210 500,235 
           L 500,275 L 0,275 Z"
        fill="#1C172E"
        opacity="0.9"
      />

      {/* Foreground lush park trees framing the left */}
      <g fill="#141122">
        {/* Left tree trunk & canopy */}
        <path d="M 12,275 Q 18,210 28,155 Q 32,150 40,152 Q 28,210 26,275 Z" opacity="0.95" />
        <ellipse cx="42" cy="120" rx="48" ry="42" />
        <ellipse cx="82" cy="135" rx="38" ry="32" />
        <ellipse cx="20" cy="148" rx="32" ry="28" />
        {/* Overhanging branch */}
        <path
          d="M 30,150 Q 80,140 125,160 Q 95,170 30,156 Z"
          opacity="0.9"
        />
        <ellipse cx="120" cy="162" rx="18" ry="12" />
      </g>

      {/* Right side framing foliage (above the street lamp) */}
      <g fill="#141122" opacity="0.85">
        <ellipse cx="465" cy="100" rx="48" ry="38" />
        <ellipse cx="495" cy="135" rx="36" ry="32" />
        <ellipse cx="430" cy="85" rx="30" ry="24" />
      </g>

      {/* ── 3. Ground, Pathway & Park Verge ────────────────────────────────── */}
      {/* Grassy upper verge */}
      <path
        d="M 0,240 Q 150,230 300,236 Q 420,242 500,238 L 500,380 L 0,380 Z"
        fill="url(#loveGrassGrad)"
      />

      {/* Park Promenade Pathway */}
      <path
        d="M -20,265 Q 180,246 320,250 Q 430,255 520,262 L 520,380 L -20,380 Z"
        fill="url(#lovePathGrad)"
      />

      {/* Pathway edge curb / warm stone rim */}
      <path
        d="M -20,265 Q 180,246 320,250 Q 430,255 520,262"
        stroke="#67546C"
        strokeWidth="2"
        fill="none"
        opacity="0.6"
      />

      {/* Subtle cobblestone pavers hint along the path */}
      <g stroke="#534459" strokeWidth="0.8" fill="none" opacity="0.35">
        <path d="M 60,290 Q 90,287 120,290" />
        <path d="M 170,285 Q 210,282 250,285" />
        <path d="M 310,288 Q 350,285 390,288" />
        <path d="M 110,320 Q 160,316 210,320" />
        <path d="M 270,322 Q 330,318 390,322" />
        <path d="M 50,355 Q 120,350 190,355" />
        <path d="M 260,358 Q 340,352 420,358" />
      </g>

      {/* Delicate grass tufts & evening wildflowers at verge */}
      <g stroke="#262D30" strokeWidth="1.2" strokeLinecap="round" fill="none">
        <path d="M 35,258 Q 38,245 44,242" />
        <path d="M 39,258 Q 42,248 48,246" />
        <path d="M 85,252 Q 88,240 95,238" />
        <path d="M 145,248 Q 147,236 153,235" />
        <path d="M 465,256 Q 462,244 456,242" />
        <path d="M 470,257 Q 473,246 478,244" />
      </g>

      {/* ── 4. Glowing Street Lamp & Ground Reflection ──────────────────────── */}
      {/* Warm ambient reflection on ground (placed before characters so they stand on it) */}
      <ellipse
        cx="345"
        cy="312"
        rx="125"
        ry="36"
        fill="url(#lampGroundReflection)"
      />
      <ellipse
        cx="375"
        cy="298"
        rx="70"
        ry="20"
        fill="url(#lampGroundReflection)"
        opacity="0.8"
      />

      {/* Street Lamp Structure (Right side, classic ornate park lamppost) */}
      <g id="street-lamp">
        {/* Lamp Base on ground */}
        <ellipse cx="380" cy="302" rx="14" ry="4" fill="#0E0C17" />
        <path
          d="M 370,302 L 373,285 Q 375,280 378,280 L 382,280 Q 385,280 387,285 L 390,302 Z"
          fill="#1C182B"
        />
        <rect x="376" y="278" width="8" height="3" rx="1" fill="#2E2842" />

        {/* Tapered Lamp Post */}
        <path d="M 378,278 L 379,145 L 381,145 L 382,278 Z" fill="#1C182B" />
        {/* Decorative post rings */}
        <rect x="376" y="225" width="8" height="2.5" rx="1" fill="#2E2842" />
        <rect x="376" y="175" width="8" height="2.5" rx="1" fill="#2E2842" />

        {/* Ornate curly bracket holding the lantern */}
        <path
          d="M 380,160 Q 380,140 365,135 Q 355,132 355,142"
          stroke="#1C182B"
          strokeWidth="3"
          fill="none"
          strokeLinecap="round"
        />
        <path
          d="M 380,150 Q 395,140 395,152"
          stroke="#1C182B"
          strokeWidth="2"
          fill="none"
          strokeLinecap="round"
        />

        {/* Lantern Cap & Finial */}
        <path d="M 360,118 L 370,110 L 380,118 Z" fill="#1C182B" />
        <circle cx="370" cy="108" r="2" fill="#C09B3A" />

        {/* Lantern Glass Housing */}
        <path
          d="M 361,118 L 364,142 L 376,142 L 379,118 Z"
          fill="#FFEAA7"
          opacity="0.3"
        />
        {/* Lantern Frame edges */}
        <line x1="361" y1="118" x2="364" y2="142" stroke="#1C182B" strokeWidth="1.5" />
        <line x1="379" y1="118" x2="376" y2="142" stroke="#1C182B" strokeWidth="1.5" />
        <line x1="370" y1="118" x2="370" y2="142" stroke="#1C182B" strokeWidth="1" />
        <line x1="364" y1="142" x2="376" y2="142" stroke="#1C182B" strokeWidth="2" />
        <line x1="361" y1="118" x2="379" y2="118" stroke="#1C182B" strokeWidth="2" />

        {/* Lantern Bottom Base */}
        <path d="M 366,142 L 370,148 L 374,142 Z" fill="#1C182B" />

        {/* Glowing bulb inside lantern (flickering animation) */}
        <circle
          cx="370"
          cy="128"
          r="6"
          fill="url(#lampBulbGlow)"
          className="anim-flicker"
        />

        {/* Wide ambient glow around lantern */}
        <circle cx="370" cy="128" r="42" fill="url(#lampWideHalo)" pointerEvents="none" />
        <circle cx="370" cy="128" r="75" fill="url(#lampWideHalo)" opacity="0.6" pointerEvents="none" />
      </g>

      {/* ── 5. The Walking Couple ───────────────────────────────────────────── */}
      {/* Soft ground contact shadows bobbing in sync with walking stride */}
      <ellipse
        cx="200"
        cy="312"
        rx="22"
        ry="6"
        fill="#120E1E"
        opacity="0.4"
        className="anim-walk"
      />
      <ellipse
        cx="262"
        cy="312"
        rx="20"
        ry="5.5"
        fill="#120E1E"
        opacity="0.38"
        className="anim-walk"
      />

      {/*
        MALE CHARACTER
        Casual outfit: powder blue shirt, dark jeans, walking pace.
        Slightly angled towards Sandra.
      */}
      <g
        className="anim-walk"
        style={{
          transformOrigin: '200px 250px',
        }}
      >
        <MaleBodyCasual
          x={200}
          y={214}
          scale={1.22}
          shirtColor={C.powderBlue}
        />
        {/* Head tilted slightly towards her */}
        <g transform="translate(200, 183) rotate(2) translate(-200, -183)">
          <MaleHead x={200} y={183} scale={1.22} variant="adult" />
        </g>
      </g>

      {/*
        FEMALE CHARACTER
        Casual churidar: peach top, warm cream bottoms, walking pace.
        Slightly angled towards Pranav.
      */}
      <g
        className="anim-walk"
        style={{
          transformOrigin: '262px 250px',
        }}
      >
        <FemaleBodyCasual
          x={262}
          y={216}
          scale={1.20}
          topColor={C.peach}
          bottomColor={C.cream}
        />
        {/* Head tilted gently towards him */}
        <g transform="translate(262, 186) rotate(-2) translate(-262, -186)">
          <FemaleHead x={262} y={186} scale={1.20} variant="adult" />
        </g>
      </g>

      {/* ── 6. Romantic Sparks & Floating Heart ─────────────────────────────── */}
      {/*
        Small subtle heart floating between them near their hands/chests.
        Both anim-float and anim-pulse applied for romantic buoyancy.
      */}
      <g
        className="anim-float"
        style={{ transformOrigin: '231px 224px' }}
      >
        <g
          className="anim-pulse"
          style={{ transformOrigin: '231px 224px' }}
        >
          {/* Subtle soft glow behind heart */}
          <circle cx="231" cy="224" r="10" fill="#FFA07A" opacity="0.3" />
          {/* Floating heart icon */}
          <path
            d="M 231,228 
               C 231,228 225,223 224,219.5 
               C 223,216 226,214 228.5,215 
               C 230,215.6 231,217.2 231,217.2 
               C 231,217.2 232,215.6 233.5,215 
               C 236,214 239,216 238,219.5 
               C 237,223 231,228 231,228 Z"
            fill="url(#loveHeartGrad)"
          />
          {/* Heart highlight */}
          <circle cx="227" cy="217" r="0.8" fill="white" opacity="0.8" />
        </g>
      </g>

      {/* Subtle sparkle near their hands (close but not touching) */}
      <g transform="translate(231, 252)" className="anim-twinkle-2">
        <path
          d="M 0,-4 L 0.8,-1 L 4,0 L 0.8,1 L 0,4 L -0.8,1 L -4,0 L -0.8,-1 Z"
          fill="#FFEAA7"
          opacity="0.75"
        />
      </g>

      {/* ── 7. Floating Petals & Leaves Drifting in Breeze ───────────────────── */}
      {/* Petal 1 */}
      <g transform="translate(150, 110)" className="anim-petal-1">
        <path
          d="M 0,0 C 4,-3 8,-1 9,3 C 7,6 2,6 0,0 Z"
          fill="url(#petalGrad1)"
          opacity="0.85"
        />
      </g>

      {/* Petal 2 */}
      <g transform="translate(240, 95)" className="anim-petal-2">
        <path
          d="M 0,0 C 3,-4 7,-2 8,2 C 6,5 1,5 0,0 Z"
          fill="url(#petalGrad2)"
          opacity="0.9"
        />
      </g>

      {/* Petal 3 */}
      <g transform="translate(320, 140)" className="anim-petal-3">
        <path
          d="M 0,0 C -3,-3 -6,-1 -7,3 C -5,5 -1,4 0,0 Z"
          fill="url(#petalGrad1)"
          opacity="0.8"
        />
      </g>

      {/* Petal 4 */}
      <g transform="translate(180, 180)" className="anim-petal-4">
        <path
          d="M 0,0 C 2,-3 5,-2 6,1 C 4,3 1,3 0,0 Z"
          fill="url(#petalGrad2)"
          opacity="0.75"
        />
      </g>

      {/* Petal 5 (near street lamp glow) */}
      <g transform="translate(390, 160)" className="anim-petal-5">
        <path
          d="M 0,0 C -2,-3 -5,-2 -6,1 C -4,3 -1,3 0,0 Z"
          fill="#FFEAA7"
          opacity="0.7"
        />
      </g>
    </svg>
  );
}

export default LoveBeginsIllustration;
