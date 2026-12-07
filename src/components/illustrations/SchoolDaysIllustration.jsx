import React from 'react';
import { MaleHead, FemaleHead, MaleBodySchool, FemaleBodySchool, C } from './CharacterComponents';

/**
 * SchoolDaysIllustration
 * ─────────────────────────────────────────────────────────────────────────────
 * Prologue illustration for the wedding story timeline:
 * "Before Our Paths Crossed - School Days"
 *
 * Scene: A sunlit Kerala high school corridor with classic arched colonnade windows,
 * warm cream plaster walls, terracotta tiled floor, and a bulletin board.
 * A senior boy and a junior girl walk in opposite directions, absorbed in their
 * own school days, unaware that a decade later they will meet and unite for life.
 * ─────────────────────────────────────────────────────────────────────────────
 */
export default function SchoolDaysIllustration() {
  return (
    <svg
      viewBox="0 0 500 380"
      width="100%"
      height="100%"
      role="img"
      aria-label="School days - two students in the same school who never knew each other"
    >
      <defs>
        {/* Sky outside arched windows */}
        <linearGradient id="schoolSky" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#C9E6F5" />
          <stop offset="100%" stopColor="#EBF6FC" />
        </linearGradient>

        {/* Corridor ceiling gradient */}
        <linearGradient id="schoolCeiling" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#C3DEF2" />
          <stop offset="70%" stopColor="#DDF1FA" />
          <stop offset="100%" stopColor="#EAF5FB" />
        </linearGradient>

        {/* Warm cream plaster wall */}
        <linearGradient id="schoolWall" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#F9F3E8" />
          <stop offset="100%" stopColor="#EFE5D1" />
        </linearGradient>

        {/* Terracotta floor gradient */}
        <linearGradient id="schoolFloor" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#BF7E5A" />
          <stop offset="40%" stopColor="#AF6D49" />
          <stop offset="100%" stopColor="#8F5030" />
        </linearGradient>

        {/* Sunlight shafts pouring through the arched windows */}
        <linearGradient id="sunbeamLeft" x1="0%" y1="0%" x2="40%" y2="100%">
          <stop offset="0%" stopColor="#FFF4D0" stopOpacity="0.45" />
          <stop offset="60%" stopColor="#FFF8E0" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#FFFBF0" stopOpacity="0.0" />
        </linearGradient>

        <linearGradient id="sunbeamCenter" x1="0%" y1="0%" x2="20%" y2="100%">
          <stop offset="0%" stopColor="#FFF4D0" stopOpacity="0.45" />
          <stop offset="60%" stopColor="#FFF8E0" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#FFFBF0" stopOpacity="0.0" />
        </linearGradient>

        <linearGradient id="sunbeamRight" x1="0%" y1="0%" x2="10%" y2="100%">
          <stop offset="0%" stopColor="#FFF4D0" stopOpacity="0.45" />
          <stop offset="60%" stopColor="#FFF8E0" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#FFFBF0" stopOpacity="0.0" />
        </linearGradient>

        {/* Window arch clip paths */}
        <clipPath id="archLeftClip">
          <path d="M 45,95 Q 82.5,45 120,95 L 120,205 L 45,205 Z" />
        </clipPath>
        <clipPath id="archCenterClip">
          <path d="M 212.5,95 Q 250,45 287.5,95 L 287.5,205 L 212.5,205 Z" />
        </clipPath>
        <clipPath id="archRightClip">
          <path d="M 380,95 Q 417.5,45 455,95 L 455,205 L 380,205 Z" />
        </clipPath>
      </defs>

      {/* ── BACKGROUND: Ceiling & Wall ────────────────────────────────────────── */}
      {/* Upper Ceiling */}
      <rect x="0" y="0" width="500" height="58" fill="url(#schoolCeiling)" />
      {/* Ceiling decorative beams */}
      <rect x="0" y="52" width="500" height="4" fill="#C5DCE8" />
      <rect x="0" y="56" width="500" height="3" fill="#FFFDF9" />
      {/* Main Corridor Wall */}
      <rect x="0" y="59" width="500" height="186" fill="url(#schoolWall)" />

      {/* ── ARCHED WINDOWS (Veranda overlooking school garden) ────────────────── */}
      {/* Window 1 (Left) */}
      <g>
        {/* Recessed Wall Arch Shadow */}
        <path d="M 41,96 Q 82.5,41 124,96 L 124,208 L 41,208 Z" fill="#D8C8AF" opacity="0.6" />
        {/* Window Aperture View */}
        <g clipPath="url(#archLeftClip)">
          <rect x="45" y="45" width="75" height="160" fill="url(#schoolSky)" />
          {/* Garden trees outside */}
          <circle cx="50" cy="195" r="30" fill="#75A869" />
          <circle cx="85" cy="188" r="26" fill="#88B87A" />
          <circle cx="118" cy="198" r="28" fill="#679B5C" />
          {/* Subtle sun glow */}
          <circle cx="65" cy="80" r="18" fill="#FFF8DC" opacity="0.65" />
        </g>
        {/* Window Trim & Mullions */}
        <path d="M 45,95 Q 82.5,45 120,95 L 120,205 L 45,205 Z" fill="none" stroke="#FFFDF9" strokeWidth="4.5" />
        <path d="M 45,95 Q 82.5,45 120,95" fill="none" stroke="#E2D4BC" strokeWidth="1.5" />
        {/* Cross bars */}
        <line x1="82.5" y1="52" x2="82.5" y2="205" stroke="#FFFDF9" strokeWidth="2.5" />
        <line x1="45" y1="135" x2="120" y2="135" stroke="#FFFDF9" strokeWidth="2.5" />
        <line x1="45" y1="175" x2="120" y2="175" stroke="#FFFDF9" strokeWidth="2.5" />
        {/* Window sill */}
        <rect x="38" y="205" width="89" height="7" rx="2" fill="#E8DBC5" stroke="#CBBBA1" strokeWidth="1" />
      </g>

      {/* Window 2 (Center) */}
      <g>
        {/* Recessed Wall Arch Shadow */}
        <path d="M 208.5,96 Q 250,41 291.5,96 L 291.5,208 L 208.5,208 Z" fill="#D8C8AF" opacity="0.6" />
        {/* Window Aperture View */}
        <g clipPath="url(#archCenterClip)">
          <rect x="212.5" y="45" width="75" height="160" fill="url(#schoolSky)" />
          {/* Garden foliage */}
          <circle cx="220" cy="198" r="28" fill="#6DA363" />
          <circle cx="250" cy="186" r="32" fill="#88B87A" />
          <circle cx="282" cy="195" r="25" fill="#588B4E" />
          <circle cx="250" cy="75" r="16" fill="#FFF8DC" opacity="0.55" />
        </g>
        {/* Window Trim & Mullions */}
        <path d="M 212.5,95 Q 250,45 287.5,95 L 287.5,205 L 212.5,205 Z" fill="none" stroke="#FFFDF9" strokeWidth="4.5" />
        <path d="M 212.5,95 Q 250,45 287.5,95" fill="none" stroke="#E2D4BC" strokeWidth="1.5" />
        {/* Cross bars */}
        <line x1="250" y1="52" x2="250" y2="205" stroke="#FFFDF9" strokeWidth="2.5" />
        <line x1="212.5" y1="135" x2="287.5" y2="135" stroke="#FFFDF9" strokeWidth="2.5" />
        <line x1="212.5" y1="175" x2="287.5" y2="175" stroke="#FFFDF9" strokeWidth="2.5" />
        {/* Window sill */}
        <rect x="205.5" y="205" width="89" height="7" rx="2" fill="#E8DBC5" stroke="#CBBBA1" strokeWidth="1" />
      </g>

      {/* Window 3 (Right) */}
      <g>
        {/* Recessed Wall Arch Shadow */}
        <path d="M 376,96 Q 417.5,41 459,96 L 459,208 L 376,208 Z" fill="#D8C8AF" opacity="0.6" />
        {/* Window Aperture View */}
        <g clipPath="url(#archRightClip)">
          <rect x="380" y="45" width="75" height="160" fill="url(#schoolSky)" />
          {/* Garden trees outside */}
          <circle cx="390" cy="194" r="28" fill="#75A869" />
          <circle cx="420" cy="188" r="30" fill="#88B87A" />
          <circle cx="450" cy="198" r="26" fill="#679B5C" />
          <circle cx="430" cy="80" r="18" fill="#FFF8DC" opacity="0.65" />
        </g>
        {/* Window Trim & Mullions */}
        <path d="M 380,95 Q 417.5,45 455,95 L 455,205 L 380,205 Z" fill="none" stroke="#FFFDF9" strokeWidth="4.5" />
        <path d="M 380,95 Q 417.5,45 455,95" fill="none" stroke="#E2D4BC" strokeWidth="1.5" />
        {/* Cross bars */}
        <line x1="417.5" y1="52" x2="417.5" y2="205" stroke="#FFFDF9" strokeWidth="2.5" />
        <line x1="380" y1="135" x2="455" y2="135" stroke="#FFFDF9" strokeWidth="2.5" />
        <line x1="380" y1="175" x2="455" y2="175" stroke="#FFFDF9" strokeWidth="2.5" />
        {/* Window sill */}
        <rect x="373" y="205" width="89" height="7" rx="2" fill="#E8DBC5" stroke="#CBBBA1" strokeWidth="1" />
      </g>

      {/* ── ARCHITECTURAL PILASTERS / COLUMNS ─────────────────────────────────── */}
      {/* Decorative wall columns between windows */}
      <rect x="156" y="58" width="18" height="187" fill="#FBF7EE" />
      <rect x="154" y="58" width="2" height="187" fill="#E2D4BD" />
      <rect x="174" y="58" width="2" height="187" fill="#D3C3A8" />

      <rect x="326" y="58" width="18" height="187" fill="#FBF7EE" />
      <rect x="324" y="58" width="2" height="187" fill="#E2D4BD" />
      <rect x="344" y="58" width="2" height="187" fill="#D3C3A8" />

      {/* ── SCHOOL BULLETIN / NOTICE BOARD ───────────────────────────────────── */}
      {/* Located between columns on the wall */}
      <g id="noticeBoard" transform="translate(133, 98)">
        {/* Board drop shadow */}
        <rect x="2" y="3" width="64" height="66" rx="4" fill="rgba(70, 50, 30, 0.15)" />
        {/* Wooden frame */}
        <rect x="0" y="0" width="64" height="66" rx="3" fill="#8C5832" stroke="#6D3D1E" strokeWidth="1.5" />
        {/* Green felt cork surface */}
        <rect x="3.5" y="3.5" width="57" height="59" rx="1.5" fill="#3D6348" />
        {/* Header ribbon "NOTICES" */}
        <rect x="12" y="6" width="40" height="8" rx="2" fill="#FFFDF9" />
        <rect x="18" y="9.5" width="28" height="1.5" fill="#C0392B" />
        {/* Pinned Note 1: Exam timetable / schedule (cream) */}
        <g transform="translate(7, 18) rotate(-2)">
          <rect x="0" y="0" width="23" height="26" fill="#FFFDF0" rx="1" />
          <circle cx="11.5" cy="2" r="1.2" fill="#C0392B" />
          <line x1="3" y1="6" x2="20" y2="6" stroke="#414A80" strokeWidth="1" />
          <line x1="3" y1="10" x2="18" y2="10" stroke="#777" strokeWidth="0.8" />
          <line x1="3" y1="14" x2="19" y2="14" stroke="#777" strokeWidth="0.8" />
          <line x1="3" y1="18" x2="16" y2="18" stroke="#777" strokeWidth="0.8" />
          <line x1="3" y1="22" x2="14" y2="22" stroke="#777" strokeWidth="0.8" />
        </g>
        {/* Pinned Note 2: Sports Day announcement (soft yellow) */}
        <g transform="translate(34, 19) rotate(3)">
          <rect x="0" y="0" width="23" height="24" fill="#FEF5D1" rx="1" />
          <circle cx="11.5" cy="2" r="1.2" fill="#3D7DB3" />
          <circle cx="11.5" cy="9" r="3" fill="#E68A65" />
          <line x1="4" y1="15" x2="19" y2="15" stroke="#555" strokeWidth="0.8" />
          <line x1="4" y1="19" x2="16" y2="19" stroke="#555" strokeWidth="0.8" />
        </g>
        {/* Pinned Note 3: Arts Club circular (pastel pink) */}
        <g transform="translate(18, 43) rotate(1)">
          <rect x="0" y="0" width="28" height="16" fill="#FCE8E8" rx="1" />
          <circle cx="14" cy="2" r="1.2" fill="#C09B3A" />
          <line x1="4" y1="6" x2="24" y2="6" stroke="#6B1A1A" strokeWidth="1" />
          <line x1="4" y1="10" x2="20" y2="10" stroke="#888" strokeWidth="0.7" />
        </g>
      </g>

      {/* ── SCHOOL WALL CLOCK ─────────────────────────────────────────────────── */}
      <g id="wallClock" transform="translate(250, 78)">
        {/* Drop shadow */}
        <circle cx="1" cy="1" r="11" fill="rgba(80, 50, 30, 0.15)" />
        {/* Dark wooden rim */}
        <circle cx="0" cy="0" r="11" fill="#7A4822" />
        {/* Brass inner ring */}
        <circle cx="0" cy="0" r="9.5" fill="#C09B3A" />
        {/* White face */}
        <circle cx="0" cy="0" r="8.5" fill="#FFFDF9" />
        {/* Hour marks */}
        <circle cx="0" cy="-6.5" r="0.6" fill="#302B2B" />
        <circle cx="6.5" cy="0" r="0.6" fill="#302B2B" />
        <circle cx="0" cy="6.5" r="0.6" fill="#302B2B" />
        <circle cx="-6.5" cy="0" r="0.6" fill="#302B2B" />
        {/* Hands: pointing to 8:40 AM (morning school bell) */}
        <line x1="0" y1="0" x2="-4" y2="-2.5" stroke="#302B2B" strokeWidth="1" strokeLinecap="round" />
        <line x1="0" y1="0" x2="-4.5" y2="3.8" stroke="#6B1A1A" strokeWidth="0.8" strokeLinecap="round" />
        <circle cx="0" cy="0" r="0.9" fill="#C0392B" />
      </g>

      {/* ── BASEBOARD / DADO RAIL ────────────────────────────────────────────── */}
      <rect x="0" y="240" width="500" height="5" fill="#CBBBA1" />
      <rect x="0" y="245" width="500" height="9" fill="#8C5832" />
      <line x1="0" y1="245" x2="500" y2="245" stroke="#6D3D1E" strokeWidth="1" />

      {/* ── TERRACOTTA TILED FLOOR WITH PERSPECTIVE ───────────────────────────── */}
      <rect x="0" y="254" width="500" height="126" fill="url(#schoolFloor)" />

      {/* Perspective Grid Lines (tiles converging towards horizon) */}
      <g stroke="#7A3D1E" strokeWidth="1.2" opacity="0.65">
        {/* Vanishing perspective diagonals */}
        <line x1="250" y1="254" x2="-60" y2="380" />
        <line x1="250" y1="254" x2="20" y2="380" />
        <line x1="250" y1="254" x2="100" y2="380" />
        <line x1="250" y1="254" x2="180" y2="380" />
        <line x1="250" y1="254" x2="250" y2="380" />
        <line x1="250" y1="254" x2="320" y2="380" />
        <line x1="250" y1="254" x2="400" y2="380" />
        <line x1="250" y1="254" x2="480" y2="380" />
        <line x1="250" y1="254" x2="560" y2="380" />

        {/* Horizontal tile joint lines (spaced by perspective) */}
        <line x1="0" y1="262" x2="500" y2="262" strokeWidth="0.8" opacity="0.5" />
        <line x1="0" y1="274" x2="500" y2="274" strokeWidth="0.9" opacity="0.55" />
        <line x1="0" y1="290" x2="500" y2="290" strokeWidth="1.1" opacity="0.6" />
        <line x1="0" y1="312" x2="500" y2="312" strokeWidth="1.3" opacity="0.65" />
        <line x1="0" y1="340" x2="500" y2="340" strokeWidth="1.5" opacity="0.7" />
        <line x1="0" y1="375" x2="500" y2="375" strokeWidth="1.8" opacity="0.75" />
      </g>

      {/* ── SUNLIGHT BEAMS STREAMING ACROSS THE TILED FLOOR ───────────────────── */}
      <polygon points="45,205 120,205 180,380 70,380" fill="url(#sunbeamLeft)" />
      <polygon points="212,205 287,205 320,380 230,380" fill="url(#sunbeamCenter)" />
      <polygon points="380,205 455,205 470,380 395,380" fill="url(#sunbeamRight)" />

      {/* Decorative Potted Fern / Palm between column and arch */}
      <g id="pottedPlant" transform="translate(244, 235)">
        {/* Pot shadow */}
        <ellipse cx="6" cy="18" rx="10" ry="2.5" fill="rgba(80, 50, 30, 0.25)" />
        {/* Terracotta pot */}
        <polygon points="0,7 12,7 10,18 2,18" fill="#B35B2B" stroke="#8C3F18" strokeWidth="0.8" />
        <rect x="-1" y="4" width="14" height="3" rx="1" fill="#C96B37" />
        {/* Fern / palm fronds */}
        <path d="M 6,5 Q -8,-10 -14,-4 Q -8,3 5,5" fill="#4A7C59" opacity="0.9" />
        <path d="M 6,5 Q 20,-10 26,-4 Q 20,3 7,5" fill="#5B936C" opacity="0.9" />
        <path d="M 6,4 Q 6,-14 6,-18 Q 7,-14 6,4" stroke="#6AAE82" strokeWidth="2" strokeLinecap="round" />
        <path d="M 6,5 Q -2,-12 -6,-16 Q 1,-11 6,5" fill="#6AAE82" />
        <path d="M 6,5 Q 14,-12 18,-16 Q 11,-11 6,5" fill="#4A7C59" />
      </g>

      {/* ── CHARACTER 1: SENIOR BOY (LEFT SIDE, WALKING LEFT) ─────────────────── */}
      {/*
        He is a senior (taller: scale 0.82), walking to the LEFT away from Sandra.
        His body faces left (scaleX: -1).
        Subtle walk bob animation via anim-walk.
      */}
      {/* Floor contact shadow under feet */}
      <ellipse cx="130" cy="286" rx="20" ry="5" fill="rgba(60, 35, 20, 0.28)" />

      <g
        id="maleStudent"
        className="anim-walk"
        transform="translate(130, 208) scale(-0.80, 0.80)"
      >
        {/* Male Head - young schoolboy */}
        <MaleHead x={0} y={0} scale={1} variant="young" />
        {/* School Uniform - white shirt, maroon collar, maroon pants */}
        <MaleBodySchool x={0} y={23} scale={1} />
      </g>

      {/* ── CHARACTER 2: JUNIOR GIRL (RIGHT SIDE, WALKING RIGHT) ──────────────── */}
      {/*
        She is a junior (shorter: scale 0.72), walking to the RIGHT away from Pranav.
        Her body faces right (normal scaleX: 1).
        Walk bob animation with an animation-delay so steps don't sync artificially.
      */}
      {/* Floor contact shadow under feet */}
      <ellipse cx="360" cy="288" rx="17" ry="4.5" fill="rgba(60, 35, 20, 0.28)" />

      <g
        id="femaleStudent"
        className="anim-walk"
        style={{ animationDelay: '0.3s' }}
        transform="translate(360, 218) scale(0.72, 0.72)"
      >
        {/* Female Head - young schoolgirl */}
        <FemaleHead x={0} y={0} scale={1} variant="young" />
        {/* School Uniform - white shirt, maroon skirt/pinafore, maroon bag */}
        <FemaleBodySchool x={0} y={22} scale={1} />
      </g>

      {/* ── SUBTLE NARRATIVE CAPTION / DETAIL ─────────────────────────────────── */}
      {/* Warm gentle vignette at corners for depth */}
      <rect x="0" y="0" width="500" height="380" fill="none" stroke="rgba(192, 155, 58, 0.2)" strokeWidth="2" rx="4" />
    </svg>
  );
}
