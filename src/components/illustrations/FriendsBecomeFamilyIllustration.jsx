import React from 'react';
import {
  C,
  MaleHead,
  FemaleHead,
  MaleBodyCasual,
  FemaleBodyCasual,
} from './CharacterComponents';
import '../../styles/illustrations.css';

/**
 * FriendsBecomeFamilyIllustration.jsx
 * ─────────────────────────────────────────────────────────────────────────────
 * Milestone 06: "When Each Other's Friends Became Common Friends"
 *
 * SCENE:
 * A joyful casual rooftop / patio gathering where Pranav and Sandra's separate
 * friend circles blend together into one close-knit circle of common friends.
 *
 * COMPOSITION:
 * - Center: Pranav & Sandra in stylish modern casual attire, smiling and sharing
 *   the laughter between both groups.
 * - Left side: 2 male friends in modern casual wear (male friend group).
 * - Right side: 2 female friends in chic contemporary wear (female friend group).
 * - Cheerful party elements: festoon string lights, floating balloons, a drink
 *   refreshment table, and drifting celebratory confetti.
 * ─────────────────────────────────────────────────────────────────────────────
 */
export default function FriendsBecomeFamilyIllustration() {
  return (
    <svg
      viewBox="0 0 500 380"
      width="100%"
      height="100%"
      xmlns="http://www.w3.org/2000/svg"
      className="friends-become-family-illustration"
      aria-label="Illustration of Pranav and Sandra with their group of friends mingling together happily at a casual party"
    >
      <defs>
        {/* Sky / Terrace backdrop gradient */}
        <linearGradient id="fbfBgGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FBF4ED" />
          <stop offset="55%" stopColor="#F5E4DA" />
          <stop offset="100%" stopColor="#EBD7CC" />
        </linearGradient>

        {/* Patio Deck Gradient */}
        <linearGradient id="fbfDeckGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#DAC7B2" />
          <stop offset="25%" stopColor="#CEB9A3" />
          <stop offset="100%" stopColor="#BAA28C" />
        </linearGradient>

        {/* Festoon Light Glow */}
        <radialGradient id="fbfBulbGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFF9E6" stopOpacity="1" />
          <stop offset="40%" stopColor="#FCE79C" stopOpacity="0.8" />
          <stop offset="100%" stopColor="#FCE79C" stopOpacity="0" />
        </radialGradient>

        {/* Warm Ambient Party Glow behind couple */}
        <radialGradient id="fbfPartyGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FCECDA" stopOpacity="0.85" />
          <stop offset="60%" stopColor="#F6DFC8" stopOpacity="0.4" />
          <stop offset="100%" stopColor="#F6DFC8" stopOpacity="0" />
        </radialGradient>

        {/* Balloon 3D shading */}
        <radialGradient id="fbfBalloonPeach" cx="35%" cy="30%" r="65%">
          <stop offset="0%" stopColor="#FAD4C0" />
          <stop offset="70%" stopColor="#E68A65" />
          <stop offset="100%" stopColor="#C96843" />
        </radialGradient>

        <radialGradient id="fbfBalloonLavender" cx="35%" cy="30%" r="65%">
          <stop offset="0%" stopColor="#DFD4EB" />
          <stop offset="70%" stopColor="#B7A5CF" />
          <stop offset="100%" stopColor="#927CAE" />
        </radialGradient>

        <radialGradient id="fbfBalloonBlue" cx="35%" cy="30%" r="65%">
          <stop offset="0%" stopColor="#F0F8FD" />
          <stop offset="70%" stopColor="#A8D4EB" />
          <stop offset="100%" stopColor="#7EAFC9" />
        </radialGradient>

        <radialGradient id="fbfBalloonGold" cx="35%" cy="30%" r="65%">
          <stop offset="0%" stopColor="#FFF3CE" />
          <stop offset="70%" stopColor="#E8C96A" />
          <stop offset="100%" stopColor="#C09B3A" />
        </radialGradient>
      </defs>

      {/* ── 1. BACKGROUND SKY & AMBIENCE ──────────────────────────────────── */}
      <rect width="500" height="380" fill="url(#fbfBgGrad)" />

      {/* Warm evening horizon glow */}
      <circle cx="250" cy="220" r="170" fill="url(#fbfPartyGlow)" />

      {/* Distant city terrace skyline / pergola silhouettes */}
      <rect x="0" y="270" width="500" height="48" fill="#E6D3C4" opacity="0.45" />
      <rect x="30" y="250" width="35" height="24" rx="2" fill="#DFC9B9" opacity="0.5" />
      <rect x="85" y="242" width="28" height="32" rx="2" fill="#DFC9B9" opacity="0.4" />
      <rect x="380" y="246" width="40" height="28" rx="2" fill="#DFC9B9" opacity="0.45" />
      <rect x="440" y="252" width="32" height="22" rx="2" fill="#DFC9B9" opacity="0.5" />

      {/* Terrace railing / glass balustrade */}
      <line x1="0" y1="294" x2="500" y2="294" stroke="#B8A492" strokeWidth="2.5" />
      <line x1="0" y1="316" x2="500" y2="316" stroke="#A89482" strokeWidth="3" />
      {Array.from({ length: 17 }).map((_, i) => (
        <line
          key={`rail-${i}`}
          x1={20 + i * 29}
          y1="294"
          x2={20 + i * 29}
          y2="316"
          stroke="#C8B5A4"
          strokeWidth="1.2"
          opacity="0.85"
        />
      ))}

      {/* Wooden Deck Floor */}
      <rect x="0" y="316" width="500" height="64" fill="url(#fbfDeckGrad)" />
      {/* Deck plank seams */}
      <line x1="0" y1="332" x2="500" y2="332" stroke="#B39B84" strokeWidth="1" opacity="0.7" />
      <line x1="0" y1="349" x2="500" y2="349" stroke="#A88F78" strokeWidth="1" opacity="0.75" />
      <line x1="0" y1="366" x2="500" y2="366" stroke="#9E846D" strokeWidth="1.2" opacity="0.8" />

      {/* ── 2. FESTIVE DECORATIONS: FESTOON LIGHTS & BALLOONS ─────────────── */}
      {/* Festoon Light Wires */}
      <path
        d="M-10,32 Q125,72 250,52 Q375,68 510,36"
        fill="none"
        stroke="#594B40"
        strokeWidth="1.5"
      />
      <path
        d="M-10,65 Q130,102 260,82 Q390,98 510,68"
        fill="none"
        stroke="#594B40"
        strokeWidth="1.2"
        opacity="0.85"
      />

      {/* Glowing Bulbs along Top Wire */}
      {[
        { cx: 35, cy: 45, a: 'anim-twinkle-1' },
        { cx: 90, cy: 59, a: 'anim-twinkle-2' },
        { cx: 150, cy: 67, a: 'anim-twinkle-3' },
        { cx: 210, cy: 61, a: 'anim-twinkle-1' },
        { cx: 270, cy: 56, a: 'anim-twinkle-2' },
        { cx: 330, cy: 61, a: 'anim-twinkle-3' },
        { cx: 395, cy: 64, a: 'anim-twinkle-1' },
        { cx: 460, cy: 49, a: 'anim-twinkle-2' },
      ].map((b, i) => (
        <g key={`top-bulb-${i}`} className={b.a}>
          <rect x={b.cx - 2} y={b.cy - 7} width="4" height="4" fill="#3D342E" rx="0.5" />
          <circle cx={b.cx} cy={b.cy} r="12" fill="url(#fbfBulbGlow)" />
          <ellipse cx={b.cx} cy={b.cy} rx="3.5" ry="4.5" fill="#FFFDF2" />
        </g>
      ))}

      {/* Glowing Bulbs along Lower Wire */}
      {[
        { cx: 55, cy: 79, a: 'anim-twinkle-3' },
        { cx: 120, cy: 96, a: 'anim-twinkle-1' },
        { cx: 190, cy: 98, a: 'anim-twinkle-2' },
        { cx: 260, cy: 82, a: 'anim-twinkle-3' },
        { cx: 330, cy: 91, a: 'anim-twinkle-1' },
        { cx: 400, cy: 92, a: 'anim-twinkle-2' },
        { cx: 470, cy: 78, a: 'anim-twinkle-3' },
      ].map((b, i) => (
        <g key={`low-bulb-${i}`} className={b.a}>
          <rect x={b.cx - 2} y={b.cy - 7} width="4" height="4" fill="#3D342E" rx="0.5" />
          <circle cx={b.cx} cy={b.cy} r="10" fill="url(#fbfBulbGlow)" />
          <ellipse cx={b.cx} cy={b.cy} rx="3" ry="4" fill="#FFFDF2" />
        </g>
      ))}

      {/* Floating Balloon Bunch - Left */}
      <g className="anim-float" style={{ transformOrigin: '40px 110px' }}>
        {/* Strings */}
        <path d="M38,102 Q35,130 42,165" stroke="#C4A882" strokeWidth="0.9" fill="none" />
        <path d="M52,95 Q58,125 45,165" stroke="#C4A882" strokeWidth="0.9" fill="none" />
        <path d="M26,115 Q30,140 40,165" stroke="#C4A882" strokeWidth="0.9" fill="none" />
        {/* Lavender Balloon */}
        <ellipse cx="26" cy="98" rx="13" ry="16" fill="url(#fbfBalloonLavender)" />
        <polygon points="26,113 24,117 28,117" fill="#927CAE" />
        {/* Peach Balloon */}
        <ellipse cx="52" cy="80" rx="14" ry="17" fill="url(#fbfBalloonPeach)" />
        <polygon points="52,96 50,100 54,100" fill="#C96843" />
        {/* Powder Blue Balloon */}
        <ellipse cx="38" cy="85" rx="15" ry="18" fill="url(#fbfBalloonBlue)" />
        <polygon points="38,102 36,106 40,106" fill="#7EAFC9" />
        {/* Balloon highlight reflections */}
        <ellipse cx="33" cy="78" rx="3.5" ry="5.5" fill="#FFF" opacity="0.45" />
        <ellipse cx="48" cy="73" rx="3" ry="4.5" fill="#FFF" opacity="0.45" />
      </g>

      {/* Floating Balloon Bunch - Right */}
      <g className="anim-float" style={{ transformOrigin: '460px 110px', animationDelay: '1.5s' }}>
        {/* Strings */}
        <path d="M462,100 Q455,130 458,165" stroke="#C4A882" strokeWidth="0.9" fill="none" />
        <path d="M448,92 Q452,125 456,165" stroke="#C4A882" strokeWidth="0.9" fill="none" />
        <path d="M474,110 Q468,135 460,165" stroke="#C4A882" strokeWidth="0.9" fill="none" />
        {/* Blue Balloon */}
        <ellipse cx="474" cy="95" rx="13" ry="16" fill="url(#fbfBalloonBlue)" />
        <polygon points="474,110 472,114 476,114" fill="#7EAFC9" />
        {/* Gold Balloon */}
        <ellipse cx="448" cy="78" rx="14" ry="17" fill="url(#fbfBalloonGold)" />
        <polygon points="448,94 446,98 450,98" fill="#C09B3A" />
        {/* Peach Balloon */}
        <ellipse cx="462" cy="84" rx="15" ry="18" fill="url(#fbfBalloonPeach)" />
        <polygon points="462,101 460,105 464,105" fill="#C96843" />
        {/* Highlights */}
        <ellipse cx="458" cy="77" rx="3.5" ry="5.5" fill="#FFF" opacity="0.45" />
      </g>

      {/* Terrace Potted Plant - Left Corner */}
      <g transform="translate(14, 260)">
        {/* Terracotta Pot */}
        <path d="M6,36 L24,36 L21,58 L9,58 Z" fill="#D9825B" />
        <rect x="4" y="32" width="22" height="5" rx="1.5" fill="#C46E47" />
        {/* Monstera / Palm Leaves */}
        <path d="M15,34 Q5,15 -2,12 Q6,24 15,34" fill={C.leaf} />
        <path d="M15,34 Q16,8 24,4 Q20,20 15,34" fill={C.leafLight} />
        <path d="M15,34 Q28,18 36,19 Q26,27 15,34" fill={C.leaf} />
      </g>

      {/* Terrace Potted Plant - Right Corner */}
      <g transform="translate(456, 260)">
        <path d="M6,36 L24,36 L21,58 L9,58 Z" fill="#D9825B" />
        <rect x="4" y="32" width="22" height="5" rx="1.5" fill="#C46E47" />
        <path d="M15,34 Q25,15 32,12 Q24,24 15,34" fill={C.leaf} />
        <path d="M15,34 Q14,8 6,4 Q10,20 15,34" fill={C.leafLight} />
        <path d="M15,34 Q2,18 -6,19 Q4,27 15,34" fill={C.leaf} />
      </g>

      {/* ── 3. PARTY REFRESHMENT TABLE (DRINKS & SNACKS) ──────────────────── */}
      <g transform="translate(42, 240)">
        {/* Table Shadow */}
        <ellipse cx="28" cy="84" rx="26" ry="5" fill="#302B2B" opacity="0.14" />
        {/* Hairpin legs */}
        <line x1="12" y1="36" x2="6" y2="84" stroke="#453E38" strokeWidth="2" strokeLinecap="round" />
        <line x1="44" y1="36" x2="50" y2="84" stroke="#453E38" strokeWidth="2" strokeLinecap="round" />
        <line x1="28" y1="36" x2="28" y2="83" stroke="#5E544C" strokeWidth="1.8" strokeLinecap="round" />
        {/* Wooden tabletop */}
        <ellipse cx="28" cy="36" rx="28" ry="8" fill="#E6D3BE" stroke="#C5B19C" strokeWidth="1.2" />

        {/* Drink Dispenser */}
        <rect x="18" y="10" width="16" height="23" rx="3" fill="#DDF1FA" opacity="0.75" stroke="#B8D8E8" strokeWidth="0.8" />
        {/* Orange fruit punch inside */}
        <rect x="19" y="16" width="14" height="16" rx="1" fill="#FFA96B" opacity="0.85" />
        {/* Dispenser metal lid & tap */}
        <ellipse cx="26" cy="10" rx="8" ry="2.5" fill="#9C9288" />
        <rect x="25" y="6" width="2" height="4" fill="#9C9288" />
        <rect x="15" y="27" width="4" height="2.5" rx="0.5" fill="#6B6259" />

        {/* Glasses on table */}
        <rect x="38" y="24" width="6" height="11" rx="1" fill="#DDF1FA" opacity="0.8" />
        <rect x="38.5" y="28" width="5" height="6.5" fill="#6AAE82" opacity="0.75" />
        {/* Paper straw */}
        <line x1="42" y1="21" x2="40" y2="34" stroke={C.red} strokeWidth="0.9" />

        {/* Snack bowl with chips/treats */}
        <ellipse cx="10" cy="33" rx="8" ry="4" fill="#F0E6CE" stroke="#D8CAAF" strokeWidth="0.8" />
        <circle cx="8" cy="31" r="2" fill="#E8C96A" />
        <circle cx="11" cy="30" r="2.2" fill="#E68A65" />
        <circle cx="12" cy="32" r="1.8" fill="#E8C96A" />
      </g>

      {/* ── 4. CAST SHADOWS UNDER ALL 6 FIGURES ───────────────────────────── */}
      {/* Male Friend 1 (Tall) */}
      <ellipse cx="102" cy="326" rx="18" ry="4.5" fill="#302B2B" opacity="0.14" />
      {/* Male Friend 2 */}
      <ellipse cx="162" cy="327" rx="16" ry="4.2" fill="#302B2B" opacity="0.14" />
      {/* Pranav (Center Groom) */}
      <ellipse cx="225" cy="328" rx="19" ry="4.8" fill="#302B2B" opacity="0.16" />
      {/* Sandra (Center Bride) */}
      <ellipse cx="275" cy="328" rx="18" ry="4.8" fill="#302B2B" opacity="0.16" />
      {/* Female Friend 3 */}
      <ellipse cx="342" cy="327" rx="16" ry="4.2" fill="#302B2B" opacity="0.14" />
      {/* Female Friend 4 */}
      <ellipse cx="402" cy="326" rx="17" ry="4.5" fill="#302B2B" opacity="0.14" />

      {/* ── 5. LEFT SIDE: MALE FRIENDS (2 Figures) ────────────────────────── */}
      {/* Male Friend 1: Tall, stylish casual, raising drink in cheers */}
      <g transform="translate(102, 230) scale(1.22)">
        {/* Legs / Slim Chinos */}
        <rect x="-10" y="38" width="20" height="38" rx="2" fill="#3B3A39" />
        <line x1="0" y1="39" x2="0" y2="74" stroke="#252424" strokeWidth="0.9" />
        {/* Modern white casual sneakers */}
        <ellipse cx="-5" cy="77" rx="6" ry="2.6" fill={C.softWhite} />
        <ellipse cx="5" cy="77" rx="6" ry="2.6" fill={C.softWhite} />

        {/* Sage green casual button-down shirt */}
        <path d="M-12,0 L-14,39 L14,39 L12,0 Z" fill="#60806B" />
        <path d="M-4,0 L0,7 L4,0 Z" fill="#4B6654" />
        <line x1="0" y1="8" x2="0" y2="38" stroke="#4B6654" strokeWidth="0.8" />

        {/* Left arm resting casually on hip */}
        <path d="M-12,2 L-20,17 L-15,26" stroke="#60806B" strokeWidth="8.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <ellipse cx="-15" cy="27" rx="3.5" ry="4" fill={C.skin} />

        {/* Right arm raised holding drink glass in toast */}
        <path d="M12,2 L21,12 L17,2" stroke="#60806B" strokeWidth="8.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <ellipse cx="17" cy="1" rx="3.5" ry="4" fill={C.skin} />
        {/* Drink Glass */}
        <rect x="15" y="-10" width="7" height="11" rx="1.5" fill="#DDF1FA" opacity="0.85" />
        <rect x="15.5" y="-6" width="6" height="6.5" fill="#FFA560" opacity="0.8" />
        <line x1="19" y1="-14" x2="18" y2="-2" stroke="#C0392B" strokeWidth="0.8" />

        {/* Head: Modern fade haircut, cheerful laugh */}
        <g transform="translate(0, -28)">
          <rect x="-4.5" y="21" width="9" height="9" rx="2" fill={C.skin} />
          <ellipse cx="0" cy="10" rx="12.5" ry="14.5" fill={C.skin} />
          {/* Trendy cropped hair */}
          <path d="M-13,6 Q-14,-5 -7,-11 Q0,-15 8,-11 Q14,-5 13,6 L10,0 Q0,-8 -10,0 Z" fill={C.hair} />
          <ellipse cx="0" cy="-3" rx="12" ry="7" fill={C.hair} />
          {/* Eyes laughing (curved arcs) */}
          <path d="M-7,7 Q-4,4 -1,7" stroke="#302B2B" strokeWidth="1.3" fill="none" strokeLinecap="round" />
          <path d="M2,7 Q5,4 8,7" stroke="#302B2B" strokeWidth="1.3" fill="none" strokeLinecap="round" />
          {/* Smile */}
          <path d="M-4,18 Q0,23 5,18" stroke="#B86F50" strokeWidth="1.3" fill="none" strokeLinecap="round" />
          {/* Ear */}
          <ellipse cx="-12" cy="10" rx="2.5" ry="3.5" fill={C.skin} />
        </g>
      </g>

      {/* Male Friend 2: Medium height, warm rust polo, leaning in laughing */}
      <g transform="translate(162, 235) scale(1.16)" className="anim-nod" style={{ transformOrigin: '162px 280px' }}>
        {/* Denim Jeans */}
        <rect x="-11" y="37" width="22" height="37" rx="2" fill="#3D4B6E" />
        <line x1="0" y1="38" x2="0" y2="73" stroke="#2B3652" strokeWidth="0.8" />
        <ellipse cx="-6" cy="76" rx="6" ry="2.6" fill={C.charcoal} />
        <ellipse cx="6" cy="76" rx="6" ry="2.6" fill={C.charcoal} />

        {/* Terracotta / Rust polo t-shirt */}
        <path d="M-12,0 L-13,38 L13,38 L12,0 Z" fill="#D97A53" />
        <path d="M-4,0 L0,6 L4,0 Z" fill="#B85D37" />

        {/* Left arm gesturing warmly towards Pranav */}
        <path d="M-12,2 L-19,16 L-12,22" stroke="#D97A53" strokeWidth="8.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <ellipse cx="-11" cy="23" rx="3.5" ry="4" fill={C.skin} />

        {/* Right arm holding party beverage */}
        <path d="M12,2 L19,16 L14,24" stroke="#D97A53" strokeWidth="8.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <ellipse cx="14" cy="25" rx="3.5" ry="4" fill={C.skin} />
        <rect x="13" y="17" width="6" height="9" rx="1" fill="#DDF1FA" opacity="0.8" />
        <rect x="13.5" y="20" width="5" height="5.5" fill="#89C2D9" opacity="0.75" />

        {/* Head */}
        <g transform="translate(0, -28)">
          <rect x="-4.5" y="21" width="9" height="9" rx="2" fill={C.skin} />
          <ellipse cx="0" cy="10" rx="12" ry="14" fill={C.skin} />
          {/* Hair */}
          <path d="M-12,5 Q-14,-6 -6,-11 Q0,-14 7,-10 Q13,-5 12,5" fill={C.hair} />
          <ellipse cx="0" cy="-2" rx="12" ry="7" fill={C.hair} />
          {/* Happy eyes */}
          <path d="M-6,7 Q-3.5,4 -1,7" stroke="#302B2B" strokeWidth="1.2" fill="none" strokeLinecap="round" />
          <path d="M2,7 Q4.5,4 7,7" stroke="#302B2B" strokeWidth="1.2" fill="none" strokeLinecap="round" />
          {/* Smile */}
          <path d="M-3,18 Q0,22 4,18" stroke="#B86F50" strokeWidth="1.3" fill="none" strokeLinecap="round" />
          <ellipse cx="12" cy="10" rx="2.5" ry="3.5" fill={C.skin} />
        </g>
      </g>

      {/* ── 6. CENTER COUPLE: PRANAV & SANDRA (DETAILED) ─────────────────── */}
      {/* Pranav (Groom) - Casual chic slate-blue shirt, dark jeans */}
      <g transform="translate(225, 230) scale(1.2)">
        <MaleBodyCasual x={0} y={0} shirtColor="#83A6C4" />
        <MaleHead x={0} y={-28} variant="adult" />

        {/* Drink tumbler in Pranav's hand */}
        <g transform="translate(-20, 15)">
          <rect x="-3" y="-5" width="6" height="9" rx="1" fill="#DDF1FA" opacity="0.85" />
          <rect x="-2.5" y="-2" width="5" height="5.5" fill="#FFA767" opacity="0.8" />
          {/* Citrus wheel garnish */}
          <circle cx="2" cy="-5" r="2.5" fill="#FFD166" />
        </g>
      </g>

      {/* Sandra (Bride) - Chic contemporary mauve / dusty rose kurti & cream churidar */}
      <g transform="translate(275, 230) scale(1.2)">
        <FemaleBodyCasual x={0} y={0} topColor={C.mauve} bottomColor="#EFE5D5" />
        <FemaleHead x={0} y={-28} variant="adult" />

        {/* Drink cup in Sandra's hand & gesturing warmly */}
        <g transform="translate(20, 27)">
          <rect x="-3" y="-6" width="6" height="9" rx="1.5" fill="#DDF1FA" opacity="0.85" />
          <rect x="-2.5" y="-3" width="5" height="5.5" fill="#E68A65" opacity="0.75" />
          <line x1="0" y1="-8" x2="-1" y2="1" stroke={C.gold} strokeWidth="0.8" />
        </g>
      </g>

      {/* ── 7. RIGHT SIDE: FEMALE FRIENDS (2 Figures) ─────────────────────── */}
      {/* Female Friend 3: High ponytail, chic powder-blue kurti, laughing animatedly */}
      <g transform="translate(342, 236) scale(1.15)">
        {/* Linen pants */}
        <path d="M-9,36 L-8,72 L8,72 L9,36 Z" fill="#EAE0D2" />
        <ellipse cx="-6" cy="74" rx="5" ry="2.2" fill="#5E534B" />
        <ellipse cx="6" cy="74" rx="5" ry="2.2" fill="#5E534B" />

        {/* Powder blue modern kurti */}
        <path d="M-11,0 L-13,37 L13,37 L11,0 Z" fill="#88B8CE" />
        <path d="M-4,0 Q0,5 4,0" stroke="#6898AE" strokeWidth="1" fill="none" />

        {/* Left arm gesturing in animated conversation */}
        <path d="M-11,2 L-18,16 L-12,24" stroke="#88B8CE" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <ellipse cx="-11" cy="24" rx="3" ry="3.8" fill={C.skin} />
        <circle cx="-11" cy="22" r="3.5" stroke={C.gold} strokeWidth="0.9" fill="none" />

        {/* Right arm clapping / hand near cheek */}
        <path d="M11,2 L18,14 L14,22" stroke="#88B8CE" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <ellipse cx="14" cy="23" rx="3" ry="3.8" fill={C.skin} />

        {/* Head: High Ponytail & Joyful Face */}
        <g transform="translate(0, -28)">
          {/* High Ponytail sticking out back */}
          <path d="M8,-2 Q20,-6 24,12" stroke={C.hair} strokeWidth="7" fill="none" strokeLinecap="round" />
          <circle cx="8" cy="-2" r="3.5" fill="#E8C96A" />

          {/* Neck & Face */}
          <rect x="-4" y="21" width="8" height="9" rx="1.5" fill={C.skin} />
          <ellipse cx="0" cy="10" rx="11.5" ry="13.5" fill={C.skin} />
          {/* Hair front */}
          <ellipse cx="0" cy="-2" rx="12" ry="7" fill={C.hair} />
          <path d="M-12,4 Q-13,-5 -6,-10 Q0,-13 6,-10 Q12,-5 12,4" fill={C.hair} />

          {/* Laughing eyes & smile */}
          <path d="M-6,7 Q-3.5,4 -1,7" stroke="#302B2B" strokeWidth="1.2" fill="none" strokeLinecap="round" />
          <path d="M2,7 Q4.5,4 7,7" stroke="#302B2B" strokeWidth="1.2" fill="none" strokeLinecap="round" />
          <path d="M-3.5,17 Q0,21 4,17" stroke="#B86F50" strokeWidth="1.3" fill="none" strokeLinecap="round" />
          {/* Cute gold earring */}
          <circle cx="-11.5" cy="11" r="1.6" fill={C.gold} />
          <circle cx="11.5" cy="11" r="1.6" fill={C.gold} />
        </g>
      </g>

      {/* Female Friend 4: Wavy bob, warm pastel peach dress, toasting with glass */}
      <g transform="translate(402, 230) scale(1.2)">
        {/* Ankle pants / skirt */}
        <path d="M-10,36 L-9,73 L9,73 L10,36 Z" fill="#F4E9DB" />
        <ellipse cx="-6" cy="75" rx="5.5" ry="2.4" fill="#6B5950" />
        <ellipse cx="6" cy="75" rx="5.5" ry="2.4" fill="#6B5950" />

        {/* Pastel peach long tunic / sundress */}
        <path d="M-12,0 L-14,38 L14,38 L12,0 Z" fill="#E68A65" />
        <path d="M-5,0 Q0,6 5,0" stroke="#C96843" strokeWidth="1" fill="none" />
        <line x1="-14" y1="36" x2="14" y2="36" stroke={C.goldLight} strokeWidth="1.2" />

        {/* Left arm raised in celebratory toast */}
        <path d="M-12,2 L-21,12 L-17,2" stroke="#E68A65" strokeWidth="8.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <ellipse cx="-17" cy="1" rx="3.5" ry="4" fill={C.skin} />
        {/* Drink Glass */}
        <rect x="-21" y="-10" width="7" height="11" rx="1.5" fill="#DDF1FA" opacity="0.85" />
        <rect x="-20.5" y="-6" width="6" height="6.5" fill="#C59FB5" opacity="0.8" />
        <line x1="-18" y1="-13" x2="-17" y2="-2" stroke="#4A7C59" strokeWidth="0.8" />

        {/* Right arm casually down */}
        <path d="M12,2 L19,18 L15,28" stroke="#E68A65" strokeWidth="8.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <ellipse cx="15" cy="29" rx="3.5" ry="4" fill={C.skin} />
        <circle cx="15" cy="27" r="3.8" stroke={C.gold} strokeWidth="1" fill="none" />

        {/* Head: Stylish shoulder-length wavy bob */}
        <g transform="translate(0, -28)">
          {/* Bob hair back */}
          <path d="M-12,0 Q-15,15 -13,26" stroke={C.hair} strokeWidth="7" fill="none" strokeLinecap="round" />
          <path d="M12,0 Q15,15 13,26" stroke={C.hair} strokeWidth="7" fill="none" strokeLinecap="round" />

          {/* Neck & Face */}
          <rect x="-4.5" y="21" width="9" height="9" rx="1.5" fill={C.skin} />
          <ellipse cx="0" cy="10" rx="12" ry="14" fill={C.skin} />
          {/* Bob hair front */}
          <ellipse cx="0" cy="-2" rx="12.5" ry="7" fill={C.hair} />
          <path d="M-12,4 Q-14,-5 -6,-10 Q0,-14 6,-10 Q13,-5 12,4" fill={C.hair} />

          {/* Cheerful eyes & smile */}
          <path d="M-6,7 Q-3.5,4 -1,7" stroke="#302B2B" strokeWidth="1.2" fill="none" strokeLinecap="round" />
          <path d="M2,7 Q4.5,4 7,7" stroke="#302B2B" strokeWidth="1.2" fill="none" strokeLinecap="round" />
          <path d="M-3.5,18 Q0,22 4,18" stroke="#B86F50" strokeWidth="1.3" fill="none" strokeLinecap="round" />
          <circle cx="-12" cy="11" r="1.8" fill={C.gold} />
          <circle cx="12" cy="11" r="1.8" fill={C.gold} />
        </g>
      </g>

      {/* ── 8. CELEBRATORY FLOATING CONFETTI (ANIMATED) ───────────────────── */}
      {/* Staggered floating confetti dots & streamers across the gathering */}
      <g className="anim-petal-1">
        <circle cx="75" cy="130" r="3.2" fill={C.gold} />
        <rect x="235" y="105" width="4" height="6" rx="1" fill={C.peach} transform="rotate(25 235 105)" />
        <circle cx="380" cy="120" r="2.8" fill={C.lavender} />
      </g>

      <g className="anim-petal-2">
        <circle cx="140" cy="115" r="3" fill="#6AAE82" />
        <rect x="310" y="95" width="5" height="5" rx="1" fill={C.goldLight} transform="rotate(40 310 95)" />
        <circle cx="430" cy="135" r="3.5" fill={C.peach} />
      </g>

      <g className="anim-petal-3">
        <rect x="180" y="125" width="6" height="4" rx="1" fill={C.powderBlue} transform="rotate(15 180 125)" />
        <circle cx="265" cy="110" r="3.2" fill={C.gold} />
        <circle cx="345" cy="140" r="2.5" fill={C.mauve} />
        <rect x="110" y="145" width="4" height="6" rx="1" fill={C.goldLight} transform="rotate(-20 110 145)" />
      </g>

      <g className="anim-petal-4">
        <circle cx="215" cy="95" r="2.5" fill={C.softWhite} />
        <circle cx="290" cy="130" r="3" fill="#6AAE82" />
        <rect x="365" y="110" width="5" height="5" rx="1" fill={C.peach} transform="rotate(50 365 110)" />
      </g>
    </svg>
  );
}
