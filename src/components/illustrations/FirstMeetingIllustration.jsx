import React from 'react';
import { MaleHead, FemaleHead, MaleBodyTraditional, FemaleBodyBridal, C } from './CharacterComponents';

/**
 * FirstMeetingIllustration
 * ─────────────────────────────────────────────────────────────────────────────
 * Milestone 1 illustration for the wedding story timeline:
 * "The Wedding That Changed Everything — Around 10 Years Ago"
 *
 * Scene: South Indian wedding reception at night. Warm glowing Edison string lights,
 * festive orange & yellow marigold flower garlands, traditional Kerala brass diya
 * lamps (nilavilakku) with flickering golden flames, starry night sky, and a subtle
 * mandap backdrop.
 *
 * The couple notice each other for the FIRST TIME:
 * - Pranav in traditional crisp white jubba & kasavu mundu with gold border
 * - Sandra in an elegant dusty mauve silk saree with gold zari border & jewelry
 * - Standing a few feet apart, making brief, curious eye contact
 * ─────────────────────────────────────────────────────────────────────────────
 */
export default function FirstMeetingIllustration() {
  return (
    <svg
      viewBox="0 0 500 380"
      width="100%"
      height="100%"
      role="img"
      aria-label="First meeting at a South Indian wedding - Pranav and Sandra noticing each other under golden fairy lights and marigold garlands"
    >
      <defs>
        {/* Night sky gradient */}
        <linearGradient id="nightSky" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#10142A" />
          <stop offset="45%" stopColor="#1B1E3F" />
          <stop offset="80%" stopColor="#2A2244" />
          <stop offset="100%" stopColor="#3C2542" />
        </linearGradient>

        {/* Wedding floor / stone courtyard gradient */}
        <linearGradient id="nightFloor" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#301E2E" />
          <stop offset="40%" stopColor="#251624" />
          <stop offset="100%" stopColor="#180D17" />
        </linearGradient>

        {/* Golden spotlight centered between the couple */}
        <radialGradient id="goldenSpotlight" cx="50%" cy="55%" r="48%">
          <stop offset="0%" stopColor="#F9DF98" stopOpacity="0.45" />
          <stop offset="40%" stopColor="#E5B25D" stopOpacity="0.20" />
          <stop offset="75%" stopColor="#C07840" stopOpacity="0.06" />
          <stop offset="100%" stopColor="#10142A" stopOpacity="0.0" />
        </radialGradient>

        {/* Warm light bulb glow */}
        <radialGradient id="bulbGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFF9DF" stopOpacity="1" />
          <stop offset="35%" stopColor="#F5B041" stopOpacity="0.6" />
          <stop offset="70%" stopColor="#E67E22" stopOpacity="0.2" />
          <stop offset="100%" stopColor="#E67E22" stopOpacity="0.0" />
        </radialGradient>

        {/* Brass Diya flame glow */}
        <radialGradient id="flameGlow" cx="50%" cy="60%" r="50%">
          <stop offset="0%" stopColor="#FFFDF0" />
          <stop offset="30%" stopColor="#F9E79F" />
          <stop offset="65%" stopColor="#F39C12" />
          <stop offset="100%" stopColor="#C0392B" stopOpacity="0.1" />
        </radialGradient>

        {/* Mandap backdrop pillar gradient */}
        <linearGradient id="mandapPillar" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#3A2846" />
          <stop offset="50%" stopColor="#4F365E" />
          <stop offset="100%" stopColor="#3A2846" />
        </linearGradient>

        {/* Brass finish for lamps */}
        <linearGradient id="brassGradient" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#A07820" />
          <stop offset="40%" stopColor="#E8C96A" />
          <stop offset="70%" stopColor="#C09B3A" />
          <stop offset="100%" stopColor="#856015" />
        </linearGradient>
      </defs>

      {/* ── BACKGROUND: Night Sky & Courtyard ─────────────────────────────────── */}
      <rect x="0" y="0" width="500" height="265" fill="url(#nightSky)" />
      <rect x="0" y="265" width="500" height="115" fill="url(#nightFloor)" />

      {/* Ground horizon rim & courtyard paving lines */}
      <line x1="0" y1="265" x2="500" y2="265" stroke="#482F48" strokeWidth="1.5" />
      <g stroke="#3D253D" strokeWidth="0.8" opacity="0.6">
        <line x1="0" y1="280" x2="500" y2="280" />
        <line x1="0" y1="305" x2="500" y2="305" />
        <line x1="0" y1="338" x2="500" y2="338" />
        {/* Diagonal courtyard tile joints */}
        <line x1="60" y1="265" x2="20" y2="380" />
        <line x1="140" y1="265" x2="110" y2="380" />
        <line x1="220" y1="265" x2="205" y2="380" />
        <line x1="280" y1="265" x2="295" y2="380" />
        <line x1="360" y1="265" x2="390" y2="380" />
        <line x1="440" y1="265" x2="480" y2="380" />
      </g>

      {/* ── TWINKLING STARS IN NIGHT SKY ─────────────────────────────────────── */}
      <g id="stars">
        <circle cx="45" cy="35" r="1.3" fill="#FFFDF9" className="anim-twinkle-1" />
        <circle cx="85" cy="65" r="1" fill="#FFF8DC" className="anim-twinkle-2" />
        <circle cx="130" cy="25" r="1.5" fill="#FFFDF9" className="anim-twinkle-3" />
        <circle cx="175" cy="50" r="0.9" fill="#FDEBD0" className="anim-twinkle-1" />
        <circle cx="215" cy="20" r="1.2" fill="#FFFDF9" className="anim-twinkle-2" />
        <circle cx="260" cy="40" r="1.4" fill="#FFFDF9" className="anim-twinkle-3" />
        <circle cx="310" cy="18" r="1" fill="#FFF8DC" className="anim-twinkle-1" />
        <circle cx="355" cy="48" r="1.3" fill="#FFFDF9" className="anim-twinkle-2" />
        <circle cx="400" cy="26" r="1.5" fill="#FFFDF9" className="anim-twinkle-3" />
        <circle cx="445" cy="60" r="1" fill="#FDEBD0" className="anim-twinkle-1" />
        <circle cx="475" cy="30" r="1.2" fill="#FFFDF9" className="anim-twinkle-2" />
        {/* Subtle 4-point sparkle star */}
        <path d="M 290,32 Q 290,26 290,26 Q 290,32 296,32 Q 290,32 290,38 Q 290,32 284,32 Q 290,32 290,26" fill="#FFFDF9" className="anim-twinkle-2" />
        <path d="M 105,42 Q 105,37 105,37 Q 105,42 110,42 Q 105,42 105,47 Q 105,42 100,42 Q 105,42 105,37" fill="#FFF8DC" className="anim-twinkle-3" />
      </g>

      {/* ── DISTANT WEDDING MANDAP / STAGE SILHOUETTE ─────────────────────────── */}
      <g id="mandapSilhouette" opacity="0.85">
        {/* Stage background wall / structure */}
        <rect x="140" y="115" width="220" height="150" fill="url(#mandapPillar)" rx="4" />
        {/* Center decorative arch */}
        <path d="M 180,265 L 180,170 Q 250,120 320,170 L 320,265 Z" fill="#231732" opacity="0.9" />
        {/* Mandap carved pillars */}
        <rect x="145" y="115" width="14" height="150" fill="#2E1F3B" />
        <rect x="341" y="115" width="14" height="150" fill="#2E1F3B" />
        <rect x="176" y="150" width="10" height="115" fill="#281A34" />
        <rect x="314" y="150" width="10" height="115" fill="#281A34" />
        {/* Mandap roof canopy crown */}
        <polygon points="135,115 250,85 365,115" fill="#4B315A" />
        <path d="M 135,115 Q 192,125 250,118 Q 308,125 365,115" stroke="#C09B3A" strokeWidth="2.5" fill="none" />
        {/* Warm golden backlight behind the mandap arch */}
        <ellipse cx="250" cy="190" rx="45" ry="50" fill="#F8C85A" opacity="0.22" />
        <ellipse cx="250" cy="180" rx="25" ry="30" fill="#FFE57F" opacity="0.25" />
      </g>

      {/* Distant palm & banana tree fronds framing the venue */}
      <g id="venueFoliage" fill="#14261C" opacity="0.75">
        {/* Left foliage */}
        <path d="M -10,210 Q 30,170 50,230 Q 15,225 -10,240 Z" />
        <path d="M -10,180 Q 40,140 70,195 Q 25,200 -10,220 Z" />
        <path d="M -10,150 Q 35,110 55,165 Q 15,170 -10,190 Z" />
        {/* Right foliage */}
        <path d="M 510,210 Q 470,170 450,230 Q 485,225 510,240 Z" />
        <path d="M 510,180 Q 460,140 430,195 Q 475,200 510,220 Z" />
        <path d="M 510,150 Q 465,110 445,165 Q 485,170 510,190 Z" />
      </g>

      {/* ── WARM GOLDEN SPOTLIGHT AROUND CHARACTERS ───────────────────────────── */}
      <ellipse cx="250" cy="270" rx="200" ry="85" fill="url(#goldenSpotlight)" />

      {/* Decorative Pookalam (Flower Rangoli) in the courtyard center */}
      <g id="centerPookalam" transform="translate(250, 290) scale(1, 0.38)">
        {/* Outer green ring */}
        <circle cx="0" cy="0" r="50" fill="#2E5C3B" opacity="0.75" />
        {/* Outer yellow marigold ring */}
        <circle cx="0" cy="0" r="44" fill="#F9C726" opacity="0.85" />
        {/* Orange marigold ring */}
        <circle cx="0" cy="0" r="35" fill="#E67E22" opacity="0.85" />
        {/* Red rose petals */}
        <circle cx="0" cy="0" r="26" fill="#C0392B" opacity="0.85" />
        {/* Jasmine white flower center */}
        <circle cx="0" cy="0" r="16" fill="#FFFDF0" />
        <circle cx="0" cy="0" r="8" fill="#F9C726" />
        {/* Petal radial points */}
        <path d="M 0,-44 L 5,-35 L -5,-35 Z" fill="#FFFDF0" />
        <path d="M 0,44 L 5,35 L -5,35 Z" fill="#FFFDF0" />
        <path d="M -44,0 L -35,5 L -35,-5 Z" fill="#FFFDF0" />
        <path d="M 44,0 L 35,5 L 35,-5 Z" fill="#FFFDF0" />
      </g>

      {/* ── TRADITIONAL BRASS OIL LAMPS (NILAVILAKKU) ─────────────────────────── */}
      {/* Left Standing Brass Diya */}
      <g id="leftNilavilakku" transform="translate(68, 205)">
        {/* Lamp floor shadow */}
        <ellipse cx="0" cy="98" rx="18" ry="5" fill="rgba(10, 5, 12, 0.5)" />
        {/* Pedestal Base */}
        <polygon points="-16,98 16,98 12,90 -12,90" fill="url(#brassGradient)" />
        <ellipse cx="0" cy="90" rx="13" ry="3.5" fill="#C09B3A" />
        <rect x="-3" y="65" width="6" height="25" fill="url(#brassGradient)" />
        {/* Lower decorative rib */}
        <ellipse cx="0" cy="74" rx="7" ry="2.5" fill="#E8C96A" />
        {/* Middle oil plate */}
        <ellipse cx="0" cy="65" rx="14" ry="4" fill="url(#brassGradient)" />
        <ellipse cx="0" cy="64" rx="12" ry="3" fill="#6E4F10" />
        {/* Upper stem */}
        <rect x="-2.5" y="42" width="5" height="22" fill="url(#brassGradient)" />
        <ellipse cx="0" cy="52" rx="6" ry="2.2" fill="#E8C96A" />
        {/* Main top oil bowl (thattu) */}
        <ellipse cx="0" cy="42" rx="16" ry="5" fill="url(#brassGradient)" />
        <ellipse cx="0" cy="41" rx="14" ry="3.5" fill="#6E4F10" />
        {/* Crown finial */}
        <polygon points="0,28 -3,40 3,40" fill="url(#brassGradient)" />
        <circle cx="0" cy="27" r="2.5" fill="#E8C96A" />

        {/* Flickering Diya Flames */}
        {/* Center flame */}
        <g className="anim-flicker">
          <circle cx="0" cy="30" r="14" fill="url(#flameGlow)" opacity="0.75" />
          <path d="M 0,22 Q -3,32 0,35 Q 3,32 0,22" fill="#FFFDF0" />
          <path d="M 0,25 Q -2,32 0,35 Q 2,32 0,25" fill="#F39C12" />
        </g>
        {/* Left wick flame */}
        <g className="anim-flicker" style={{ animationDelay: '0.4s' }}>
          <circle cx="-13" cy="38" r="8" fill="url(#flameGlow)" opacity="0.65" />
          <path d="M -13,32 Q -15,38 -13,40 Q -11,38 -13,32" fill="#FFFDF0" />
          <path d="M -13,34 Q -14,38 -13,40 Q -12,38 -13,34" fill="#E67E22" />
        </g>
        {/* Right wick flame */}
        <g className="anim-flicker" style={{ animationDelay: '0.8s' }}>
          <circle cx="13" cy="38" r="8" fill="url(#flameGlow)" opacity="0.65" />
          <path d="M 13,32 Q 11,38 13,40 Q 15,38 13,32" fill="#FFFDF0" />
          <path d="M 13,34 Q 12,38 13,40 Q 14,38 13,34" fill="#E67E22" />
        </g>
      </g>

      {/* Right Standing Brass Diya */}
      <g id="rightNilavilakku" transform="translate(432, 205)">
        {/* Lamp floor shadow */}
        <ellipse cx="0" cy="98" rx="18" ry="5" fill="rgba(10, 5, 12, 0.5)" />
        {/* Pedestal Base */}
        <polygon points="-16,98 16,98 12,90 -12,90" fill="url(#brassGradient)" />
        <ellipse cx="0" cy="90" rx="13" ry="3.5" fill="#C09B3A" />
        <rect x="-3" y="65" width="6" height="25" fill="url(#brassGradient)" />
        {/* Lower decorative rib */}
        <ellipse cx="0" cy="74" rx="7" ry="2.5" fill="#E8C96A" />
        {/* Middle oil plate */}
        <ellipse cx="0" cy="65" rx="14" ry="4" fill="url(#brassGradient)" />
        <ellipse cx="0" cy="64" rx="12" ry="3" fill="#6E4F10" />
        {/* Upper stem */}
        <rect x="-2.5" y="42" width="5" height="22" fill="url(#brassGradient)" />
        <ellipse cx="0" cy="52" rx="6" ry="2.2" fill="#E8C96A" />
        {/* Main top oil bowl (thattu) */}
        <ellipse cx="0" cy="42" rx="16" ry="5" fill="url(#brassGradient)" />
        <ellipse cx="0" cy="41" rx="14" ry="3.5" fill="#6E4F10" />
        {/* Crown finial */}
        <polygon points="0,28 -3,40 3,40" fill="url(#brassGradient)" />
        <circle cx="0" cy="27" r="2.5" fill="#E8C96A" />

        {/* Flickering Diya Flames */}
        <g className="anim-flicker" style={{ animationDelay: '0.2s' }}>
          <circle cx="0" cy="30" r="14" fill="url(#flameGlow)" opacity="0.75" />
          <path d="M 0,22 Q -3,32 0,35 Q 3,32 0,22" fill="#FFFDF0" />
          <path d="M 0,25 Q -2,32 0,35 Q 2,32 0,25" fill="#F39C12" />
        </g>
        <g className="anim-flicker" style={{ animationDelay: '0.6s' }}>
          <circle cx="-13" cy="38" r="8" fill="url(#flameGlow)" opacity="0.65" />
          <path d="M -13,32 Q -15,38 -13,40 Q -11,38 -13,32" fill="#FFFDF0" />
        </g>
        <g className="anim-flicker" style={{ animationDelay: '1.0s' }}>
          <circle cx="13" cy="38" r="8" fill="url(#flameGlow)" opacity="0.65" />
          <path d="M 13,32 Q 11,38 13,40 Q 15,38 13,32" fill="#FFFDF0" />
        </g>
      </g>

      {/* ── EDISON FAIRY STRING LIGHTS ACROSS THE TOP ─────────────────────────── */}
      <g id="fairyLights">
        {/* Wire 1 */}
        <path d="M -10,32 Q 125,75 250,45 Q 375,75 510,32" fill="none" stroke="#25162B" strokeWidth="1.6" />
        {/* Wire 2 */}
        <path d="M -10,55 Q 120,95 245,68 Q 370,95 510,55" fill="none" stroke="#25162B" strokeWidth="1.2" opacity="0.7" />

        {/* Bulbs on Wire 1 */}
        {[
          { cx: 35, cy: 45, d: 8 },
          { cx: 85, cy: 62, d: 10 },
          { cx: 140, cy: 68, d: 8 },
          { cx: 195, cy: 57, d: 12 },
          { cx: 250, cy: 45, d: 9 },
          { cx: 305, cy: 57, d: 11 },
          { cx: 360, cy: 68, d: 8 },
          { cx: 415, cy: 62, d: 10 },
          { cx: 465, cy: 45, d: 8 },
        ].map((bulb, idx) => (
          <g key={idx}>
            {/* Cord drop */}
            <line x1={bulb.cx} y1={bulb.cy} x2={bulb.cx} y2={bulb.cy + bulb.d} stroke="#25162B" strokeWidth="1" />
            {/* Socket cap */}
            <rect x={bulb.cx - 2} y={bulb.cy + bulb.d} width="4" height="3" fill="#4B3120" rx="0.5" />
            {/* Warm glow halo */}
            <circle cx={bulb.cx} cy={bulb.cy + bulb.d + 5} r="12" fill="url(#bulbGlow)" className="anim-flicker" style={{ animationDelay: `${(idx * 0.3) % 1.5}s` }} />
            {/* Glass Bulb */}
            <ellipse cx={bulb.cx} cy={bulb.cy + bulb.d + 5} rx="3.5" ry="4.5" fill="#FFFDF0" />
            {/* Glowing filament */}
            <circle cx={bulb.cx} cy={bulb.cy + bulb.d + 5} r="1.5" fill="#F39C12" />
          </g>
        ))}
      </g>

      {/* ── FESTIVE MARIGOLD GARLANDS (CHETTINAD / KERALA STYLE) ──────────────── */}
      <g id="marigoldGarlands" className="anim-float">
        {/* Main upper swag */}
        <path d="M -10,12 Q 125,48 250,22 Q 375,48 510,12" fill="none" stroke="#D4731A" strokeWidth="10" strokeLinecap="round" strokeDasharray="6 2" />
        <path d="M -10,12 Q 125,48 250,22 Q 375,48 510,12" fill="none" stroke="#F9C726" strokeWidth="7" strokeLinecap="round" strokeDasharray="4 4" />
        <path d="M -10,12 Q 125,48 250,22 Q 375,48 510,12" fill="none" stroke="#FFFDF0" strokeWidth="2" strokeLinecap="round" strokeDasharray="2 8" />

        {/* Second lower swag */}
        <path d="M -10,24 Q 120,68 245,40 Q 370,68 510,24" fill="none" stroke="#E67E22" strokeWidth="8" strokeLinecap="round" strokeDasharray="5 3" />
        <path d="M -10,24 Q 120,68 245,40 Q 370,68 510,24" fill="none" stroke="#F9C726" strokeWidth="5" strokeLinecap="round" strokeDasharray="3 4" />

        {/* Hanging vertical marigold strings on sides */}
        {/* Left side strings */}
        <line x1="18" y1="20" x2="18" y2="150" stroke="#E67E22" strokeWidth="7" strokeDasharray="5 2" />
        <line x1="18" y1="20" x2="18" y2="150" stroke="#F9C726" strokeWidth="4" strokeDasharray="3 4" />
        <circle cx="18" cy="154" r="5" fill="#E67E22" />
        <circle cx="18" cy="154" r="2.5" fill="#FFFDF0" />

        <line x1="38" y1="35" x2="38" y2="130" stroke="#E67E22" strokeWidth="6" strokeDasharray="4 2" />
        <line x1="38" y1="35" x2="38" y2="130" stroke="#F9C726" strokeWidth="3" strokeDasharray="3 3" />
        <circle cx="38" cy="133" r="4.5" fill="#F9C726" />

        {/* Right side strings */}
        <line x1="482" y1="20" x2="482" y2="150" stroke="#E67E22" strokeWidth="7" strokeDasharray="5 2" />
        <line x1="482" y1="20" x2="482" y2="150" stroke="#F9C726" strokeWidth="4" strokeDasharray="3 4" />
        <circle cx="482" cy="154" r="5" fill="#E67E22" />
        <circle cx="482" cy="154" r="2.5" fill="#FFFDF0" />

        <line x1="462" y1="35" x2="462" y2="130" stroke="#E67E22" strokeWidth="6" strokeDasharray="4 2" />
        <line x1="462" y1="35" x2="462" y2="130" stroke="#F9C726" strokeWidth="3" strokeDasharray="3 3" />
        <circle cx="462" cy="133" r="4.5" fill="#F9C726" />
      </g>

      {/* ── GENTLE FLOATING JASMINE / MARIGOLD PETALS IN NIGHT AIR ────────────── */}
      <g id="floatingPetals">
        {/* Petal 1: Marigold petal */}
        <path d="M 230,120 Q 234,124 233,128 Q 230,127 230,120" fill="#F9C726" className="anim-petal-1" />
        {/* Petal 2: Jasmine flower petal */}
        <ellipse cx="270" cy="135" rx="3" ry="1.8" fill="#FFFDF0" className="anim-petal-2" />
        {/* Petal 3: Marigold orange */}
        <path d="M 210,160 Q 215,165 213,169 Q 209,167 210,160" fill="#E67E22" className="anim-petal-3" />
        {/* Petal 4: Jasmine bud */}
        <ellipse cx="295" cy="150" rx="2.5" ry="1.5" fill="#FFF8DC" className="anim-petal-4" />
        {/* Petal 5 */}
        <path d="M 248,95 Q 252,99 250,103 Q 247,101 248,95" fill="#F9C726" className="anim-petal-5" />
      </g>

      {/* ── CHARACTERS: THE FIRST MEETING & GAZE ──────────────────────────────── */}
      {/*
        They are standing a few feet apart (~180px gap), slightly turned toward each other,
        making brief eye contact for the first time.
        NOT touching, NOT close.

        Pranav (Male) is on the left:
        - White jubba / kurta, Kerala kasavu mundu with pure gold zari border.
        - Adult variant head, eyes meeting Sandra's across the floor.
        - Gentle breathe animation.

        Sandra (Female) is on the right:
        - Elegant South Indian festive silk saree in rich Mauve with gold kasavu border.
        - Adult variant head, earrings, bindi, hair, noticing him across the floor.
        - Gentle breathe animation with offset.
      */}

      {/* Floor contact shadows */}
      <ellipse cx="185" cy="298" rx="22" ry="5.5" fill="rgba(18, 10, 20, 0.45)" />
      <ellipse cx="320" cy="298" rx="20" ry="5" fill="rgba(18, 10, 20, 0.45)" />

      {/* Character 1: Pranav (Male) */}
      <g
        id="malePranav"
        className="anim-breathe"
        transform="translate(185, 204) scale(0.82, 0.82)"
      >
        {/* Male Head - adult variant with friendly, interested expression */}
        <MaleHead x={0} y={0} scale={1} variant="adult" />
        {/* Traditional South Indian white jubba & Kerala kasavu mundu */}
        <MaleBodyTraditional x={0} y={24} scale={1} />
      </g>

      {/* Character 2: Sandra (Female) */}
      {/* Mirrored via scale(-0.80, 0.80) to face left toward Pranav */}
      <g
        id="femaleSandra"
        className="anim-breathe"
        style={{ animationDelay: '1.2s' }}
        transform="translate(320, 208) scale(-0.80, 0.80)"
      >
        {/* Female Head - adult variant with jhumkas and bindi */}
        <FemaleHead x={0} y={0} scale={1} variant="adult" />
        {/*
          Traditional South Indian silk saree in dusty mauve with gold kasavu border,
          gold necklace and matching bangles
        */}
        <FemaleBodyBridal
          x={0}
          y={23}
          scale={1}
          sareeColor={C.mauve}
          borderGold={C.munduGold}
        />
      </g>

      {/* ── THE SPARK OF FIRST SIGHT ─────────────────────────────────────────── */}
      {/*
        A delicate golden spark / warm ambient connection floating between their gaze,
        symbolizing that fateful moment that would shape the next ten years.
      */}
      <g id="firstGazeSpark" transform="translate(252, 216)">
        {/* Subtle warm glow between eye levels */}
        <circle cx="0" cy="0" r="16" fill="#F9DF98" opacity="0.18" className="anim-pulse" />
        <circle cx="0" cy="0" r="8" fill="#FFFDF0" opacity="0.35" className="anim-pulse" />
        {/* Tiny golden stars between them */}
        <circle cx="-16" cy="-4" r="1.2" fill="#E8C96A" className="anim-twinkle-1" />
        <circle cx="16" cy="3" r="1.2" fill="#E8C96A" className="anim-twinkle-2" />
        <circle cx="0" cy="0" r="1.8" fill="#FFFDF9" className="anim-twinkle-3" />
      </g>

      {/* ── SUBTLE ELEGANT BORDER VIGNETTE ───────────────────────────────────── */}
      <rect x="0" y="0" width="500" height="380" fill="none" stroke="rgba(192, 155, 58, 0.25)" strokeWidth="2" rx="4" />
    </svg>
  );
}
