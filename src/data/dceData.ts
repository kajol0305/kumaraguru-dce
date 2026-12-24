import {
  ParticipantType,
  RegistrationStatus,
  RegistrationTrack,
} from '../types/registration';

export type DceRoute =
  | '/'
  | '/competitions'
  | '/events/sessions'
  | '/competitions/warfare'
  | '/competitions/warfare-drill'
  | '/competitions/warfare-ot'
  | '/competitions/warfare-fitness'
  | '/competitions/triquest'
  | '/sponsors'
  | '/exhibitors'
  | '/gallery'
  | '/profile'
  | '/registrations-excel';

export const EVENT_DATES = 'February 9, 10 & 11, 2027';
export const EVENT_DATES_SHORT = 'Feb 9, 10 & 11, 2027';

export interface DceContactPerson {
  name: string;
  role: string;
  phone: string;
}

export const DCE_CONTACTS = {
  overall: {
    name: 'Uthra M K',
    role: 'Event Lead',
    phone: '9384410757',
  },
  competitions: [
    {
      name: 'Karthick G',
      role: 'Competition Lead',
      phone: '9363948819',
    },
    {
      name: 'Aarthika R',
      role: 'Competition Lead',
      phone: '6380588418',
    },
  ],
  sponsorAndStall: {
    name: 'Vasanth A J',
    role: 'Sponsorship & Stall Lead',
    phone: '8072254760',
  },
  conclave: {
    name: 'Arunkumar S',
    role: 'Conclave Lead',
    phone: '9360584682',
  },
} as const;

/** Defence Conclave seats (₹250 / ₹500) */
export const CONCLAVE_PAYMENT_URL = 'https://events.kumaraguru.in/pay/defence-conclave';
/** Drill, OT, Fitness Challenge and TriQuest */
export const COMPETITION_PAYMENT_URL = 'https://events.kumaraguru.in/pay/defence-career-expo';
export const OFFICIAL_PAYMENT_URL = COMPETITION_PAYMENT_URL;

export const PAYMENT_LINKS: Partial<Record<RegistrationTrack, string>> = {
  visitor: CONCLAVE_PAYMENT_URL,
  'warfare-drill': COMPETITION_PAYMENT_URL,
  'warfare-ot': COMPETITION_PAYMENT_URL,
  'warfare-fitness': COMPETITION_PAYMENT_URL,
  triquest: COMPETITION_PAYMENT_URL,
};

export const EXPO_IMPACT_STATS = [
  {
    value: '2,000+',
    label: 'Last Year Footfall',
    detail: '25+ Colleges across TN, Kerala & Karnataka',
  },
  {
    value: '5,000+',
    label: 'Expected Footfall 2027',
    detail: 'College Students, NCC Cadets, Aspirants, School Students & JD / JW Cadets',
  },
  {
    value: 'Tri-Service · Coast Guard · Paramilitary',
    label: 'Senior Military Officers',
    detail: 'Senior Officers from Indian Army, Navy, Air Force, Coast Guard & Paramilitary Forces',
  },
  {
    value: '3 Days',
    label: 'Feb 9, 10 & 11, 2027',
    detail: 'Ramanandha Adigalar Auditorium, Kumaraguru Institutions',
  },
];

/* ---- Sponsorship content, taken as written from "DCE Sponsorship Package" (PPT) ---- */

/** Slide 4: DCE 2026, a successful legacy */
export const SPONSOR_LEGACY_STATS = [
  { value: '2,000+', label: 'Students and NCC cadets' },
  { value: '25+', label: 'Colleges from Kerala, Karnataka and Tamil Nadu' },
  { value: '4', label: 'Services: Army, Navy, Air Force and Coast Guard' },
  { value: '2 Days', label: 'Held on February 27–28, 2026' },
];
export const SPONSOR_LEGACY_POINTS = [
  'Defence exhibitions',
  'Aeromodelling and drone demonstrations',
  'DEFTECH Forum launch',
  'Competitions and military demonstrations',
  'Career guidance and Myth Buster sessions',
  'Media recognition: The Hindu, Asianet News',
];

/** Slide 6: audience and reach */
export const SPONSOR_AUDIENCE = {
  expected: '5,000+',
  expectedLabel: 'Students, defence aspirants and NCC cadets',
  groups: [
    'Engineering and other discipline students',
    'NCC cadets',
    'Defence aspirants: NDA, CDS, AFCAT and SSB',
    'Aviation and aerospace enthusiasts',
    'Defence technology and innovation enthusiasts',
    'School students',
  ],
  days: [
    { day: 'Day 1', who: 'College students, defence aspirants, NCC cadets' },
    { day: 'Day 2', who: 'College students, defence aspirants, NCC cadets' },
    { day: 'Day 3', who: 'School students' },
  ],
  note: 'Expected audience is a planning estimate, subject to registrations.',
};

/** Slide 7: why partner with DCE 2027 */
export const SPONSOR_BENEFITS = [
  { title: 'Brand Visibility', desc: 'Reach students and NCC cadets' },
  { title: 'Direct Engagement', desc: 'Interact with an ambitious student audience' },
  { title: 'Networking', desc: 'Connect with institutions and participating organisations' },
  { title: 'Product Promotion', desc: 'Showcase products and services' },
  { title: 'Brand Association', desc: 'Support defence awareness, innovation and national development' },
];

/** Slide 8: networking and industry engagement */
export const SPONSOR_NETWORKING = [
  'Interaction with students and defence aspirants',
  'Engagement with NCC cadets',
  'Networking with institutional representatives',
  'Product and service showcases',
  'Professional relationship building',
  'Potential lead generation',
];

/** Slide 10 */
export const TITLE_SPONSOR = {
  tier: 'Title Sponsor',
  headline: 'Prominent Brand Visibility',
  description:
    'Exclusive title sponsor recognition with prominent logo placement on all official event posters, promotional creatives, banners, and other publicity materials, ensuring maximum brand visibility and recognition.',
};

export interface SponsorPackage {
  tier: string;
  slots: string;
  price: string;
}

/** Slide 9: sponsorship packages table, as on the slide */
export const SPONSOR_PACKAGES: SponsorPackage[] = [
  { tier: 'Diamond Sponsor', slots: '2 slots', price: '₹1,00,000' },
  { tier: 'Gold Sponsor', slots: '4 slots', price: '₹70,000' },
  { tier: 'Silver Sponsor', slots: '8 slots', price: '₹35,000' },
];

/** Each row: benefit, then Diamond / Gold / Silver. true = ✔, a string = the value shown. */
export const SPONSOR_BENEFIT_TABLE: [string, string | boolean, string | boolean, string | boolean][] = [
  ['Delegate Passes', '8', '5', '3'],
  ['Sponsor mention in event communication (Mail & WhatsApp)', true, true, true],
  ['Sponsor Announcement on Main stage and highlight Events', true, true, true],
  ['Dedicated Social Media Post with logos', true, true, true],
  ['Priority in future Events', true, true, true],
  ['Logos on website, Posters & brochures', true, true, false],
  ['Stall At The Event', true, true, false],
  ['Logos in banners, Certificates and agenda', true, false, false],
  ['Press Meet Presence and Event Recap Video', true, false, false],
  ['Social media Promotion', true, false, false],
];

/** Slides 10–11 */
export const SPONSOR_VISIBILITY = {
  title: 'Brand visibility & sponsor recognition',
  subtitle: 'Potential branding opportunities across event spaces.',
  spots: [
    { label: 'Event Banner Visibility', image: '/assets/sponsor-event-banner.jpg' },
    { label: 'Event Space Branding', image: '/assets/sponsor-event-space.jpg' },
    { label: 'Promotional Display visibility', image: '/assets/sponsor-promo-display.jpg' },
    { label: 'Stage Backdrop Visibility', image: '/assets/sponsor-stage-backdrop.jpg' },
  ],
  note: 'An illustrative representation of potential brand placements and visibility opportunities available to sponsors at Defence Career Expo 2027.',
  caveat:
    'Conceptual visualisations – actual branding placements will depend on the selected sponsorship package and event arrangements.',
};
export const SPONSOR_PACKAGES_NOTE = 'Stall bookings are separate.';

/** Slide 12 */
export const TAKEAWAY_SPONSORSHIP = {
  title: 'Takeaway Sponsorship',
  subtitle: 'Take your brand beyond the event',
  items: [
    'Branded merchandise',
    'Participant giveaways',
    'Branded stationery',
    'Accessories',
    'Product samples',
    'Promotional materials',
  ],
  why: [
    'Participants take your branded product home',
    'Useful items stay in daily use',
    'Your brand stays visible long after the event',
  ],
  note: 'A separate opportunity, apart from sponsorship packages and stall bookings.',
};

/** Slide 13 */
export const SPONSOR_WHY_BRAND = [
  { title: 'Student audience reach', desc: 'Engage students, NCC cadets and defence aspirants' },
  { title: 'Brand recognition', desc: 'Visibility through event branding and communication' },
  { title: 'Product promotion', desc: 'Showcase your products and services' },
  { title: 'Networking opportunities', desc: 'Connect with participating organisations' },
  { title: 'Institutional engagement', desc: 'Build relationships with institutional representatives' },
  { title: 'Defence awareness and innovation', desc: 'Be associated with a purposeful national platform' },
];

/** Slide 14 */
export const SPONSOR_CLOSING =
  'Partner with Defence Career Expo 2027 and connect your brand with a platform that inspires young minds, promotes innovation and strengthens awareness of India’s defence ecosystem.';

export interface StallPackage {
  duration: string;
  price: string;
}

/** Slide 11 */
export const STALL_PACKAGES: StallPackage[] = [
  { duration: '1 Day', price: '₹8,000' },
  { duration: '2 Days', price: '₹12,000' },
  { duration: '3 Days', price: '₹15,000' },
];

export const STALL_BENEFITS = [
  'Dedicated stall space',
  'Product displays',
  'Live demonstrations',
  'Direct participant interaction',
  'Brand promotion',
  'Networking opportunities',
];
export const STALL_NOTES = [
  'Stall booking is separate from sponsorship packages.',
  'Stalls may be available for up to five days, subject to arrangements.',
];

export const GALLERY_PHOTOS: string[] = [
  '/assets/comp-drill.jpg',
  '/assets/comp-ot.jpg',
  '/assets/comp-triquest.jpg',
  '/assets/conclave-culturals.jpg',
  '/assets/IMG_0005.jpg',
  '/assets/IMG_0029.jpg',
  '/assets/IMG_0036.jpg',
  '/assets/IMG_0076.jpg',
  '/assets/IMG_0091.jpg',
  '/assets/IMG_0104.jpg',
  '/assets/IMG_0107.jpg',
  '/assets/IMG_0110.jpg',
  '/assets/IMG_0185.jpg',
  '/assets/IMG_0188.jpg',
  '/assets/IMG_0212.jpg',
  '/assets/IMG_9990.jpg',
  '/assets/DSC01452.jpg',
  '/assets/DSC01462.jpg',
  '/assets/DSC01575.jpg',
  '/assets/DSC01609.jpg',
  '/assets/DSC01634.jpg',
  '/assets/DSC02921.jpg',
  '/assets/DSC02923.jpg',
  '/assets/DSC02937.jpg',
  '/assets/DSC03126.jpg',
  '/assets/DSC03156.jpg',
  '/assets/DSC03524.jpg',
  '/assets/DSC03555.jpg',
  '/assets/DSC03595.jpg',
  '/assets/DSC03644.jpg',
  '/assets/DSC03766.jpg',
];

export const EXECUTIVE_SUMMARY = {
  intro:
    'Defence Career Expo at Kumaraguru ignites the spirit of service by bringing India’s armed forces closer to young aspirants through powerful demonstrations, expert interactions, and real pathways to a future in uniform.',
  schedule: [
    {
      days: 'Feb 9 & 10, 2027',
      audience: 'For NCC SD & SW Cadets and General Audience (Civilians)',
    },
    {
      days: 'Feb 11, 2027',
      audience:
        'For School JD & JW Cadets and School Students — Defence Conclave & Culturals (Subject to availability; No registration fee for school students)',
    },
  ],
};

export const NCC_WINGS = ['Army Wing', 'Naval Wing', 'Air Wing'] as const;

export const NCC_WING_RANKS: Record<string, string[]> = {
  'Army Wing': [
    'Senior Under Officer',
    'Cadet Under Officer',
    'Company Quarter Master Sergeant',
    'Sergeant',
    'Corporal',
    'Lance Corporal',
    'Cadet',
  ],
  'Naval Wing': [
    'Senior Cadet Captain (SCC)',
    'Cadet Captain (CC)',
    'Petty Officer Cadet (POC)',
    'Leading Cadet (LC)',
    'Naval Cadet Class 1 (NCI)',
    'Naval Cadet Class 2 (NCII)',
    'Cadet',
  ],
  'Air Wing': [
    'Senior Under Officer',
    'Cadet Under Officer',
    'Warrant Officer',
    'Cadet Sergeant',
    'Corporal',
    'Leading Flight Cadet',
    'Flight Cadet',
    'Cadet',
  ],
};

export function normalizeNccWing(wing?: string): string {
  if (!wing) return 'Army Wing';
  if (wing === 'Navy Wing') return 'Naval Wing';
  return NCC_WING_RANKS[wing] ? wing : 'Army Wing';
}

export function getRanksForWing(wing?: string): string[] {
  return NCC_WING_RANKS[normalizeNccWing(wing)] || NCC_WING_RANKS['Army Wing'];
}

export function normalizeRankForWing(wing: string, currentRank?: string): string {
  const ranks = getRanksForWing(wing);
  if (currentRank && ranks.includes(currentRank)) return currentRank;
  const legacyMap: Record<string, Record<string, string>> = {
    'Army Wing': {
      SUO: 'Senior Under Officer',
      JUO: 'Cadet Under Officer',
      CQMS: 'Company Quarter Master Sergeant',
      CSM: 'Company Quarter Master Sergeant',
      SGT: 'Sergeant',
      CPL: 'Corporal',
      LCPL: 'Lance Corporal',
      CDT: 'Cadet',
    },
    'Naval Wing': {
      SUO: 'Senior Cadet Captain (SCC)',
      'Senior Cadet Captain': 'Senior Cadet Captain (SCC)',
      JUO: 'Cadet Captain (CC)',
      'Junior Cadet Captain': 'Cadet Captain (CC)',
      CQMS: 'Petty Officer Cadet (POC)',
      CSM: 'Petty Officer Cadet (POC)',
      'Petty Officer Sergeant Major': 'Petty Officer Cadet (POC)',
      SGT: 'Leading Cadet (LC)',
      Leader: 'Leading Cadet (LC)',
      CPL: 'Naval Cadet Class 1 (NCI)',
      'Cadet Class I': 'Naval Cadet Class 1 (NCI)',
      LCPL: 'Naval Cadet Class 2 (NCII)',
      'Cadet Class II': 'Naval Cadet Class 2 (NCII)',
      CDT: 'Cadet',
    },
    'Air Wing': {
      SUO: 'Senior Under Officer',
      JUO: 'Cadet Under Officer',
      CQMS: 'Warrant Officer',
      CSM: 'Warrant Officer',
      SGT: 'Cadet Sergeant',
      CPL: 'Corporal',
      LCPL: 'Leading Flight Cadet',
      FC: 'Flight Cadet',
      CDT: 'Cadet',
    },
  };
  const normalized = normalizeNccWing(wing);
  if (currentRank && legacyMap[normalized]?.[currentRank]) {
    return legacyMap[normalized][currentRank];
  }
  return ranks[ranks.length - 1];
}

export const THEME_CONTENT = {
  title: 'VANGUARD: Towards a Stronger Strategic Horizon',
  pillars: [
    {
      heading: 'Vanguard',
      body: 'Symbolises leadership, courage and the spirit of being at the forefront.',
    },
    {
      heading: 'Towards a Stronger Strategic Horizon',
      body: 'Strengthening defence awareness, embracing emerging technologies and preparing young minds for national security.',
    },
  ],
};

export const TRIQUEST_ENTRY_RULES = [
  'Maximum 50 entries only for TriQuest — registration closes once 50 entries are filled.',
  'Stage Order: Psychology Test → PPDT → GPE → Mock SSB Personal Interview.',
  'All 50 participants enter Psychology Test (Stage 1) and PPDT (Stage 2).',
  'Based on Psychology Test & PPDT performance, selected candidates advance to GPE (Stage 3).',
  'Candidates selected in GPE advance to the final Mock SSB Personal Interview (Stage 4).',
];

// Official Competition Rule Book (lives inside each clicked Competition!)
export const RULEBOOK_TRIQUEST = [
  {
    stage: 'Stage 01 · All 50 Enter',
    title: 'Psychology Test — Individual Rules',
    flow: ['TAT', 'WAT', 'SRT', 'SDT'],
    rules: [
      'All registered participants (up to 50 total entries) enter Psychology Test.',
      'Includes four tests: TAT (Thematic Apperception Test), WAT (Word Association Test), SRT (Situation Reaction Test), and SDT (Self Description Test).',
      'Complete all four tests independently within the allotted time — no discussion or external help.',
    ],
  },
  {
    stage: 'Stage 02 · All 50 Enter',
    title: 'PPDT — Picture Perception & Discussion Test',
    flow: ['Observe Picture', 'Write Story', 'Narrate Story', 'Group Discussion'],
    rules: [
      'All participants enter PPDT following the Psychology Test.',
      'Observe the shown picture carefully, write a story, present individual narration, and take part in group discussion.',
      'Based on combined Psychology & PPDT evaluation, shortlisted candidates are selected to advance to GPE.',
    ],
  },
  {
    stage: 'Stage 03 · Selected Only',
    title: 'GPE — Group Planning Exercise',
    flow: ['Analyse Situation', 'Individual Solution', 'Group Discussion', 'Common Plan'],
    rules: [
      'Open only to candidates selected from Psychology Test and PPDT.',
      'Individual stage: Analyse the situation given and prepare a written solution.',
      'Group stage: Discuss collaboratively and present one unified common plan; selected candidates advance to Mock Interview.',
    ],
  },
  {
    stage: 'Stage 04 · Finalists Only',
    title: 'Mock SSB Personal Interview',
    flow: ['Proper Dress', '20-Min Interview', 'Honest Responses'],
    rules: [
      'Open only to candidates selected from GPE.',
      'Each selected finalist attends an individual mock SSB interview (~20 minutes per candidate).',
      'Maintain proper dress and discipline and provide clear, honest responses to the interviewer.',
    ],
  },
];

export const WARFARE_OBSTACLES = [
  'Straight Balance',
  'Clear Jump',
  'Gate Vault',
  'Zig-Zag Balance',
  'High Wall',
  'Double Ditch',
  'Right-Hand Vault',
  'Left-Hand Vault',
  'Ramp',
  'Straight Balance (Final Balance)',
];

export const RULEBOOK_WARFARE = {
  drill: [
    'Entry cap: Maximum 25 contingents only on a first-come registration basis.',
    'Team composition options: 9 + 1 (9 cadets + 1 Squad Commander) OR 12 + 1 (12 cadets + 1 Squad Commander).',
    'One registration per contingent is sufficient — submitted by the Squad / Contingent Commander.',
    'All participants must wear proper NCC uniform.',
    'Follow the commands given by the Drill Commander and maintain strict discipline.',
  ],
  ot: [
    'Entry cap: Maximum 60 cadets only on a first-come registration basis.',
    'Men Category: Complete all 10 obstacles in the prescribed sequence without skipping.',
    'Women Category: Complete 6 prescribed obstacles as briefed on ground.',
    'Follow all safety instructions given by event officials.',
    'Skipping an obstacle or unsafe conduct may result in a penalty or disqualification.',
  ],
  fitness: [
    'All challenges and rules will be shared on the spot at the event.',
    'Participants must report at the venue on time and follow all instructions of event officials.',
  ],
};

export const RULEBOOK_GENERAL = {
  before: [
    'Participants must register in advance.',
    'Participants must report on time at the venue.',
    'Participants must carry their valid college ID (and NCC ID / Regiment Number for NCC tracks).',
  ],
  duringAndAfter: [
    'Maintain discipline throughout the event and follow instructions of event officials.',
    'Unfair practices or violation of safety instructions may lead to disqualification.',
    'Judges’ decisions are final; any concerns must be raised with the organising committee.',
  ],
};

export interface EventPageSpec {
  id: string;
  route: DceRoute;
  category: 'Event' | 'Competition';
  comingSoon?: boolean;
  title: string;
  subtitle: string;
  audience: string;
  feeSummary: string;
  image: string;
  overviewDesc: string;
  registerTrack: RegistrationTrack;
  rulebookPdfUrl?: string;
  highlights: string[];
  details: {
    heading: string;
    points: string[];
  }[];
  feeBreakdown: {
    label: string;
    fee: string;
    note: string;
  }[];
}

export const EVENT_PAGES: EventPageSpec[] = [
  {
    id: 'sessions',
    route: '/events/sessions',
    category: 'Event',
    comingSoon: false,
    title: 'Defence Conclave',
    subtitle: 'Registration Open · Speaker Schedule Will Update Soon · Feb 9, 10 & 11, 2027',
    audience: 'Working Professionals · Civilians · NCC Cadets · School Students & JD / JW Cadets',
    feeSummary: 'Working Prof. ₹500 · Civilians ₹250 · School & NCC Free',
    image: '/assets/DSC01575.jpg',
    overviewDesc:
      'Direct interaction with senior military officers from the Indian Army, Navy, Air Force, Coast Guard & Paramilitary Forces — plus Cultural Performances across all 3 days (Subject to availability).',
    registerTrack: 'visitor',
    highlights: [
      'Direct interaction with senior military officers from Army, Navy, Air Force, Coast Guard & Paramilitary Forces',
      'Cultural Performances across all 3 Expo Days (Feb 9, 10 & 11 — Subject to availability; performing Regiment / Military Unit will be revealed soon)',
      'Feb 9 & 10, 2027: For Working Professionals (₹500), Civilians (₹250), and NCC SD & SW Cadets (Free)',
      'Feb 11, 2027: For School JD & JW Cadets and School Students — Defence Conclave & Culturals (Subject to availability; Free)',
      'Full speaker lineup & conclave timings: Will update soon',
    ],
    details: [
      {
        heading: 'Defence Conclave & Culturals Schedule',
        points: [
          'Registration is open now — full speaker lineup and session timings for Feb 9, 10 & 11, 2027 will be updated shortly.',
          'Culturals across all 3 Days (Subject to availability): Live cultural showcases (regimental/military unit performer reveal coming soon!).',
          'Feb 9 & 10, 2027: Open to Working Professionals (₹500), Civilians / General Audience (₹250), and NCC SD & SW Cadets (Free).',
          'Feb 11, 2027: For School JD & JW Cadets and School Students — Defence Conclave & Culturals (Subject to availability; No registration fee).',
        ],
      },
    ],
    feeBreakdown: [
      {
        label: 'Working Professionals',
        fee: '₹500',
        note: 'Applies to working professionals attending Defence Conclave & Culturals.',
      },
      {
        label: 'Civilians (General Audience)',
        fee: '₹250',
        note: 'Applies to civilian & non-NCC college participants attending Defence Conclave sessions.',
      },
      {
        label: 'School Students & JD / JW Cadets',
        fee: 'NO FEE (₹0)',
        note: 'No registration fee for school students and School JD & JW (Subject to availability).',
      },
      {
        label: 'NCC Cadets (SD & SW)',
        fee: 'FREE (₹0)',
        note: 'Valid NCC Regiment Number required during registration.',
      },
    ],
  },
  {
    id: 'warfare-drill',
    route: '/competitions/warfare-drill',
    category: 'Competition',
    title: 'Warfare — Drill Competition',
    subtitle: 'NCC Cadet Competition · Max 25 Contingents · 9 + 1 or 12 + 1 Contingent',
    audience: 'NCC Cadets (Max 25 Contingents · 1 Registration Per Contingent)',
    feeSummary: '₹450',
    image: '/assets/comp-drill.jpg',
    overviewDesc:
      'Squad drill, coordination and discipline competition (limited to 25 contingents total). Contingents may participate with either 9 cadets + 1 Squad Commander (9 + 1) or 12 cadets + 1 Squad Commander (12 + 1); only 1 registration per contingent is required.',
    registerTrack: 'warfare-drill',
    rulebookPdfUrl: '/rulebooks/DCE-2027-Warfare-Drill-Rulebook.pdf',
    highlights: [
      'Entry cap: Maximum 25 contingents only on a first-come registration basis',
      'Flexible contingent strength: 9 + 1 (9 cadets + 1 Squad Commander) OR 12 + 1 (12 cadets + 1 Squad Commander)',
      'One registration per contingent submitted by the Squad Commander',
      'Proper NCC uniform mandatory · Registration fee: ₹450 per contingent',
    ],
    details: [
      {
        heading: 'Team & Uniform Rules',
        points: RULEBOOK_WARFARE.drill,
      },
    ],
    feeBreakdown: [
      {
        label: 'Warfare — Drill Competition (Max 25 Contingents)',
        fee: '₹450',
        note: 'Per contingent (9 + 1 or 12 + 1). Entry QR Pass generates after payment confirmation.',
      },
    ],
  },
  {
    id: 'warfare-ot',
    route: '/competitions/warfare-ot',
    category: 'Competition',
    title: 'Warfare — Obstacle Training (OT)',
    subtitle: 'NCC Cadet Competition · Max 60 Cadets · Men (10) & Women (6)',
    audience: 'NCC Cadets (Max 60 Cadets · Regiment Number Required)',
    feeSummary: '₹200',
    image: '/assets/comp-ot.jpg',
    overviewDesc:
      'Standard NCC obstacle course (limited to 60 cadets total) testing agility, courage, balance, and endurance — 10 obstacles in sequence for Men and 6 prescribed obstacles for Women.',
    registerTrack: 'warfare-ot',
    rulebookPdfUrl: '/rulebooks/DCE-2027-Warfare-OT-Rulebook.pdf',
    highlights: [
      'Entry cap: Maximum 60 cadets only on a first-come registration basis',
      'Men Category: Complete all 10 obstacles in prescribed sequence',
      'Women Category: Complete 6 prescribed obstacles',
      'Registration fee: ₹200 (NCC Regiment Number required)',
    ],
    details: [
      {
        heading: '10-Obstacle Sequence (Men: 10 · Women: 6 Obstacles)',
        points: WARFARE_OBSTACLES.map((obs, idx) => `${idx + 1}. ${obs}`),
      },
      {
        heading: 'Compliance & Safety Rules',
        points: RULEBOOK_WARFARE.ot,
      },
    ],
    feeBreakdown: [
      {
        label: 'Warfare — OT Competition (Max 60 Cadets)',
        fee: '₹200',
        note: 'Men: 10 obstacles · Women: 6 obstacles. Entry QR Pass generates after payment confirmation.',
      },
    ],
  },
  {
    id: 'warfare-fitness',
    route: '/competitions/warfare-fitness',
    category: 'Competition',
    title: 'Warfare — Military Physical Fitness Challenge',
    subtitle: 'On-Spot Challenges & Rules · ₹250',
    audience: 'NCC Cadets (Regiment Number Required)',
    feeSummary: '₹250',
    image: '/assets/DSC03520.jpg',
    overviewDesc:
      'All challenges, tasks, and competition rules will be shared on the spot at the event.',
    registerTrack: 'warfare-fitness',
    highlights: [
      'All fitness challenges will be shared on the spot at the event',
      'All competition rules and evaluation guidelines will be shared on the spot at the event',
      'NCC Cadets eligible (Regiment Number required during registration)',
      'Registration fee: ₹250 · Entry QR Pass generates after payment confirmation',
    ],
    details: [
      {
        heading: 'On-Spot Briefing',
        points: RULEBOOK_WARFARE.fitness,
      },
    ],
    feeBreakdown: [
      {
        label: 'Military Physical Fitness Challenge',
        fee: '₹250',
        note: 'All challenges and rules will be shared on the spot at the event. Entry QR Pass generates after payment confirmation.',
      },
    ],
  },
  {
    id: 'triquest',
    route: '/competitions/triquest',
    category: 'Competition',
    title: 'TriQuest — Defence Career Competition',
    subtitle: 'Max 50 Entries Only · Psychology → PPDT → GPE → Mock Interview · ₹500',
    audience: 'Defence Aspirants & NCC Cadets (Limited to 50 Entries)',
    feeSummary: '₹500',
    image: '/assets/comp-triquest.jpg',
    overviewDesc:
      'Limited to 50 entries total. All 50 participants enter Psychology Test and PPDT; selected candidates advance to GPE, and those selected in GPE advance to the Mock SSB Personal Interview.',
    registerTrack: 'triquest',
    rulebookPdfUrl: '/rulebooks/DCE-2027-TriQuest-Rulebook.pdf',
    highlights: [
      'Total 50 entries only — first-come registration',
      'Stage 1 & 2 (All 50 enter): Psychology Test (TAT/WAT/SRT/SDT) → PPDT',
      'Stage 3 (Selected from Stage 1 & 2): GPE — Group Planning Exercise',
      'Stage 4 (Selected from GPE): Mock SSB Personal Interview (~20 mins)',
    ],
    details: [
      {
        heading: 'Entry Cap & Stage Selection Flow (Max 50 Entries)',
        points: TRIQUEST_ENTRY_RULES,
      },
      ...RULEBOOK_TRIQUEST.map((st) => ({
        heading: `${st.stage}: ${st.title}`,
        points: st.rules,
      })),
    ],
    feeBreakdown: [
      {
        label: 'TriQuest Competition (Max 50 Entries)',
        fee: '₹500',
        note: 'Applies to all participants. Payment button unlocks after submitting registration.',
      },
    ],
  },
];

export function normalizeParticipantType(raw: unknown): ParticipantType {
  const val = String(raw || '').toLowerCase().trim();
  if (val === 'working-professional' || val.includes('working') || val.includes('professional')) {
    return 'working-professional';
  }
  if (val === 'school-student' || val.includes('school')) {
    return 'school-student';
  }
  if (val === 'common' || val.includes('common') || val.includes('civilian')) {
    return 'common';
  }
  return 'ncc-cadet';
}

export function isPaymentQrUnlocked(params: {
  feeAmount: number;
  track: RegistrationTrack;
  paymentStatus: string;
  status?: RegistrationStatus;
  qrPayload?: string;
}): boolean {
  if (params.status === 'Rejected') return false;
  if (params.track === 'sponsor' || params.feeAmount === 0) return true;
  if (params.qrPayload === 'PAYMENT_PENDING') return false;
  const lower = (params.paymentStatus || '').toLowerCase();
  return lower.startsWith('paid') || lower.includes('free pass');
}

export function formatParticipantTypeLabel(type: ParticipantType): string {
  switch (type) {
    case 'working-professional':
      return 'Working Professional';
    case 'school-student':
      return 'School Student / JD & JW Cadet';
    case 'common':
      return 'Common Person';
    case 'ncc-cadet':
    default:
      return 'NCC Cadet';
  }
}

export function calculateRegistrationFee(
  track: RegistrationTrack,
  participantType: ParticipantType
): number {
  switch (track) {
    case 'visitor':
      if (participantType === 'working-professional') return 500;
      if (participantType === 'common') return 250;
      return 0;
    case 'warfare-drill':
      return 450;
    case 'warfare-ot':
      return 200;
    case 'warfare-fitness':
      return 250;
    case 'triquest':
      return 500;
    case 'sponsor':
    default:
      return 0;
  }
}

export function formatFee(amount: number, track: RegistrationTrack): string {
  if (track === 'sponsor') return 'Sponsor / Stall Inquiry';
  return amount === 0 ? 'FREE (₹0)' : `₹${amount}`;
}
