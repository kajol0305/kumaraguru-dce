import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  ChevronDown,
  MapPin,
  Shield,
  Target,
  UserCheck,
  Users,
  X,
} from 'lucide-react';
import {
  AIMS,
  DceRoute,
  EVENT_AT_A_GLANCE,
  EVENT_DATES,
  EVENT_DATES_SHORT,
  EXECUTIVE_SUMMARY,
  OBJECTIVES,
  PRICING_TABLE,
  THEME_CONTENT,
} from '../data/dceData';
import { ParticipantType, RegistrationTrack } from '../types/registration';

interface DceOverviewPageProps {
  onNavigate: (route: DceRoute) => void;
  onOpenModal: (track?: RegistrationTrack) => void;
}

const MISSION_DAYS = [
  {
    code: 'DAY 01',
    date: 'FEBRUARY 9, 2027',
    title: 'College & Cadet Conclave',
    detail:
      'Opening ceremony, Officer Conclave career briefings, defence stalls, and initial competition heats.',
    audience: 'College Students · Defence Aspirants · NCC Cadets',
  },
  {
    code: 'DAY 02',
    date: 'FEBRUARY 10, 2027',
    title: 'TriQuest & Warfare Finals · Officer Conclave',
    detail: 'TriQuest & Warfare Finals alongside Officer Conclave.',
    audience: 'College Students · Defence Aspirants · NCC Cadets',
  },
  {
    code: 'DAY 03',
    date: 'FEBRUARY 11, 2027',
    title: 'School Outreach Horizon',
    detail:
      'Dedicated Armed Forces career awareness & live exhibition tour exclusively for school students.',
    audience: 'Exclusively for School Students',
  },
];

const MARQUEE_ITEMS = [
  'DEFENCE CAREER EXPO 2027',
  'FEB 9 · 10 · 11, 2027',
  'VANGUARD: TOWARDS A STRONGER STRATEGIC HORIZON',
  'WARFARE DRILL · ₹450',
  'WARFARE OT · ₹200',
  'TRIQUEST SSB · ₹500',
  'OFFICER CONCLAVE · WILL UPDATE SOON',
  'NCC OF KUMARAGURU INSTITUTIONS',
];

interface ShowcaseCard {
  id: string;
  tag: string;
  title: string;
  accentGradient: string;
  description: string;
  route: DceRoute;
  subEvents?: { label: string; fee: string; route: DceRoute }[];
}

const SHOWCASE_CARDS: ShowcaseCard[] = [
  {
    id: 'warfare',
    tag: 'Competition · Drill & OT',
    title: 'Warfare',
    accentGradient: 'from-[#1a1a1a] via-[#2b1010] to-[#cc332e]/80',
    description:
      'Flagship tactical competition bringing together Contingent Drill (₹450 · 1 registration per contingent) and Obstacle Training / OT (₹200) under one unified arena.',
    route: '/competitions/warfare',
    subEvents: [
      { label: 'Contingent Drill', fee: '₹450', route: '/competitions/warfare-drill' },
      { label: 'Obstacle Training (OT)', fee: '₹200', route: '/competitions/warfare-ot' },
    ],
  },
  {
    id: 'triquest',
    tag: 'Competition · ₹500',
    title: 'TriQuest',
    accentGradient: 'from-[#252525] via-[#3a1212] to-[#b82824]',
    description:
      'Three-stage Services Selection Board (SSB) simulation featuring PPDT, Group Planning Exercise (GPE), and Mock Interview for defence aspirants.',
    route: '/competitions/triquest',
  },
  {
    id: 'conclave',
    tag: 'Conclave · Will update soon',
    title: 'Officer Conclave',
    accentGradient: 'from-[#141414] via-[#252525] to-[#cc332e]/70',
    description:
      'Direct interaction with invited Armed Forces officers and career guidance for Army, Navy, Air Force & Coast Guard entry schemes (Free for NCC Cadets · ₹250 for Common Person).',
    route: '/events/sessions',
  },
  {
    id: 'exhibits',
    tag: 'Exhibition · Partner Inquiry',
    title: 'Exhibition Stalls & Performances',
    accentGradient: 'from-[#2a1212] via-[#1f1f1f] to-[#991f1b]',
    description:
      'Service & organisation stalls across Armed Forces and paramilitary units, indigenous defence technology showcases, and live demonstrations.',
    route: '/events/exhibits',
  },
];

export const DceOverviewPage: React.FC<DceOverviewPageProps> = ({
  onNavigate,
  onOpenModal,
}) => {
  const [activeDayIdx, setActiveDayIdx] = useState(0);
  const [expandedCardId, setExpandedCardId] = useState<string | null>(null);
  const [feePreviewType, setFeePreviewType] = useState<ParticipantType>('ncc-cadet');

  const activeDay = MISSION_DAYS[activeDayIdx];

  useEffect(() => {
    const els = document.querySelectorAll('.reveal-up');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="bg-[#ffffff] text-[#252525]">
      {/* 1. Centered High-Impact Hero (Black / Rich Red / White) */}
      <section className="relative pt-24 pb-16 lg:pt-28 lg:pb-20 bg-gradient-to-b from-[#161616] via-[#252525] to-[#1a0d0d] text-[#ffffff] dce-grid-dark overflow-hidden">
        {/* Dramatic Red Radial Glows */}
        <div
          className="pointer-events-none absolute -top-20 left-1/2 -translate-x-1/2 w-[44rem] h-[28rem] rounded-full bg-[#cc332e]/30 blur-3xl animate-pulse"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2 w-[60rem] h-[14rem] bg-gradient-to-t from-[#cc332e]/20 to-transparent blur-2xl"
          aria-hidden="true"
        />

        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-7">
          {/* Centered Top Theme Ribbon + Emblem */}
          <div className="animate-hero-1 flex flex-col items-center gap-5">
            <div className="inline-flex items-center gap-2.5 px-5 py-2 rounded-full bg-[#cc332e] text-[#ffffff] text-xs sm:text-sm font-bold uppercase tracking-[0.18em] shadow-[0_0_28px_rgba(204,51,46,0.6)]">
              <span className="w-2.5 h-2.5 rounded-full bg-[#ffffff] animate-pulse" />
              <span>Vanguard · Towards a Stronger Strategic Horizon</span>
            </div>

            {/* Centered DCE Emblem with Red Pulse Ring */}
            <div className="relative flex justify-center">
              <div
                className="animate-radar absolute inset-0 m-auto w-32 h-32 sm:w-36 sm:h-36 rounded-2xl border-2 border-[#cc332e]/70 pointer-events-none"
                aria-hidden="true"
              />
              <div className="animate-float-slow relative w-32 h-32 sm:w-36 sm:h-36 rounded-2xl overflow-hidden bg-black border-2 border-[#cc332e] p-1.5 shadow-[0_0_35px_rgba(204,51,46,0.45)]">
                <img
                  src="/assets/dce-logo.jpg"
                  alt="Defence Career Expo 2027 Logo"
                  className="w-full h-full object-contain"
                />
              </div>
            </div>
          </div>

          {/* Centered Giant Display Headline */}
          <div className="animate-hero-2 space-y-4">
            <h1 className="text-5xl sm:text-7xl lg:text-[5.75rem] font-extrabold uppercase tracking-tight leading-[0.94] text-[#ffffff]">
              Defence Career Expo{' '}
              <span className="inline-block px-4 py-0.5 rounded-xl bg-[#cc332e] text-[#ffffff] shadow-[0_10px_30px_rgba(204,51,46,0.5)]">
                2027
              </span>
            </h1>

            <p className="text-lg sm:text-2xl font-bold text-[#ffffff]/95 max-w-3xl mx-auto">
              NCC of{' '}
              <span className="text-[#ff5752] underline decoration-[#cc332e] decoration-4 underline-offset-4">
                Kumaraguru Institutions
              </span>{' '}
              · {EVENT_DATES}
            </p>

            <p className="text-base sm:text-lg text-white/80 leading-relaxed max-w-2xl mx-auto">
              {EXECUTIVE_SUMMARY.intro}
            </p>
          </div>

          {/* Centered Bold Action Buttons */}
          <div className="animate-hero-3 flex flex-wrap items-center justify-center gap-4 pt-1">
            <button
              type="button"
              onClick={() => onOpenModal('triquest')}
              className="btn-shine inline-flex items-center gap-2.5 px-8 py-4 rounded-full bg-[#cc332e] hover:bg-[#b52b27] text-[#ffffff] text-base font-extrabold shadow-[0_10px_30px_rgba(204,51,46,0.55)] hover:-translate-y-0.5 transition-all"
            >
              <span>Register for Competitions</span>
              <ArrowRight className="w-5 h-5" />
            </button>
            <a
              href="#events"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-[#ffffff] hover:bg-white/90 text-[#252525] text-base font-extrabold border-2 border-[#cc332e] shadow-xl hover:-translate-y-0.5 transition-all"
            >
              <span>Explore Events</span>
            </a>
          </div>

          {/* Centered 3-Day Schedule Selector */}
          <div className="animate-hero-4 max-w-3xl mx-auto rounded-3xl bg-black/60 border-2 border-[#cc332e]/50 p-5 sm:p-6 text-left space-y-4 shadow-[0_12px_40px_rgba(204,51,46,0.22)]">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs sm:text-sm font-bold uppercase tracking-wider text-[#ff6b66]">
                3-Day Event Schedule ({EVENT_DATES_SHORT})
              </span>
              <div className="flex flex-wrap gap-2">
                {MISSION_DAYS.map((day, idx) => (
                  <button
                    key={day.code}
                    type="button"
                    onClick={() => setActiveDayIdx(idx)}
                    className={`px-4 py-1.5 rounded-full text-xs sm:text-sm font-extrabold transition-all ${
                      activeDayIdx === idx
                        ? 'bg-[#cc332e] text-[#ffffff] shadow-[0_0_15px_rgba(204,51,46,0.6)]'
                        : 'bg-white/10 text-white/75 hover:bg-white/20 hover:text-white'
                    }`}
                  >
                    {day.code}
                  </button>
                ))}
              </div>
            </div>

            <div
              key={activeDay.code}
              className="animate-page-enter flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-3 border-t border-white/15"
            >
              <div>
                <div className="text-xs sm:text-sm font-bold text-[#ff6b66]">{activeDay.date}</div>
                <div className="text-lg sm:text-xl font-extrabold text-[#ffffff] mt-0.5">
                  {activeDay.title}
                </div>
                <p className="text-sm text-white/80 mt-0.5">{activeDay.detail}</p>
              </div>
              <span className="px-4 py-2 rounded-full bg-[#cc332e]/20 border border-[#cc332e]/50 text-xs sm:text-sm font-bold text-white shrink-0 self-start sm:self-center">
                {activeDay.audience}
              </span>
            </div>
          </div>

          <div className="pt-1 flex justify-center">
            <a
              href="#events"
              aria-label="Scroll to Events & Competitions"
              className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-[#cc332e] hover:bg-[#b52b27] text-white shadow-lg transition-transform hover:translate-y-0.5"
            >
              <ChevronDown className="w-5 h-5" />
            </a>
          </div>
        </div>

        {/* Centered At-a-Glance Cards */}
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {EVENT_AT_A_GLANCE.map((item) => (
              <div
                key={item.label}
                className="rounded-2xl bg-black/55 border border-[#cc332e]/35 hover:border-[#cc332e] p-5 text-center transition-all hover:-translate-y-0.5 shadow-md"
              >
                <div className="text-xs font-extrabold uppercase tracking-wider text-[#ff6b66]">
                  {item.label}
                </div>
                <div className="mt-1.5 text-base font-bold text-[#ffffff]">{item.value}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bold Red Kinetic Marquee Strip */}
      <div className="marquee-wrapper bg-[#cc332e] text-[#ffffff] border-y-2 border-[#252525] overflow-hidden py-3.5 select-none shadow-md">
        <div className="animate-marquee items-center gap-8 text-sm sm:text-base font-extrabold uppercase tracking-widest">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((txt, i) => (
            <span key={`${txt}-${i}`} className="inline-flex items-center gap-8 whitespace-nowrap">
              <span>{txt}</span>
              <span className="text-[#252525] text-lg">✦</span>
            </span>
          ))}
        </div>
      </div>

      {/* 2. Events & Competitions — Centered Header & Bold Black-Red Interactive Cards */}
      <section id="events" className="py-16 lg:py-24 bg-[#ffffff] dce-grid-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="reveal-up text-center max-w-3xl mx-auto space-y-3">
            <span className="inline-block px-4 py-1.5 rounded-full bg-[#cc332e] text-[#ffffff] text-xs font-extrabold uppercase tracking-[0.18em] shadow-sm">
              Events &amp; Competitions
            </span>
            <h2 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold uppercase tracking-tight text-[#252525]">
              Explore DCE 2027
            </h2>
            <div className="w-16 h-1.5 bg-[#cc332e] mx-auto rounded-full" />
            <p className="text-base sm:text-lg text-[#252525]/75">
              Overview of DCE 2027 ({EVENT_DATES_SHORT}). Tap any card to preview details, then select{' '}
              <strong className="text-[#cc332e]">Explore More</strong> to open its full page.
            </p>
          </div>

          {/* SINE-Style Interactive Expand Cards in Rich Black + Red + White (Photo-Free, No NCC tags) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {SHOWCASE_CARDS.map((card, idx) => {
              const isExpanded = expandedCardId === card.id;

              return (
                <div
                  key={card.id}
                  style={{ transitionDelay: `${idx * 50}ms` }}
                  className="reveal-up group relative h-[300px] sm:h-[320px] rounded-3xl overflow-hidden border-2 border-[#cc332e]/80 shadow-[0_14px_35px_rgba(204,51,46,0.18)] hover:shadow-[0_18px_45px_rgba(204,51,46,0.34)] transition-all duration-300"
                >
                  {!isExpanded ? (
                    <button
                      type="button"
                      onClick={() => setExpandedCardId(card.id)}
                      className={`relative w-full h-full text-left bg-gradient-to-br ${card.accentGradient} p-7 sm:p-8 flex flex-col justify-between focus:outline-none`}
                    >
                      <div
                        className="pointer-events-none absolute -right-10 -top-10 w-52 h-52 rounded-full bg-[#cc332e]/30 blur-xl"
                        aria-hidden="true"
                      />

                      <div className="relative flex items-center justify-between gap-2">
                        <span className="inline-block px-4 py-1.5 rounded-full bg-[#cc332e] text-[#ffffff] text-xs sm:text-sm font-extrabold tracking-wide shadow-md">
                          {card.tag}
                        </span>
                      </div>

                      <div className="relative flex items-end justify-between gap-4">
                        <div>
                          <h3 className="font-display text-4xl sm:text-5xl font-extrabold uppercase tracking-tight text-[#ffffff] leading-none">
                            {card.title}
                          </h3>
                          {card.subEvents && (
                            <div className="mt-3 flex flex-wrap gap-2">
                              {card.subEvents.map((sub) => (
                                <span
                                  key={sub.label}
                                  className="px-3 py-1 rounded-full bg-black/45 border border-[#cc332e]/60 text-xs sm:text-sm font-bold text-[#ffffff]"
                                >
                                  {sub.label} · {sub.fee}
                                </span>
                              ))}
                            </div>
                          )}
                        </div>
                        <span className="w-12 h-12 rounded-full bg-[#cc332e] border-2 border-white/30 text-[#ffffff] flex items-center justify-center shrink-0 transition-all duration-300 group-hover:translate-x-1 group-hover:bg-[#ffffff] group-hover:text-[#cc332e]">
                          <ArrowRight className="w-6 h-6" />
                        </span>
                      </div>
                    </button>
                  ) : (
                    <div className="relative w-full h-full bg-gradient-to-br from-[#b82824] via-[#7e1916] to-[#1a1a1a] text-[#ffffff] p-7 sm:p-8 flex flex-col justify-between">
                      <div className="space-y-3.5">
                        <div className="flex items-center justify-between gap-3">
                          <span className="px-3.5 py-1 rounded-full bg-[#ffffff] text-[#cc332e] text-xs sm:text-sm font-extrabold tracking-wide">
                            {card.title}
                          </span>
                          <button
                            type="button"
                            onClick={() => setExpandedCardId(null)}
                            aria-label={`Close ${card.title} preview`}
                            className="p-2 rounded-full bg-black/30 hover:bg-black/50 text-white transition-colors"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </div>

                        <p className="text-sm sm:text-base font-medium text-white/95 leading-relaxed">
                          {card.description}
                        </p>

                        {card.subEvents && (
                          <div className="flex flex-wrap gap-2 pt-1">
                            {card.subEvents.map((sub) => (
                              <button
                                key={sub.label}
                                type="button"
                                onClick={() => onNavigate(sub.route)}
                                className="px-3.5 py-1.5 rounded-xl bg-black/35 hover:bg-[#ffffff] hover:text-[#252525] border border-white/25 text-xs sm:text-sm font-bold text-[#ffffff] transition-colors"
                              >
                                {sub.label} ({sub.fee}) →
                              </button>
                            ))}
                          </div>
                        )}
                      </div>

                      <div className="flex items-center justify-end pt-2">
                        <button
                          type="button"
                          onClick={() => onNavigate(card.route)}
                          className="px-6 py-2.5 rounded-xl bg-[#ffffff] hover:bg-[#252525] text-[#252525] hover:text-[#ffffff] text-sm font-extrabold shadow-lg transition-colors"
                        >
                          Explore More
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Dynamic Crimson Hazard Divider */}
      <div className="h-3 w-full dce-hazard-stripe" aria-hidden="true" />

      {/* 3. Registration Fees & Eligibility */}
      <section className="py-16 lg:py-24 bg-[#1c1c1c] text-[#ffffff] dce-grid-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="reveal-up text-center max-w-2xl mx-auto space-y-3">
            <span className="inline-block px-4 py-1.5 rounded-full bg-[#cc332e] text-[#ffffff] text-xs font-extrabold uppercase tracking-widest">
              Registration Fees
            </span>
            <h2 className="text-4xl sm:text-6xl font-extrabold uppercase tracking-tight">
              Fees &amp; Eligibility
            </h2>
            <div className="w-16 h-1.5 bg-[#cc332e] mx-auto rounded-full" />
            <p className="text-base text-white/80">
              Switch your category to view exact fees. NCC Cadets must provide a valid{' '}
              <strong className="text-[#ffffff]">Regiment Number</strong>.
            </p>

            <div className="pt-2 inline-flex items-center p-1.5 rounded-full bg-black border-2 border-[#cc332e]/50">
              <button
                type="button"
                onClick={() => setFeePreviewType('ncc-cadet')}
                className={`inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full text-xs sm:text-sm font-extrabold transition-colors ${
                  feePreviewType === 'ncc-cadet'
                    ? 'bg-[#cc332e] text-[#ffffff]'
                    : 'text-white/75 hover:text-white'
                }`}
              >
                <Shield className="w-4 h-4" />
                <span>NCC Cadet</span>
              </button>
              <button
                type="button"
                onClick={() => setFeePreviewType('common')}
                className={`inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full text-xs sm:text-sm font-extrabold transition-colors ${
                  feePreviewType === 'common'
                    ? 'bg-[#cc332e] text-[#ffffff]'
                    : 'text-white/75 hover:text-white'
                }`}
              >
                <UserCheck className="w-4 h-4" />
                <span>Common Person</span>
              </button>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {PRICING_TABLE.map((row, idx) => {
              const selectedFee =
                feePreviewType === 'ncc-cadet' ? row.nccFee : row.commonFee;
              const notEligible =
                feePreviewType === 'common' &&
                (row.track === 'warfare-drill' || row.track === 'warfare-ot');

              return (
                <div
                  key={`${row.track}-${feePreviewType}`}
                  style={{ transitionDelay: `${idx * 40}ms` }}
                  className={`reveal-up rounded-3xl border-2 p-6 flex flex-col justify-between text-center transition-all duration-300 ${
                    notEligible
                      ? 'bg-white/[0.02] border-white/10 opacity-50'
                      : 'bg-black/60 border-[#cc332e]/45 hover:border-[#cc332e] hover:-translate-y-1 shadow-[0_8px_28px_rgba(204,51,46,0.18)]'
                  }`}
                >
                  <div>
                    <span className="inline-block px-3 py-1 rounded-full bg-[#cc332e] text-[#ffffff] text-[11px] font-extrabold uppercase tracking-wider mb-3">
                      {row.status}
                    </span>
                    <div className="text-xs font-bold uppercase tracking-wider text-white/65">
                      {row.category}
                    </div>
                    <h3 className="mt-1.5 text-xl font-extrabold text-[#ffffff]">{row.name}</h3>
                    <div className="mt-3 font-display text-5xl font-extrabold tracking-wide text-[#ff5752]">
                      {selectedFee}
                    </div>
                  </div>

                  <div className="mt-6 pt-4 border-t border-white/15 flex items-center justify-between">
                    <button
                      type="button"
                      onClick={() => onNavigate(row.route)}
                      className="text-xs sm:text-sm font-bold text-white/85 hover:text-[#ff6b66] inline-flex items-center gap-1"
                    >
                      <span>View Page</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                    {!notEligible && row.track !== 'visitor' && (
                      <button
                        type="button"
                        onClick={() => onOpenModal(row.track)}
                        className="btn-shine px-4 py-2 rounded-full bg-[#cc332e] hover:bg-[#b52b27] text-[#ffffff] text-xs font-extrabold transition-colors"
                      >
                        Register
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Theme Vanguard, Aim & Objectives */}
      <section className="py-16 lg:py-24 bg-[#ffffff] text-[#252525]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="reveal-up text-center max-w-3xl mx-auto space-y-3">
            <span className="inline-block px-4 py-1.5 rounded-full bg-[#cc332e] text-[#ffffff] text-xs font-extrabold uppercase tracking-[0.18em]">
              Theme &amp; Vision
            </span>
            <h2 className="text-4xl sm:text-6xl font-extrabold uppercase tracking-tight text-[#252525]">
              {THEME_CONTENT.title}
            </h2>
            <div className="w-16 h-1.5 bg-[#cc332e] mx-auto rounded-full" />
          </div>

          <div className="grid lg:grid-cols-12 gap-8 items-start">
            <div className="reveal-up lg:col-span-5 space-y-6">
              <div className="rounded-3xl bg-gradient-to-br from-[#252525] to-[#141414] text-[#ffffff] p-7 sm:p-8 space-y-4 border-t-4 border-[#cc332e] shadow-xl">
                <div className="text-xs font-extrabold uppercase tracking-widest text-[#ff6b66]">
                  Vanguard Pillars
                </div>
                <div className="space-y-3">
                  {THEME_CONTENT.pillars.map((pillar) => (
                    <div
                      key={pillar.heading}
                      className="rounded-2xl bg-white/[0.06] border-l-4 border-[#cc332e] p-4"
                    >
                      <div className="text-base font-extrabold text-[#ffffff]">
                        {pillar.heading}
                      </div>
                      <p className="mt-1 text-sm text-white/80 leading-relaxed">{pillar.body}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-3xl border-2 border-[#cc332e]/25 p-6 sm:p-7 space-y-4 bg-[#ffffff] shadow-md">
                <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-extrabold uppercase tracking-widest text-[#cc332e]">
                  <Target className="w-4 h-4" />
                  <span>Our Aim</span>
                </div>
                <ul className="space-y-3">
                  {AIMS.map((aim) => (
                    <li
                      key={aim}
                      className="flex items-start gap-2.5 text-sm sm:text-base font-semibold text-[#252525]"
                    >
                      <CheckCircle2 className="w-5 h-5 text-[#cc332e] shrink-0 mt-0.5" />
                      <span>{aim}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="reveal-up lg:col-span-7 space-y-6">
              <div className="rounded-3xl border-2 border-[#252525]/15 p-7 sm:p-8 bg-[#ffffff] space-y-5 shadow-md">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <span className="text-xs font-extrabold uppercase tracking-widest text-[#cc332e]">
                      Core Objectives
                    </span>
                    <h3 className="text-2xl sm:text-3xl font-extrabold text-[#252525] mt-0.5">
                      Strategic Objectives of DCE 2027
                    </h3>
                  </div>
                  <span className="text-xs font-extrabold px-3.5 py-1.5 rounded-full bg-[#cc332e] text-[#ffffff]">
                    06 GOALS
                  </span>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  {OBJECTIVES.map((obj, idx) => (
                    <div
                      key={obj}
                      className="rounded-2xl border border-[#252525]/15 hover:border-[#cc332e] bg-[#252525]/[0.02] p-4 sm:p-5 flex items-start gap-3 transition-all hover:-translate-y-0.5"
                    >
                      <span className="w-8 h-8 rounded-lg bg-[#cc332e] text-[#ffffff] text-sm font-extrabold flex items-center justify-center shrink-0">
                        0{idx + 1}
                      </span>
                      <p className="text-sm text-[#252525]/85 leading-relaxed font-medium">{obj}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div className="rounded-2xl bg-[#252525] text-[#ffffff] p-5 sm:p-6 flex items-start gap-3 border-l-4 border-[#cc332e] shadow-md">
                  <MapPin className="w-6 h-6 text-[#cc332e] shrink-0 mt-0.5" />
                  <div>
                    <div className="text-xs font-bold uppercase tracking-wider text-[#ff6b66]">
                      Venue Location
                    </div>
                    <div className="text-sm sm:text-base font-bold mt-1">
                      Ramanandha Adigalar Auditorium, Kumaraguru Institutions, Coimbatore
                    </div>
                  </div>
                </div>
                <div className="rounded-2xl border-2 border-[#cc332e]/30 bg-[#ffffff] p-5 sm:p-6 flex items-start gap-3 shadow-md">
                  <Users className="w-6 h-6 text-[#cc332e] shrink-0 mt-0.5" />
                  <div>
                    <div className="text-xs font-bold uppercase tracking-wider text-[#cc332e]">
                      Confirmed Dates
                    </div>
                    <div className="text-sm sm:text-base font-bold text-[#252525] mt-1 inline-flex items-center gap-1.5">
                      <Calendar className="w-4 h-4 text-[#cc332e]" />
                      <span>{EVENT_DATES}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
