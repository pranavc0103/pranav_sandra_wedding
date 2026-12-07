/**
 * storyData.js
 * ─────────────────────────────────────────────────────────────────────────────
 * CENTRAL DATA FILE — "Our Story: A Decade of Togetherness"
 *
 * Concise, heartfelt relationship timeline.
 * Each milestone is crafted to be engaging, romantic, and quick to read.
 * ─────────────────────────────────────────────────────────────────────────────
 */

import schoolDaysImg from '../assets/story/school-days.jpg';
import firstMeetingImg from '../assets/story/first-meeting.jpg';
import friendshipImg from '../assets/story/friendship.jpg';
import loveBeginsImg from '../assets/story/love-begins.jpg';
import careerPathsImg from '../assets/story/career-paths.jpg';
import sameWorkplaceImg from '../assets/story/same-workplace.jpg';
import friendsBecomeFamilyImg from '../assets/story/friends-become-family.jpg';
import familiesMeetImg from '../assets/story/families-meet.jpg';
import weddingDayImg from '../assets/story/wedding-day.jpg';

export const storyData = {
  sectionTitle: 'Our Story',
  sectionSubtitle: 'A Decade of Togetherness',
  sectionQuote:
    'From sharing the same school days without knowing each other, to a chance meeting at a wedding, and finally finding forever in each other.',

  /**
   * PROLOGUE: Before Our Paths Crossed (School Days)
   */
  prologue: {
    id: 'prologue',
    timeLabel: 'School Days',
    title: 'Before Our Paths Crossed',
    tagline: 'Two paths in the same place, waiting for the right moment',
    paragraphs: [
      'We attended the same high school—one as a junior and the other as a senior—sharing the same corridors without ever crossing paths.',
      'We never knew each other back then, unaware that our real story was quietly waiting for the right moment to begin.',
    ],
    caption:
      "Same school, different years. Two paths that hadn't crossed—yet.",
    images: [
      {
        src: schoolDaysImg,
        alt: 'High school days — Pranav as senior and Sandra as junior walking through the same corridor',
        caption: 'Same school, different years, waiting for the right moment.',
      },
    ],
  },

  /**
   * 8 CHRONOLOGICAL MILESTONES
   */
  milestones: [
    {
      id: 'milestone-1',
      number: '01',
      timeLabel: 'Around 10 Years Ago',
      title: 'The Wedding That Changed Everything',
      tagline: 'A chance encounter that sparked a decade of memories',
      paragraphs: [
        'Years after high school, life finally introduced us at a wedding.',
        'What began as a chance encounter between two strangers quietly sparked a beautiful ten-year journey.',
      ],
      caption:
        "A chance meeting at someone else's wedding that started our own story.",
      images: [
        {
          src: firstMeetingImg,
          alt: 'Pranav in a black shirt and black pants, and Sandra in a pink churidar noticing each other for the first time at an evening wedding',
          caption: 'The chance meeting that began a decade of memories.',
        },
      ],
    },
    {
      id: 'milestone-2',
      number: '02',
      timeLabel: 'Our Friendship',
      title: 'From Strangers to Friends',
      tagline: 'How simple conversations became everyday comfort',
      paragraphs: [
        'That simple meeting naturally blossomed into an effortless friendship.',
        'Occasional conversations soon turned into everyday comfort, sharing countless laughs and little moments along the way.',
      ],
      caption:
        'From strangers to everyday confidants, our bond grew naturally.',
      images: [
        {
          src: friendshipImg,
          alt: 'Pranav and Sandra sitting together on a park bench, sharing laughter and conversations',
          caption: 'From casual conversations to everyday comfort.',
        },
      ],
    },
    {
      id: 'milestone-3',
      number: '03',
      timeLabel: 'When Love Began',
      title: 'When Friendship Became Love',
      tagline: 'The quiet realization of finding a forever home in each other',
      paragraphs: [
        'Somewhere along the way, friendship gently turned into love.',
        'Without a single dramatic moment, we simply realized we had found our forever home in each other.',
      ],
      caption:
        'The quiet realization that our best friend was our forever love.',
      images: [
        {
          src: loveBeginsImg,
          alt: 'Pranav and Sandra taking an evening walk together as friendship blossomed into love',
          caption: 'Finding a forever home in each other.',
        },
      ],
    },
    {
      id: 'milestone-4',
      number: '04',
      timeLabel: 'New Beginnings',
      title: 'Two Careers, Two Different Paths',
      tagline: 'Growing individually while staying close at heart',
      paragraphs: [
        'We started our careers as IT professionals in different locations, growing independently and learning to navigate the corporate world.',
        "Miles apart, distance only strengthened our bond as we cheered for each other's dreams.",
      ],
      caption:
        'Two different cities, two growing careers, and one unwavering connection.',
      images: [
        {
          src: careerPathsImg,
          alt: 'Pranav and Sandra building their IT careers in different cities while staying connected',
          caption: 'Growing individually while staying close at heart.',
        },
      ],
    },
    {
      id: 'milestone-5',
      number: '05',
      timeLabel: '2025',
      title: 'Life Brings Us Closer',
      tagline: 'A meaningful turning point where paths realigned',
      paragraphs: [
        'In 2025, life aligned our paths once again—we both began working in the same city and workplace.',
        'After years in different locations, sharing our everyday routines brought us closer than ever.',
      ],
      caption:
        'Different paths, different workplaces—until life brought us back to the same place.',
      images: [
        {
          src: sameWorkplaceImg,
          alt: 'Pranav and Sandra reuniting at the same corporate tech campus in 2025',
          caption: 'A meaningful turning point where paths realigned.',
        },
      ],
    },
    {
      id: 'milestone-6',
      number: '06',
      timeLabel: 'Our Friends',
      title: 'When Each Other’s Friends Became Common Friends',
      tagline: 'A journey where friendships naturally crossed over',
      paragraphs: [
        "As our worlds blended, each other's closest friends naturally became dear friends to both of us.",
        'Our separate circles merged into one joyful family of friends, filling our journey with shared laughter and celebrations.',
      ],
      caption:
        'When two circles of friends seamlessly become one.',
      images: [
        {
          src: friendsBecomeFamilyImg,
          alt: 'Pranav and Sandra celebrating with their shared circle of close friends',
          caption: 'When each other’s friends naturally became common friends.',
        },
      ],
    },
    {
      id: 'milestone-7',
      number: '07',
      timeLabel: '2026',
      title: 'Two Families, One Beautiful Beginning',
      tagline: 'When two loving families came together with blessings',
      paragraphs: [
        'In 2026, our families met, sharing warmth, laughter, and blessings for our future together.',
        'What began between the two of us became a celebration embraced by both families, turning our wedding dream into reality.',
      ],
      caption:
        'Two loving families coming together with warmth, joy, and blessings.',
      images: [
        {
          src: familiesMeetImg,
          alt: 'Pranav in a blue shirt and brown pants, Sandra in a white churidar, his father in a traditional Kerala white mundu, and her father in amber shirt and trousers, as both families meet with blessings in 2026',
          caption: 'Two loving families coming together with warmth, joy, and blessings.',
        },
      ],
    },
    {
      id: 'milestone-8',
      number: '08',
      timeLabel: 'Today',
      title: 'Ten Years Later, Forever Begins',
      tagline: 'From someone else’s wedding to our very own',
      paragraphs: [
        "A decade after our first meeting at someone else's wedding, we are ready to celebrate our very own.",
        'Surrounded by the love of our families and friends, we begin our next chapter—together, forever.',
      ],
      caption:
        'Ten years, countless memories, and now our forever begins.',
      images: [
        {
          src: weddingDayImg,
          alt: 'Pranav and Sandra as bride and groom on their wedding mandap',
          caption: 'Ten years later, forever begins with us.',
        },
      ],
    },
  ],

  /**
   * Special Closing Message at the end of the timeline
   */
  closing: {
    messageLead:
      'From high school halls to a wedding encounter, ten years of friendship, love, shared dreams, and united families brought us here. Today, we invite you to celebrate with us as...',
    highlight: 'Our Forever Begins',
  },
};

export default storyData;
