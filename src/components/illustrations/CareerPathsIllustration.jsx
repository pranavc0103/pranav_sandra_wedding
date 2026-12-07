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
 * CareerPathsIllustration
 * ─────────────────────────────────────────────────────────────────────────────
 * Milestone 04: Two Careers, Two Different Paths
 *
 * SCENE: Split composition — left half and right half separated by a subtle
 * divider.
 * - LEFT: Male at office desk working on laptop, city office window behind him.
 * - RIGHT: Female at office desk working on laptop, different city skyline backdrop.
 * - Formal office attire (white shirt + navy tie / lavender kurti).
 * - Desks equipped with glowing laptops, coffee mugs with steam, plants, papers.
 * - Central divider with map pin route badge & distance arc.
 * - Typing cursor animation and screen glow pulse.
 * ─────────────────────────────────────────────────────────────────────────────
 */
export function CareerPathsIllustration() {
  return (
    <svg
      viewBox="0 0 500 380"
      width="100%"
      height="100%"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Pranav and Sandra working at their respective office desks in different cities, building careers while staying connected"
    >
      <defs>
        {/* Left Office (Male / City 1) Sky Gradient - Cool daytime dusk */}
        <linearGradient id="city1SkyGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#89AECF" />
          <stop offset="50%" stopColor="#B8CFE5" />
          <stop offset="100%" stopColor="#F2DCD1" />
        </linearGradient>

        {/* Right Office (Female / City 2) Sky Gradient - Warm twilight mauve */}
        <linearGradient id="city2SkyGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#7E688A" />
          <stop offset="45%" stopColor="#B38CA6" />
          <stop offset="85%" stopColor="#EAA493" />
          <stop offset="100%" stopColor="#FCD5B5" />
        </linearGradient>

        {/* Screen glow gradients */}
        <linearGradient id="maleScreenGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#E3F4FC" />
          <stop offset="100%" stopColor="#C4E4F5" />
        </linearGradient>

        <linearGradient id="femaleScreenGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F5EDFA" />
          <stop offset="100%" stopColor="#DDC8ED" />
        </linearGradient>

        {/* Desk wood gradient */}
        <linearGradient id="deskWoodGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#DEC7A7" />
          <stop offset="100%" stopColor="#C2A884" />
        </linearGradient>

        {/* Heart connection gradient */}
        <linearGradient id="connHeartGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FF7675" />
          <stop offset="100%" stopColor="#E84393" />
        </linearGradient>

        {/* Window clips to keep skylines inside glass */}
        <clipPath id="leftWindowClip">
          <rect x="22" y="52" width="206" height="152" rx="8" />
        </clipPath>

        <clipPath id="rightWindowClip">
          <rect x="272" y="52" width="206" height="152" rx="8" />
        </clipPath>
      </defs>

      {/* ── 1. Base Wall & Flooring Backgrounds ─────────────────────────────── */}
      {/* Left Wall (Male office - cool architect grey) */}
      <rect x="0" y="0" width="250" height="280" fill="#EDF2F7" />
      {/* Right Wall (Female office - warm lavender cream) */}
      <rect x="250" y="0" width="250" height="280" fill="#F8F3F7" />

      {/* Office Floor across both halves */}
      <rect x="0" y="280" width="500" height="100" fill="#DCD5C9" />
      {/* Floor baseboard / skirting line */}
      <rect x="0" y="278" width="500" height="3" fill="#BDB3A4" />
      {/* Floor tile perspective lines */}
      <line x1="0" y1="330" x2="500" y2="330" stroke="#CBC3B2" strokeWidth="1" />
      <line x1="70" y1="280" x2="40" y2="380" stroke="#CBC3B2" strokeWidth="0.8" />
      <line x1="180" y1="280" x2="160" y2="380" stroke="#CBC3B2" strokeWidth="0.8" />
      <line x1="320" y1="280" x2="340" y2="380" stroke="#CBC3B2" strokeWidth="0.8" />
      <line x1="430" y1="280" x2="460" y2="380" stroke="#CBC3B2" strokeWidth="0.8" />

      {/* ══════════════════════════════════════════════════════════════════════ */}
      {/* ── LEFT HALF: PRANAV'S OFFICE & CITY SKYLINE 1 ────────────────────── */}
      {/* ══════════════════════════════════════════════════════════════════════ */}

      {/* Modern Window Frame (Left) */}
      <rect
        x="20"
        y="50"
        width="210"
        height="156"
        rx="9"
        fill="#FFFFFF"
        stroke="#CBD5E1"
        strokeWidth="3"
      />

      {/* City Skyline 1 inside Left Window */}
      <g clipPath="url(#leftWindowClip)">
        {/* Sky */}
        <rect x="20" y="50" width="210" height="156" fill="url(#city1SkyGrad)" />

        {/* Distant mountains/hills */}
        <path d="M 20,150 Q 80,135 140,145 Q 190,138 230,148 L 230,205 L 20,205 Z" fill="#99B8D4" opacity="0.6" />

        {/* Skyscraper 1: Sleek IT tower */}
        <rect x="35" y="100" width="34" height="105" fill="#3D4B66" />
        <polygon points="35,100 52,80 69,100" fill="#2E394E" />
        {/* Windows on Tower 1 */}
        <g fill="#FFF9D2" opacity="0.75">
          <rect x="40" y="108" width="5" height="4" rx="0.5" />
          <rect x="49" y="108" width="5" height="4" rx="0.5" />
          <rect x="58" y="108" width="5" height="4" rx="0.5" />
          <rect x="40" y="120" width="5" height="4" rx="0.5" />
          <rect x="49" y="120" width="5" height="4" rx="0.5" />
          <rect x="58" y="120" width="5" height="4" rx="0.5" />
          <rect x="40" y="132" width="5" height="4" rx="0.5" />
          <rect x="58" y="132" width="5" height="4" rx="0.5" />
          <rect x="49" y="144" width="5" height="4" rx="0.5" />
          <rect x="58" y="144" width="5" height="4" rx="0.5" />
        </g>

        {/* Skyscraper 2: Tall central commercial tower */}
        <rect x="76" y="80" width="46" height="125" fill="#2B354A" />
        {/* Spire antenna */}
        <line x1="99" y1="62" x2="99" y2="80" stroke="#2B354A" strokeWidth="2" />
        <circle cx="99" cy="62" r="2" fill="#E74C3C" className="anim-flicker" />
        {/* Grid windows on Tower 2 */}
        <g fill="#DDF1FA" opacity="0.8">
          <rect x="82" y="90" width="6" height="5" />
          <rect x="92" y="90" width="6" height="5" />
          <rect x="102" y="90" width="6" height="5" />
          <rect x="112" y="90" width="6" height="5" />
          <rect x="82" y="104" width="6" height="5" />
          <rect x="102" y="104" width="6" height="5" />
          <rect x="112" y="104" width="6" height="5" />
          <rect x="82" y="118" width="6" height="5" />
          <rect x="92" y="118" width="6" height="5" />
          <rect x="82" y="132" width="6" height="5" />
          <rect x="102" y="132" width="6" height="5" />
          <rect x="112" y="132" width="6" height="5" />
        </g>

        {/* Skyscraper 3: Glass curtain wall block */}
        <rect x="130" y="115" width="42" height="90" fill="#4B5B7D" />
        <g fill="#FFFDF9" opacity="0.6">
          <line x1="138" y1="115" x2="138" y2="205" stroke="#374561" strokeWidth="1" />
          <line x1="148" y1="115" x2="148" y2="205" stroke="#374561" strokeWidth="1" />
          <line x1="158" y1="115" x2="158" y2="205" stroke="#374561" strokeWidth="1" />
          <rect x="133" y="125" width="36" height="2" fill="#88A5D3" />
          <rect x="133" y="140" width="36" height="2" fill="#88A5D3" />
        </g>

        {/* Skyscraper 4: Angled tech campus building */}
        <polygon points="178,135 220,110 220,205 178,205" fill="#36435C" />
        <g fill="#FAD390" opacity="0.7">
          <circle cx="190" cy="145" r="2" />
          <circle cx="205" cy="138" r="2" />
          <circle cx="190" cy="160" r="2" />
          <circle cx="205" cy="155" r="2" />
        </g>

        {/* Window mullion dividers */}
        <line x1="125" y1="50" x2="125" y2="206" stroke="#FFFFFF" strokeWidth="3" />
        <line x1="20" y1="135" x2="230" y2="135" stroke="#FFFFFF" strokeWidth="2.5" />
      </g>

      {/* Office Ergonomic Chair (Left - behind male) */}
      <g id="male-chair">
        {/* Headrest */}
        <rect x="110" y="132" width="30" height="14" rx="6" fill="#2D3436" />
        {/* Chair backrest */}
        <path
          d="M 102,148 Q 125,142 148,148 L 145,230 L 105,230 Z"
          fill="#3B444B"
        />
        <path
          d="M 106,152 Q 125,148 144,152 L 142,225 L 108,225 Z"
          fill="#2D3436"
        />
        {/* Chair base / stem */}
        <rect x="122" y="270" width="6" height="40" fill="#2D3436" />
        <ellipse cx="125" cy="310" rx="22" ry="5" fill="#1E2324" />
      </g>

      {/*
        MALE CHARACTER (Formal IT attire)
        White formal shirt, navy tie, dark trousers.
        Seated posture working at desk.
      */}
      <g id="male-character">
        <MaleBodyOffice x={125} y={185} scale={1.14} />
        {/* Head focused toward screen */}
        <g transform="translate(125, 155) rotate(2) translate(-125, -155)">
          <MaleHead x={125} y={155} scale={1.14} variant="adult" />
        </g>
      </g>

      {/* Male Office Desk (Oak top with modern steel legs) */}
      <g id="male-desk">
        {/* Desk top */}
        <rect x="25" y="240" width="205" height="11" rx="2" fill="url(#deskWoodGrad)" />
        <rect x="25" y="250" width="205" height="4" fill="#A88B68" />
        {/* Metal legs */}
        <rect x="35" y="254" width="7" height="68" rx="1.5" fill="#3D4551" />
        <rect x="215" y="254" width="7" height="68" rx="1.5" fill="#3D4551" />
        {/* Crossbar */}
        <rect x="35" y="295" width="187" height="4" fill="#4B5563" />
      </g>

      {/* Left Desk Accessories: Laptop, Coffee Mug, Plant, Stack of Papers */}
      <g id="male-desk-items">
        {/* 1. Modern Open Laptop */}
        {/* Laptop base */}
        <rect x="100" y="238" width="56" height="5" rx="1.5" fill="#94A3B8" />
        {/* Laptop screen bevel */}
        <rect x="103" y="194" width="50" height="44" rx="2.5" fill="#1E293B" />
        {/* Glowing laptop display (anim-screen) */}
        <rect
          x="105"
          y="196"
          width="46"
          height="40"
          rx="1"
          fill="url(#maleScreenGrad)"
          className="anim-screen"
        />
        {/* Code editor syntax lines on screen */}
        <g opacity="0.85">
          <rect x="108" y="200" width="18" height="2" rx="0.5" fill="#3B82F6" />
          <rect x="128" y="200" width="12" height="2" rx="0.5" fill="#10B981" />
          <rect x="110" y="205" width="26" height="2" rx="0.5" fill="#475569" />
          <rect x="110" y="210" width="20" height="2" rx="0.5" fill="#6366F1" />
          <rect x="112" y="215" width="16" height="2" rx="0.5" fill="#0EA5E9" />
          <rect x="112" y="220" width="24" height="2" rx="0.5" fill="#64748B" />
          {/* Typing blinking cursor */}
          <rect
            x="138"
            y="220"
            width="2.5"
            height="3"
            fill="#2563EB"
            className="anim-cursor"
          />
        </g>

        {/* 2. Coffee Mug with Steam */}
        <g transform="translate(175, 226)">
          {/* Mug body */}
          <rect x="0" y="5" width="13" height="12" rx="2" fill="#414A80" />
          {/* Mug handle */}
          <path d="M 13,8 C 16,8 16,13 13,13" stroke="#414A80" strokeWidth="2" fill="none" />
          {/* Hot coffee surface */}
          <ellipse cx="6.5" cy="5" rx="5.5" ry="2" fill="#3E2723" />
          {/* Rising steam curls */}
          <path
            d="M 4,2 Q 6,-2 5,-6"
            stroke="#BDC3C7"
            strokeWidth="1"
            strokeLinecap="round"
            fill="none"
            className="anim-float"
            opacity="0.6"
          />
          <path
            d="M 9,1 Q 7,-3 8,-7"
            stroke="#BDC3C7"
            strokeWidth="1"
            strokeLinecap="round"
            fill="none"
            className="anim-float"
            opacity="0.5"
          />
        </g>

        {/* 3. Small Desk Succulent Plant */}
        <g transform="translate(55, 224)">
          {/* Ceramic pot */}
          <polygon points="4,20 18,20 16,10 6,10" fill="#F0E6CE" stroke="#D4C4A8" strokeWidth="0.8" />
          {/* Soil */}
          <ellipse cx="11" cy="10" rx="5" ry="1.5" fill="#5D4037" />
          {/* Succulent leaves */}
          <ellipse cx="11" cy="7" rx="3" ry="5" fill="#4A7C59" />
          <ellipse cx="7" cy="8" rx="4" ry="3" fill="#6AAE82" />
          <ellipse cx="15" cy="8" rx="4" ry="3" fill="#6AAE82" />
          <circle cx="11" cy="6" r="2" fill="#88D49E" />
        </g>

        {/* 4. Stack of Papers & Books */}
        <g transform="translate(195, 230)">
          {/* Bottom book (Navy) */}
          <rect x="0" y="10" width="24" height="4" rx="0.5" fill="#414A80" />
          {/* Middle book (Cream) */}
          <rect x="2" y="6" width="22" height="4" rx="0.5" fill="#F5F0E8" />
          {/* Top notebook (Lavender) */}
          <rect x="3" y="2" width="20" height="4" rx="0.5" fill="#B7A5CF" />
          {/* Sleek pen on top */}
          <line x1="5" y1="1" x2="21" y2="1" stroke="#302B2B" strokeWidth="1.2" strokeLinecap="round" />
        </g>
      </g>

      {/* Male City Label Badge */}
      <g transform="translate(42, 345)">
        <rect x="0" y="0" width="85" height="20" rx="10" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1" />
        <circle cx="10" cy="10" r="3.5" fill="#414A80" />
        <text
          x="19"
          y="13.5"
          fontFamily="system-ui, -apple-system, sans-serif"
          fontSize="8.5"
          fontWeight="700"
          letterSpacing="0.8"
          fill="#334155"
        >
          KOCHI
        </text>
      </g>

      {/* ══════════════════════════════════════════════════════════════════════ */}
      {/* ── RIGHT HALF: SANDRA'S OFFICE & CITY SKYLINE 2 ───────────────────── */}
      {/* ══════════════════════════════════════════════════════════════════════ */}

      {/* Modern Window Frame (Right) */}
      <rect
        x="270"
        y="50"
        width="210"
        height="156"
        rx="9"
        fill="#FFFFFF"
        stroke="#E2D4E6"
        strokeWidth="3"
      />

      {/* City Skyline 2 inside Right Window (Different city: warm sunset towers) */}
      <g clipPath="url(#rightWindowClip)">
        {/* Sky */}
        <rect x="270" y="50" width="210" height="156" fill="url(#city2SkyGrad)" />

        {/* Distant skyline layer */}
        <path
          d="M 270,160 L 285,145 L 305,145 L 315,160 L 340,150 L 370,155 L 400,140 L 430,152 L 460,145 L 480,158 L 480,206 L 270,206 Z"
          fill="#947492"
          opacity="0.65"
        />

        {/* Tower 1: Contemporary curved glass tower */}
        <path
          d="M 285,206 L 285,115 Q 295,95 315,100 L 320,206 Z"
          fill="#4A3452"
        />
        <g fill="#FFEAA7" opacity="0.8">
          <rect x="290" y="115" width="5" height="4" rx="0.5" />
          <rect x="300" y="115" width="5" height="4" rx="0.5" />
          <rect x="290" y="128" width="5" height="4" rx="0.5" />
          <rect x="302" y="128" width="5" height="4" rx="0.5" />
          <rect x="290" y="142" width="5" height="4" rx="0.5" />
          <rect x="302" y="142" width="5" height="4" rx="0.5" />
          <rect x="290" y="156" width="5" height="4" rx="0.5" />
        </g>

        {/* Tower 2: Iconic tech hub tower with pyramid crown */}
        <rect x="330" y="85" width="44" height="121" fill="#3B2642" />
        <polygon points="330,85 352,65 374,85" fill="#2C1A32" />
        <line x1="352" y1="52" x2="352" y2="65" stroke="#2C1A32" strokeWidth="2" />
        <circle cx="352" cy="52" r="2" fill="#E67E22" className="anim-flicker" />
        {/* Lit windows */}
        <g fill="#FFFDF0" opacity="0.8">
          <circle cx="340" cy="95" r="2" />
          <circle cx="352" cy="95" r="2" />
          <circle cx="364" cy="95" r="2" />
          <circle cx="340" cy="110" r="2" />
          <circle cx="364" cy="110" r="2" />
          <circle cx="340" cy="125" r="2" />
          <circle cx="352" cy="125" r="2" />
          <circle cx="340" cy="140" r="2" />
          <circle cx="364" cy="140" r="2" />
        </g>

        {/* Tower 3: Stepped IT campus high-rise */}
        <rect x="385" y="110" width="38" height="96" fill="#583C60" />
        <rect x="392" y="98" width="24" height="12" fill="#4B3252" />
        <g fill="#FFD2BA" opacity="0.75">
          <rect x="390" y="118" width="6" height="3" />
          <rect x="400" y="118" width="6" height="3" />
          <rect x="410" y="118" width="6" height="3" />
          <rect x="390" y="132" width="6" height="3" />
          <rect x="410" y="132" width="6" height="3" />
          <rect x="400" y="146" width="6" height="3" />
        </g>

        {/* Tower 4: Modern geometric corporate block */}
        <polygon points="432,130 472,120 472,206 432,206" fill="#3D2944" />
        <g fill="#FFF8DC" opacity="0.7">
          <rect x="440" y="138" width="8" height="4" />
          <rect x="454" y="136" width="8" height="4" />
          <rect x="440" y="152" width="8" height="4" />
          <rect x="454" y="150" width="8" height="4" />
        </g>

        {/* Window mullion dividers */}
        <line x1="375" y1="50" x2="375" y2="206" stroke="#FFFFFF" strokeWidth="3" />
        <line x1="270" y1="135" x2="480" y2="135" stroke="#FFFFFF" strokeWidth="2.5" />
      </g>

      {/* Office Ergonomic Chair (Right - behind female) */}
      <g id="female-chair">
        {/* Headrest */}
        <rect x="360" y="132" width="30" height="14" rx="6" fill="#353B48" />
        {/* Chair backrest */}
        <path
          d="M 352,148 Q 375,142 398,148 L 395,230 L 355,230 Z"
          fill="#404B5A"
        />
        <path
          d="M 356,152 Q 375,148 394,152 L 392,225 L 358,225 Z"
          fill="#353B48"
        />
        {/* Chair base / stem */}
        <rect x="372" y="270" width="6" height="40" fill="#2D3436" />
        <ellipse cx="375" cy="310" rx="22" ry="5" fill="#1E2324" />
      </g>

      {/*
        FEMALE CHARACTER (Formal IT attire)
        Formal lavender kurti, dark trousers.
        Seated posture working at desk.
      */}
      <g id="female-character">
        <FemaleBodyOffice x={375} y={185} scale={1.12} />
        {/* Head focused toward screen */}
        <g transform="translate(375, 155) rotate(-2) translate(-375, -155)">
          <FemaleHead x={375} y={155} scale={1.12} variant="adult" />
        </g>
      </g>

      {/* Female Office Desk (Matching oak top with modern steel legs) */}
      <g id="female-desk">
        {/* Desk top */}
        <rect x="270" y="240" width="205" height="11" rx="2" fill="url(#deskWoodGrad)" />
        <rect x="270" y="250" width="205" height="4" fill="#A88B68" />
        {/* Metal legs */}
        <rect x="280" y="254" width="7" height="68" rx="1.5" fill="#3D4551" />
        <rect x="460" y="254" width="7" height="68" rx="1.5" fill="#3D4551" />
        {/* Crossbar */}
        <rect x="280" y="295" width="187" height="4" fill="#4B5563" />
      </g>

      {/* Right Desk Accessories: Laptop, Coffee Mug, Plant, Stack of Papers */}
      <g id="female-desk-items">
        {/* 1. Modern Open Laptop */}
        {/* Laptop base */}
        <rect x="350" y="238" width="56" height="5" rx="1.5" fill="#94A3B8" />
        {/* Laptop screen bevel */}
        <rect x="353" y="194" width="50" height="44" rx="2.5" fill="#1E293B" />
        {/* Glowing laptop display (anim-screen) */}
        <rect
          x="355"
          y="196"
          width="46"
          height="40"
          rx="1"
          fill="url(#femaleScreenGrad)"
          className="anim-screen"
        />
        {/* UI wireframe & analytics bars on screen */}
        <g opacity="0.85">
          <rect x="358" y="200" width="16" height="2" rx="0.5" fill="#8B5CF6" />
          <rect x="376" y="200" width="18" height="2" rx="0.5" fill="#EC4899" />
          <rect x="360" y="206" width="36" height="7" rx="1" fill="#FFFFFF" opacity="0.7" />
          {/* Mini chart bars */}
          <rect x="362" y="218" width="3" height="6" fill="#A77F9B" />
          <rect x="367" y="215" width="3" height="9" fill="#8B5CF6" />
          <rect x="372" y="217" width="3" height="7" fill="#EC4899" />
          <rect x="377" y="214" width="3" height="10" fill="#6366F1" />
          {/* Typing blinking cursor */}
          <rect
            x="386"
            y="218"
            width="2.5"
            height="3"
            fill="#8B5CF6"
            className="anim-cursor"
          />
        </g>

        {/* 2. Coffee Mug with Steam (Warm peach mug) */}
        <g transform="translate(315, 226)">
          {/* Mug body */}
          <rect x="0" y="5" width="13" height="12" rx="2" fill="#E68A65" />
          {/* Mug handle */}
          <path d="M 0,8 C -3,8 -3,13 0,13" stroke="#E68A65" strokeWidth="2" fill="none" />
          {/* Hot coffee surface */}
          <ellipse cx="6.5" cy="5" rx="5.5" ry="2" fill="#3E2723" />
          {/* Rising steam curls */}
          <path
            d="M 4,2 Q 6,-2 5,-6"
            stroke="#BDC3C7"
            strokeWidth="1"
            strokeLinecap="round"
            fill="none"
            className="anim-float"
            opacity="0.6"
          />
          <path
            d="M 9,1 Q 7,-3 8,-7"
            stroke="#BDC3C7"
            strokeWidth="1"
            strokeLinecap="round"
            fill="none"
            className="anim-float"
            opacity="0.5"
          />
        </g>

        {/* 3. Small Desk Potted Plant */}
        <g transform="translate(435, 223)">
          {/* Terracotta pot */}
          <polygon points="4,21 18,21 16,11 6,11" fill="#E07A5F" stroke="#C86A51" strokeWidth="0.8" />
          {/* Soil */}
          <ellipse cx="11" cy="11" rx="5" ry="1.5" fill="#4E342E" />
          {/* Delicate potted leaves */}
          <path d="M 11,11 Q 6,6 5,1" stroke="#4A7C59" strokeWidth="2.2" strokeLinecap="round" fill="none" />
          <path d="M 11,11 Q 15,5 17,0" stroke="#4A7C59" strokeWidth="2.2" strokeLinecap="round" fill="none" />
          <circle cx="5" cy="1" r="2.5" fill="#6AAE82" />
          <circle cx="17" cy="0" r="2.5" fill="#6AAE82" />
          <circle cx="11" cy="4" r="2" fill="#88D49E" />
        </g>

        {/* 4. Stack of Documents & Color Sticky Tabs */}
        <g transform="translate(278, 230)">
          {/* Bottom folder (Peach) */}
          <rect x="0" y="10" width="24" height="4" rx="0.5" fill="#FAD390" />
          {/* Middle folder (Soft Lavender) */}
          <rect x="1" y="6" width="23" height="4" rx="0.5" fill="#B7A5CF" />
          {/* Top notebook (Cream) */}
          <rect x="2" y="2" width="21" height="4" rx="0.5" fill="#FFFDF9" />
          {/* Sticky notes tabs sticking out */}
          <rect x="18" y="3" width="4" height="2" fill="#E74C3C" />
          <rect x="12" y="3" width="4" height="2" fill="#F1C40F" />
        </g>
      </g>

      {/* Female City Label Badge */}
      <g transform="translate(355, 345)">
        <rect x="0" y="0" width="105" height="20" rx="10" fill="#FFFFFF" stroke="#E2D4E6" strokeWidth="1" />
        <circle cx="10" cy="10" r="3.5" fill="#8B5CF6" />
        <text
          x="19"
          y="13.5"
          fontFamily="system-ui, -apple-system, sans-serif"
          fontSize="8.5"
          fontWeight="700"
          letterSpacing="0.8"
          fill="#334155"
        >
          BENGALURU
        </text>
      </g>

      {/* ══════════════════════════════════════════════════════════════════════ */}
      {/* ── CENTER DIVIDER & CONNECTION ────────────────────────────────────── */}
      {/* ══════════════════════════════════════════════════════════════════════ */}

      {/* Elegant Vertical Divider Line */}
      <line
        x1="250"
        y1="50"
        x2="250"
        y2="365"
        stroke="#C09B3A"
        strokeWidth="1.5"
        strokeDasharray="4 4"
        opacity="0.65"
      />

      {/* Connecting Distance Arc between Laptops */}
      <path
        d="M 156,215 Q 250,165 350,215"
        stroke="#C09B3A"
        strokeWidth="1.2"
        strokeDasharray="3 3"
        fill="none"
        opacity="0.6"
      />

      {/* Subtle glowing heart floating at center crossover */}
      <g
        className="anim-float"
        style={{ transformOrigin: '250px 188px' }}
      >
        <g
          className="anim-pulse"
          style={{ transformOrigin: '250px 188px' }}
        >
          <circle cx="250" cy="188" r="9" fill="#FFFDF9" stroke="#E6C875" strokeWidth="1" />
          <path
            d="M 250,192 
               C 250,192 245,188 244,185 
               C 243,182.5 245.5,181 247.5,181.8 
               C 248.8,182.3 250,183.5 250,183.5 
               C 250,183.5 251.2,182.3 252.5,181.8 
               C 254.5,181 257,182.5 256,185 
               C 255,188 250,192 250,192 Z"
            fill="url(#connHeartGrad)"
          />
        </g>
      </g>

      {/* Top Center Route Badge: Map Pins & Distance Arc */}
      <g id="center-route-badge" transform="translate(165, 12)">
        {/* Badge container */}
        <rect
          x="0"
          y="0"
          width="170"
          height="28"
          rx="14"
          fill="#FFFDF9"
          stroke="#C09B3A"
          strokeWidth="1.2"
          filter="drop-shadow(0px 2px 4px rgba(0,0,0,0.06))"
        />

        {/* Left Map Pin (Kochi) */}
        <g transform="translate(20, 14)">
          <path
            d="M 0,-6 C -3.5,-6 -5,-3.5 -5,0 C -5,3 0,7 0,7 C 0,7 5,3 5,0 C 5,-3.5 3.5,-6 0,-6 Z"
            fill="#414A80"
          />
          <circle cx="0" cy="-1.5" r="1.5" fill="#FFFDF9" />
        </g>

        {/* Flight / Distance dotted arc connecting the two locations */}
        <path
          d="M 28,14 Q 85,2 142,14"
          stroke="#C09B3A"
          strokeWidth="1.2"
          strokeDasharray="2.5 2"
          fill="none"
        />

        {/* Mini heart on route arc */}
        <circle cx="85" cy="8" r="4.5" fill="#FFFDF9" stroke="#E68A65" strokeWidth="0.8" />
        <path
          d="M 85,10 C 85,10 82,8.2 82,7 C 82,6 83,5.5 84,5.8 C 84.5,6 85,6.5 85,6.5 C 85,6.5 85.5,6 86,5.8 C 87,5.5 88,6 88,7 C 88,8.2 85,10 85,10 Z"
          fill="#E68A65"
          className="anim-pulse"
        />

        {/* Right Map Pin (Bengaluru) */}
        <g transform="translate(150, 14)">
          <path
            d="M 0,-6 C -3.5,-6 -5,-3.5 -5,0 C -5,3 0,7 0,7 C 0,7 5,3 5,0 C 5,-3.5 3.5,-6 0,-6 Z"
            fill="#8B5CF6"
          />
          <circle cx="0" cy="-1.5" r="1.5" fill="#FFFDF9" />
        </g>

        {/* Distance tagline text */}
        <text
          x="85"
          y="23"
          textAnchor="middle"
          fontFamily="system-ui, -apple-system, sans-serif"
          fontSize="7"
          fontWeight="600"
          letterSpacing="0.6"
          fill="#8A7663"
        >
          TWO CITIES • ONE CONNECTION
        </text>
      </g>
    </svg>
  );
}

export default CareerPathsIllustration;
