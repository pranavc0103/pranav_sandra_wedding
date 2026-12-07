import React from 'react';
import {
  C,
  MaleHead,
  FemaleHead,
  MaleBodyTraditional,
  FemaleBodyBridal,
} from './CharacterComponents';
import '../../styles/illustrations.css';

/**
 * WeddingIllustration.jsx
 * ─────────────────────────────────────────────────────────────────────────────
 * Milestone 08: "Ten Years Later, Forever Begins" (The Wedding Day)
 *
 * SCENE:
 * The grand traditional Kerala wedding ceremony (Kalyanam). Pranav and Sandra
 * stand together as newlyweds on the sacred wedding Mandap, adorned in royal
 * Kerala wedding attire and fragrant floral Varmalas.
 *
 * COMPOSITION:
 * - Center: The newlyweds Pranav & Sandra standing proudly side by side.
 *   - Pranav in traditional white jubba, crisp Kasavu mundu, and gold ornaments.
 *   - Sandra in rich bridal Kasavu saree, elaborate traditional temple jewellery,
 *     and fragrant white jasmine flowers (mullappoo) woven through her hair.
 *   - Both wearing auspicious wedding garlands (Varmala) of jasmine and roses.
 * - Background: Grand white and gold Mandap framed by a lavish floral arch of
 *   fresh jasmine blossoms and red roses with hanging golden temple bells.
 * - Both sides: Majestic traditional Kerala brass lamps (Nilavilakku) lit and
 *   flickering with sacred oil flames (anim-flicker).
 * - Atmosphere: Soft ceremonial golden aura pulsing behind the couple (anim-pulse),
 *   and celebratory shower of floral petals floating down (anim-petal-1 to 5).
 * ─────────────────────────────────────────────────────────────────────────────
 */
export default function WeddingIllustration() {
  return (
    <svg
      viewBox="0 0 500 380"
      width="100%"
      height="100%"
      xmlns="http://www.w3.org/2000/svg"
      className="wedding-illustration"
      aria-label="Illustration of Pranav and Sandra as newlyweds at their traditional Kerala wedding ceremony on an ornate mandap with falling petals and brass nilavilakku lamps"
    >
      <defs>
        {/* Mandap backdrop gradient */}
        <linearGradient id="wedBackdropGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFFDF7" />
          <stop offset="50%" stopColor="#F8F0DE" />
          <stop offset="100%" stopColor="#EFE1C5" />
        </linearGradient>

        {/* Ceremonial Mandap Stage Carpet Gradient */}
        <linearGradient id="wedStageGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#8C1D1D" />
          <stop offset="30%" stopColor="#731515" />
          <stop offset="100%" stopColor="#4A0B0B" />
        </linearGradient>

        {/* Royal Mandap Gold Gradient */}
        <linearGradient id="wedGoldGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#C09B3A" />
          <stop offset="35%" stopColor="#F9E292" />
          <stop offset="70%" stopColor="#D4A843" />
          <stop offset="100%" stopColor="#967423" />
        </linearGradient>

        {/* Brass Nilavilakku Gradient */}
        <linearGradient id="wedBrassGrad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#967423" />
          <stop offset="35%" stopColor="#F9DF86" />
          <stop offset="75%" stopColor="#D4A843" />
          <stop offset="100%" stopColor="#7E5F16" />
        </linearGradient>

        {/* Auspicious Sacred Diya Glow */}
        <radialGradient id="wedFlameGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFFEEB" stopOpacity="1" />
          <stop offset="35%" stopColor="#FFE066" stopOpacity="0.85" />
          <stop offset="75%" stopColor="#FF9F3B" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#FF851B" stopOpacity="0" />
        </radialGradient>

        {/* Sacred Couple Aura Glow behind newlyweds */}
        <radialGradient id="wedCoupleAura" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFE8A3" stopOpacity="0.85" />
          <stop offset="45%" stopColor="#FCD57E" stopOpacity="0.45" />
          <stop offset="80%" stopColor="#F8C662" stopOpacity="0.15" />
          <stop offset="100%" stopColor="#F8C662" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* ── 1. BACKGROUND & CEREMONIAL STAGE ──────────────────────────────── */}
      <rect width="500" height="380" fill="url(#wedBackdropGrad)" />

      {/* Traditional Sacred Jali / Mandala Pattern in center background */}
      <g transform="translate(250, 190)" opacity="0.22">
        <circle cx="0" cy="0" r="115" fill="none" stroke="#C09B3A" strokeWidth="1.5" />
        <circle cx="0" cy="0" r="100" fill="none" stroke="#C09B3A" strokeWidth="0.8" strokeDasharray="3 3" />
        <circle cx="0" cy="0" r="82" fill="none" stroke="#C09B3A" strokeWidth="1.2" />
        <circle cx="0" cy="0" r="64" fill="none" stroke="#C09B3A" strokeWidth="0.8" strokeDasharray="4 2" />
        {/* Lotus petals radiating outwards */}
        {Array.from({ length: 16 }).map((_, i) => {
          const angle = (i / 16) * 360;
          return (
            <path
              key={`petal-mandala-${i}`}
              d="M0,0 Q-10,-45 0,-62 Q10,-45 0,0"
              fill="none"
              stroke="#C09B3A"
              strokeWidth="1"
              transform={`rotate(${angle})`}
            />
          );
        })}
      </g>

      {/* Pulsing Sacred Golden Glow Halo behind the couple */}
      <circle
        cx="250"
        cy="195"
        r="140"
        fill="url(#wedCoupleAura)"
        className="anim-pulse"
      />

      {/* Ceremonial Mandap Stage Platform */}
      <rect x="0" y="304" width="500" height="76" fill="url(#wedStageGrad)" />
      {/* Kasavu Gold Brocade Trim on Stage Front */}
      <rect x="0" y="304" width="500" height="7" fill="url(#wedGoldGrad)" />
      <line x1="0" y1="318" x2="500" y2="318" stroke="#D4A843" strokeWidth="1" opacity="0.6" strokeDasharray="6 3" />

      {/* ── 2. WEDDING MANDAP GOLDEN PILLARS & ARCHWAY ────────────────────── */}
      {/* Left Mandap Pillar */}
      <g transform="translate(48, 48)">
        <rect x="0" y="0" width="16" height="258" fill="url(#wedGoldGrad)" rx="1" />
        {/* Pillar base & capitals */}
        <rect x="-4" y="0" width="24" height="12" fill="#967423" />
        <rect x="-3" y="10" width="22" height="4" fill="#F9E292" />
        <rect x="-4" y="244" width="24" height="14" fill="#967423" />
        <rect x="-3" y="240" width="22" height="4" fill="#F9E292" />
        {/* Jasmine Garland spiral wrapped around pillar */}
        {Array.from({ length: 9 }).map((_, i) => (
          <ellipse
            key={`pil-jas-l-${i}`}
            cx="8"
            cy={30 + i * 24}
            rx="11"
            ry="4.5"
            fill="none"
            stroke={C.jasmine}
            strokeWidth="3.2"
          />
        ))}
      </g>

      {/* Right Mandap Pillar */}
      <g transform="translate(436, 48)">
        <rect x="0" y="0" width="16" height="258" fill="url(#wedGoldGrad)" rx="1" />
        <rect x="-4" y="0" width="24" height="12" fill="#967423" />
        <rect x="-3" y="10" width="22" height="4" fill="#F9E292" />
        <rect x="-4" y="244" width="24" height="14" fill="#967423" />
        <rect x="-3" y="240" width="22" height="4" fill="#F9E292" />
        {Array.from({ length: 9 }).map((_, i) => (
          <ellipse
            key={`pil-jas-r-${i}`}
            cx="8"
            cy={30 + i * 24}
            rx="11"
            ry="4.5"
            fill="none"
            stroke={C.jasmine}
            strokeWidth="3.2"
          />
        ))}
      </g>

      {/* Grand Golden Mandap Arch Top */}
      <path
        d="M48,60 Q250,-12 452,60"
        fill="none"
        stroke="url(#wedGoldGrad)"
        strokeWidth="6"
      />
      <path
        d="M52,68 Q250,2 448,68"
        fill="none"
        stroke="#967423"
        strokeWidth="1.5"
      />

      {/* Center Crown Motif on Arch */}
      <g transform="translate(250, 18)">
        <path d="M-10,12 L0,-6 L10,12 Z" fill="url(#wedGoldGrad)" />
        <circle cx="0" cy="-8" r="3.5" fill="#F9E292" />
        <circle cx="0" cy="-8" r="1.5" fill="#B22222" />
      </g>

      {/* ── 3. LUSH FLORAL ARCH: JASMINE & RED ROSES ──────────────────────── */}
      {/* Thick garland of fragrant jasmine with red rose buds along the arch */}
      <g>
        {Array.from({ length: 27 }).map((_, i) => {
          const t = i / 26;
          // Curve interpolation matching arch
          const x = 50 + t * 400;
          const y = 62 - Math.sin(t * Math.PI) * 44;
          const isRose = i % 4 === 0;
          return (
            <g key={`arch-fl-${i}`} transform={`translate(${x}, ${y})`}>
              {/* Green leaf backing */}
              <circle cx="0" cy="0" r="6" fill={C.leaf} opacity="0.6" />
              {isRose ? (
                <>
                  {/* Rich Red Rose */}
                  <circle cx="0" cy="0" r="5.5" fill={C.sareeRed} />
                  <circle cx="-1" cy="-1" r="3.2" fill="#D32F2F" />
                  <circle cx="0" cy="0" r="1.8" fill="#FFCDD2" />
                </>
              ) : (
                <>
                  {/* Fragrant White Jasmine Blossom */}
                  <circle cx="0" cy="0" r="4.8" fill={C.jasmine} />
                  <circle cx="0" cy="0" r="2.2" fill="#FFFDF9" />
                </>
              )}
            </g>
          );
        })}
      </g>

      {/* Hanging Golden Temple Bells & Jasmine Tassels */}
      {[
        { x: 95, y: 72 },
        { x: 165, y: 48 },
        { x: 250, y: 38 },
        { x: 335, y: 48 },
        { x: 405, y: 72 },
      ].map((pos, idx) => (
        <g key={`bell-${idx}`} transform={`translate(${pos.x}, ${pos.y})`}>
          {/* Hanging string */}
          <line x1="0" y1="0" x2="0" y2="18" stroke="#D4A843" strokeWidth="1" />
          {/* Jasmine beads */}
          <circle cx="0" cy="6" r="2" fill={C.jasmine} />
          <circle cx="0" cy="12" r="2" fill={C.jasmine} />
          {/* Golden Bell (Mani) */}
          <path d="M-5,24 Q-5,18 0,17 Q5,18 5,24 Z" fill="url(#wedGoldGrad)" />
          <ellipse cx="0" cy="24" rx="5" ry="1.8" fill="#967423" />
          <circle cx="0" cy="26" r="1.2" fill="#F9E292" />
        </g>
      ))}

      {/* ── 4. SHADOWS UNDER COUPLE ───────────────────────────────────────── */}
      <ellipse cx="215" cy="322" rx="20" ry="5.5" fill="#200505" opacity="0.35" />
      <ellipse cx="285" cy="322" rx="20" ry="5.5" fill="#200505" opacity="0.35" />

      {/* ── 5. THE NEWLYWEDS (PRANAV & SANDRA) ─────────────────────────────── */}
      {/* Pranav (Groom) - Kerala Traditional Mundu, Jubba & Kalyana Varmala */}
      <g transform="translate(215, 225) scale(1.22)">
        <MaleBodyTraditional x={0} y={0} />
        <MaleHead x={0} y={-28} variant="adult" />

        {/* Traditional Gold Wedding Chain around collar */}
        <path d="M-6,3 Q0,11 6,3" stroke={C.gold} strokeWidth="1.8" fill="none" />
        <circle cx="0" cy="10" r="1.8" fill={C.goldLight} />

        {/* Pranav's Wedding Garland (Varmala) */}
        <g>
          {/* Garland hanging around neck */}
          <path d="M-9,2 Q-14,24 -2,38 Q0,40 2,38 Q14,24 9,2" stroke={C.jasmine} strokeWidth="4.5" fill="none" strokeLinecap="round" />
          {/* Red rose accents in garland */}
          <circle cx="-8" cy="14" r="2.8" fill={C.sareeRed} />
          <circle cx="-5" cy="26" r="3.2" fill={C.sareeRed} />
          <circle cx="0" cy="38" r="3.8" fill={C.sareeRed} />
          <circle cx="5" cy="26" r="3.2" fill={C.sareeRed} />
          <circle cx="8" cy="14" r="2.8" fill={C.sareeRed} />
        </g>
      </g>

      {/* Sandra (Bride) - Bridal Saree, Elaborate Jewellery, Jasmine & Varmala */}
      <g transform="translate(285, 225) scale(1.22)">
        <FemaleBodyBridal x={0} y={0} />
        <FemaleHead x={0} y={-28} variant="bridal" />

        {/* Jasmine Flowers (Mullappoo) decorating Sandra's Hair */}
        <g transform="translate(0, -28)">
          {/* Jasmine circlet crowning hair bun/top */}
          <path d="M-13,0 Q-15,-10 -6,-15 Q0,-18 6,-15 Q15,-10 13,0" stroke={C.jasmine} strokeWidth="3" fill="none" strokeLinecap="round" strokeDasharray="3 2" />
          {/* Cascade of jasmine flowers down plait */}
          <circle cx="15" cy="12" r="2.2" fill={C.jasmine} />
          <circle cx="17" cy="20" r="2.2" fill={C.jasmine} />
          <circle cx="16" cy="28" r="2.2" fill={C.jasmine} />
          <circle cx="14" cy="36" r="2.2" fill={C.jasmine} />
          <circle cx="13" cy="44" r="2" fill={C.jasmine} />
        </g>

        {/* Sandra's Matching Bridal Wedding Garland (Varmala) */}
        <g>
          <path d="M-9,2 Q-14,24 -2,38 Q0,40 2,38 Q14,24 9,2" stroke={C.jasmine} strokeWidth="4.5" fill="none" strokeLinecap="round" strokeDasharray="5 1" />
          <circle cx="-8" cy="14" r="2.8" fill={C.sareeRed} />
          <circle cx="-5" cy="26" r="3.2" fill={C.sareeRed} />
          <circle cx="0" cy="38" r="3.8" fill={C.sareeRed} />
          <circle cx="5" cy="26" r="3.2" fill={C.sareeRed} />
          <circle cx="8" cy="14" r="2.8" fill={C.sareeRed} />
        </g>
      </g>

      {/* Gentle joined hands of the couple in center */}
      <g transform="translate(250, 263)">
        <ellipse cx="0" cy="0" rx="4.5" ry="3.5" fill={C.skin} />
        {/* Sandra's bridal gold bangles on wrist */}
        <circle cx="2" cy="-2" r="3" stroke={C.gold} strokeWidth="1" fill="none" />
        <circle cx="3" cy="-2" r="2.5" stroke="#B22222" strokeWidth="0.8" fill="none" />
      </g>

      {/* ── 6. AUSPICIOUS BRASS NILAVILAKKU LAMPS ON SIDES ────────────────── */}
      {/* Left Nilavilakku (Traditional Kerala Brass Lamp) */}
      <g transform="translate(68, 350)">
        {/* Floor Shadow */}
        <ellipse cx="0" cy="2" rx="18" ry="5" fill="#200505" opacity="0.4" />

        {/* Brass Uruli at base with floating rose & jasmine petals */}
        <ellipse cx="0" cy="0" rx="20" ry="6.5" fill="url(#wedBrassGrad)" />
        <ellipse cx="0" cy="-2" rx="17" ry="5" fill="#4A340C" />
        <ellipse cx="0" cy="-1.5" rx="15" ry="4" fill="#694C16" />
        {/* Floating petals in Uruli */}
        <circle cx="-7" cy="-2" r="2" fill={C.sareeRed} />
        <circle cx="0" cy="-1" r="1.8" fill={C.jasmine} />
        <circle cx="7" cy="-2" r="2" fill={C.sareeRed} />

        {/* Tiered Adithattu Base */}
        <ellipse cx="0" cy="-6" rx="13" ry="4" fill="url(#wedBrassGrad)" />
        <ellipse cx="0" cy="-10" rx="10" ry="3.2" fill="#D4A843" />

        {/* Fluted Central Pillar (Stem) */}
        <path d="M-3.5,-10 L-2.5,-52 L2.5,-52 L3.5,-10 Z" fill="url(#wedBrassGrad)" />
        <ellipse cx="0" cy="-24" rx="5.5" ry="2" fill="#F9DF86" />
        <ellipse cx="0" cy="-38" rx="5.5" ry="2" fill="#F9DF86" />
        <ellipse cx="0" cy="-52" rx="7" ry="2.2" fill="#D4A843" />

        {/* Oil Dish (Thattu) */}
        <ellipse cx="0" cy="-55" rx="17" ry="5" fill="url(#wedBrassGrad)" />
        <ellipse cx="0" cy="-56.5" rx="14.5" ry="3.5" fill="#F5DC88" opacity="0.8" />

        {/* Makudam / Bud Finial */}
        <path d="M-2.5,-58 L0,-70 L2.5,-58 Z" fill="url(#wedBrassGrad)" />
        <circle cx="0" cy="-71" r="1.8" fill="#F9DF86" />

        {/* Flickering Sacred Flame (anim-flicker) */}
        <g className="anim-flicker">
          <g transform="translate(0, -76)">
            <circle cx="0" cy="0" r="13" fill="url(#wedFlameGlow)" />
            <path d="M0,-13 Q4,-4 2.5,0 Q0,3.5 -2.5,0 Q-4,-4 0,-13" fill="#FF9A22" />
            <path d="M0,-9 Q2.5,-3 1.5,0 Q0,2 -1.5,0 Q-2.5,-3 0,-9" fill="#FFFDF2" />
          </g>
          {/* Side wick flames */}
          <g transform="translate(-14, -59)">
            <circle cx="0" cy="0" r="7.5" fill="url(#wedFlameGlow)" />
            <path d="M0,-8 Q2.5,-2 1.5,0 Q0,2 -1.5,0 Q-2.5,-2 0,-8" fill="#FF9A22" />
          </g>
          <g transform="translate(14, -59)">
            <circle cx="0" cy="0" r="7.5" fill="url(#wedFlameGlow)" />
            <path d="M0,-8 Q2.5,-2 1.5,0 Q0,2 -1.5,0 Q-2.5,-2 0,-8" fill="#FF9A22" />
          </g>
        </g>
      </g>

      {/* Right Nilavilakku (Traditional Kerala Brass Lamp) */}
      <g transform="translate(432, 350)">
        <ellipse cx="0" cy="2" rx="18" ry="5" fill="#200505" opacity="0.4" />

        <ellipse cx="0" cy="0" rx="20" ry="6.5" fill="url(#wedBrassGrad)" />
        <ellipse cx="0" cy="-2" rx="17" ry="5" fill="#4A340C" />
        <ellipse cx="0" cy="-1.5" rx="15" ry="4" fill="#694C16" />
        <circle cx="-7" cy="-2" r="2" fill={C.sareeRed} />
        <circle cx="0" cy="-1" r="1.8" fill={C.jasmine} />
        <circle cx="7" cy="-2" r="2" fill={C.sareeRed} />

        <ellipse cx="0" cy="-6" rx="13" ry="4" fill="url(#wedBrassGrad)" />
        <ellipse cx="0" cy="-10" rx="10" ry="3.2" fill="#D4A843" />

        <path d="M-3.5,-10 L-2.5,-52 L2.5,-52 L3.5,-10 Z" fill="url(#wedBrassGrad)" />
        <ellipse cx="0" cy="-24" rx="5.5" ry="2" fill="#F9DF86" />
        <ellipse cx="0" cy="-38" rx="5.5" ry="2" fill="#F9DF86" />
        <ellipse cx="0" cy="-52" rx="7" ry="2.2" fill="#D4A843" />

        <ellipse cx="0" cy="-55" rx="17" ry="5" fill="url(#wedBrassGrad)" />
        <ellipse cx="0" cy="-56.5" rx="14.5" ry="3.5" fill="#F5DC88" opacity="0.8" />

        <path d="M-2.5,-58 L0,-70 L2.5,-58 Z" fill="url(#wedBrassGrad)" />
        <circle cx="0" cy="-71" r="1.8" fill="#F9DF86" />

        <g className="anim-flicker">
          <g transform="translate(0, -76)">
            <circle cx="0" cy="0" r="13" fill="url(#wedFlameGlow)" />
            <path d="M0,-13 Q4,-4 2.5,0 Q0,3.5 -2.5,0 Q-4,-4 0,-13" fill="#FF9A22" />
            <path d="M0,-9 Q2.5,-3 1.5,0 Q0,2 -1.5,0 Q-2.5,-3 0,-9" fill="#FFFDF2" />
          </g>
          <g transform="translate(-14, -59)">
            <circle cx="0" cy="0" r="7.5" fill="url(#wedFlameGlow)" />
            <path d="M0,-8 Q2.5,-2 1.5,0 Q0,2 -1.5,0 Q-2.5,-2 0,-8" fill="#FF9A22" />
          </g>
          <g transform="translate(14, -59)">
            <circle cx="0" cy="0" r="7.5" fill="url(#wedFlameGlow)" />
            <path d="M0,-8 Q2.5,-2 1.5,0 Q0,2 -1.5,0 Q-2.5,-2 0,-8" fill="#FF9A22" />
          </g>
        </g>
      </g>

      {/* ── 7. AUSPICIOUS CELEBRATORY FLORAL PETALS (ANIM-PETAL-1 TO 5) ───── */}
      {/* Cascading shower of red rose and white jasmine petals */}
      <g className="anim-petal-1">
        <path d="M115,85 Q118,92 114,97 Q110,92 115,85" fill={C.sareeRed} transform="rotate(18 115 90)" />
        <ellipse cx="230" cy="65" rx="3.5" ry="2.2" fill={C.jasmine} transform="rotate(30 230 65)" />
        <path d="M375,95 Q379,102 374,107 Q370,102 375,95" fill={C.sareeRed} transform="rotate(-15 375 100)" />
      </g>

      <g className="anim-petal-2">
        <ellipse cx="145" cy="75" rx="3.8" ry="2.4" fill={C.jasmine} transform="rotate(-25 145 75)" />
        <path d="M265,55 Q269,63 264,68 Q260,63 265,55" fill={C.sareeRed} transform="rotate(42 265 60)" />
        <ellipse cx="340" cy="80" rx="3.6" ry="2.2" fill={C.jasmine} transform="rotate(15 340 80)" />
      </g>

      <g className="anim-petal-3">
        <path d="M175,90 Q179,97 174,102 Q170,97 175,90" fill={C.sareeRed} transform="rotate(-35 175 95)" />
        <ellipse cx="205" cy="80" rx="3.5" ry="2.2" fill={C.jasmine} transform="rotate(20 205 80)" />
        <path d="M295,70 Q299,78 294,83 Q290,78 295,70" fill={C.sareeRed} transform="rotate(-20 295 75)" />
        <ellipse cx="410" cy="85" rx="3.4" ry="2.2" fill={C.jasmine} transform="rotate(35 410 85)" />
      </g>

      <g className="anim-petal-4">
        <ellipse cx="90" cy="105" rx="3.6" ry="2.3" fill={C.jasmine} transform="rotate(-15 90 105)" />
        <path d="M190,65 Q194,73 189,78 Q185,73 190,65" fill={C.sareeRed} transform="rotate(25 190 70)" />
        <ellipse cx="320" cy="60" rx="3.8" ry="2.4" fill={C.jasmine} transform="rotate(-30 320 60)" />
      </g>

      <g className="anim-petal-5">
        <path d="M130,110 Q134,118 129,123 Q125,118 130,110" fill={C.sareeRed} transform="rotate(15 130 115)" />
        <ellipse cx="250" cy="85" rx="3.5" ry="2.2" fill={C.jasmine} transform="rotate(45 250 85)" />
        <path d="M360,115 Q364,123 359,128 Q355,123 360,115" fill={C.sareeRed} transform="rotate(-40 360 120)" />
      </g>

      {/* Auspicious golden light sparkles */}
      <g className="anim-twinkle-1">
        <circle cx="180" cy="140" r="1.5" fill="#FFEFA6" />
        <circle cx="325" cy="135" r="1.6" fill="#FFEFA6" />
      </g>
      <g className="anim-twinkle-2">
        <circle cx="210" cy="115" r="1.8" fill="#FFEFA6" />
        <circle cx="290" cy="110" r="1.5" fill="#FFEFA6" />
      </g>
    </svg>
  );
}
