import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Calendar,
  CheckCircle2,
  Compass,
  Crosshair,
  MapPin,
  Radar,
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
    date: 'FEB 9, 2027',
    title: 'College & Cadet Conclave',
    detail:
      'Opening ceremony, Officer Conclave career briefings, defence stalls, and initial competition heats.',
    audience: 'College Students · Defence Aspirants · NCC Cadets',
  },
  {
    code: 'DAY 02',
    date: 'FEB 10, 2027',
    title: 'TriQuest & Warfare Finals · Officer Conclave',
    detail: 'TriQuest & Warfare Finals alongside Officer Conclave.',
    audience: 'College Students · Defence Aspirants · NCC Cadets',
  },
  {
    code: 'DAY 03',
    date: 'FEB 11, 2027',
    title: 'School Outreach Horizon',
    detail:
      'Dedicated Armed Forces career awareness & live exhibition tour exclusively for school students.',
    audience: 'Exclusively for School Students',
  },
];

const MARQUEE_ITEMS = [
  'DEFENCE CAREER EXPO 2027',
  'ARMY · NAVY · AIR FORCE · COAST GUARD',
  'FEB 9 · 10 · 11, 2027',
  'THEME: VANGUARD — STRONGER STRATEGIC HORIZON',
  'WARFARE DRILL · ₹450',
  'WARFARE OT · ₹200',
  'TRIQUEST SSB · ₹500',
  'OFFICER CONCLAVE · WILL UPDATE SOON',
];

const SERVICE_BRANCHES = [
  { label: 'INDIAN ARMY', sector: 'LAND OPERATIONS' },
  { label: 'INDIAN NAVY', sector: 'MARITIME COMMAND' },
  { label: 'INDIAN AIR FORCE', sector: 'AEROSPACE DEFENCE' },
  { label: 'COAST GUARD', sector: 'COASTAL SECURITY' },
];

interface ShowcaseCard {
  id: string;
  code: string;
  tag: string;
  title: string;
  description: string;
  route: DceRoute;
  subEvents?: { label: string; fee: string; route: DceRoute }[];
}

const SHOWCASE_CARDS: ShowcaseCard[] = [
  {
    id: 'warfare',
    code: '01',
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
    code: '02',
    tag: 'Competition · ₹500',
    title: 'TriQuest',
    description:
      'Three-stage Services Selection Board (SSB) simulation featuring PPDT, Group Planning Exercise (GPE), and Mock Interview for defence aspirants.',
    route: '/competitions/triquest',
  },
  {
    id: 'conclave',
    code: '03',
    tag: 'Conclave · Will update soon',
    title: 'Officer Conclave',
    description:
      'Direct interaction with invited Armed Forces officers and career guidance for Army, Navy, Air Force & Coast Guard entry schemes (Free for NCC Cadets · ₹250 for Common Person).',
    route: '/events/sessions',
  },
  {
    id: 'exhibits',
    code: '04',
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
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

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

  const handleCardMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: -py * 10, y: px * 10 });
  };

  return (
    <div className="bg-[#ffffff] text-[#252525]">
      {/* 1. Defence Expo Tactical Command Hero with Centered Crest */}
      <section className="relative pt-24 pb-16 lg:pt-28 lg:pb-20 bg-[#252525] text-[#ffffff] dce-grid-dark overflow-hidden">
        <div
          className="pointer-events-none select-none absolute -bottom-8 left-1/2 -translate-x-1/2 text-[6rem] sm:text-[11rem] lg:text-[14rem] font-black tracking-tighter text-white/[0.025] leading-none whitespace-nowrap"
          aria-hidden="true"
        >
          VANGUARD 2027
        </div>
        <div
          className="pointer-events-none absolute top-10 left-1/2 -translate-x-1/2 w-[36rem] h-[24rem] rounded-full bg-[#cc332e]/20 blur-3xl animate-pulse"
          aria-hidden="true"
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {/* Top Telemetry Strip */}
          <div className="animate-hero-1 flex flex-wrap items-center justify-between gap-3">
            <a
              href="https://ncc.kumaraguru.in/"
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 hover:bg-[#cc332e] border border-white/20 text-xs font-bold text-[#ffffff] transition-all duration-200"
            >
              <ArrowLeft className="w-3.5 h-3.5 transition-transform group-hover:-translate-x-0.5" />
              <span>NCC of Kumaraguru Institutions</span>
              <ArrowUpRight className="w-3 h-3 opacity-75" />
            </a>

            <div className="hidden md:inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-white/60">
              <Compass className="w-3.5 h-3.5 text-[#cc332e]" />
              <span>11.08° N · 76.99° E · COIMBATORE</span>
            </div>

            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-black/60 border border-[#cc332e]/60 text-[11px] font-extrabold tracking-wider text-white shadow-[0_0_20px_rgba(204,51,46,0.25)]">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#cc332e] opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#cc332e]" />
              </span>
              <span>{EVENT_DATES_SHORT.toUpperCase()}</span>
            </div>
          </div>

          {/* Centered Emblem + Title Showcase */}
          <div className="text-center max-w-4xl mx-auto space-y-6">
            {/* Centered Official Logo inside Defence Reticle Frame */}
            <div className="animate-hero-1 flex flex-col items-center gap-4">
              <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-[#cc332e] text-[#ffffff] text-[11px] font-extrabold uppercase tracking-[0.2em] shadow-[3px_3px_0px_#ffffff]">
                <Radar className="w-3.5 h-3.5" />
                <span>National Defence Career Exhibition · Kumaraguru</span>
              </div>

              <div
                onMouseMove={handleCardMouseMove}
                onMouseLeave={() => setTilt({ x: 0, y: 0 })}
                style={{
                  transform: `perspective(900px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
                  transition: 'transform 180ms ease-out',
                }}
                className="relative p-4 sm:p-5 flex items-center justify-center"
              >
                {/* Rotating tactical radar ring */}
                <div
                  className="absolute inset-0 m-auto w-48 h-48 sm:w-56 sm:h-56 rounded-full border border-dashed border-[#cc332e]/60 animate-[spin_24s_linear_infinite] pointer-events-none"
                  aria-hidden="true"
                />
                {/* Corner Reticle Brackets */}
                <div className="relative p-3 bg-black/80 border border-white/15 rounded-3xl shadow-[8px_8px_0px_#cc332e]">
                  <span className="absolute -top-1.5 -left-1.5 w-4 h-4 border-t-2 border-l-2 border-[#cc332e]" />
                  <span className="absolute -top-1.5 -right-1.5 w-4 h-4 border-t-2 border-r-2 border-[#cc332e]" />
                  <span className="absolute -bottom-1.5 -left-1.5 w-4 h-4 border-b-2 border-l-2 border-[#cc332e]" />
                  <span className="absolute -bottom-1.5 -right-1.5 w-4 h-4 border-b-2 border-r-2 border-[#cc332e]" />

                  <div className="w-36 h-36 sm:w-44 sm:h-44 rounded-2xl overflow-hidden bg-black border-2 border-[#cc332e]/80 p-1.5">
                    <img
                      src="/assets/dce-logo.jpg"
                      alt="Defence Career Expo 2027 Logo"
                      className="w-full h-full object-contain"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Centered Main Title */}
            <div className="animate-hero-2 space-y-3">
              <h1 className="text-4xl sm:text-6xl lg:text-[4.5rem] font-black tracking-tight leading-[0.98] text-[#ffffff]">
                DEFENCE CAREER EXPO{' '}
                <span className="inline-block px-3.5 py-0.5 bg-[#cc332e] text-[#ffffff] -rotate-1 shadow-[5px_5px_0px_#ffffff]">
                  2027
                </span>
              </h1>

              {/* Service Domain Bar */}
              <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
                {SERVICE_BRANCHES.map((svc) => (
                  <div
                    key={svc.label}
                    className="px-3 py-1 rounded-md bg-white/[0.06] border border-white/15 text-[10px] sm:text-[11px] font-bold tracking-widest text-white/85"
                  >
                    <span className="text-[#cc332e] mr-1.5">◆</span>
                    {svc.label}
                  </div>
                ))}
              </div>
            </div>

            {/* Centered CTAs */}
            <div className="animate-hero-3 flex flex-wrap items-center justify-center gap-4 pt-1">
              <button
                type="button"
                onClick={() => onOpenModal('triquest')}
                className="btn-shine group inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#cc332e] hover:bg-[#b52b27] text-[#ffffff] text-sm font-extrabold tracking-wide shadow-[5px_5px_0px_#ffffff] hover:shadow-[2px_2px_0px_#ffffff] hover:translate-x-[3px] hover:translate-y-[3px] transition-all duration-200"
              >
                <span>Register for Competitions</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </button>
              <a
                href="#events"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#ffffff] hover:bg-white/90 text-[#252525] text-sm font-extrabold border-2 border-[#ffffff] shadow-[5px_5px_0px_#cc332e] hover:shadow-[2px_2px_0px_#cc332e] hover:translate-x-[3px] hover:translate-y-[3px] transition-all duration-200"
              >
                <span>Explore Expo Arena</span>
              </a>
            </div>
          </div>

          {/* Balanced 2-Column Command Briefing & Operations Schedule */}
          <div className="animate-hero-3 grid lg:grid-cols-12 gap-6 items-stretch">
            {/* Left: Theme Vanguard Brief */}
            <div className="lg:col-span-5 rounded-2xl bg-black/50 border-2 border-white/15 border-l-4 border-l-[#cc332e] p-5 sm:p-6 flex flex-col justify-between space-y-3 shadow-[6px_6px_0px_rgba(255,255,255,0.12)]">
              <div className="space-y-2">
                <div className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-[0.18em] text-[#cc332e]">
                  <Crosshair className="w-3.5 h-3.5" />
                  <span>Theme · Vanguard</span>
                </div>
                <p className="text-base sm:text-lg font-extrabold text-[#ffffff]">
                  {THEME_CONTENT.title}
                </p>
                <p className="text-xs sm:text-sm text-white/80 leading-relaxed">
                  {EXECUTIVE_SUMMARY.intro}
                </p>
              </div>
              <div className="pt-2 border-t border-white/10 flex flex-wrap gap-2 text-[11px] font-bold text-white/75">
                <span className="text-[#cc332e]">HOST:</span> NCC OF KUMARAGURU INSTITUTIONS · COIMBATORE
              </div>
            </div>

            {/* Right: 3-Day Mission Schedule Selector */}
            <div className="lg:col-span-7 rounded-2xl bg-black/55 border-2 border-white/15 p-5 sm:p-6 flex flex-col justify-between space-y-4 shadow-[6px_6px_0px_rgba(204,51,46,0.65)]">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-[11px] font-extrabold uppercase tracking-widest text-white/65">
                  3-Day Operation Schedule · Tap Day
                </span>
                <div className="flex gap-1.5">
                  {MISSION_DAYS.map((day, idx) => (
                    <button
                      key={day.code}
                      type="button"
                      onClick={() => setActiveDayIdx(idx)}
                      className={`px-3.5 py-1.5 rounded-full text-xs font-extrabold transition-all duration-200 ${
                        activeDayIdx === idx
                          ? 'bg-[#cc332e] text-[#ffffff] scale-105 shadow-[2px_2px_0px_#ffffff]'
                          : 'bg-white/10 text-white/75 hover:text-white hover:bg-white/20'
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
                  <div className="text-xs font-extrabold text-[#cc332e] tracking-wider">
                    {activeDay.date}
                  </div>
                  <div className="text-base sm:text-lg font-black text-[#ffffff] mt-0.5">
                    {activeDay.title}
                  </div>
                  <p className="text-xs sm:text-sm text-white/75 mt-1">{activeDay.detail}</p>
                </div>
                <span className="px-3.5 py-1.5 rounded-xl bg-white/10 border border-white/15 text-xs font-bold text-white/95 shrink-0 self-start">
                  {activeDay.audience}
                </span>
              </div>
            </div>
          </div>

          {/* Glance Telemetry Strip */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
            {EVENT_AT_A_GLANCE.map((item, idx) => (
              <div
                key={item.label}
                className="rounded-2xl bg-white/[0.04] border border-white/15 p-4 flex items-start gap-3 hover:border-[#cc332e] hover:-translate-y-1 transition-all duration-200"
              >
                <span className="text-xs font-black px-2 py-0.5 rounded bg-[#cc332e] text-[#ffffff] mt-0.5">
                  0{idx + 1}
                </span>
                <div>
                  <div className="text-[10px] font-bold uppercase tracking-widest text-white/55">
                    {item.label}
                  </div>
                  <div className="mt-0.5 text-sm font-bold text-[#ffffff]">{item.value}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Kinetic Marquee Ticker */}
      <div className="marquee-wrapper bg-[#cc332e] text-[#ffffff] border-y-2 border-[#252525] overflow-hidden py-3 select-none">
        <div className="animate-marquee items-center gap-8 text-xs sm:text-sm font-black uppercase tracking-widest">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((txt, i) => (
            <span key={`${txt}-${i}`} className="inline-flex items-center gap-8 whitespace-nowrap">
              <span>{txt}</span>
              <span className="text-[#252525] text-base">✦</span>
            </span>
          ))}
        </div>
      </div>

      {/* 2. Events & Competitions — Photo-Free SINE-Style Showcase (No NCC tags) */}
      <section id="events" className="py-16 lg:py-24 bg-[#ffffff] dce-grid-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="reveal-up flex flex-col md:flex-row md:items-end justify-between gap-4 border-b-2 border-[#252525] pb-6">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#252525] text-[#ffffff] text-[11px] font-extrabold uppercase tracking-[0.18em] mb-3">
                <span>02 · DEFENCE EXPO ARENA</span>
              </div>
              <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-[#252525]">
                Events &amp; Competitions
              </h2>
              <p className="mt-2 text-sm sm:text-base text-[#252525]/75 max-w-2xl">
                Overview of DCE 2027 ({EVENT_DATES_SHORT}). Tap any card to preview details, then click{' '}
                <strong>Explore More</strong> to open its full page.
              </p>
            </div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border-2 border-[#252525] text-xs font-extrabold text-[#252525] bg-[#ffffff] shadow-[3px_3px_0px_#cc332e]">
              <span>TAP CARD TO EXPLORE</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#cc332e]" />
            </div>
          </div>

          {/* Interactive Cards without Flag/Extra Photos and without NCC tags */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {SHOWCASE_CARDS.map((card, idx) => {
              const isExpanded = expandedCardId === card.id;

              return (
                <div
                  key={card.id}
                  style={{ transitionDelay: `${idx * 60}ms` }}
                  className="reveal-up group relative h-[285px] sm:h-[305px] rounded-3xl overflow-hidden border-2 border-[#252525] shadow-[6px_6px_0px_#252525] hover:shadow-[10px_10px_0px_#cc332e] transition-all duration-300"
                >
                  {!isExpanded ? (
                    <button
                      type="button"
                      onClick={() => setExpandedCardId(card.id)}
                      className="relative w-full h-full text-left bg-gradient-to-br from-[#252525] via-[#1c1c1c] to-[#111111] p-6 sm:p-7 flex flex-col justify-between focus:outline-none"
                    >
                      <div
                        className="pointer-events-none absolute -right-10 -top-10 w-44 h-44 rounded-full bg-[#cc332e]/20"
                        aria-hidden="true"
                      />

                      <div className="relative flex items-center justify-between gap-2">
                        <span className="inline-block px-3 py-1 rounded-full bg-[#cc332e] text-[#ffffff] text-[11px] font-extrabold uppercase tracking-wider shadow-sm">
                          {card.tag}
                        </span>
                        <span className="text-2xl font-black text-white/20">{card.code}</span>
                      </div>

                      <div className="relative flex items-end justify-between gap-4">
                        <div>
                          <h3 className="text-2xl sm:text-3xl font-black text-[#ffffff] leading-tight">
                            {card.title}
                          </h3>
                          {card.subEvents && (
                            <div className="mt-2.5 flex flex-wrap gap-1.5">
                              {card.subEvents.map((sub) => (
                                <span
                                  key={sub.label}
                                  className="px-2.5 py-0.5 rounded-full bg-white/15 border border-white/25 text-[11px] font-bold text-[#ffffff]"
                                >
                                  {sub.label} · {sub.fee}
                                </span>
                              ))}
                            </div>
                          )}
                        </div>
                        <span className="w-11 h-11 rounded-full bg-white/15 border border-white/30 text-[#ffffff] flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:translate-x-1 group-hover:bg-[#cc332e] group-hover:border-[#cc332e]">
                          <ArrowRight className="w-5 h-5" />
                        </span>
                      </div>
                    </button>
                  ) : (
                    <div className="relative w-full h-full bg-gradient-to-br from-[#252525] via-[#3a1212] to-[#141414] text-[#ffffff] p-6 sm:p-8 flex flex-col justify-between">
                      <div className="space-y-3">
                        <div className="flex items-center justify-between gap-3">
                          <span className="px-3 py-1 rounded-full bg-[#cc332e] text-[#ffffff] text-[10px] font-extrabold uppercase tracking-wider">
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
                          className="px-5 py-2.5 rounded-xl bg-[#ffffff] hover:bg-[#cc332e] text-[#252525] hover:text-[#ffffff] text-xs sm:text-sm font-extrabold shadow-md transition-colors"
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

      {/* Moving hazard stripe divider */}
      <div className="h-3 w-full dce-hazard-stripe" aria-hidden="true" />

      {/* 3. Interactive Fee Simulator */}
      <section className="py-16 lg:py-20 bg-[#252525] text-[#ffffff] dce-grid-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="reveal-up flex flex-col lg:flex-row lg:items-end justify-between gap-5">
            <div>
              <span className="inline-block px-3 py-1 rounded-full bg-[#cc332e] text-[#ffffff] text-[11px] font-extrabold uppercase tracking-widest mb-2.5">
                03 · LIVE FEE CHECKER
              </span>
              <h2 className="text-3xl sm:text-4xl font-black">
                Delegate Passes &amp; Entry Fees
              </h2>
              <p className="mt-1.5 text-sm text-white/75 max-w-2xl">
                Switch your category to see your exact fee. NCC Cadets must provide a valid{' '}
                <strong className="text-[#ffffff]">Regiment Number</strong>.
              </p>
            </div>

            <div className="inline-flex items-center p-1.5 rounded-full bg-black/60 border-2 border-white/20 self-start">
              <button
                type="button"
                onClick={() => setFeePreviewType('ncc-cadet')}
                className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-extrabold transition-all duration-200 ${
                  feePreviewType === 'ncc-cadet'
                    ? 'bg-[#cc332e] text-[#ffffff] shadow-[2px_2px_0px_#ffffff]'
                    : 'text-white/70 hover:text-white'
                }`}
              >
                <Shield className="w-3.5 h-3.5" />
                <span>NCC Cadet</span>
              </button>
              <button
                type="button"
                onClick={() => setFeePreviewType('common')}
                className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-extrabold transition-all duration-200 ${
                  feePreviewType === 'common'
                    ? 'bg-[#cc332e] text-[#ffffff] shadow-[2px_2px_0px_#ffffff]'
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
                  style={{ transitionDelay: `${idx * 50}ms` }}
                  className={`reveal-up rounded-2xl border-2 p-5 flex flex-col justify-between transition-all duration-300 ${
                    notEligible
                      ? 'bg-white/[0.02] border-white/10 opacity-55'
                      : 'bg-black/45 border-white/20 hover:border-[#cc332e] hover:-translate-y-1 hover:shadow-[6px_6px_0px_#cc332e]'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="text-[10px] font-bold uppercase tracking-widest text-white/60">
                        {row.category}
                      </span>
                      <span className="px-2 py-0.5 rounded-full bg-[#cc332e]/20 text-[#cc332e] text-[10px] font-bold">
                        {row.status}
                      </span>
                    </div>
                    <h3 className="text-lg font-black text-[#ffffff]">{row.name}</h3>
                    <div className="mt-3 text-3xl font-black text-[#cc332e]">{selectedFee}</div>
                  </div>

                  <div className="mt-5 pt-3 border-t border-white/10 flex items-center justify-between">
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
                        className="btn-shine px-3.5 py-1.5 rounded-full bg-[#cc332e] hover:bg-[#b52b27] text-[#ffffff] text-[11px] font-extrabold"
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

      {/* 4. Vanguard Strategic Blueprint */}
      <section className="py-16 lg:py-20 bg-[#ffffff] text-[#252525] border-b border-[#252525]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-8 items-start">
          <div className="reveal-up lg:col-span-5 space-y-6">
            <div className="rounded-3xl bg-[#252525] text-[#ffffff] p-7 sm:p-8 space-y-4 border-2 border-[#252525] shadow-[8px_8px_0px_#cc332e]">
              <div className="text-[11px] font-extrabold uppercase tracking-widest text-[#cc332e]">
                04 · VANGUARD MANIFESTO
              </div>
              <h3 className="text-2xl font-black leading-snug">{THEME_CONTENT.title}</h3>
              <div className="space-y-3">
                {THEME_CONTENT.pillars.map((pillar) => (
                  <div
                    key={pillar.heading}
                    className="rounded-xl bg-white/5 border-l-4 border-[#cc332e] p-4 hover:bg-white/10 transition-colors"
                  >
                    <div className="text-sm font-extrabold text-[#ffffff]">{pillar.heading}</div>
                    <p className="mt-1 text-xs sm:text-sm text-white/75 leading-relaxed">
                      {pillar.body}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-3xl border-2 border-[#252525] p-6 space-y-3.5 bg-[#ffffff] shadow-[6px_6px_0px_#252525]">
              <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-widest text-[#cc332e]">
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
            <div className="rounded-3xl border-2 border-[#252525] p-7 bg-[#ffffff] space-y-5 shadow-[6px_6px_0px_#252525]">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <span className="text-[11px] font-extrabold uppercase tracking-widest text-[#cc332e]">
                    STRATEGIC MANDATE
                  </span>
                  <h3 className="text-2xl font-black text-[#252525]">
                    Strategic Objectives of DCE 2027
                  </h3>
                </div>
                <span className="text-xs font-bold px-3 py-1 rounded-full bg-[#cc332e] text-[#ffffff]">
                  06 GOALS
                </span>
              </div>

              <div className="grid sm:grid-cols-2 gap-3.5">
                {OBJECTIVES.map((obj, idx) => (
                  <div
                    key={obj}
                    className="group rounded-2xl border-2 border-[#252525]/15 hover:border-[#cc332e] bg-[#ffffff] p-4 flex items-start gap-3 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[4px_4px_0px_#cc332e]"
                  >
                    <span className="w-7 h-7 rounded-lg bg-[#252525] group-hover:bg-[#cc332e] text-[#ffffff] text-xs font-bold flex items-center justify-center shrink-0 transition-colors">
                      0{idx + 1}
                    </span>
                    <p className="text-xs sm:text-sm text-[#252525]/85 leading-relaxed">{obj}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div className="rounded-2xl bg-[#252525] text-[#ffffff] p-5 flex items-start gap-3 shadow-[5px_5px_0px_#cc332e]">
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
              <div className="rounded-2xl border-2 border-[#252525] p-5 flex items-start gap-3 shadow-[5px_5px_0px_#252525]">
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
      </section>
    </div>
  );
};
