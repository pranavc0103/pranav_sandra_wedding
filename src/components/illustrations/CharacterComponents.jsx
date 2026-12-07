/**
 * CharacterComponents.jsx
 * ─────────────────────────────────────────────────────────────────────────────
 * Reusable SVG character components for the wedding timeline illustrations.
 * Both characters maintain consistent visual identity across all 9 scenes.
 *
 * MALE: Fair Indian skin, short dark wavy hair, friendly features
 * FEMALE: Fair Indian skin, long dark hair, soft friendly features
 * ─────────────────────────────────────────────────────────────────────────────
 */

// ── Shared Color Palette ──────────────────────────────────────────────────────
export const C = {
  skin:       '#F4C79A',   // Fair Indian skin tone
  skinDark:   '#E8A87C',   // Deeper shadow on skin
  hair:       '#1A0A00',   // Very dark hair
  hairHighlight: '#3D1A0A',
  maroon:     '#6B1A1A',   // School uniform
  schoolWhite:'#F5F0E8',   // School shirt
  gold:       '#C09B3A',   // Jewellery / accessories
  goldLight:  '#E8C96A',
  navy:       '#414A80',   // Deep navy accent
  mauve:      '#A77F9B',   // Dusty mauve
  lavender:   '#B7A5CF',   // Soft lavender
  peach:      '#E68A65',   // Warm peach
  cream:      '#F0E6CE',   // Cream beige
  powderBlue: '#DDF1FA',   // Powder blue
  softWhite:  '#FFFDF9',
  charcoal:   '#302B2B',
  red:        '#C0392B',
  sareeRed:   '#B22222',
  munduWhite: '#F8F4EC',
  munduGold:  '#D4A843',
  jasmine:    '#FFF8DC',
  leaf:       '#4A7C59',
  leafLight:  '#6AAE82',
};

// ── Eye component (reusable, animated blink) ───────────────────────────────────
export function Eye({ cx, cy, size = 2.5, color = '#302B2B' }) {
  return (
    <g>
      {/* Eye white */}
      <ellipse cx={cx} cy={cy} rx={size + 0.5} ry={size * 0.65} fill="#FFFDF9" />
      {/* Iris */}
      <circle cx={cx} cy={cy} r={size * 0.75} fill={color} className="anim-blink" style={{ transformOrigin: `${cx}px ${cy}px` }} />
      {/* Highlight */}
      <circle cx={cx - size * 0.25} cy={cy - size * 0.25} r={size * 0.25} fill="white" opacity="0.8" />
    </g>
  );
}

// ── Male Head ─────────────────────────────────────────────────────────────────
// variant: 'young' | 'adult' (slight stubble)
export function MaleHead({ x = 0, y = 0, scale = 1, variant = 'adult' }) {
  const s = scale;
  return (
    <g transform={`translate(${x}, ${y}) scale(${s})`}>
      {/* Neck */}
      <rect x="-5" y="22" width="10" height="10" rx="2" fill={C.skin} />
      {/* Face */}
      <ellipse cx="0" cy="10" rx="14" ry="16" fill={C.skin} />
      {/* Hair — short wavy dark */}
      <ellipse cx="0" cy="-4" rx="14" ry="10" fill={C.hair} className="anim-hair" style={{ transformOrigin: '0px 0px' }} />
      <path d="M-14,-2 Q-16,-8 -10,-12 Q0,-18 10,-12 Q16,-8 14,-2" fill={C.hair} />
      {/* Hair highlight */}
      <path d="M-6,-10 Q0,-16 6,-10" stroke={C.hairHighlight} strokeWidth="1.5" fill="none" opacity="0.4" />
      {/* Ear */}
      <ellipse cx="-14" cy="10" rx="3" ry="4.5" fill={C.skin} />
      <ellipse cx="14" cy="10" rx="3" ry="4.5" fill={C.skin} />
      {/* Eyes */}
      <Eye cx={-5} cy={8} size={2.5} />
      <Eye cx={5} cy={8} size={2.5} />
      {/* Eyebrows */}
      <path d="M-8,3 Q-5,1 -2,3" stroke={C.hair} strokeWidth="1.3" fill="none" strokeLinecap="round" />
      <path d="M2,3 Q5,1 8,3" stroke={C.hair} strokeWidth="1.3" fill="none" strokeLinecap="round" />
      {/* Nose */}
      <path d="M0,12 Q-2,15 -1,16 Q0,17 1,16 Q2,15 0,12" fill={C.skinDark} opacity="0.5" />
      {/* Smile */}
      <path d="M-4,20 Q0,24 4,20" stroke={C.skinDark} strokeWidth="1.4" fill="none" strokeLinecap="round" />
      {/* Stubble for adult */}
      {variant === 'adult' && (
        <ellipse cx="0" cy="20" rx="8" ry="3.5" fill={C.hair} opacity="0.1" />
      )}
      {/* Shadow under jaw */}
      <ellipse cx="0" cy="24" rx="8" ry="2" fill={C.skinDark} opacity="0.15" />
    </g>
  );
}

// ── Female Head ───────────────────────────────────────────────────────────────
// variant: 'young' | 'adult' | 'bridal'
export function FemaleHead({ x = 0, y = 0, scale = 1, variant = 'adult' }) {
  const s = scale;
  return (
    <g transform={`translate(${x}, ${y}) scale(${s})`}>
      {/* Neck */}
      <rect x="-5" y="22" width="10" height="10" rx="2" fill={C.skin} />
      {/* Face */}
      <ellipse cx="0" cy="10" rx="13" ry="16" fill={C.skin} />
      {/* Long hair — back layer */}
      <path d="M-13,0 Q-18,20 -16,45" stroke={C.hair} strokeWidth="12" fill="none" strokeLinecap="round" opacity="0.9" className="anim-hair" style={{ transformOrigin: '0px 0px' }} />
      <path d="M13,0 Q18,20 16,45" stroke={C.hair} strokeWidth="10" fill="none" strokeLinecap="round" opacity="0.8" />
      {/* Hair top */}
      <ellipse cx="0" cy="-4" rx="13.5" ry="9" fill={C.hair} />
      <path d="M-13.5,-2 Q-14,-8 -8,-12 Q0,-18 8,-12 Q14,-8 13.5,-2" fill={C.hair} />
      {/* Hair highlight */}
      <path d="M-5,-12 Q0,-17 5,-12" stroke={C.hairHighlight} strokeWidth="1.5" fill="none" opacity="0.35" />
      {/* Ear */}
      <ellipse cx="-13" cy="10" rx="3" ry="4" fill={C.skin} />
      <ellipse cx="13" cy="10" rx="3" ry="4" fill={C.skin} />
      {/* Earring (always present) */}
      <circle cx="13" cy="13" r="1.5" fill={C.gold} />
      <circle cx="-13" cy="13" r="1.5" fill={C.gold} />
      {/* Bridal tikka */}
      {variant === 'bridal' && (
        <>
          <path d="M0,-3 Q0,-10 0,-10" stroke={C.gold} strokeWidth="1" fill="none" />
          <circle cx="0" cy="-11" r="2" fill={C.gold} />
          <circle cx="0" cy="-11" r="1" fill={C.goldLight} />
        </>
      )}
      {/* Eyes */}
      <Eye cx={-4.5} cy={8} size={2.3} />
      <Eye cx={4.5} cy={8} size={2.3} />
      {/* Eyelashes */}
      <path d="M-7,5.5 L-6.5,4" stroke={C.hair} strokeWidth="0.8" strokeLinecap="round" />
      <path d="M-5,5 L-5,3.8" stroke={C.hair} strokeWidth="0.8" strokeLinecap="round" />
      <path d="M7,5.5 L6.5,4" stroke={C.hair} strokeWidth="0.8" strokeLinecap="round" />
      <path d="M5,5 L5,3.8" stroke={C.hair} strokeWidth="0.8" strokeLinecap="round" />
      {/* Eyebrows */}
      <path d="M-7,3 Q-4.5,1 -2,3" stroke={C.hair} strokeWidth="1.2" fill="none" strokeLinecap="round" />
      <path d="M2,3 Q4.5,1 7,3" stroke={C.hair} strokeWidth="1.2" fill="none" strokeLinecap="round" />
      {/* Nose — delicate */}
      <path d="M0,12 Q-1.5,15 -0.5,16 Q0,16.5 0.5,16 Q1.5,15 0,12" fill={C.skinDark} opacity="0.4" />
      {/* Smile */}
      <path d="M-3.5,20 Q0,24 3.5,20" stroke={C.skinDark} strokeWidth="1.3" fill="none" strokeLinecap="round" />
      {/* Bindi */}
      <circle cx="0" cy="1" r="1.5" fill="#C0392B" opacity="0.85" />
    </g>
  );
}

// ── Male Body — School uniform ────────────────────────────────────────────────
export function MaleBodySchool({ x = 0, y = 0, scale = 1 }) {
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      {/* White shirt */}
      <path d="M-12,0 L-14,40 L14,40 L12,0 Z" fill={C.schoolWhite} />
      {/* Maroon collar */}
      <path d="M-5,0 L0,8 L5,0 Z" fill={C.maroon} />
      {/* Shirt buttons */}
      <circle cx="0" cy="12" r="1.2" fill={C.maroon} opacity="0.5" />
      <circle cx="0" cy="22" r="1.2" fill={C.maroon} opacity="0.5" />
      {/* Maroon trousers */}
      <rect x="-13" y="38" width="26" height="30" rx="2" fill={C.maroon} />
      {/* Belt */}
      <rect x="-13" y="37" width="26" height="4" rx="1" fill="#2C1010" />
      {/* Trouser division */}
      <line x1="0" y1="40" x2="0" y2="68" stroke="#500" strokeWidth="1" opacity="0.4" />
      {/* Shoes */}
      <ellipse cx="-7" cy="70" rx="7" ry="3" fill="#1A0A00" />
      <ellipse cx="7" cy="70" rx="7" ry="3" fill="#1A0A00" />
      {/* Arms */}
      <path d="M-12,0 L-20,32" stroke={C.schoolWhite} strokeWidth="10" strokeLinecap="round" fill="none" />
      <path d="M12,0 L20,32" stroke={C.schoolWhite} strokeWidth="10" strokeLinecap="round" fill="none" />
      {/* Hands */}
      <ellipse cx="-20" cy="33" rx="4" ry="5" fill={C.skin} />
      <ellipse cx="20" cy="33" rx="4" ry="5" fill={C.skin} />
      {/* School bag strap hint */}
      <path d="M-12,2 Q-18,20 -16,38" stroke={C.maroon} strokeWidth="2" fill="none" opacity="0.6" strokeLinecap="round" />
    </g>
  );
}

// ── Female Body — School uniform ───────────────────────────────────────────────
export function FemaleBodySchool({ x = 0, y = 0, scale = 1 }) {
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      {/* White shirt */}
      <path d="M-12,0 L-13,22 L13,22 L12,0 Z" fill={C.schoolWhite} />
      {/* Maroon collar */}
      <path d="M-4,0 L0,7 L4,0 Z" fill={C.maroon} />
      {/* Maroon skirt / pinafore */}
      <path d="M-13,20 L-16,60 L16,60 L13,20 Z" fill={C.maroon} />
      {/* Skirt pleat detail */}
      <line x1="0" y1="22" x2="0" y2="58" stroke="#500" strokeWidth="0.8" opacity="0.4" />
      <line x1="-6" y1="22" x2="-8" y2="58" stroke="#500" strokeWidth="0.6" opacity="0.3" />
      <line x1="6" y1="22" x2="8" y2="58" stroke="#500" strokeWidth="0.6" opacity="0.3" />
      {/* White socks */}
      <rect x="-8" y="60" width="7" height="10" rx="2" fill={C.schoolWhite} />
      <rect x="1" y="60" width="7" height="10" rx="2" fill={C.schoolWhite} />
      {/* Shoes */}
      <ellipse cx="-5" cy="72" rx="6" ry="2.5" fill="#1A0A00" />
      <ellipse cx="5" cy="72" rx="6" ry="2.5" fill="#1A0A00" />
      {/* Arms */}
      <path d="M-12,0 L-18,28" stroke={C.schoolWhite} strokeWidth="9" strokeLinecap="round" fill="none" />
      <path d="M12,0 L18,28" stroke={C.schoolWhite} strokeWidth="9" strokeLinecap="round" fill="none" />
      {/* Hands */}
      <ellipse cx="-18" cy="29" rx="3.5" ry="4.5" fill={C.skin} />
      <ellipse cx="18" cy="29" rx="3.5" ry="4.5" fill={C.skin} />
      {/* School bag */}
      <rect x="10" y="4" width="12" height="18" rx="3" fill={C.maroon} />
      <rect x="11" y="2" width="10" height="4" rx="2" fill="#500" />
    </g>
  );
}

// ── Male Body — Casual ────────────────────────────────────────────────────────
export function MaleBodyCasual({ x = 0, y = 0, scale = 1, shirtColor = '#DDF1FA', isSeated = false }) {
  if (isSeated) {
    return (
      <g transform={`translate(${x}, ${y}) scale(${scale})`}>
        {/* T-shirt */}
        <path d="M-13,0 L-15,36 L15,36 L13,0 Z" fill={shirtColor} />
        {/* T-shirt sleeve edge */}
        <path d="M-13,0 L-19,16" stroke={shirtColor} strokeWidth="10" strokeLinecap="round" fill="none" />
        <path d="M13,0 L19,16" stroke={shirtColor} strokeWidth="10" strokeLinecap="round" fill="none" />
        {/* Jeans seated - thighs on bench */}
        <path d="M-14,35 L-16,49 L16,49 L14,35 Z" fill={C.navy} />
        {/* Lap / knees */}
        <rect x="-14" y="45" width="28" height="10" rx="4" fill={C.navy} />
        {/* Lower legs dropping down from bench */}
        <rect x="-13" y="52" width="10" height="20" rx="3" fill="#313966" />
        <rect x="3" y="52" width="10" height="20" rx="3" fill={C.navy} />
        {/* Shoes on ground */}
        <ellipse cx="-8" cy="73" rx="7" ry="3.5" fill={C.charcoal} />
        <ellipse cx="8" cy="73" rx="7" ry="3.5" fill={C.charcoal} />
        {/* Arms resting naturally on lap / knees */}
        <path d="M-19,16 Q-22,34 -11,41" stroke={C.skin} strokeWidth="5.5" strokeLinecap="round" fill="none" />
        <path d="M19,16 Q21,33 11,40" stroke={C.skin} strokeWidth="5.5" strokeLinecap="round" fill="none" />
        {/* Hands */}
        <ellipse cx="-11" cy="42" rx="4" ry="4" fill={C.skin} />
        <ellipse cx="11" cy="41" rx="4" ry="4" fill={C.skin} />
      </g>
    );
  }

  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      {/* T-shirt */}
      <path d="M-13,0 L-15,38 L15,38 L13,0 Z" fill={shirtColor} />
      {/* T-shirt sleeve edge */}
      <path d="M-13,0 L-20,16" stroke={shirtColor} strokeWidth="11" strokeLinecap="round" fill="none" />
      <path d="M13,0 L20,16" stroke={shirtColor} strokeWidth="11" strokeLinecap="round" fill="none" />
      {/* Jeans */}
      <rect x="-13" y="37" width="26" height="32" rx="2" fill={C.navy} />
      <line x1="0" y1="38" x2="0" y2="68" stroke="#2A3060" strokeWidth="1" opacity="0.6" />
      {/* Shoes */}
      <ellipse cx="-7" cy="71" rx="7" ry="3" fill={C.charcoal} />
      <ellipse cx="7" cy="71" rx="7" ry="3" fill={C.charcoal} />
      {/* Hands */}
      <ellipse cx="-20" cy="17" rx="4" ry="5" fill={C.skin} />
      <ellipse cx="20" cy="17" rx="4" ry="5" fill={C.skin} />
    </g>
  );
}

// ── Female Body — Casual (churidar / salwar) ───────────────────────────────────
export function FemaleBodyCasual({ x = 0, y = 0, scale = 1, topColor = '#B7A5CF', bottomColor = '#E8D8C0', isSeated = false }) {
  if (isSeated) {
    return (
      <g transform={`translate(${x}, ${y}) scale(${scale})`}>
        {/* Kurta / top */}
        <path d="M-12,0 L-14,35 L14,35 L12,0 Z" fill={topColor} />
        {/* Dupatta / stole hint */}
        <path d="M-10,2 Q0,8 10,2" stroke={C.goldLight} strokeWidth="1.5" fill="none" opacity="0.6" />
        {/* Churidar thighs / lap seated */}
        <path d="M-12,33 L-14,48 L14,48 L12,33 Z" fill={bottomColor} />
        {/* Lower legs seated, slightly together */}
        <rect x="-10" y="48" width="9" height="22" rx="3" fill={bottomColor} />
        <rect x="1" y="48" width="9" height="22" rx="3" fill="#D9C7AC" />
        {/* Churidar gathers */}
        <path d="M-9,63 Q-6,67 -4,67" stroke="#C4A882" strokeWidth="1" fill="none" opacity="0.6" />
        <path d="M2,63 Q5,67 7,67" stroke="#C4A882" strokeWidth="1" fill="none" opacity="0.6" />
        {/* Flats / shoes */}
        <ellipse cx="-5.5" cy="72" rx="5.5" ry="2.5" fill={C.charcoal} opacity="0.75" />
        <ellipse cx="5.5" cy="72" rx="5.5" ry="2.5" fill={C.charcoal} opacity="0.75" />
        {/* Arms gesturing / resting */}
        <path d="M-12,0 L-18,22" stroke={topColor} strokeWidth="9" strokeLinecap="round" fill="none" />
        <path d="M12,0 L18,20" stroke={topColor} strokeWidth="9" strokeLinecap="round" fill="none" />
        <path d="M-18,22 Q-18,34 -8,38" stroke={C.skin} strokeWidth="5" strokeLinecap="round" fill="none" />
        <path d="M18,20 Q16,32 8,36" stroke={C.skin} strokeWidth="5" strokeLinecap="round" fill="none" />
        {/* Hands */}
        <ellipse cx="-8" cy="38" rx="3.5" ry="4" fill={C.skin} />
        <ellipse cx="8" cy="36" rx="3.5" ry="4" fill={C.skin} />
        {/* Bangles */}
        <circle cx="-16" cy="25" r="3.5" stroke={C.gold} strokeWidth="1.2" fill="none" />
        <circle cx="16" cy="23" r="3.5" stroke={C.gold} strokeWidth="1.2" fill="none" />
      </g>
    );
  }

  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      {/* Kurta / top */}
      <path d="M-12,0 L-14,36 L14,36 L12,0 Z" fill={topColor} />
      {/* Kurta side slits */}
      <path d="M-14,30 L-14,38" stroke={topColor} strokeWidth="2" />
      <path d="M14,30 L14,38" stroke={topColor} strokeWidth="2" />
      {/* Dupatta / stole hint */}
      <path d="M-10,2 Q0,8 10,2" stroke={C.goldLight} strokeWidth="1.5" fill="none" opacity="0.6" />
      {/* Churidar bottoms */}
      <path d="M-10,36 L-8,72 L8,72 L10,36 Z" fill={bottomColor} />
      {/* Churidar gathered bottom */}
      <path d="M-9,65 Q-7,72 -6,72" stroke="#C4A882" strokeWidth="1" fill="none" opacity="0.5" />
      <path d="M9,65 Q7,72 6,72" stroke="#C4A882" strokeWidth="1" fill="none" opacity="0.5" />
      {/* Feet / flats */}
      <ellipse cx="-7" cy="73" rx="6" ry="2.5" fill={C.charcoal} opacity="0.7" />
      <ellipse cx="7" cy="73" rx="6" ry="2.5" fill={C.charcoal} opacity="0.7" />
      {/* Arms */}
      <path d="M-12,0 L-19,30" stroke={topColor} strokeWidth="10" strokeLinecap="round" fill="none" />
      <path d="M12,0 L19,30" stroke={topColor} strokeWidth="10" strokeLinecap="round" fill="none" />
      {/* Hands */}
      <ellipse cx="-19" cy="31" rx="3.5" ry="4.5" fill={C.skin} />
      <ellipse cx="19" cy="31" rx="3.5" ry="4.5" fill={C.skin} />
      {/* Bangles */}
      <circle cx="19" cy="29" r="4" stroke={C.gold} strokeWidth="1.2" fill="none" />
      <circle cx="-19" cy="29" r="4" stroke={C.gold} strokeWidth="1.2" fill="none" />
    </g>
  );
}

// ── Male Body — Office / Formal ───────────────────────────────────────────────
export function MaleBodyOffice({ x = 0, y = 0, scale = 1 }) {
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      {/* White formal shirt */}
      <path d="M-13,0 L-15,40 L15,40 L13,0 Z" fill={C.softWhite} />
      {/* Shirt collar */}
      <path d="M-5,0 L0,9 L5,0 Z" fill="white" />
      {/* Tie */}
      <path d="M-2,2 L2,2 L3,22 L0,26 L-3,22 Z" fill={C.navy} />
      <path d="M-2,2 L0,6 L2,2" fill={C.lavender} opacity="0.8" />
      {/* Formal trousers */}
      <rect x="-13" y="39" width="26" height="30" rx="2" fill={C.charcoal} />
      <line x1="0" y1="40" x2="0" y2="68" stroke="#222" strokeWidth="1" opacity="0.4" />
      {/* Belt */}
      <rect x="-13" y="38" width="26" height="3.5" rx="1" fill="#1A1A1A" />
      {/* Formal shoes */}
      <ellipse cx="-7" cy="71" rx="7" ry="3" fill="#0A0A0A" />
      <ellipse cx="7" cy="71" rx="7" ry="3" fill="#0A0A0A" />
      {/* Arms / sleeves */}
      <path d="M-13,0 L-20,34" stroke={C.softWhite} strokeWidth="11" strokeLinecap="round" fill="none" />
      <path d="M13,0 L20,34" stroke={C.softWhite} strokeWidth="11" strokeLinecap="round" fill="none" />
      {/* Cuffs */}
      <ellipse cx="-20" cy="35" rx="5.5" ry="3.5" fill="white" />
      <ellipse cx="20" cy="35" rx="5.5" ry="3.5" fill="white" />
      {/* Hands */}
      <ellipse cx="-20" cy="38" rx="4" ry="5" fill={C.skin} />
      <ellipse cx="20" cy="38" rx="4" ry="5" fill={C.skin} />
    </g>
  );
}

// ── Female Body — Office (formal salwar / kurti) ───────────────────────────────
export function FemaleBodyOffice({ x = 0, y = 0, scale = 1 }) {
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      {/* Formal kurti */}
      <path d="M-12,0 L-14,38 L14,38 L12,0 Z" fill={C.lavender} />
      {/* Collar neckline */}
      <path d="M-5,0 Q0,6 5,0" stroke="#9880BE" strokeWidth="1" fill="none" />
      {/* Formal trouser */}
      <path d="M-11,37 L-9,72 L9,72 L11,37 Z" fill={C.charcoal} />
      <line x1="0" y1="38" x2="0" y2="70" stroke="#222" strokeWidth="0.8" opacity="0.4" />
      {/* Shoes */}
      <ellipse cx="-6" cy="73" rx="6" ry="2.5" fill="#0A0A0A" />
      <ellipse cx="6" cy="73" rx="6" ry="2.5" fill="#0A0A0A" />
      {/* Arms */}
      <path d="M-12,0 L-19,32" stroke={C.lavender} strokeWidth="10" strokeLinecap="round" fill="none" />
      <path d="M12,0 L19,32" stroke={C.lavender} strokeWidth="10" strokeLinecap="round" fill="none" />
      {/* Hands */}
      <ellipse cx="-19" cy="33" rx="3.5" ry="4.5" fill={C.skin} />
      <ellipse cx="19" cy="33" rx="3.5" ry="4.5" fill={C.skin} />
      {/* Bangles */}
      <circle cx="19" cy="31" r="4" stroke={C.gold} strokeWidth="1" fill="none" />
    </g>
  );
}

// ── Male Body — Traditional (Kerala mundu) ────────────────────────────────────
export function MaleBodyTraditional({ x = 0, y = 0, scale = 1 }) {
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      {/* White shirt / jubba */}
      <path d="M-13,0 L-15,38 L15,38 L13,0 Z" fill={C.munduWhite} />
      {/* Collar */}
      <ellipse cx="0" cy="2" rx="6" ry="3" fill={C.munduWhite} stroke="#DDD" strokeWidth="0.8" />
      {/* Mundu — white with gold border */}
      <path d="M-15,37 L-16,78 L16,78 L15,37 Z" fill={C.munduWhite} />
      {/* Gold border on mundu */}
      <path d="M-16,74 L-16,78 L16,78 L16,74" fill={C.munduGold} />
      {/* Mundu fold line */}
      <line x1="-15" y1="52" x2="15" y2="52" stroke="#E0D8C8" strokeWidth="0.8" opacity="0.6" />
      {/* Feet */}
      <ellipse cx="-7" cy="80" rx="7" ry="2.5" fill={C.skin} opacity="0.9" />
      <ellipse cx="7" cy="80" rx="7" ry="2.5" fill={C.skin} opacity="0.9" />
      {/* Arms */}
      <path d="M-13,0 L-20,32" stroke={C.munduWhite} strokeWidth="11" strokeLinecap="round" fill="none" />
      <path d="M13,0 L20,32" stroke={C.munduWhite} strokeWidth="11" strokeLinecap="round" fill="none" />
      {/* Hands */}
      <ellipse cx="-20" cy="33" rx="4" ry="5" fill={C.skin} />
      <ellipse cx="20" cy="33" rx="4" ry="5" fill={C.skin} />
    </g>
  );
}

// ── Female Body — Bridal / Festive saree ──────────────────────────────────────
export function FemaleBodyBridal({ x = 0, y = 0, scale = 1, sareeColor = C.sareeRed, borderGold = C.munduGold }) {
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      {/* Blouse / bodice */}
      <path d="M-13,0 L-14,22 L14,22 L13,0 Z" fill={sareeColor} />
      {/* Necklace */}
      <path d="M-8,2 Q0,10 8,2" stroke={C.gold} strokeWidth="2" fill="none" />
      <circle cx="-8" cy="2" r="2" fill={C.gold} />
      <circle cx="0" cy="9" r="2.5" fill={C.gold} />
      <circle cx="8" cy="2" r="2" fill={C.gold} />
      {/* Saree drape */}
      <path d="M-14,20 Q-20,50 -18,80 L18,80 Q16,50 14,20 Z" fill={sareeColor} />
      {/* Gold border saree */}
      <path d="M-18,76 Q0,80 18,76 L18,80 Q0,84 -18,80 Z" fill={borderGold} />
      {/* Pallu drape over shoulder */}
      <path d="M6,2 Q14,20 10,45" stroke={borderGold} strokeWidth="4" fill="none" opacity="0.7" strokeLinecap="round" />
      <path d="M4,4 Q12,22 8,47" stroke={sareeColor} strokeWidth="2" fill="none" opacity="0.5" strokeLinecap="round" />
      {/* Feet — anklets */}
      <ellipse cx="-6" cy="82" rx="6" ry="2.5" fill={C.skin} opacity="0.9" />
      <ellipse cx="6" cy="82" rx="6" ry="2.5" fill={C.skin} opacity="0.9" />
      <path d="M-10,78 Q-6,82 -2,78" stroke={C.gold} strokeWidth="1" fill="none" />
      <path d="M2,78 Q6,82 10,78" stroke={C.gold} strokeWidth="1" fill="none" />
      {/* Arms */}
      <path d="M-13,0 L-20,28" stroke={sareeColor} strokeWidth="10" strokeLinecap="round" fill="none" />
      <path d="M13,0 L20,28" stroke={sareeColor} strokeWidth="10" strokeLinecap="round" fill="none" />
      {/* Bangles — multiple */}
      <circle cx="-20" cy="26" r="4.5" stroke={C.gold} strokeWidth="1.5" fill="none" />
      <circle cx="-20" cy="26" r="3" stroke={sareeColor} strokeWidth="1" fill="none" />
      <circle cx="20" cy="26" r="4.5" stroke={C.gold} strokeWidth="1.5" fill="none" />
      <circle cx="20" cy="26" r="3" stroke={sareeColor} strokeWidth="1" fill="none" />
      {/* Hands */}
      <ellipse cx="-20" cy="30" rx="3.5" ry="4.5" fill={C.skin} />
      <ellipse cx="20" cy="30" rx="3.5" ry="4.5" fill={C.skin} />
    </g>
  );
}

// Alias for festive traditional saree
export const FemaleBodyTraditional = FemaleBodyBridal;

