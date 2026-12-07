import React from 'react';
import { MaleHead, FemaleHead, MaleBodyCasual, FemaleBodyCasual, C } from './CharacterComponents';

/**
 * FriendshipIllustration
 * ─────────────────────────────────────────────────────────────────────────────
 * Milestone 2 illustration for the wedding story timeline:
 * "From Strangers to Friends — Our Friendship"
 *
 * Scene: Outdoors on a sunlit park bench during a cheerful afternoon.
 * Pranav and Sandra are seated side by side on a classic wooden bench,
 * turned slightly toward each other, talking, smiling, and sharing laughs.
 *
 * Attire:
 * - Pranav in a casual powder blue T-shirt and denim jeans
 * - Sandra in a lovely lavender churidar kurti with cream bottoms & gold bangles
 * - A takeaway coffee cup rests on the bench between them with gentle steam
 * - Lush green park trees, gentle drifting clouds, and floating park leaves
 * ─────────────────────────────────────────────────────────────────────────────
 */
export default function FriendshipIllustration() {
  return (
    <svg
      viewBox="0 0 500 380"
      width="100%"
      height="100%"
      role="img"
      aria-label="Friendship - Pranav and Sandra talking and laughing comfortably on a sunny park bench"
    >
      <defs>
        {/* Sunny park sky gradient */}
        <linearGradient id="parkSky" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#CDE7F6" />
          <stop offset="45%" stopColor="#DDF1FA" />
          <stop offset="85%" stopColor="#EBF6FC" />
          <stop offset="100%" stopColor="#F5FAFD" />
        </linearGradient>

        {/* Warm afternoon sun glow */}
        <radialGradient id="sunGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFFDE8" />
          <stop offset="40%" stopColor="#FFF2B2" stopOpacity="0.8" />
          <stop offset="80%" stopColor="#FFE082" stopOpacity="0.25" />
          <stop offset="100%" stopColor="#FFE082" stopOpacity="0" />
        </radialGradient>

        {/* Distant rolling hills gradient */}
        <linearGradient id="hillFar" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#A8CEAA" />
          <stop offset="100%" stopColor="#92BE94" />
        </linearGradient>

        <linearGradient id="hillMid" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#87BD83" />
          <stop offset="100%" stopColor="#72A86E" />
        </linearGradient>

        {/* Park lawn grass gradient */}
        <linearGradient id="parkGrass" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#82BA75" />
          <stop offset="35%" stopColor="#6FA862" />
          <stop offset="100%" stopColor="#558C49" />
        </linearGradient>

        {/* Curved gravel footpath gradient */}
        <linearGradient id="gravelPath" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#DECBA8" />
          <stop offset="50%" stopColor="#EBDCBF" />
          <stop offset="100%" stopColor="#DECBA8" />
        </linearGradient>

        {/* Wooden bench slat gradient */}
        <linearGradient id="benchWood" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#B37346" />
          <stop offset="40%" stopColor="#9E5D32" />
          <stop offset="100%" stopColor="#7E431E" />
        </linearGradient>

        <linearGradient id="benchWoodLight" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#C9895B" />
          <stop offset="100%" stopColor="#A26336" />
        </linearGradient>

        {/* Cast iron bench frame */}
        <linearGradient id="benchIron" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#252A2E" />
          <stop offset="50%" stopColor="#3E474D" />
          <stop offset="100%" stopColor="#252A2E" />
        </linearGradient>
      </defs>

      {/* ── BACKGROUND: Sunny Daytime Sky ─────────────────────────────────────── */}
      <rect x="0" y="0" width="500" height="235" fill="url(#parkSky)" />

      {/* Afternoon sun in upper corner */}
      <circle cx="435" cy="45" r="45" fill="url(#sunGlow)" />
      <circle cx="435" cy="45" r="18" fill="#FFFDF0" />

      {/* ── DRIFTING FLUFFY CLOUDS ────────────────────────────────────────────── */}
      {/* Cloud 1: Left */}
      <g className="anim-drift" transform="translate(45, 38)">
        <path
          d="M 20,25 Q 20,10 35,10 Q 45,2 60,6 Q 75,0 90,8 Q 105,6 110,20 Q 118,22 118,30 Q 118,38 108,38 L 22,38 Q 14,38 14,30 Q 14,24 20,25 Z"
          fill="#FFFDF9"
          opacity="0.88"
        />
      </g>

      {/* Cloud 2: Center-Right */}
      <g className="anim-drift" style={{ animationDelay: '2.5s' }} transform="translate(260, 22)">
        <path
          d="M 18,20 Q 18,8 30,8 Q 38,2 50,5 Q 64,0 76,6 Q 88,4 92,16 Q 100,18 100,24 Q 100,32 90,32 L 20,32 Q 12,32 12,25 Q 12,20 18,20 Z"
          fill="#FFFDF9"
          opacity="0.8"
        />
      </g>

      {/* Small distant birds flying */}
      <g stroke="#6A8596" strokeWidth="1.2" fill="none" opacity="0.65">
        <path d="M 175,45 Q 180,41 185,45 Q 190,41 195,45" />
        <path d="M 198,36 Q 202,33 206,36 Q 210,33 214,36" />
        <path d="M 218,42 Q 221,39 224,42 Q 227,39 230,42" />
      </g>

      {/* ── DISTANT PARK HILLS & TREELINE ─────────────────────────────────────── */}
      {/* Distant soft hill */}
      <path d="M -20,195 Q 120,150 260,175 Q 400,160 520,185 L 520,235 L -20,235 Z" fill="url(#hillFar)" />

      {/* Mid-ground rolling meadow hill */}
      <path d="M -20,210 Q 140,175 310,198 Q 420,182 520,205 L 520,250 L -20,250 Z" fill="url(#hillMid)" />

      {/* Distant trees on the ridge */}
      <g fill="#60965D" opacity="0.8">
        <circle cx="85" cy="178" r="14" />
        <circle cx="102" cy="174" r="16" />
        <circle cx="120" cy="180" r="12" />
        <circle cx="280" cy="184" r="14" />
        <circle cx="300" cy="179" r="18" />
        <circle cx="322" cy="185" r="13" />
        <circle cx="430" cy="190" r="15" />
        <circle cx="450" cy="186" r="17" />
      </g>

      {/* ── FOREGROUND PARK LAWN & WINDING FOOTPATH ──────────────────────────── */}
      {/* Park Lawn */}
      <path d="M -20,225 Q 150,210 320,218 Q 440,212 520,222 L 520,380 L -20,380 Z" fill="url(#parkGrass)" />

      {/* Curved gravel walkway curving in the park */}
      <path
        d="M -20,370 Q 110,330 220,350 Q 360,375 520,330 L 520,380 L -20,380 Z"
        fill="url(#gravelPath)"
        opacity="0.85"
      />
      {/* Path border grass edge */}
      <path d="M -20,370 Q 110,330 220,350 Q 360,375 520,330" stroke="#7AA76C" strokeWidth="2.5" fill="none" />

      {/* ── PARK TREES & LUSH FOLIAGE ─────────────────────────────────────────── */}
      {/* Left shade tree trunk */}
      <path d="M -15,245 Q 15,210 22,140 Q 25,80 18,0 L -20,0 Z" fill="#6B472A" />
      <path d="M 22,140 Q 55,115 95,120 Q 60,135 24,152 Z" fill="#583920" />
      {/* Tree canopy spreading over the bench from the left */}
      <g id="treeCanopy">
        <circle cx="30" cy="70" r="55" fill="#46784A" />
        <circle cx="75" cy="50" r="50" fill="#5B9360" />
        <circle cx="125" cy="65" r="44" fill="#6EA874" />
        <circle cx="65" cy="100" r="42" fill="#528757" />
        <circle cx="115" cy="105" r="36" fill="#78AF7E" />
        <circle cx="160" cy="85" r="30" fill="#88BF8E" />
        {/* Soft sunlit leaf clusters */}
        <circle cx="95" cy="45" r="22" fill="#9CD2A2" opacity="0.6" />
        <circle cx="140" cy="70" r="18" fill="#9CD2A2" opacity="0.6" />
      </g>

      {/* Right flowering garden shrub behind the bench */}
      <g id="rightShrub" transform="translate(385, 175)">
        <circle cx="20" cy="35" r="28" fill="#4B8050" />
        <circle cx="48" cy="25" r="26" fill="#5C9462" />
        <circle cx="72" cy="35" r="25" fill="#46784A" />
        <circle cx="45" cy="45" r="24" fill="#6CA572" />
        {/* Small pastel blossom dots on the bush */}
        <circle cx="25" cy="28" r="2.5" fill="#FFFDF0" />
        <circle cx="38" cy="18" r="2" fill="#FCE8E8" />
        <circle cx="58" cy="22" r="2.5" fill="#FEF5D1" />
        <circle cx="68" cy="36" r="2" fill="#FFFDF0" />
        <circle cx="42" cy="36" r="2.2" fill="#FCE8E8" />
      </g>

      {/* Wildflowers and daisies on the grass lawn */}
      <g id="wildflowers" fill="#FFFDF9">
        <circle cx="75" cy="290" r="2.2" />
        <circle cx="75" cy="290" r="1" fill="#F9C726" />
        <circle cx="95" cy="315" r="2.5" />
        <circle cx="95" cy="315" r="1.1" fill="#F9C726" />
        <circle cx="140" cy="285" r="2" />
        <circle cx="140" cy="285" r="0.9" fill="#F9C726" />
        <circle cx="385" cy="295" r="2.5" />
        <circle cx="385" cy="295" r="1.1" fill="#F9C726" />
        <circle cx="425" cy="310" r="2.2" />
        <circle cx="425" cy="310" r="1" fill="#F9C726" />
      </g>

      {/* ── PARK BENCH (WOOD & CAST IRON) ────────────────────────────────────── */}
      {/* Bench ground shadow */}
      <ellipse cx="250" cy="266" rx="145" ry="14" fill="rgba(35, 60, 30, 0.28)" />

      {/* Bench Backrest: Slats behind seated characters */}
      <g id="benchBackrest">
        {/* Iron back vertical supports */}
        <line x1="145" y1="168" x2="145" y2="230" stroke="url(#benchIron)" strokeWidth="4.5" strokeLinecap="round" />
        <line x1="250" y1="168" x2="250" y2="230" stroke="url(#benchIron)" strokeWidth="4.5" strokeLinecap="round" />
        <line x1="355" y1="168" x2="355" y2="230" stroke="url(#benchIron)" strokeWidth="4.5" strokeLinecap="round" />

        {/* Decorative iron scroll tops on backrest posts */}
        <circle cx="145" cy="166" r="3.5" fill="#3E474D" />
        <circle cx="250" cy="166" r="3.5" fill="#3E474D" />
        <circle cx="355" cy="166" r="3.5" fill="#3E474D" />

        {/* Backrest Wooden Slat 1 (Top) */}
        <rect x="132" y="172" width="236" height="8" rx="2" fill="url(#benchWood)" stroke="#673414" strokeWidth="0.8" />
        <line x1="133" y1="174" x2="367" y2="174" stroke="#D39668" strokeWidth="0.8" opacity="0.6" />

        {/* Backrest Wooden Slat 2 (Middle) */}
        <rect x="132" y="186" width="236" height="8" rx="2" fill="url(#benchWood)" stroke="#673414" strokeWidth="0.8" />
        <line x1="133" y1="188" x2="367" y2="188" stroke="#D39668" strokeWidth="0.8" opacity="0.6" />

        {/* Backrest Wooden Slat 3 (Lower) */}
        <rect x="132" y="200" width="236" height="8" rx="2" fill="url(#benchWood)" stroke="#673414" strokeWidth="0.8" />
        <line x1="133" y1="202" x2="367" y2="202" stroke="#D39668" strokeWidth="0.8" opacity="0.6" />
      </g>

      {/* ── CHARACTERS SEATED ON BENCH ───────────────────────────────────────── */}
      {/*
        Both seated comfortably side-by-side on the wooden bench,
        turned slightly toward each other, talking, smiling, and laughing.

        Pranav (Male) - Left:
        - Casual powder blue T-shirt (#DDF1FA), jeans (navy)
        - Seated posture with knees bent, feet resting on the grass
        - Adult variant head with gentle nod animation while talking

        Sandra (Female) - Right:
        - Casual lavender churidar kurti (#B7A5CF), cream bottoms, gold bangles
        - Mirrored with scaleX(-1) to face Pranav
        - Long hair, smiling, laughing, head tilted comfortably
      */}

      {/* Character 1: Pranav (Seated Casual) */}
      <g
        id="malePranavSeated"
        className="anim-breathe"
        transform="translate(192, 160) scale(0.86, 0.86)"
      >
        {/* Male Head - smiling, tilted slightly toward Sandra */}
        <g className="anim-nod">
          <MaleHead x={0} y={0} scale={1} variant="adult" />
        </g>
        {/* Casual body seated: powder blue t-shirt & dark denim jeans */}
        <MaleBodyCasual
          x={0}
          y={23}
          scale={1}
          shirtColor={C.powderBlue}
          isSeated={true}
        />
      </g>

      {/* Character 2: Sandra (Seated Casual) */}
      {/* Mirrored via scale(-0.84, 0.84) to face left toward Pranav */}
      <g
        id="femaleSandraSeated"
        className="anim-breathe"
        style={{ animationDelay: '0.9s' }}
        transform="translate(308, 163) scale(-0.84, 0.84)"
      >
        {/* Female Head - laughing/smiling, long dark hair, earrings */}
        <g className="anim-nod" style={{ animationDelay: '0.5s' }}>
          <FemaleHead x={0} y={0} scale={1} variant="adult" />
        </g>
        {/* Casual churidar seated: lavender top (#B7A5CF) & cream bottoms */}
        <FemaleBodyCasual
          x={0}
          y={22}
          scale={1}
          topColor={C.lavender}
          bottomColor="#EADDC8"
          isSeated={true}
        />
      </g>

      {/* ── BENCH SEAT SLATS & IRON FRAME (FOREGROUND LAYER) ─────────────────── */}
      {/* Bench Seat: Horizontal planks supporting the characters */}
      <g id="benchSeatFront">
        {/* Wooden seat slat (back) */}
        <rect x="128" y="217" width="244" height="6" rx="2" fill="url(#benchWood)" stroke="#5E2F10" strokeWidth="0.8" />
        {/* Wooden seat slat (middle) */}
        <rect x="127" y="224" width="246" height="6" rx="2" fill="url(#benchWoodLight)" stroke="#5E2F10" strokeWidth="0.8" />
        {/* Wooden seat slat (front lip) */}
        <rect x="126" y="231" width="248" height="6" rx="2" fill="url(#benchWood)" stroke="#5E2F10" strokeWidth="0.8" />
        <line x1="128" y1="232" x2="372" y2="232" stroke="#DF9E70" strokeWidth="0.8" opacity="0.6" />

        {/* Cast Iron Legs & Armrests */}
        {/* Left Armrest & Leg */}
        <g stroke="url(#benchIron)" strokeWidth="4" strokeLinecap="round" fill="none">
          {/* Curled armrest */}
          <path d="M 144,196 Q 133,196 133,210 Q 133,225 142,228" />
          {/* Front leg curving down to grass */}
          <path d="M 140,233 Q 136,248 134,263" />
          {/* Back leg */}
          <path d="M 144,233 Q 148,248 152,263" />
        </g>
        <circle cx="134" cy="263" r="2.5" fill="#252A2E" />
        <circle cx="152" cy="263" r="2.5" fill="#252A2E" />

        {/* Center Support Leg */}
        <line x1="250" y1="233" x2="250" y2="263" stroke="url(#benchIron)" strokeWidth="4" strokeLinecap="round" />
        <circle cx="250" cy="263" r="2.5" fill="#252A2E" />

        {/* Right Armrest & Leg */}
        <g stroke="url(#benchIron)" strokeWidth="4" strokeLinecap="round" fill="none">
          {/* Curled armrest */}
          <path d="M 356,196 Q 367,196 367,210 Q 367,225 358,228" />
          {/* Front leg curving down */}
          <path d="M 360,233 Q 364,248 366,263" />
          {/* Back leg */}
          <path d="M 356,233 Q 352,248 348,263" />
        </g>
        <circle cx="366" cy="263" r="2.5" fill="#252A2E" />
        <circle cx="348" cy="263" r="2.5" fill="#252A2E" />
      </g>

      {/* ── COFFEE / TEA CUP ON BENCH BETWEEN THEM ───────────────────────────── */}
      <g id="benchCoffeeCup" transform="translate(250, 218)">
        {/* Cup shadow on seat */}
        <ellipse cx="0" cy="11.5" rx="5.5" ry="1.8" fill="rgba(60, 30, 15, 0.4)" />
        {/* Paper takeaway cup body */}
        <polygon points="-4.5,0 4.5,0 3.5,11 -3.5,11" fill="#FFFDF9" stroke="#E2D4BC" strokeWidth="0.6" />
        {/* Cardboard heat sleeve (warm kraft paper) */}
        <polygon points="-4.2,3 4.2,3 3.8,8 -3.8,8" fill="#C89D6C" />
        {/* Coffee sleeve heart icon */}
        <path d="M 0,4.5 Q -1.2,3.5 -1.2,4.8 Q -1.2,6 0,7 Q 1.2,6 1.2,4.8 Q 1.2,3.5 0,4.5" fill="#6B1A1A" />
        {/* White drinking lid */}
        <rect x="-5" y="-2" width="10" height="2.5" rx="1" fill="#FFFDF9" stroke="#DDD" strokeWidth="0.5" />
        <rect x="-2" y="-3" width="4" height="1.2" rx="0.5" fill="#FFFDF9" />

        {/* Gentle steam wisps rising from the cup */}
        <g className="anim-float" stroke="#FFFDF9" strokeWidth="0.9" fill="none" opacity="0.75" strokeLinecap="round">
          <path d="M -1,-4 Q -3,-8 -1,-12 Q 1,-15 -1,-19" />
          <path d="M 1.5,-4 Q 3.5,-7 2,-11 Q 0.5,-14 2,-18" opacity="0.6" />
        </g>
      </g>

      {/* ── CONVERSATION & LAUGHTER VIBES ─────────────────────────────────────── */}
      {/*
        Delicate musical smile sparkles floating between them,
        illustrating easy conversation and warm laughter.
      */}
      <g id="laughterVibe" transform="translate(250, 172)">
        {/* Small floating sparkles */}
        <circle cx="-12" cy="-6" r="1.5" fill="#E8C96A" className="anim-twinkle-1" />
        <circle cx="12" cy="-10" r="1.5" fill="#E8C96A" className="anim-twinkle-2" />
        <circle cx="0" cy="-16" r="1.8" fill="#FFFDF0" className="anim-twinkle-3" />
        {/* Tiny smiling heart note */}
        <path
          d="M 0,-6 Q -2.5,-9.5 -2.5,-7.5 Q -2.5,-5.5 0,-3.5 Q 2.5,-5.5 2.5,-7.5 Q 2.5,-9.5 0,-6"
          fill="#E68A65"
          opacity="0.8"
          className="anim-pulse"
        />
      </g>

      {/* ── FLOATING PARK LEAVES / PETALS IN BREEZE ──────────────────────────── */}
      <g id="floatingLeaves">
        {/* Leaf 1: Drifting from overhead tree */}
        <path
          d="M 155,115 Q 162,118 160,126 Q 153,123 155,115"
          fill="#6AAE82"
          className="anim-petal-1"
        />
        {/* Leaf 2: Gentle flutter */}
        <path
          d="M 215,95 Q 224,98 221,107 Q 212,104 215,95"
          fill="#94C58F"
          className="anim-petal-2"
        />
        {/* Petal 3: Blossom petal drifting past */}
        <ellipse
          cx="335"
          cy="120"
          rx="3.5"
          ry="2"
          fill="#FCE8E8"
          className="anim-petal-3"
        />
        {/* Leaf 4: Floating down near bench */}
        <path
          d="M 275,135 Q 282,139 280,146 Q 273,143 275,135"
          fill="#82BA75"
          className="anim-petal-4"
        />
      </g>

      {/* ── SUBTLE ELEGANT BORDER VIGNETTE ───────────────────────────────────── */}
      <rect x="0" y="0" width="500" height="380" fill="none" stroke="rgba(192, 155, 58, 0.2)" strokeWidth="2" rx="4" />
    </svg>
  );
}
