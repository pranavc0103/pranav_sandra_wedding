import React from 'react';
import '../../styles/illustrations.css';
import {
  C,
  MaleHead,
  FemaleHead,
  MaleBodyOffice,
  FemaleBodyOffice,
} from './CharacterComponents';

/**
 * SameWorkplaceIllustration
 * ─────────────────────────────────────────────────────────────────────────────
 * Milestone 05: Life Brings Us Closer (2025)
 *
 * SCENE: Modern office corridor / lobby. The couple reunites / meets
 * unexpectedly at the SAME workplace in 2025.
 * - Both walking toward each other in the corridor, surprised and happy
 *   expressions implied by posture and recognition.
 * - Same matching modern office environment (white walls, glass panels,
 *   perspective floor tiles, ceiling lights, company signage, potted plants).
 * - Male: office formal (white shirt, navy tie).
 * - Female: office formal (lavender kurti).
 * - Warm reunion energy with glowing floating heart and joyful sparkles.
 * ─────────────────────────────────────────────────────────────────────────────
 */
export function SameWorkplaceIllustration() {
  return (
    <svg
      viewBox="0 0 500 380"
      width="100%"
      height="100%"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Pranav and Sandra reuniting unexpectedly in the same office corridor in 2025, smiling with joyful surprise"
    >
      <defs>
        {/* Ceiling perspective gradient */}
        <linearGradient id="officeCeilingGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#F5F3ED" />
          <stop offset="100%" stopColor="#E8E3D8" />
        </linearGradient>

        {/* Polished corridor floor gradient */}
        <linearGradient id="officeFloorGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#E2DDD2" />
          <stop offset="40%" stopColor="#EDE8DE" />
          <stop offset="100%" stopColor="#F7F3EB" />
        </linearGradient>

        {/* Corridor glass panels tint */}
        <linearGradient id="officeGlassGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#E8F4F8" stopOpacity="0.9" />
          <stop offset="50%" stopColor="#D5ECF5" stopOpacity="0.8" />
          <stop offset="100%" stopColor="#EAF5F9" stopOpacity="0.9" />
        </linearGradient>

        {/* Glass reflection streak */}
        <linearGradient id="glassStreak" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.4" />
          <stop offset="40%" stopColor="#FFFFFF" stopOpacity="0.1" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
        </linearGradient>

        {/* Warm reunion aura between couple */}
        <radialGradient id="reunionAura" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFEAA7" stopOpacity="0.6" />
          <stop offset="45%" stopColor="#FDCB6E" stopOpacity="0.25" />
          <stop offset="80%" stopColor="#FAB1A0" stopOpacity="0.08" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
        </radialGradient>

        {/* Reunion heart gradient */}
        <linearGradient id="reunionHeartGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FF7675" />
          <stop offset="100%" stopColor="#E84393" />
        </linearGradient>

        {/* Gold plaque gradient */}
        <linearGradient id="goldPlaqueGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#DFBF6A" />
          <stop offset="50%" stopColor="#C09B3A" />
          <stop offset="100%" stopColor="#9C7723" />
        </linearGradient>
      </defs>

      {/* ── 1. Ceiling & Overhead Recessed Lighting ─────────────────────────── */}
      {/* Ceiling base */}
      <polygon points="0,0 500,0 360,95 140,95" fill="url(#officeCeilingGrad)" />

      {/* Recessed LED light strips running in perspective */}
      {/* Left ceiling light strip */}
      <polygon
        points="65,0 85,0 182,95 174,95"
        fill="#FFFFFF"
        opacity="0.95"
      />
      <polygon
        points="60,0 90,0 185,95 171,95"
        fill="#FFFDF9"
        opacity="0.3"
      />

      {/* Right ceiling light strip */}
      <polygon
        points="415,0 435,0 326,95 318,95"
        fill="#FFFFFF"
        opacity="0.95"
      />
      <polygon
        points="410,0 440,0 329,95 315,95"
        fill="#FFFDF9"
        opacity="0.3"
      />

      {/* Center recessed LED downlight panels */}
      <rect x="235" y="15" width="30" height="8" rx="2" fill="#FFFFFF" opacity="0.9" />
      <rect x="240" y="45" width="20" height="6" rx="1.5" fill="#FFFFFF" opacity="0.85" />
      <rect x="243" y="70" width="14" height="4" rx="1" fill="#FFFFFF" opacity="0.8" />

      {/* ── 2. Corridor Walls in Perspective ────────────────────────────────── */}
      {/* Left Wall (Acoustic wood paneling / executive office entry) */}
      <polygon points="0,0 140,95 140,240 0,275" fill="#EAE5DC" />
      {/* Blonde wood slat texture on left wall */}
      <g stroke="#D4CCBE" strokeWidth="1.2" opacity="0.7">
        <line x1="20" y1="40" x2="20" y2="270" />
        <line x1="45" y1="58" x2="45" y2="263" />
        <line x1="70" y1="72" x2="70" y2="256" />
        <line x1="95" y1="83" x2="95" y2="250" />
        <line x1="120" y1="91" x2="120" y2="244" />
      </g>
      {/* Left office glass door frame */}
      <rect
        x="30"
        y="80"
        width="65"
        height="175"
        fill="#DDEEF5"
        stroke="#B0C8D6"
        strokeWidth="1.5"
        opacity="0.5"
      />
      <line x1="90" y1="150" x2="90" y2="180" stroke="#7A8B99" strokeWidth="2.5" strokeLinecap="round" />

      {/* Right Wall (Modern white corridor wall with glass partitions) */}
      <polygon points="500,0 360,95 360,240 500,275" fill="#F4F1EA" />
      {/* Wall trim & baseboard */}
      <line x1="360" y1="95" x2="500" y2="0" stroke="#D8D2C5" strokeWidth="1.5" />
      <line x1="360" y1="240" x2="500" y2="275" stroke="#BFB8A9" strokeWidth="2" />
      <line x1="140" y1="240" x2="0" y2="275" stroke="#BFB8A9" strokeWidth="2" />

      {/* ── 3. Back Wall & Glass Partition with Company Sign ───────────────── */}
      {/* Back wall frame */}
      <rect x="140" y="95" width="220" height="145" fill="#E3EDF2" />

      {/* Glass office wall panels */}
      <rect x="145" y="98" width="210" height="138" fill="url(#officeGlassGrad)" />
      {/* Interior office hint through glass: open conference room */}
      <g opacity="0.45">
        <rect x="180" y="160" width="140" height="12" rx="2" fill="#9CB2C2" />
        <rect x="220" y="172" width="60" height="40" fill="#889FAE" />
        <ellipse cx="200" cy="155" rx="8" ry="8" fill="#B0C2CF" />
        <ellipse cx="250" cy="155" rx="8" ry="8" fill="#B0C2CF" />
        <ellipse cx="300" cy="155" rx="8" ry="8" fill="#B0C2CF" />
      </g>

      {/* Frosted glass safety band across the partition */}
      <rect x="145" y="148" width="210" height="26" fill="#FFFFFF" opacity="0.6" />
      <line x1="145" y1="148" x2="355" y2="148" stroke="#FFFFFF" strokeWidth="1" opacity="0.9" />
      <line x1="145" y1="174" x2="355" y2="174" stroke="#FFFFFF" strokeWidth="1" opacity="0.9" />
      <line x1="145" y1="161" x2="355" y2="161" stroke="#FFFFFF" strokeWidth="0.8" strokeDasharray="3 3" opacity="0.7" />

      {/* Diagonal glass reflection streaks */}
      <polygon points="175,98 215,98 165,236 145,236" fill="url(#glassStreak)" />
      <polygon points="265,98 295,98 215,236 195,236" fill="url(#glassStreak)" />

      {/* Company Name Plaque / Signage (Modern corporate lobby sign) */}
      <g id="company-sign" transform="translate(195, 110)">
        {/* Plaque backplate (frosted acrylic with brushed gold border) */}
        <rect
          x="0"
          y="0"
          width="110"
          height="28"
          rx="5"
          fill="#FFFDF9"
          stroke="url(#goldPlaqueGrad)"
          strokeWidth="1.2"
          filter="drop-shadow(0px 2px 4px rgba(0,0,0,0.08))"
        />
        {/* Modern tech company icon: interlocking nodes */}
        <circle cx="16" cy="14" r="5" fill="#414A80" opacity="0.85" />
        <circle cx="21" cy="14" r="5" fill="#C09B3A" opacity="0.85" />
        <circle cx="18.5" cy="14" r="2" fill="#FFFFFF" />

        {/* Company / Workplace branding text */}
        <text
          x="32"
          y="13"
          fontFamily="system-ui, -apple-system, sans-serif"
          fontSize="7.5"
          fontWeight="700"
          letterSpacing="0.8"
          fill="#2C3E50"
        >
          GLOBAL TECH
        </text>
        <text
          x="32"
          y="21"
          fontFamily="system-ui, -apple-system, sans-serif"
          fontSize="5.5"
          fontWeight="600"
          letterSpacing="1.2"
          fill="#C09B3A"
        >
          CAMPUS • 2025
        </text>
      </g>

      {/* ── 4. Polished Floor & Perspective Grid ───────────────────────────── */}
      {/* Main Floor Surface */}
      <polygon points="0,275 140,240 360,240 500,275 500,380 0,380" fill="url(#officeFloorGrad)" />

      {/* Perspective tile grid lines converging to center back vanishing point */}
      <g stroke="#D0C7B8" strokeWidth="0.8" opacity="0.75">
        <line x1="250" y1="240" x2="250" y2="380" />
        <line x1="220" y1="240" x2="160" y2="380" />
        <line x1="190" y1="240" x2="60" y2="380" />
        <line x1="160" y1="240" x2="-40" y2="380" />
        <line x1="280" y1="240" x2="340" y2="380" />
        <line x1="310" y1="240" x2="440" y2="380" />
        <line x1="340" y1="240" x2="540" y2="380" />

        {/* Horizontal floor tile lines in perspective spacing */}
        <line x1="110" y1="255" x2="390" y2="255" />
        <line x1="75" y1="278" x2="425" y2="278" />
        <line x1="35" y1="310" x2="465" y2="310" />
        <line x1="0" y1="350" x2="500" y2="350" />
      </g>

      {/* Glossy floor reflections of overhead lights */}
      <ellipse cx="140" cy="335" rx="20" ry="40" fill="#FFFFFF" opacity="0.25" transform="rotate(-15 140 335)" />
      <ellipse cx="360" cy="335" rx="20" ry="40" fill="#FFFFFF" opacity="0.25" transform="rotate(15 360 335)" />

      {/* ── 5. Lush Office Plants (Right Corridor) ─────────────────────────── */}
      <g id="office-plants" transform="translate(425, 230)">
        {/* Tall cylindrical white planter */}
        <ellipse cx="20" cy="50" rx="14" ry="4" fill="#BFB8A9" />
        <rect x="6" y="22" width="28" height="28" rx="2" fill="#FFFDF9" stroke="#E2DCD2" strokeWidth="1" />
        <ellipse cx="20" cy="22" rx="14" ry="4" fill="#4A3B32" />

        {/* Architectural snake plant leaves (Sansevieria) */}
        {/* Leaf 1 */}
        <path d="M 12,22 Q 8,-10 10,-25 Q 12,-10 14,22 Z" fill="#3D6B4F" />
        <path d="M 10,-25 Q 12,-10 14,22" stroke="#E8C96A" strokeWidth="0.8" fill="none" />
        {/* Leaf 2 (tallest central leaf) */}
        <path d="M 18,22 Q 17,-25 20,-45 Q 23,-25 22,22 Z" fill="#4A7C59" />
        <path d="M 20,-45 Q 23,-25 22,22" stroke="#E8C96A" strokeWidth="0.8" fill="none" />
        {/* Leaf 3 */}
        <path d="M 24,22 Q 28,-5 30,-30 Q 28,-5 26,22 Z" fill="#3D6B4F" />
        <path d="M 30,-30 Q 28,-5 26,22" stroke="#E8C96A" strokeWidth="0.8" fill="none" />
        {/* Leaf 4 (shorter foreground) */}
        <path d="M 15,22 Q 13,5 15,-10 Q 18,5 19,22 Z" fill="#6AAE82" />
        <path d="M 21,22 Q 25,8 26,-8 Q 24,8 23,22 Z" fill="#6AAE82" />
      </g>

      {/* Smaller planter on left side entry */}
      <g id="left-plant" transform="translate(50, 242)">
        <polygon points="4,22 18,22 16,8 6,8" fill="#FFFDF9" stroke="#E2DCD2" strokeWidth="0.8" />
        <ellipse cx="11" cy="8" rx="5" ry="1.5" fill="#4A3B32" />
        <ellipse cx="11" cy="4" rx="4" ry="6" fill="#4A7C59" />
        <ellipse cx="6" cy="6" rx="4" ry="3" fill="#6AAE82" />
        <ellipse cx="16" cy="6" rx="4" ry="3" fill="#6AAE82" />
      </g>

      {/* ── 6. Characters Walking Toward Each Other (Surprise & Joy) ────────── */}
      {/* Ground contact walking shadows */}
      <ellipse
        cx="180"
        cy="312"
        rx="24"
        ry="6"
        fill="#2A2421"
        opacity="0.32"
        className="anim-walk"
      />
      <ellipse
        cx="320"
        cy="312"
        rx="24"
        ry="6"
        fill="#2A2421"
        opacity="0.32"
        className="anim-walk"
      />

      {/* Soft floor reflection of characters */}
      <g opacity="0.12" transform="scale(1, -0.4) translate(0, -960)">
        <ellipse cx="180" cy="300" rx="16" ry="35" fill="#414A80" />
        <ellipse cx="320" cy="300" rx="16" ry="35" fill="#B7A5CF" />
      </g>

      {/*
        MALE CHARACTER (Pranav)
        Walking toward right down the corridor.
        Formal office attire: white formal shirt, navy tie, dark trousers.
        Posture: walking forward, head turning toward Sandra with delightful surprise!
      */}
      <g
        className="anim-walk"
        style={{ transformOrigin: '180px 250px' }}
      >
        <g transform="translate(180, 210) rotate(1.5) translate(-180, -210)">
          <MaleBodyOffice x={180} y={210} scale={1.28} />
          {/* Head turned forward towards her */}
          <MaleHead x={180} y={179} scale={1.28} variant="adult" />

          {/* Office ID Card Lanyard around neck */}
          <path
            d="M 175,200 L 179,224 L 183,200"
            stroke="#414A80"
            strokeWidth="1.2"
            fill="none"
          />
          {/* ID Badge Card */}
          <rect x="176.5" y="224" width="7" height="9" rx="1" fill="#FFFFFF" stroke="#414A80" strokeWidth="0.8" />
          <rect x="178" y="226" width="4" height="2" fill="#414A80" />
          <line x1="178" y1="230" x2="182" y2="230" stroke="#94A3B8" strokeWidth="0.6" />

          {/* Subtle surprise accent marks near head */}
          <g transform="translate(162, 165)" opacity="0.85">
            <line x1="0" y1="0" x2="-4" y2="-4" stroke="#C09B3A" strokeWidth="1.2" strokeLinecap="round" />
            <line x1="0" y1="-5" x2="-2" y2="-10" stroke="#C09B3A" strokeWidth="1.2" strokeLinecap="round" />
          </g>
        </g>
      </g>

      {/*
        FEMALE CHARACTER (Sandra)
        Walking toward left down the corridor (horizontally mirrored).
        Formal office attire: formal lavender kurti, dark trousers.
        Posture: walking forward, turning toward Pranav with delighted recognition!
      */}
      <g
        className="anim-walk"
        style={{ transformOrigin: '320px 250px' }}
      >
        {/*
          Mirrored horizontally around x=320 so she walks and faces LEFT toward Pranav
        */}
        <g transform="translate(320, 0)">
          <g transform="scale(-1, 1)">
            <g transform="translate(0, 212) rotate(1.5) translate(0, -212)">
              <FemaleBodyOffice x={0} y={212} scale={1.26} />
              <FemaleHead x={0} y={181} scale={1.26} variant="adult" />

              {/* Office ID Card Lanyard around neck */}
              <path
                d="M -5,202 L 0,224 L 5,202"
                stroke="#6B4775"
                strokeWidth="1.2"
                fill="none"
              />
              {/* ID Badge Card */}
              <rect x="-3.5" y="224" width="7" height="9" rx="1" fill="#FFFFFF" stroke="#6B4775" strokeWidth="0.8" />
              <rect x="-2" y="226" width="4" height="2" fill="#8B5CF6" />
              <line x1="-2" y1="230" x2="2" y2="230" stroke="#94A3B8" strokeWidth="0.6" />

              {/* Subtle surprise accent marks near head */}
              <g transform="translate(-18, 165)" opacity="0.85">
                <line x1="0" y1="0" x2="-4" y2="-4" stroke="#C09B3A" strokeWidth="1.2" strokeLinecap="round" />
                <line x1="0" y1="-5" x2="-2" y2="-10" stroke="#C09B3A" strokeWidth="1.2" strokeLinecap="round" />
              </g>
            </g>
          </g>
        </g>
      </g>

      {/* ── 7. Warm Reunion Energy: Floating Heart & Golden Twinkles ─────────── */}
      {/* Warm ambient aura between them where their gazes meet */}
      <ellipse
        cx="250"
        cy="215"
        rx="55"
        ry="40"
        fill="url(#reunionAura)"
        pointerEvents="none"
      />

      {/*
        Small glowing floating heart floating between them in the corridor air.
        Uses both anim-float and anim-pulse.
      */}
      <g
        className="anim-float"
        style={{ transformOrigin: '250px 200px' }}
      >
        <g
          className="anim-pulse"
          style={{ transformOrigin: '250px 200px' }}
        >
          {/* Soft outer glow */}
          <circle cx="250" cy="200" r="14" fill="#FFAAA6" opacity="0.35" />
          <circle cx="250" cy="200" r="8" fill="#FFFDF9" opacity="0.8" />

          {/* Heart shape */}
          <path
            d="M 250,206 
               C 250,206 242,199 240,195 
               C 238,191 241.5,188.5 244.5,189.5 
               C 246.5,190.2 248.5,192 250,192 
               C 251.5,192 253.5,190.2 255.5,189.5 
               C 258.5,188.5 262,191 260,195 
               C 258,199 250,206 250,206 Z"
            fill="url(#reunionHeartGrad)"
          />
          {/* Highlight shine */}
          <circle cx="245" cy="192" r="1" fill="#FFFFFF" opacity="0.85" />
        </g>
      </g>

      {/* Joyful reunion sparkles and twinkle stars */}
      {/* Sparkle 1 */}
      <g transform="translate(225, 180)" className="anim-twinkle-1">
        <path
          d="M 0,-4.5 L 1,-1 L 4.5,0 L 1,1 L 0,4.5 L -1,1 L -4.5,0 L -1,-1 Z"
          fill="#C09B3A"
          opacity="0.85"
        />
      </g>

      {/* Sparkle 2 */}
      <g transform="translate(275, 175)" className="anim-twinkle-2">
        <path
          d="M 0,-5 L 1.2,-1.2 L 5,0 L 1.2,1.2 L 0,5 L -1.2,1.2 L -5,0 L -1.2,-1.2 Z"
          fill="#E68A65"
          opacity="0.85"
        />
      </g>

      {/* Sparkle 3 (lower right) */}
      <g transform="translate(265, 230)" className="anim-twinkle-3">
        <path
          d="M 0,-3.5 L 0.8,-0.8 L 3.5,0 L 0.8,0.8 L 0,3.5 L -0.8,0.8 L -3.5,0 L -0.8,-0.8 Z"
          fill="#C09B3A"
          opacity="0.75"
        />
      </g>

      {/* Sparkle 4 (lower left) */}
      <g transform="translate(235, 235)" className="anim-twinkle-1">
        <path
          d="M 0,-3 L 0.7,-0.7 L 3,0 L 0.7,0.7 L 0,3 L -0.7,0.7 L -3,0 L -0.7,-0.7 Z"
          fill="#B7A5CF"
          opacity="0.8"
        />
      </g>
    </svg>
  );
}

export default SameWorkplaceIllustration;
