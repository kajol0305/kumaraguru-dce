import { ParticipantType, RegistrationTrack } from '../types/registration';

export type DceRoute =
  | '/'
  | '/events/sessions'
  | '/competitions/warfare'
  | '/competitions/warfare-drill'
  | '/competitions/warfare-ot'
  | '/competitions/triquest'
  | '/events/exhibits';

export const EVENT_DATES = 'February 9, 10 & 11, 2027';
export const EVENT_DATES_SHORT = 'Feb 9, 10 & 11, 2027';

// Drop in your payment link(s) here once received.
export const PAYMENT_LINKS: Partial<Record<RegistrationTrack, string>> = {
  // 'warfare-drill': 'https://...',
  // 'warfare-ot': 'https://...',
  // 'triquest': 'https://...',
};

export interface GlanceItem {
  label: string;
  value: string;
}

export const EVENT_AT_A_GLANCE: GlanceItem[] = [
  { label: 'Event Dates', value: 'February 9, 10 & 11, 2027' },
  { label: 'Venue', value: 'Ramanandha Adigalar Auditorium' },
  { label: 'Organiser', value: 'NCC of KI' },
  { label: 'Duration', value: '3 Days' },
  { label: 'Participants', value: 'Students, NCC cadets and defence aspirants' },
  {
    label: 'Event Format',
    value: 'Defence career guidance, officer interaction, defence stalls and competitions',
  },
];

export const EXECUTIVE_SUMMARY = {
  intro:
    'A defence-focused educational and career-awareness event that brings students into direct interaction with invited defence officers and representatives from the Indian Army, Navy, Air Force, Coast Guard and paramilitary organisations.',
  schedule: [
    {
      days: 'Days 1 & 2 · Feb 9 & 10, 2027',
      audience: 'College students, defence aspirants and NCC cadets',
    },
    {
      days: 'Day 3 · Feb 11, 2027',
      audience: 'Exclusively for school students',
    },
  ],
  deliveredThrough: [
    'Officer Conclave',
    'Interactive discussions',
    'Institutional stalls',
    'Student competitions',
  ],
};

export const THEME_CONTENT = {
  title: 'VANGUARD: Towards a Stronger Strategic Horizon',
  pillars: [
    {
      heading: 'Vanguard',
      body: 'Symbolises leadership, courage and the spirit of being at the forefront.',
    },
    {
      heading: 'Towards a Stronger Strategic Horizon',
      body: 'Reflects the importance of strengthening defence capabilities, embracing technological advancements and preparing for emerging national security challenges.',
    },
  ],
  statement:
    "Aligned with India's vision of a stronger, secure and strategically prepared nation, the theme aims to inspire young minds, create awareness of diverse defence career opportunities and encourage the next generation to contribute towards India's defence and national security.",
};

export const AIMS = [
  'Connects students with India’s defence community',
  'Improves awareness of defence careers and national security',
  'Introduces participants to emerging defence technologies and innovations',
];

export const OBJECTIVES = [
  'Create awareness of career opportunities in the Army, Navy, Air Force, Coast Guard and paramilitary organisations.',
  'Enable direct interaction between students and serving or retired defence officers.',
  'Provide reliable guidance on eligibility, entry routes, selection processes, training and career progression.',
  'Introduce students to the roles of defence organisations and the wider national-security ecosystem.',
  'Showcase indigenous defence technologies, products and innovations through defence stalls.',
  'Encourage leadership, teamwork, communication, problem-solving and strategic thinking through competitions.',
];

export interface EventPageSpec {
  id: string;
  route: DceRoute;
  category: 'Event' | 'Competition';
  comingSoon?: boolean;
  statusNote?: string;
  title: string;
  subtitle: string;
  audience: string;
  feeSummary: string;
  overviewDesc: string;
  registerTrack: RegistrationTrack;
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
    comingSoon: true,
    statusNote: 'Will update soon',
    title: 'Officer Conclave',
    subtitle: 'Will update soon · Feb 9, 10 & 11, 2027',
    audience: 'NCC Cadets (Free) · Common Person (₹250)',
    feeSummary: 'Will update soon',
    overviewDesc:
      'Direct interaction with invited Armed Forces officers and career guidance during the Officer Conclave. Full schedule and registration will be updated soon.',
    registerTrack: 'visitor',
    highlights: [
      'Officer Conclave schedule, guest officers & registration: Will update soon',
      'Event Dates: February 9, 10 & 11, 2027',
      'Venue: Ramanandha Adigalar Auditorium, Kumaraguru Institutions',
      'Fee Structure: Free for NCC Cadets (with Regiment Number) · ₹250 for Common Person',
    ],
    details: [
      {
        heading: 'Officer Conclave Update Status',
        points: [
          'Will update soon — detailed speaker lineup, Officer Conclave timings for Feb 9, 10 & 11, 2027, and conclave registration opening will be announced shortly.',
          'Days 1 & 2 (Feb 9 & 10, 2027): College students, defence aspirants and NCC cadets.',
          'Day 3 (Feb 11, 2027): Exclusively for school students.',
        ],
      },
    ],
    feeBreakdown: [
      {
        label: 'NCC Cadets',
        fee: 'FREE (₹0)',
        note: 'Valid NCC Regiment Number required once Officer Conclave registration opens.',
      },
      {
        label: 'Common Person / Students',
        fee: '₹250',
        note: 'Applicable for non-NCC participants once Officer Conclave registration opens.',
      },
    ],
  },
  {
    id: 'warfare-drill',
    route: '/competitions/warfare-drill',
    category: 'Competition',
    title: 'Warfare — Contingent Drill',
    subtitle: 'NCC Cadet Competition · Feb 9–11, 2027',
    audience: 'NCC Cadets (1 Registration Per Contingent)',
    feeSummary: '₹450',
    overviewDesc:
      'Precision squad and contingent drill competition testing discipline, coordination, command bearing, and turnout among NCC contingents. Only one person (Contingent Commander) needs to register per contingent.',
    registerTrack: 'warfare-drill',
    highlights: [
      'One registration per contingent is sufficient — only the Contingent Commander needs to register for the squad',
      'Exclusive to NCC Cadets (Regiment Number, Unit, Wing & Rank required)',
      'Tests turn-out, marching precision, word of command, and squad cohesion',
      'Registration fee: ₹450 per contingent · Event Dates: February 9, 10 & 11, 2027',
    ],
    details: [
      {
        heading: 'Competition Format & Rules',
        points: [
          'One Registration Per Contingent: Only 1 person (Contingent Commander / Team Lead) needs to submit the registration form on behalf of the entire squad.',
          'Contingents perform ceremonial inspection, squad march-past, and command sequences.',
          'Judged on turnout, synchronization, drill discipline, and commander bearing.',
          'Participants must carry their valid NCC Cadet ID / Institution ID and Regiment Number.',
        ],
      },
      {
        heading: 'Required Registration Details',
        points: [
          'Contingent Commander Full Name, Email, Phone & Alternate Contact (1 entry covers the full contingent).',
          'College / Institution, Department & Year, Gender.',
          'NCC Unit / Battalion, Wing (Army / Navy / Air), Rank, and Regiment Number.',
          'Contingent size and squad member names / regiment numbers.',
        ],
      },
    ],
    feeBreakdown: [
      {
        label: 'Warfare — Drill Competition',
        fee: '₹450',
        note: 'One registration per contingent is sufficient. NCC Regiment Number mandatory; payment link will be updated shortly.',
      },
    ],
  },
  {
    id: 'warfare-ot',
    route: '/competitions/warfare-ot',
    category: 'Competition',
    title: 'Warfare — Obstacle Training (OT)',
    subtitle: 'NCC Cadet Competition · Feb 9–11, 2027',
    audience: 'NCC Cadets (Regiment Number Required)',
    feeSummary: '₹200',
    overviewDesc:
      'Tactical obstacle course challenge designed to test physical agility, stamina, balance, and courage under timed NCC standards.',
    registerTrack: 'warfare-ot',
    highlights: [
      'Exclusive to NCC Cadets (Regiment Number, Unit, Wing & Rank required)',
      'Timed obstacle course evaluating speed, endurance, and technique',
      'Registration fee: ₹200 (payment link will be updated once received)',
      'Event Dates: February 9, 10 & 11, 2027',
    ],
    details: [
      {
        heading: 'Course Overview & Safety',
        points: [
          'Participants negotiate structured military-style obstacles in standard NCC / PT kit.',
          'Evaluated on completion time, obstacle clearance accuracy, and safety compliance.',
          'Medical fitness declaration and valid NCC Cadet ID are mandatory on reporting.',
        ],
      },
      {
        heading: 'Required Registration Details',
        points: [
          'Full Name, Email, Phone & Emergency Contact Number.',
          'College / Institution, Department & Year, Gender.',
          'NCC Unit / Battalion, Wing (Army / Navy / Air), Rank, and Regiment Number.',
        ],
      },
    ],
    feeBreakdown: [
      {
        label: 'Warfare — OT Competition',
        fee: '₹200',
        note: 'NCC Regiment Number mandatory. Payment link will be updated shortly.',
      },
    ],
  },
  {
    id: 'triquest',
    route: '/competitions/triquest',
    category: 'Competition',
    title: 'TriQuest',
    subtitle: 'For Defence Aspirants · SSB Selection Competition · Feb 9–11, 2027',
    audience: 'Defence Aspirants & NCC Cadets',
    feeSummary: '₹500',
    overviewDesc:
      'Three-stage Services Selection Board (SSB) simulation featuring PPDT, Group Planning Exercise (GPE), and Mock Interview.',
    registerTrack: 'triquest',
    highlights: [
      'Open to defence aspirants, college students, and NCC cadets',
      'Covers leadership, communication, problem-solving and strategic thinking',
      'Registration fee: ₹500 (payment link will be updated once received)',
      'Event Dates: February 9, 10 & 11, 2027',
    ],
    details: [
      {
        heading: 'Competition Stages',
        points: [
          'Stage 1 — Picture Perception & Discussion Test (PPDT): Individual story writing and group narration.',
          'Stage 2 — Group Planning Exercise (GPE): Tactical problem analysis and collaborative solution briefing.',
          'Stage 3 — Personal / Mock Interview: One-on-one officer-style assessment and constructive feedback.',
        ],
      },
      {
        heading: 'Required Registration Details',
        points: [
          'Full Name, Email, Phone & Alternate Contact, Gender.',
          'College / Institution, Department & Year of Study.',
          'Participant Category (NCC Cadet or Common Person) — Regiment Number, Unit, Wing & Rank if NCC Cadet.',
        ],
      },
    ],
    feeBreakdown: [
      {
        label: 'TriQuest Competition',
        fee: '₹500',
        note: 'Applies to all participants. Payment link will be updated shortly.',
      },
    ],
  },
  {
    id: 'exhibits',
    route: '/events/exhibits',
    category: 'Event',
    title: 'Exhibition Stalls & Performances',
    subtitle: 'Service Stalls, Defence Tech & Live Demonstrations',
    audience: 'Expo Visitors, Institutions & Defence Partners',
    feeSummary: 'Partner Inquiry · Feb 9–11, 2027',
    overviewDesc:
      'Service & organisation stalls, indigenous defence technology & startup stalls, and live demonstrations by defence units.',
    registerTrack: 'sponsor',
    highlights: [
      'Service & organisation stalls: Army, Navy, Air Force, Coast Guard & Paramilitary',
      'Defence technology & startup stalls: Aerospace, robotics, unmanned systems & simulation',
      'Performances & demonstrations by defence units',
      'Event Dates: February 9, 10 & 11, 2027',
    ],
    details: [
      {
        heading: 'Exhibition Zones',
        points: [
          'Service & Organisation Stalls: Direct information desks with representatives from the Army, Navy, Air Force, Coast Guard and Paramilitary forces.',
          'Defence Technology & Startup Stalls: Aerospace, robotics, unmanned systems, electronics, communications, simulation and indigenous manufacturing.',
          'Performances & Demonstrations: Live displays by defence units (subject to confirmation, availability and official approval).',
        ],
      },
      {
        heading: 'Partner & Stall Inquiries',
        points: [
          'Defence startups, coaching institutions, and industry partners can submit an institutional stall or sponsorship inquiry.',
        ],
      },
    ],
    feeBreakdown: [
      {
        label: 'Partner / Exhibition Stall',
        fee: 'Partner Inquiry',
        note: 'Submit an organization inquiry for institutional or startup stalls.',
      },
    ],
  },
];

export interface PricingRow {
  track: RegistrationTrack;
  name: string;
  category: string;
  nccFee: string;
  commonFee: string;
  status: string;
  route: DceRoute;
}

export const PRICING_TABLE: PricingRow[] = [
  {
    track: 'visitor',
    name: 'Officer Conclave & Expo Pass',
    category: 'Event',
    nccFee: 'FREE (₹0)',
    commonFee: '₹250',
    status: 'Will update soon',
    route: '/events/sessions',
  },
  {
    track: 'warfare-drill',
    name: 'Warfare — Drill',
    category: 'Competition',
    nccFee: '₹450',
    commonFee: 'NCC Cadets Only',
    status: 'Registration Open',
    route: '/competitions/warfare-drill',
  },
  {
    track: 'warfare-ot',
    name: 'Warfare — OT',
    category: 'Competition',
    nccFee: '₹200',
    commonFee: 'NCC Cadets Only',
    status: 'Registration Open',
    route: '/competitions/warfare-ot',
  },
  {
    track: 'triquest',
    name: 'TriQuest',
    category: 'Competition',
    nccFee: '₹500',
    commonFee: '₹500',
    status: 'Registration Open',
    route: '/competitions/triquest',
  },
];

export function calculateRegistrationFee(
  track: RegistrationTrack,
  participantType: ParticipantType
): number {
  switch (track) {
    case 'visitor':
      return participantType === 'ncc-cadet' ? 0 : 250;
    case 'warfare-drill':
      return 450;
    case 'warfare-ot':
      return 200;
    case 'triquest':
      return 500;
    case 'warfare-fitness':
      return 200;
    case 'sponsor':
    default:
      return 0;
  }
}

export function formatFee(amount: number, track: RegistrationTrack): string {
  if (track === 'sponsor') return 'Partner Inquiry';
  return amount === 0 ? 'FREE (₹0)' : `₹${amount}`;
}
