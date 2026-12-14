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
    code: 'Day 01',
    date: 'February 9, 2027',
    title: 'College & Cadet Conclave',
    detail:
      'Opening ceremony, Officer Conclave career briefings, defence stalls, and initial competition heats.',
    audience: 'College Students · Defence Aspirants · NCC Cadets',
  },
  {
    code: 'Day 02',
    date: 'February 10, 2027',
    title: 'TriQuest & Warfare Finals · Officer Conclave',
    detail: 'TriQuest & Warfare Finals alongside Officer Conclave.',
    audience: 'College Students · Defence Aspirants · NCC Cadets',
  },
  {
    code: 'Day 03',
    date: 'February 11, 2027',
    title: 'School Outreach Horizon',
    detail:
      'Dedicated Armed Forces career awareness & live exhibition tour exclusively for school students.',
    audience: 'Exclusively for School Students',
  },
];

interface ShowcaseCard {
  id: string;
  tag: string;
  title: string;
  description: string;
  route: DceRoute;
  subEvents?: { label: string; fee: string; route: DceRoute }[];
}

const SHOWCASE_CARDS: ShowcaseCard[] = [
  {
    id: 'warfare',
    tag: 'Competition · Drill & OT',
    title: 'Warfare',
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
    description:
      'Three-stage Services Selection Board (SSB) simulation featuring PPDT, Group Planning Exercise (GPE), and Mock Interview for defence aspirants.',
    route: '/competitions/triquest',
  },
  {
    id: 'conclave',
    tag: 'Conclave · Will update soon',
    title: 'Officer Conclave',
    description:
      'Direct interaction with invited Armed Forces officers and career guidance for Army, Navy, Air Force & Coast Guard entry schemes (Free for NCC Cadets · ₹250 for Common Person).',
    route: '/events/sessions',
  },
  {
    id: 'exhibits',
    tag: 'Exhibition · Partner Inquiry',
    title: 'Exhibition Stalls & Performances',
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
      {/* 1. Centered Institutional Hero (matching ncc.kumaraguru.in layout in Black, Red & White DCE theme) */}
      <section className="relative pt-28 pb-16 lg:pt-32 lg:pb-20 bg-[#252525] text-[#ffffff] dce-grid-dark overflow-hidden">
        <div
          className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[36rem] h-[22rem] rounded-full bg-[#cc332e]/20 blur-3xl"
          aria-hidden="true"
        />

        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
          {/* Centered Top Pill Badge (like ncc.kumaraguru.in) */}
          <div className="animate-hero-1 flex flex-col items-center gap-4">
            <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#ffffff] text-[#252525] text-xs font-bold uppercase tracking-[0.16em] shadow-sm">
              <span className="inline-flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-[#cc332e]" />
                <span className="w-2 h-2 rounded-full bg-[#252525]" />
              </span>
              <span>Vanguard · Towards a Stronger Strategic Horizon</span>
            </div>

            {/* Centered DCE Emblem */}
            <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl overflow-hidden bg-black border-2 border-[#cc332e] p-1.5 shadow-xl">
              <img
                src="/assets/dce-logo.jpg"
                alt="Defence Career Expo 2027 Logo"
                className="w-full h-full object-contain"
              />
            </div>
          </div>

          {/* Centered Bold Headline & Theme Subtitle */}
          <div className="animate-hero-2 space-y-4">
            <h1 className="text-5xl sm:text-7xl lg:text-[5.25rem] font-extrabold uppercase tracking-tight leading-[0.95] text-[#ffffff]">
              Defence Career Expo{' '}
              <span className="text-[#cc332e]">2027</span>
            </h1>

            <p className="text-base sm:text-xl font-semibold text-white/90 max-w-2xl mx-auto">
              NCC of{' '}
              <span className="underline decoration-[#cc332e] decoration-2 underline-offset-4 font-bold text-[#ffffff]">
                Kumaraguru Institutions
              </span>{' '}
              · {EVENT_DATES}
            </p>

            <p className="text-sm sm:text-base text-white/75 leading-relaxed max-w-2xl mx-auto">
              {EXECUTIVE_SUMMARY.intro}
            </p>
          </div>

          {/* Centered Primary Action Buttons */}
          <div className="animate-hero-3 flex flex-wrap items-center justify-center gap-3.5">
            <button
              type="button"
              onClick={() => onOpenModal('triquest')}
              className="btn-shine inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#cc332e] hover:bg-[#b52b27] text-[#ffffff] text-sm font-bold shadow-lg transition-colors"
            >
              <span>Register for Competitions</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <a
              href="#events"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#ffffff] hover:bg-white/90 text-[#252525] text-sm font-bold shadow-lg transition-colors"
            >
              <span>Explore Events</span>
            </a>
          </div>

          {/* Centered 3-Day Schedule Selector Card */}
          <div className="animate-hero-4 max-w-3xl mx-auto rounded-3xl bg-black/50 border border-white/15 p-5 sm:p-6 text-left space-y-4 shadow-xl">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs font-bold uppercase tracking-wider text-white/70">
                Event Schedule ({EVENT_DATES_SHORT})
              </span>
              <div className="flex flex-wrap gap-1.5">
                {MISSION_DAYS.map((day, idx) => (
                  <button
                    key={day.code}
                    type="button"
                    onClick={() => setActiveDayIdx(idx)}
                    className={`px-4 py-1.5 rounded-full text-xs font-bold transition-colors ${
                      activeDayIdx === idx
                        ? 'bg-[#cc332e] text-[#ffffff]'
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
              className="animate-page-enter flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-3 border-t border-white/10"
            >
              <div>
                <div className="text-xs font-bold text-[#cc332e]">{activeDay.date}</div>
                <div className="text-base font-bold text-[#ffffff] mt-0.5">{activeDay.title}</div>
                <p className="text-xs sm:text-sm text-white/75 mt-0.5">{activeDay.detail}</p>
              </div>
              <span className="px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-xs font-semibold text-white shrink-0 self-start sm:self-center">
                {activeDay.audience}
              </span>
            </div>
          </div>

          {/* Centered Scroll Indicator */}
          <div className="pt-2 flex justify-center">
            <a
              href="#events"
              aria-label="Scroll to Events & Competitions"
              className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-white/10 hover:bg-[#cc332e] text-white transition-colors"
            >
              <ChevronDown className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Centered At-a-Glance Grid */}
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {EVENT_AT_A_GLANCE.map((item) => (
              <div
                key={item.label}
                className="rounded-2xl bg-white/[0.05] border border-white/15 p-4 text-center hover:border-[#cc332e] transition-colors"
              >
                <div className="text-[11px] font-bold uppercase tracking-wider text-[#cc332e]">
                  {item.label}
                </div>
                <div className="mt-1 text-sm font-bold text-[#ffffff]">{item.value}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Events & Competitions — Centered Header & SINE-Style Interactive Cards (Black/Red/White, Photo-Free, No NCC tags) */}
      <section id="events" className="py-16 lg:py-24 bg-[#ffffff]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="reveal-up text-center max-w-2xl mx-auto space-y-3">
            <span className="inline-block px-4 py-1.5 rounded-md bg-[#252525] text-[#ffffff] text-[11px] font-bold uppercase tracking-[0.18em]">
              Events &amp; Competitions
            </span>
            <h2 className="text-4xl sm:text-6xl font-extrabold uppercase tracking-tight text-[#252525]">
              Explore DCE 2027
            </h2>
            <div className="w-12 h-1 bg-[#cc332e] mx-auto" />
            <p className="text-sm sm:text-base text-[#252525]/70">
              Overview of DCE 2027 ({EVENT_DATES_SHORT}). Tap any card to view details and select{' '}
              <strong>Explore More</strong> to open its full page.
            </p>
          </div>

          {/* SINE-Style Interactive Expand Cards in Black / Red / White (Photo-Free, No NCC tags) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {SHOWCASE_CARDS.map((card, idx) => {
              const isExpanded = expandedCardId === card.id;

              return (
                <div
                  key={card.id}
                  style={{ transitionDelay: `${idx * 50}ms` }}
                  className="reveal-up group relative h-[280px] sm:h-[300px] rounded-3xl overflow-hidden border border-[#252525]/15 shadow-sm hover:shadow-xl transition-all duration-300"
                >
                  {!isExpanded ? (
                    <button
                      type="button"
                      onClick={() => setExpandedCardId(card.id)}
                      className="relative w-full h-full text-left bg-gradient-to-br from-[#252525] via-[#1b1b1b] to-[#121212] p-6 sm:p-8 flex flex-col justify-between focus:outline-none"
                    >
                      <div
                        className="pointer-events-none absolute -right-12 -top-12 w-44 h-44 rounded-full bg-[#cc332e]/20"
                        aria-hidden="true"
                      />

                      <div className="relative">
                        <span className="inline-block px-3 py-1 rounded-full bg-[#cc332e] text-[#ffffff] text-xs font-bold tracking-wide">
                          {card.tag}
                        </span>
                      </div>

                      <div className="relative flex items-end justify-between gap-4">
                        <div>
                          <h3 className="text-2xl sm:text-3xl font-extrabold text-[#ffffff] leading-tight">
                            {card.title}
                          </h3>
                          {card.subEvents && (
                            <div className="mt-2.5 flex flex-wrap gap-2">
                              {card.subEvents.map((sub) => (
                                <span
                                  key={sub.label}
                                  className="px-2.5 py-0.5 rounded-full bg-white/10 border border-white/20 text-xs font-semibold text-[#ffffff]"
                                >
                                  {sub.label} · {sub.fee}
                                </span>
                              ))}
                            </div>
                          )}
                        </div>
                        <span className="w-11 h-11 rounded-full bg-white/10 border border-white/25 text-[#ffffff] flex items-center justify-center shrink-0 transition-all duration-300 group-hover:translate-x-1 group-hover:bg-[#cc332e] group-hover:border-[#cc332e]">
                          <ArrowRight className="w-5 h-5" />
                        </span>
                      </div>
                    </button>
                  ) : (
                    <div className="relative w-full h-full bg-gradient-to-br from-[#252525] via-[#2b1717] to-[#141414] text-[#ffffff] p-6 sm:p-8 flex flex-col justify-between">
                      <div className="space-y-3">
                        <div className="flex items-center justify-between gap-3">
                          <span className="px-3 py-1 rounded-full bg-[#cc332e] text-[#ffffff] text-xs font-bold tracking-wide">
                            {card.title}
                          </span>
                          <button
                            type="button"
                            onClick={() => setExpandedCardId(null)}
                            aria-label={`Close ${card.title} preview`}
                            className="p-1.5 rounded-full bg-white/10 hover:bg-white/20 text-white/80 hover:text-white transition-colors"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </div>

                        <p className="text-sm sm:text-base text-white/90 leading-relaxed">
                          {card.description}
                        </p>

                        {card.subEvents && (
                          <div className="flex flex-wrap gap-2 pt-1">
                            {card.subEvents.map((sub) => (
                              <button
                                key={sub.label}
                                type="button"
                                onClick={() => onNavigate(sub.route)}
                                className="px-3 py-1.5 rounded-xl bg-white/10 hover:bg-[#cc332e] border border-white/20 text-xs font-bold text-[#ffffff] transition-colors"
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
                          className="px-5 py-2.5 rounded-xl bg-[#ffffff] hover:bg-[#cc332e] text-[#252525] hover:text-[#ffffff] text-xs sm:text-sm font-bold shadow-md transition-colors"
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

      {/* 3. Registration Fees & Eligibility (Black / Red / White) */}
      <section className="py-16 lg:py-20 bg-[#252525] text-[#ffffff]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="reveal-up text-center max-w-2xl mx-auto space-y-3">
            <span className="inline-block px-3.5 py-1 rounded-md bg-[#cc332e] text-[#ffffff] text-[11px] font-bold uppercase tracking-widest">
              Registration Fees
            </span>
            <h2 className="text-4xl sm:text-5xl font-extrabold uppercase tracking-tight">
              Registration Fees &amp; Eligibility
            </h2>
            <div className="w-12 h-1 bg-[#cc332e] mx-auto" />
            <p className="text-sm text-white/75">
              Switch your category to view exact fees. NCC Cadets must provide a valid{' '}
              <strong className="text-[#ffffff]">Regiment Number</strong>.
            </p>

            <div className="pt-2 inline-flex items-center p-1.5 rounded-full bg-black/60 border border-white/20">
              <button
                type="button"
                onClick={() => setFeePreviewType('ncc-cadet')}
                className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold transition-colors ${
                  feePreviewType === 'ncc-cadet'
                    ? 'bg-[#cc332e] text-[#ffffff]'
                    : 'text-white/70 hover:text-white'
                }`}
              >
                <Shield className="w-3.5 h-3.5" />
                <span>NCC Cadet</span>
              </button>
              <button
                type="button"
                onClick={() => setFeePreviewType('common')}
                className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold transition-colors ${
                  feePreviewType === 'common'
                    ? 'bg-[#cc332e] text-[#ffffff]'
                    : 'text-white/70 hover:text-white'
                }`}
              >
                <UserCheck className="w-3.5 h-3.5" />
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
                  className={`reveal-up rounded-3xl border p-6 flex flex-col justify-between text-center transition-all duration-300 ${
                    notEligible
                      ? 'bg-white/[0.02] border-white/10 opacity-55'
                      : 'bg-black/45 border-white/15 hover:border-[#cc332e] hover:-translate-y-1'
                  }`}
                >
                  <div>
                    <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#cc332e]/20 text-[#cc332e] text-[10px] font-bold uppercase tracking-wider mb-3">
                      {row.status}
                    </span>
                    <div className="text-[11px] font-semibold uppercase tracking-wider text-white/60">
                      {row.category}
                    </div>
                    <h3 className="mt-1 text-lg font-extrabold text-[#ffffff]">{row.name}</h3>
                    <div className="mt-3 font-display text-4xl font-extrabold tracking-wide text-[#cc332e]">
                      {selectedFee}
                    </div>
                  </div>

                  <div className="mt-5 pt-4 border-t border-white/10 flex items-center justify-between">
                    <button
                      type="button"
                      onClick={() => onNavigate(row.route)}
                      className="text-xs font-bold text-white/80 hover:text-[#cc332e] inline-flex items-center gap-1"
                    >
                      <span>View Page</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                    {!notEligible && row.track !== 'visitor' && (
                      <button
                        type="button"
                        onClick={() => onOpenModal(row.track)}
                        className="px-3.5 py-1.5 rounded-full bg-[#cc332e] hover:bg-[#b52b27] text-[#ffffff] text-[11px] font-bold transition-colors"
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

      {/* 4. Theme Vanguard, Aim & Objectives (Centered institutional card grid like ncc.kumaraguru.in) */}
      <section className="py-16 lg:py-24 bg-[#ffffff] text-[#252525]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="reveal-up text-center max-w-3xl mx-auto space-y-3">
            <span className="inline-block px-4 py-1.5 rounded-md bg-[#252525] text-[#ffffff] text-[11px] font-bold uppercase tracking-[0.18em]">
              Theme &amp; Vision
            </span>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold uppercase tracking-tight text-[#252525]">
              {THEME_CONTENT.title}
            </h2>
            <div className="w-12 h-1 bg-[#cc332e] mx-auto" />
          </div>

          <div className="grid lg:grid-cols-12 gap-8 items-start">
            <div className="reveal-up lg:col-span-5 space-y-6">
              <div className="rounded-3xl bg-[#252525] text-[#ffffff] p-7 sm:p-8 space-y-4 shadow-md">
                <div className="text-xs font-bold uppercase tracking-widest text-[#cc332e]">
                  Vanguard Pillars
                </div>
                <div className="space-y-3">
                  {THEME_CONTENT.pillars.map((pillar) => (
                    <div
                      key={pillar.heading}
                      className="rounded-2xl bg-white/5 border-l-4 border-[#cc332e] p-4"
                    >
                      <div className="text-sm font-bold text-[#ffffff]">{pillar.heading}</div>
                      <p className="mt-1 text-xs sm:text-sm text-white/75 leading-relaxed">
                        {pillar.body}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-3xl border border-[#252525]/15 p-6 space-y-3.5 bg-[#ffffff] shadow-sm">
                <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#cc332e]">
                  <Target className="w-4 h-4" />
                  <span>Our Aim</span>
                </div>
                <ul className="space-y-2.5">
                  {AIMS.map((aim) => (
                    <li
                      key={aim}
                      className="flex items-start gap-2.5 text-sm font-semibold text-[#252525]"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#cc332e] shrink-0 mt-0.5" />
                      <span>{aim}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="reveal-up lg:col-span-7 space-y-6">
              <div className="rounded-3xl border border-[#252525]/15 p-7 bg-[#ffffff] space-y-5 shadow-sm">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <span className="text-xs font-bold uppercase tracking-widest text-[#cc332e]">
                      Core Objectives
                    </span>
                    <h3 className="text-2xl font-extrabold text-[#252525]">
                      Strategic Objectives of DCE 2027
                    </h3>
                  </div>
                  <span className="text-xs font-bold px-3 py-1 rounded-full bg-[#cc332e] text-[#ffffff]">
                    06 Goals
                  </span>
                </div>

                <div className="grid sm:grid-cols-2 gap-3.5">
                  {OBJECTIVES.map((obj, idx) => (
                    <div
                      key={obj}
                      className="rounded-2xl border border-[#252525]/10 bg-[#252525]/[0.02] hover:border-[#cc332e] p-4 flex items-start gap-3 transition-colors"
                    >
                      <span className="w-7 h-7 rounded-lg bg-[#252525] text-[#ffffff] text-xs font-bold flex items-center justify-center shrink-0">
                        0{idx + 1}
                      </span>
                      <p className="text-xs sm:text-sm text-[#252525]/85 leading-relaxed">{obj}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div className="rounded-2xl bg-[#252525] text-[#ffffff] p-5 flex items-start gap-3 shadow-sm">
                  <MapPin className="w-5 h-5 text-[#cc332e] shrink-0 mt-0.5" />
                  <div>
                    <div className="text-[10px] font-bold uppercase tracking-wider text-white/60">
                      Venue Location
                    </div>
                    <div className="text-sm font-bold mt-0.5">
                      Ramanandha Adigalar Auditorium, Kumaraguru Institutions, Coimbatore
                    </div>
                  </div>
                </div>
                <div className="rounded-2xl border border-[#252525]/15 bg-[#ffffff] p-5 flex items-start gap-3 shadow-sm">
                  <Users className="w-5 h-5 text-[#cc332e] shrink-0 mt-0.5" />
                  <div>
                    <div className="text-[10px] font-bold uppercase tracking-wider text-[#252525]/60">
                      Confirmed Dates
                    </div>
                    <div className="text-sm font-bold text-[#252525] mt-0.5 inline-flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-[#cc332e]" />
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
