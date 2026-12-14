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
    accentGradient: 'from-[#1a1a1a] via-[#2b1010] to-[#cc332e]/85',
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
    accentGradient: 'from-[#141414] via-[#252525] to-[#cc332e]/75',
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
      {/* 1. Centered High-Impact Hero */}
      <section className="relative pt-24 pb-16 lg:pt-28 lg:pb-20 bg-gradient-to-b from-[#161616] via-[#252525] to-[#1a0d0d] text-[#ffffff] dce-grid-dark overflow-hidden">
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
            <div className="inline-flex items-center gap-2.5 px-6 py-2 rounded-full bg-[#cc332e] text-[#ffffff] text-sm sm:text-base font-extrabold uppercase tracking-[0.16em] shadow-[0_0_28px_rgba(204,51,46,0.6)]">
              <span className="w-2.5 h-2.5 rounded-full bg-[#ffffff] animate-pulse" />
              <span>Vanguard · Towards a Stronger Strategic Horizon</span>
            </div>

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
            <h1 className="text-5xl sm:text-7xl lg:text-[6rem] font-extrabold uppercase tracking-tight leading-[0.94] text-[#ffffff]">
              Defence Career Expo{' '}
              <span className="inline-block px-4 py-0.5 rounded-tl-2xl rounded-br-2xl rounded-tr-md rounded-bl-md bg-[#cc332e] text-[#ffffff] shadow-[0_10px_30px_rgba(204,51,46,0.5)]">
                2027
              </span>
            </h1>

            <p className="text-xl sm:text-2xl font-bold text-[#ffffff]/95 max-w-3xl mx-auto">
              NCC of{' '}
              <span className="text-[#ff5752] underline decoration-[#cc332e] decoration-4 underline-offset-4">
                Kumaraguru Institutions
              </span>{' '}
              · {EVENT_DATES}
            </p>

            <p className="text-base sm:text-xl text-white/85 leading-relaxed max-w-3xl mx-auto">
              {EXECUTIVE_SUMMARY.intro}
            </p>
          </div>

          {/* Centered Bold Action Buttons */}
          <div className="animate-hero-3 flex flex-wrap items-center justify-center gap-4 pt-1">
            <button
              type="button"
              onClick={() => onOpenModal('triquest')}
              className="btn-shine inline-flex items-center gap-2.5 px-8 py-4 rounded-full bg-[#cc332e] hover:bg-[#b52b27] text-[#ffffff] text-base sm:text-lg font-extrabold shadow-[0_10px_30px_rgba(204,51,46,0.55)] hover:-translate-y-0.5 transition-all"
            >
              <span>Register for Competitions</span>
              <ArrowRight className="w-5 h-5" />
            </button>
            <a
              href="#events"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-[#ffffff] hover:bg-white/90 text-[#252525] text-base sm:text-lg font-extrabold border-2 border-[#cc332e] shadow-xl hover:-translate-y-0.5 transition-all"
            >
              <span>Explore Events</span>
            </a>
          </div>

          {/* Centered Beveled 3-Day Schedule Selector */}
          <div className="animate-hero-4 max-w-4xl mx-auto rounded-tl-[2.5rem] rounded-br-[2.5rem] rounded-tr-xl rounded-bl-xl bg-black/65 border-2 border-[#cc332e]/55 p-6 sm:p-8 text-left space-y-4 shadow-[0_12px_40px_rgba(204,51,46,0.22)]">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="text-sm sm:text-base font-extrabold uppercase tracking-wider text-[#ff6b66]">
                3-Day Event Schedule ({EVENT_DATES_SHORT})
              </span>
              <div className="flex flex-wrap gap-2">
                {MISSION_DAYS.map((day, idx) => (
                  <button
                    key={day.code}
                    type="button"
                    onClick={() => setActiveDayIdx(idx)}
                    className={`px-5 py-2 rounded-tl-xl rounded-br-xl rounded-tr-sm rounded-bl-sm text-sm font-extrabold transition-all ${
                      activeDayIdx === idx
                        ? 'bg-[#cc332e] text-[#ffffff] shadow-[0_0_15px_rgba(204,51,46,0.6)]'
                        : 'bg-white/10 text-white/80 hover:bg-white/20 hover:text-white'
                    }`}
                  >
                    {day.code}
                  </button>
                ))}
              </div>
            </div>

            <div
              key={activeDay.code}
              className="animate-page-enter flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-4 border-t border-dashed border-white/20"
            >
              <div>
                <div className="text-sm sm:text-base font-extrabold text-[#ff6b66]">
                  {activeDay.date}
                </div>
                <div className="text-xl sm:text-2xl font-extrabold text-[#ffffff] mt-0.5">
                  {activeDay.title}
                </div>
                <p className="text-base text-white/85 mt-1">{activeDay.detail}</p>
              </div>
              <span className="px-5 py-2.5 rounded-full bg-[#cc332e]/25 border border-[#cc332e]/60 text-sm font-bold text-white shrink-0 self-start sm:self-center">
                {activeDay.audience}
              </span>
            </div>
          </div>

          <div className="pt-1 flex justify-center">
            <a
              href="#events"
              aria-label="Scroll to Events & Competitions"
              className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-[#cc332e] hover:bg-[#b52b27] text-white shadow-lg transition-transform hover:translate-y-0.5"
            >
              <ChevronDown className="w-5 h-5" />
            </a>
          </div>
        </div>

        {/* Distinct Diagonal-Cut At-a-Glance Cards */}
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {EVENT_AT_A_GLANCE.map((item) => (
              <div
                key={item.label}
                className="rounded-tl-[1.75rem] rounded-br-[1.75rem] rounded-tr-md rounded-bl-md bg-black/60 border border-[#cc332e]/40 border-l-4 border-l-[#cc332e] hover:border-[#cc332e] p-5 sm:p-6 text-left transition-all hover:-translate-y-0.5 shadow-md"
              >
                <div className="text-xs sm:text-sm font-extrabold uppercase tracking-wider text-[#ff6b66]">
                  {item.label}
                </div>
                <div className="mt-1.5 text-base sm:text-lg font-bold text-[#ffffff] leading-snug">
                  {item.value}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bold Red Kinetic Marquee Strip */}
      <div className="marquee-wrapper bg-[#cc332e] text-[#ffffff] border-y-2 border-[#252525] overflow-hidden py-4 select-none shadow-md">
        <div className="animate-marquee items-center gap-8 text-base sm:text-lg font-extrabold uppercase tracking-widest">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((txt, i) => (
            <span key={`${txt}-${i}`} className="inline-flex items-center gap-8 whitespace-nowrap">
              <span>{txt}</span>
              <span className="text-[#252525] text-xl">✦</span>
            </span>
          ))}
        </div>
      </div>

      {/* 2. Events & Competitions — Beveled Tactical Interactive Panels */}
      <section id="events" className="py-16 lg:py-24 bg-[#ffffff] dce-grid-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="reveal-up text-center max-w-3xl mx-auto space-y-3">
            <span className="inline-block px-5 py-1.5 rounded-full bg-[#cc332e] text-[#ffffff] text-sm font-extrabold uppercase tracking-[0.16em] shadow-sm">
              Events &amp; Competitions
            </span>
            <h2 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold uppercase tracking-tight text-[#252525]">
              Explore DCE 2027
            </h2>
            <div className="w-16 h-1.5 bg-[#cc332e] mx-auto rounded-full" />
            <p className="text-base sm:text-xl text-[#252525]/80 font-medium">
              Overview of DCE 2027 ({EVENT_DATES_SHORT}). Tap any card to preview details, then select{' '}
              <strong className="text-[#cc332e]">Explore More</strong> to open its full page.
            </p>
          </div>

          {/* SINE-Style Interactive Panels with Distinctive Diagonal Beveled Shape */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-7 lg:gap-9">
            {SHOWCASE_CARDS.map((card, idx) => {
              const isExpanded = expandedCardId === card.id;

              return (
                <div
                  key={card.id}
                  style={{ transitionDelay: `${idx * 50}ms` }}
                  className="reveal-up group relative h-[320px] sm:h-[340px] rounded-tl-[2.75rem] rounded-br-[2.75rem] rounded-tr-xl rounded-bl-xl overflow-hidden border-2 border-[#cc332e]/85 shadow-[0_14px_35px_rgba(204,51,46,0.18)] hover:shadow-[0_18px_45px_rgba(204,51,46,0.34)] transition-all duration-300"
                >
                  {!isExpanded ? (
                    <button
                      type="button"
                      onClick={() => setExpandedCardId(card.id)}
                      className={`relative w-full h-full text-left bg-gradient-to-br ${card.accentGradient} p-7 sm:p-9 flex flex-col justify-between focus:outline-none`}
                    >
                      <div
                        className="pointer-events-none absolute -right-10 -top-10 w-52 h-52 rounded-full bg-[#cc332e]/30 blur-xl"
                        aria-hidden="true"
                      />

                      <div className="relative flex items-center justify-between gap-2">
                        <span className="inline-block px-4 py-1.5 rounded-full bg-[#cc332e] text-[#ffffff] text-sm font-extrabold tracking-wide shadow-md">
                          {card.tag}
                        </span>
                        <span className="font-display text-3xl font-extrabold text-white/25">
                          0{idx + 1}
                        </span>
                      </div>

                      <div className="relative flex items-end justify-between gap-4">
                        <div>
                          <h3 className="font-display text-4xl sm:text-5xl font-extrabold uppercase tracking-tight text-[#ffffff] leading-none">
                            {card.title}
                          </h3>
                          {card.subEvents && (
                            <div className="mt-3.5 flex flex-wrap gap-2">
                              {card.subEvents.map((sub) => (
                                <span
                                  key={sub.label}
                                  className="px-3.5 py-1 rounded-full bg-black/50 border border-[#cc332e]/60 text-sm font-bold text-[#ffffff]"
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
                    <div className="relative w-full h-full bg-gradient-to-br from-[#b82824] via-[#7e1916] to-[#1a1a1a] text-[#ffffff] p-7 sm:p-9 flex flex-col justify-between">
                      <div className="space-y-3.5">
                        <div className="flex items-center justify-between gap-3">
                          <span className="px-4 py-1.5 rounded-full bg-[#ffffff] text-[#cc332e] text-sm font-extrabold tracking-wide">
                            {card.title}
                          </span>
                          <button
                            type="button"
                            onClick={() => setExpandedCardId(null)}
                            aria-label={`Close ${card.title} preview`}
                            className="p-2 rounded-full bg-black/30 hover:bg-black/50 text-white transition-colors"
                          >
                            <X className="w-5 h-5" />
                          </button>
                        </div>

                        <p className="text-base sm:text-lg font-medium text-white/95 leading-relaxed">
                          {card.description}
                        </p>

                        {card.subEvents && (
                          <div className="flex flex-wrap gap-2 pt-1">
                            {card.subEvents.map((sub) => (
                              <button
                                key={sub.label}
                                type="button"
                                onClick={() => onNavigate(sub.route)}
                                className="px-4 py-2 rounded-xl bg-black/35 hover:bg-[#ffffff] hover:text-[#252525] border border-white/25 text-sm font-bold text-[#ffffff] transition-colors"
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
                          className="px-6 py-3 rounded-tl-xl rounded-br-xl rounded-tr-sm rounded-bl-sm bg-[#ffffff] hover:bg-[#252525] text-[#252525] hover:text-[#ffffff] text-base font-extrabold shadow-lg transition-colors"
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

      {/* 3. Fees & Eligibility — Split Pass / Ticket Board Shape (Completely Different from Standard Boxes) */}
      <section className="py-16 lg:py-24 bg-[#1c1c1c] text-[#ffffff] dce-grid-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="reveal-up text-center max-w-3xl mx-auto space-y-3">
            <span className="inline-block px-5 py-1.5 rounded-full bg-[#cc332e] text-[#ffffff] text-sm font-extrabold uppercase tracking-widest">
              Registration Fees
            </span>
            <h2 className="text-5xl sm:text-6xl font-extrabold uppercase tracking-tight">
              Fees &amp; Eligibility
            </h2>
            <div className="w-16 h-1.5 bg-[#cc332e] mx-auto rounded-full" />
            <p className="text-base sm:text-xl text-white/85">
              Switch your category to view exact fees. NCC Cadets must provide a valid{' '}
              <strong className="text-[#ffffff]">Regiment Number</strong>.
            </p>

            <div className="pt-2 inline-flex items-center p-1.5 rounded-full bg-black border-2 border-[#cc332e]/60">
              <button
                type="button"
                onClick={() => setFeePreviewType('ncc-cadet')}
                className={`inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm sm:text-base font-extrabold transition-colors ${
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
                className={`inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm sm:text-base font-extrabold transition-colors ${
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

          {/* Wide Horizontal Split Ticket-Pass Rows (2-Column Grid) */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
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
                  className={`reveal-up rounded-tl-[2.25rem] rounded-br-[2.25rem] rounded-tr-lg rounded-bl-lg border-2 overflow-hidden flex flex-col sm:flex-row transition-all duration-300 ${
                    notEligible
                      ? 'bg-white/[0.02] border-white/10 opacity-50'
                      : 'bg-black/70 border-[#cc332e]/55 hover:border-[#cc332e] shadow-[0_10px_30px_rgba(204,51,46,0.18)]'
                  }`}
                >
                  {/* Left Chamber: Event Identity & Info */}
                  <div className="flex-1 p-6 sm:p-7 flex flex-col justify-between gap-4 border-b sm:border-b-0 sm:border-r border-dashed border-[#cc332e]/45">
                    <div className="space-y-2">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span className="px-3.5 py-1 rounded-full bg-[#cc332e] text-[#ffffff] text-xs font-extrabold uppercase tracking-wider">
                          {row.status}
                        </span>
                        <span className="text-xs sm:text-sm font-bold uppercase tracking-wider text-white/70">
                          {row.category}
                        </span>
                      </div>
                      <h3 className="text-2xl sm:text-3xl font-extrabold text-[#ffffff] leading-tight">
                        {row.name}
                      </h3>
                    </div>

                    <div>
                      <button
                        type="button"
                        onClick={() => onNavigate(row.route)}
                        className="text-sm sm:text-base font-bold text-white/90 hover:text-[#ff6b66] inline-flex items-center gap-1.5"
                      >
                        <span>View Full Details</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {/* Right Chamber: Fee Stub & Register Action */}
                  <div className="sm:w-52 bg-gradient-to-b from-[#cc332e]/20 to-black/80 p-6 flex flex-row sm:flex-col items-center justify-between sm:justify-center gap-3 text-center">
                    <div>
                      <div className="text-xs font-bold uppercase tracking-wider text-white/65">
                        Entry Fee
                      </div>
                      <div className="font-display text-4xl sm:text-5xl font-extrabold tracking-wide text-[#ff5752] leading-none mt-1">
                        {selectedFee}
                      </div>
                    </div>

                    {!notEligible && row.track !== 'visitor' && (
                      <button
                        type="button"
                        onClick={() => onOpenModal(row.track)}
                        className="btn-shine sm:w-full px-5 py-2.5 rounded-full bg-[#cc332e] hover:bg-[#b52b27] text-[#ffffff] text-sm font-extrabold transition-colors shadow-md"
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

      {/* 4. Theme Vanguard, Aim & Objectives — Staggered Beveled Shapes & Bigger Wording */}
      <section className="py-16 lg:py-24 bg-[#ffffff] text-[#252525]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="reveal-up text-center max-w-3xl mx-auto space-y-3">
            <span className="inline-block px-5 py-1.5 rounded-full bg-[#cc332e] text-[#ffffff] text-sm font-extrabold uppercase tracking-[0.16em]">
              Theme &amp; Vision
            </span>
            <h2 className="text-5xl sm:text-6xl font-extrabold uppercase tracking-tight text-[#252525]">
              {THEME_CONTENT.title}
            </h2>
            <div className="w-16 h-1.5 bg-[#cc332e] mx-auto rounded-full" />
          </div>

          <div className="grid lg:grid-cols-12 gap-8 items-start">
            <div className="reveal-up lg:col-span-5 space-y-6">
              <div className="rounded-tr-[2.75rem] rounded-bl-[2.75rem] rounded-tl-xl rounded-br-xl bg-gradient-to-br from-[#252525] to-[#141414] text-[#ffffff] p-7 sm:p-8 space-y-4 border-t-4 border-[#cc332e] shadow-xl">
                <div className="text-sm font-extrabold uppercase tracking-widest text-[#ff6b66]">
                  Vanguard Pillars
                </div>
                <div className="space-y-3.5">
                  {THEME_CONTENT.pillars.map((pillar) => (
                    <div
                      key={pillar.heading}
                      className="rounded-tr-2xl rounded-bl-2xl rounded-tl-md rounded-br-md bg-white/[0.06] border-l-4 border-[#cc332e] p-5"
                    >
                      <div className="text-lg font-extrabold text-[#ffffff]">
                        {pillar.heading}
                      </div>
                      <p className="mt-1.5 text-base text-white/85 leading-relaxed">{pillar.body}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-tl-[2.5rem] rounded-br-[2.5rem] rounded-tr-xl rounded-bl-xl border-2 border-[#cc332e]/30 p-7 space-y-4 bg-[#ffffff] shadow-md">
                <div className="inline-flex items-center gap-2 text-sm font-extrabold uppercase tracking-widest text-[#cc332e]">
                  <Target className="w-5 h-5" />
                  <span>Our Aim</span>
                </div>
                <ul className="space-y-3.5">
                  {AIMS.map((aim) => (
                    <li
                      key={aim}
                      className="flex items-start gap-3 text-base sm:text-lg font-semibold text-[#252525]"
                    >
                      <CheckCircle2 className="w-5 h-5 text-[#cc332e] shrink-0 mt-1" />
                      <span>{aim}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="reveal-up lg:col-span-7 space-y-6">
              <div className="rounded-tl-[2.5rem] rounded-br-[2.5rem] rounded-tr-xl rounded-bl-xl border-2 border-[#252525]/15 p-7 sm:p-8 bg-[#ffffff] space-y-5 shadow-md">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <span className="text-sm font-extrabold uppercase tracking-widest text-[#cc332e]">
                      Core Objectives
                    </span>
                    <h3 className="text-2xl sm:text-3xl font-extrabold text-[#252525] mt-0.5">
                      Strategic Objectives of DCE 2027
                    </h3>
                  </div>
                  <span className="text-sm font-extrabold px-4 py-1.5 rounded-full bg-[#cc332e] text-[#ffffff]">
                    06 GOALS
                  </span>
                </div>

                {/* Notched Horizontal Pill-Cut Objective Strips */}
                <div className="space-y-3.5">
                  {OBJECTIVES.map((obj, idx) => (
                    <div
                      key={obj}
                      className="rounded-r-3xl rounded-l-xl border border-[#252525]/15 border-l-4 border-l-[#cc332e] hover:border-[#cc332e] bg-[#252525]/[0.025] p-4 sm:p-5 flex items-center gap-4 transition-all hover:translate-x-1"
                    >
                      <span className="font-display w-10 h-10 rounded-full bg-[#cc332e] text-[#ffffff] text-xl font-extrabold flex items-center justify-center shrink-0">
                        0{idx + 1}
                      </span>
                      <p className="text-base sm:text-lg text-[#252525]/90 leading-snug font-semibold">
                        {obj}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div className="rounded-tl-[2rem] rounded-br-[2rem] rounded-tr-md rounded-bl-md bg-[#252525] text-[#ffffff] p-6 flex items-start gap-3.5 border-l-4 border-[#cc332e] shadow-md">
                  <MapPin className="w-6 h-6 text-[#cc332e] shrink-0 mt-0.5" />
                  <div>
                    <div className="text-xs sm:text-sm font-extrabold uppercase tracking-wider text-[#ff6b66]">
                      Venue Location
                    </div>
                    <div className="text-base sm:text-lg font-bold mt-1 leading-snug">
                      Ramanandha Adigalar Auditorium, Kumaraguru Institutions, Coimbatore
                    </div>
                  </div>
                </div>
                <div className="rounded-tl-[2rem] rounded-br-[2rem] rounded-tr-md rounded-bl-md border-2 border-[#cc332e]/35 bg-[#ffffff] p-6 flex items-start gap-3.5 shadow-md">
                  <Users className="w-6 h-6 text-[#cc332e] shrink-0 mt-0.5" />
                  <div>
                    <div className="text-xs sm:text-sm font-extrabold uppercase tracking-wider text-[#cc332e]">
                      Confirmed Dates
                    </div>
                    <div className="text-base sm:text-lg font-bold text-[#252525] mt-1 inline-flex items-center gap-2">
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
