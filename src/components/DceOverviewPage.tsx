import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Calendar,
  CheckCircle2,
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
  surfaceClass: string;
  description: string;
  route: DceRoute;
  subEvents?: { label: string; fee: string; route: DceRoute }[];
}

const SHOWCASE_CARDS: ShowcaseCard[] = [
  {
    id: 'warfare',
    tag: 'Competition · Drill & OT',
    title: 'Warfare',
    surfaceClass: 'from-[#0f172a] via-[#17365d] to-[#1e40af]',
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
    surfaceClass: 'from-[#111827] via-[#1f2937] to-[#17365d]',
    description:
      'Three-stage Services Selection Board (SSB) simulation featuring PPDT, Group Planning Exercise (GPE), and Mock Interview for defence aspirants.',
    route: '/competitions/triquest',
  },
  {
    id: 'conclave',
    tag: 'Conclave · Will update soon',
    title: 'Officer Conclave',
    surfaceClass: 'from-[#172554] via-[#17365d] to-[#0f172a]',
    description:
      'Direct interaction with invited Armed Forces officers and career guidance for Army, Navy, Air Force & Coast Guard entry schemes (Free for NCC Cadets · ₹250 for Common Person).',
    route: '/events/sessions',
  },
  {
    id: 'exhibits',
    tag: 'Exhibition · Partner Inquiry',
    title: 'Exhibition Stalls & Performances',
    surfaceClass: 'from-[#1e293b] via-[#0f172a] to-[#17365d]',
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
    <div className="bg-white text-slate-900">
      {/* 1. Institutional Hero Section */}
      <section className="relative pt-24 pb-16 lg:pt-28 lg:pb-20 bg-gradient-to-br from-[#0f172a] via-[#17365d] to-[#1e293b] text-white overflow-hidden">
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {/* Top Bar */}
          <div className="animate-hero-1 flex flex-wrap items-center justify-between gap-3">
            <a
              href="https://ncc.kumaraguru.in/"
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-white/10 hover:bg-white/15 border border-white/15 text-xs font-medium text-white transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5 transition-transform group-hover:-translate-x-0.5" />
              <span>NCC of Kumaraguru Institutions</span>
              <ArrowUpRight className="w-3.5 h-3.5 opacity-70" />
            </a>

            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-white/10 border border-white/15 text-xs font-semibold text-white">
              <Calendar className="w-3.5 h-3.5 text-sky-300" />
              <span>{EVENT_DATES}</span>
            </div>
          </div>

          {/* Main 12-Col Split */}
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left 7 cols */}
            <div className="lg:col-span-7 space-y-6">
              <div className="animate-hero-1 flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center px-3 py-1 rounded-md bg-[#cc332e] text-white text-xs font-semibold tracking-wide">
                  NCC of Kumaraguru Institutions
                </span>
                <span className="inline-flex items-center px-3 py-1 rounded-md bg-white/10 border border-white/15 text-white text-xs font-medium">
                  3-Day Flagship Expo · {EVENT_DATES_SHORT}
                </span>
              </div>

              <h1 className="animate-hero-2 text-4xl sm:text-5xl lg:text-[3.5rem] font-extrabold tracking-tight leading-[1.08] text-white">
                Defence Career Expo{' '}
                <span className="text-sky-300">2027</span>
              </h1>

              <div className="animate-hero-3 border-l-2 border-sky-400 pl-4 space-y-1.5">
                <div className="text-xs font-semibold uppercase tracking-wider text-sky-300">
                  Theme · Vanguard
                </div>
                <p className="text-base sm:text-lg font-semibold text-white">
                  {THEME_CONTENT.title}
                </p>
                <p className="text-sm sm:text-base text-slate-200 leading-relaxed max-w-xl">
                  {EXECUTIVE_SUMMARY.intro}
                </p>
              </div>

              {/* 3-Day Schedule Selector */}
              <div className="animate-hero-3 rounded-2xl bg-slate-900/65 backdrop-blur-sm border border-white/15 p-5 space-y-3.5 shadow-lg">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-medium text-slate-300">
                    Event Schedule Overview
                  </span>
                  <div className="flex gap-1.5">
                    {MISSION_DAYS.map((day, idx) => (
                      <button
                        key={day.code}
                        type="button"
                        onClick={() => setActiveDayIdx(idx)}
                        className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                          activeDayIdx === idx
                            ? 'bg-white text-slate-900 shadow-sm'
                            : 'bg-white/10 text-slate-200 hover:bg-white/20'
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
                    <div className="text-xs font-semibold text-sky-300">{activeDay.date}</div>
                    <div className="text-sm sm:text-base font-bold text-white mt-0.5">
                      {activeDay.title}
                    </div>
                    <p className="text-xs sm:text-sm text-slate-300 mt-0.5">{activeDay.detail}</p>
                  </div>
                  <span className="px-3 py-1.5 rounded-lg bg-white/10 border border-white/15 text-xs font-medium text-slate-100 shrink-0 self-start">
                    {activeDay.audience}
                  </span>
                </div>
              </div>

              {/* CTAs */}
              <div className="animate-hero-4 flex flex-wrap items-center gap-3.5 pt-1">
                <button
                  type="button"
                  onClick={() => onOpenModal('triquest')}
                  className="group inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#cc332e] hover:bg-[#b52b27] text-white text-sm font-semibold shadow-sm transition-colors"
                >
                  <span>Register for Competitions</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                </button>
                <a
                  href="#events"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-white hover:bg-slate-100 text-slate-900 text-sm font-semibold shadow-sm transition-colors"
                >
                  <span>Explore Events</span>
                </a>
              </div>
            </div>

            {/* Right 5 cols: Official Emblem Card */}
            <div className="lg:col-span-5 animate-hero-4">
              <div className="rounded-2xl bg-slate-900/70 backdrop-blur-sm border border-white/15 p-6 sm:p-7 shadow-xl space-y-5">
                <div className="flex items-center justify-between text-xs text-slate-300 font-medium">
                  <span>Kumaraguru Institutions</span>
                  <span className="text-sky-300 font-semibold">Coimbatore</span>
                </div>

                <div className="flex justify-center py-2">
                  <div className="w-52 h-52 sm:w-60 sm:h-60 rounded-2xl overflow-hidden bg-black border border-white/15 p-2 shadow-lg">
                    <img
                      src="/assets/dce-logo.jpg"
                      alt="Defence Career Expo 2027 Logo"
                      className="w-full h-full object-contain"
                    />
                  </div>
                </div>

                <div className="space-y-2.5">
                  <div className="text-xs font-medium text-slate-300 text-center">
                    Flagship Competitions
                  </div>
                  <div className="grid grid-cols-2 gap-2.5">
                    <button
                      type="button"
                      onClick={() => onNavigate('/competitions/warfare')}
                      className="rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 p-3 text-center transition-colors"
                    >
                      <div className="text-xs font-semibold text-white">Warfare</div>
                      <div className="text-xs text-sky-300 mt-0.5">Drill ₹450 · OT ₹200</div>
                    </button>
                    <button
                      type="button"
                      onClick={() => onNavigate('/competitions/triquest')}
                      className="rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 p-3 text-center transition-colors"
                    >
                      <div className="text-xs font-semibold text-white">TriQuest</div>
                      <div className="text-xs text-sky-300 mt-0.5">SSB · ₹500</div>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* At-a-Glance Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5 pt-2">
            {EVENT_AT_A_GLANCE.map((item) => (
              <div
                key={item.label}
                className="rounded-xl bg-white/[0.06] border border-white/10 p-4 transition-colors hover:bg-white/10"
              >
                <div className="text-xs font-medium text-sky-300">{item.label}</div>
                <div className="mt-1 text-sm font-semibold text-white">{item.value}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Events & Competitions SINE-Style Showcase */}
      <section id="events" className="py-16 lg:py-24 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="reveal-up flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-200 pb-6">
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-[#1d63b8]">
                Competitions &amp; Programs
              </span>
              <h2 className="mt-1 text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
                Events &amp; Competitions
              </h2>
              <p className="mt-2 text-sm sm:text-base text-slate-600 max-w-2xl">
                Overview of DCE 2027 ({EVENT_DATES_SHORT}). Click any card to view key details and
                select <strong>Explore More</strong> to open its full page.
              </p>
            </div>
          </div>

          {/* SINE IIT Bombay-Style Interactive Clean Cards (Photo-Free) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {SHOWCASE_CARDS.map((card, idx) => {
              const isExpanded = expandedCardId === card.id;

              return (
                <div
                  key={card.id}
                  style={{ transitionDelay: `${idx * 50}ms` }}
                  className="reveal-up group relative h-[290px] sm:h-[310px] rounded-2xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-xl transition-all duration-300"
                >
                  {!isExpanded ? (
                    <button
                      type="button"
                      onClick={() => setExpandedCardId(card.id)}
                      className={`relative w-full h-full text-left bg-gradient-to-br ${card.surfaceClass} p-6 sm:p-8 flex flex-col justify-between focus:outline-none`}
                    >
                      <div
                        className="pointer-events-none absolute -right-12 -top-12 w-48 h-48 rounded-full bg-white/[0.06]"
                        aria-hidden="true"
                      />

                      <div className="relative flex items-center justify-between gap-3">
                        <span className="inline-block px-3 py-1 rounded-md bg-white/15 border border-white/20 text-white text-xs font-medium">
                          {card.tag}
                        </span>
                      </div>

                      <div className="relative flex items-end justify-between gap-4">
                        <div>
                          <h3 className="text-2xl sm:text-3xl font-bold text-white leading-tight">
                            {card.title}
                          </h3>
                          {card.subEvents && (
                            <div className="mt-3 flex flex-wrap gap-2">
                              {card.subEvents.map((sub) => (
                                <span
                                  key={sub.label}
                                  className="px-2.5 py-1 rounded-md bg-white/15 border border-white/20 text-xs font-medium text-white"
                                >
                                  {sub.label} · {sub.fee}
                                </span>
                              ))}
                            </div>
                          )}
                        </div>
                        <span className="w-10 h-10 rounded-full bg-white/15 border border-white/25 text-white flex items-center justify-center shrink-0 transition-all duration-200 group-hover:translate-x-1 group-hover:bg-white group-hover:text-slate-900">
                          <ArrowRight className="w-5 h-5" />
                        </span>
                      </div>
                    </button>
                  ) : (
                    <div className="relative w-full h-full bg-gradient-to-br from-[#0f2942] via-[#17365d] to-[#1d63b8] text-white p-6 sm:p-8 flex flex-col justify-between">
                      <div className="space-y-3">
                        <div className="flex items-center justify-between gap-3">
                          <span className="px-3 py-1 rounded-md bg-white/15 border border-white/20 text-white text-xs font-semibold">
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

                        <p className="text-sm sm:text-base text-slate-100 leading-relaxed">
                          {card.description}
                        </p>

                        {card.subEvents && (
                          <div className="flex flex-wrap gap-2 pt-1">
                            {card.subEvents.map((sub) => (
                              <button
                                key={sub.label}
                                type="button"
                                onClick={() => onNavigate(sub.route)}
                                className="px-3 py-1.5 rounded-lg bg-white/15 hover:bg-white/25 border border-white/20 text-xs font-semibold text-white transition-colors"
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
                          className="px-5 py-2.5 rounded-lg bg-white hover:bg-slate-100 text-slate-900 text-xs sm:text-sm font-semibold shadow-sm transition-colors"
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

      {/* 3. Registration Fees & Eligibility */}
      <section className="py-16 lg:py-20 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="reveal-up flex flex-col lg:flex-row lg:items-end justify-between gap-5">
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-[#1d63b8]">
                Fee Structure
              </span>
              <h2 className="mt-1 text-3xl sm:text-4xl font-extrabold text-slate-900">
                Registration Fees &amp; Eligibility
              </h2>
              <p className="mt-1.5 text-sm text-slate-600 max-w-2xl">
                Switch your participant category to preview fees. NCC Cadets must provide a valid{' '}
                <strong className="text-slate-900">Regiment Number</strong>.
              </p>
            </div>

            <div className="inline-flex items-center p-1 rounded-xl bg-white border border-slate-200 shadow-sm self-start">
              <button
                type="button"
                onClick={() => setFeePreviewType('ncc-cadet')}
                className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold transition-colors ${
                  feePreviewType === 'ncc-cadet'
                    ? 'bg-[#17365d] text-white'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Shield className="w-3.5 h-3.5" />
                <span>NCC Cadet</span>
              </button>
              <button
                type="button"
                onClick={() => setFeePreviewType('common')}
                className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold transition-colors ${
                  feePreviewType === 'common'
                    ? 'bg-[#17365d] text-white'
                    : 'text-slate-600 hover:text-slate-900'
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
                  className={`reveal-up rounded-2xl border p-5 flex flex-col justify-between transition-all duration-200 ${
                    notEligible
                      ? 'bg-slate-100/80 border-slate-200 opacity-60'
                      : 'bg-white border-slate-200 shadow-sm hover:shadow-md hover:border-slate-300'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="text-xs font-medium text-slate-500">{row.category}</span>
                      <span className="px-2.5 py-0.5 rounded-md bg-slate-100 text-slate-700 text-[11px] font-semibold">
                        {row.status}
                      </span>
                    </div>
                    <h3 className="text-lg font-bold text-slate-900">{row.name}</h3>
                    <div className="mt-3 text-2xl sm:text-3xl font-extrabold text-[#17365d]">
                      {selectedFee}
                    </div>
                  </div>

                  <div className="mt-5 pt-3.5 border-t border-slate-100 flex items-center justify-between">
                    <button
                      type="button"
                      onClick={() => onNavigate(row.route)}
                      className="text-xs font-semibold text-slate-700 hover:text-[#1d63b8] inline-flex items-center gap-1"
                    >
                      <span>View Page</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                    {!notEligible && row.track !== 'visitor' && (
                      <button
                        type="button"
                        onClick={() => onOpenModal(row.track)}
                        className="px-3.5 py-1.5 rounded-lg bg-[#17365d] hover:bg-[#1d63b8] text-white text-xs font-semibold transition-colors"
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

      {/* 4. Theme, Aim & Strategic Objectives */}
      <section className="py-16 lg:py-20 bg-white text-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-8 items-start">
          <div className="reveal-up lg:col-span-5 space-y-6">
            <div className="rounded-2xl bg-[#17365d] text-white p-7 sm:p-8 space-y-4 shadow-sm">
              <div className="text-xs font-semibold uppercase tracking-wider text-sky-300">
                Theme Overview
              </div>
              <h3 className="text-2xl font-bold leading-snug">{THEME_CONTENT.title}</h3>
              <div className="space-y-3">
                {THEME_CONTENT.pillars.map((pillar) => (
                  <div
                    key={pillar.heading}
                    className="rounded-xl bg-white/10 border border-white/10 p-4"
                  >
                    <div className="text-sm font-semibold text-white">{pillar.heading}</div>
                    <p className="mt-1 text-xs sm:text-sm text-slate-200 leading-relaxed">
                      {pillar.body}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 p-6 space-y-3.5 bg-white shadow-sm">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#1d63b8]">
                <Target className="w-4 h-4" />
                <span>Our Aim</span>
              </div>
              <ul className="space-y-2.5">
                {AIMS.map((aim) => (
                  <li key={aim} className="flex items-start gap-2.5 text-sm font-medium text-slate-700">
                    <CheckCircle2 className="w-4 h-4 text-[#1d63b8] shrink-0 mt-0.5" />
                    <span>{aim}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="reveal-up lg:col-span-7 space-y-6">
            <div className="rounded-2xl border border-slate-200 p-7 bg-white space-y-5 shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#1d63b8]">
                    Core Objectives
                  </span>
                  <h3 className="mt-0.5 text-2xl font-bold text-slate-900">
                    Strategic Objectives of DCE 2027
                  </h3>
                </div>
                <span className="text-xs font-semibold px-3 py-1 rounded-md bg-slate-100 text-slate-700">
                  6 Objectives
                </span>
              </div>

              <div className="grid sm:grid-cols-2 gap-3.5">
                {OBJECTIVES.map((obj, idx) => (
                  <div
                    key={obj}
                    className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 flex items-start gap-3"
                  >
                    <span className="w-6 h-6 rounded-md bg-[#17365d] text-white text-xs font-semibold flex items-center justify-center shrink-0">
                      {idx + 1}
                    </span>
                    <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">{obj}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div className="rounded-2xl bg-slate-900 text-white p-5 flex items-start gap-3 shadow-sm">
                <MapPin className="w-5 h-5 text-sky-300 shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs font-medium text-slate-400">Venue Location</div>
                  <div className="text-sm font-semibold mt-0.5">
                    Ramanandha Adigalar Auditorium, Kumaraguru Institutions, Coimbatore
                  </div>
                </div>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-white p-5 flex items-start gap-3 shadow-sm">
                <Users className="w-5 h-5 text-[#1d63b8] shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs font-medium text-slate-500">Confirmed Dates</div>
                  <div className="text-sm font-semibold text-slate-900 mt-0.5 inline-flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-[#1d63b8]" />
                    <span>{EVENT_DATES}</span>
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
