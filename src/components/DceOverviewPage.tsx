import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Calendar,
  CheckCircle2,
  Crosshair,
  MapPin,
  Shield,
  Sparkles,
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
    detail: 'Opening ceremony, Officer Conclave career briefings, defence stalls, and initial competition heats.',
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
    detail: 'Dedicated Armed Forces career awareness & live exhibition tour exclusively for school students.',
    audience: 'Exclusively for School Students',
  },
];

const MARQUEE_ITEMS = [
  'DEFENCE CAREER EXPO 2027',
  'FEB 9 · 10 · 11, 2027',
  'VANGUARD: STRONGER STRATEGIC HORIZON',
  'WARFARE DRILL // ₹450',
  'WARFARE OT // ₹200',
  'TRIQUEST SSB // ₹500',
  'OFFICER CONCLAVE // WILL UPDATE SOON',
  'NCC OF KUMARAGURU INSTITUTIONS',
];

interface ShowcaseCard {
  id: string;
  tag: string;
  title: string;
  image: string;
  description: string;
  route: DceRoute;
  subEvents?: { label: string; fee: string; route: DceRoute }[];
}

const SHOWCASE_CARDS: ShowcaseCard[] = [
  {
    id: 'warfare',
    tag: 'Competition · NCC Cadets',
    title: 'Warfare',
    image: '/assets/unit-4tn.jpg',
    description:
      'Flagship NCC tactical competition bringing together Contingent Drill (₹450 · 1 registration per contingent) and Obstacle Training / OT (₹200) under one unified arena.',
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
    image: '/assets/unit-5tn-girls.jpg',
    description:
      'Three-stage Services Selection Board (SSB) simulation featuring PPDT, Group Planning Exercise (GPE), and Mock Interview for defence aspirants and NCC cadets.',
    route: '/competitions/triquest',
  },
  {
    id: 'conclave',
    tag: 'Event · Will update soon',
    title: 'Officer Conclave',
    image: '/assets/mvb-tricolour.jpg',
    description:
      'Direct interaction with invited Armed Forces officers and career guidance for Army, Navy, Air Force & Coast Guard entry schemes (Free for NCC Cadets · ₹250 for Common Person).',
    route: '/events/sessions',
  },
  {
    id: 'exhibits',
    tag: 'Event · Partner Inquiry',
    title: 'Exhibition Stalls & Performances',
    image: '/assets/unit-5tn-air.jpg',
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
    setTilt({ x: -py * 12, y: px * 12 });
  };

  return (
    <div className="bg-[#ffffff] text-[#252525]">
      {/* 1. Kinetic Gen-Z Tactical Hero */}
      <section className="relative pt-24 pb-16 lg:pt-28 lg:pb-20 bg-[#252525] text-[#ffffff] dce-grid-dark overflow-hidden">
        {/* Giant animated watermark */}
        <div
          className="pointer-events-none select-none absolute -bottom-10 left-4 text-[7rem] sm:text-[12rem] lg:text-[15rem] font-black tracking-tighter text-white/[0.03] leading-none"
          aria-hidden="true"
        >
          VANGUARD
        </div>
        <div
          className="pointer-events-none absolute -top-28 -right-28 w-[30rem] h-[30rem] rounded-full bg-[#cc332e]/25 blur-3xl animate-pulse"
          aria-hidden="true"
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {/* Top Command Bar */}
          <div className="animate-hero-1 flex flex-wrap items-center justify-between gap-3">
            <a
              href="https://ncc.kumaraguru.in/"
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 hover:bg-[#cc332e] border border-white/20 text-xs font-bold text-[#ffffff] transition-all duration-200 hover:-translate-y-0.5"
            >
              <ArrowLeft className="w-3.5 h-3.5 transition-transform group-hover:-translate-x-0.5" />
              <span>NCC of Kumaraguru Institutions</span>
              <ArrowUpRight className="w-3 h-3 opacity-75" />
            </a>

            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-black/60 border border-[#cc332e]/60 font-mono text-[11px] font-extrabold tracking-wider text-white shadow-[0_0_20px_rgba(204,51,46,0.25)]">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#cc332e] opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#cc332e]" />
              </span>
              <span>LIVE // {EVENT_DATES_SHORT.toUpperCase()}</span>
            </div>
          </div>

          {/* Main 12-Col Split */}
          <div className="grid lg:grid-cols-12 gap-10 items-center">
            {/* Left 7 cols */}
            <div className="lg:col-span-7 space-y-6">
              <div className="animate-hero-1 flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#cc332e] text-[#ffffff] font-mono text-[11px] font-extrabold uppercase tracking-[0.18em] -rotate-1 shadow-[3px_3px_0px_#ffffff]">
                  <Crosshair className="w-3.5 h-3.5" />
                  <span>NCC OF KI</span>
                </span>
                <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#ffffff] text-[#252525] font-mono text-[11px] font-extrabold uppercase tracking-[0.15em] rotate-1">
                  <Sparkles className="w-3.5 h-3.5 text-[#cc332e]" />
                  <span>3 DAYS // FEB 9–11, 2027</span>
                </span>
              </div>

              <h1 className="animate-hero-2 text-5xl sm:text-6xl lg:text-[4.5rem] font-black tracking-tighter leading-[0.94]">
                DEFENCE
                <br />
                CAREER EXPO{' '}
                <span className="inline-block px-3 py-0.5 bg-[#cc332e] text-[#ffffff] -rotate-2 shadow-[5px_5px_0px_#ffffff]">
                  2027
                </span>
              </h1>

              <div className="animate-hero-3 border-l-4 border-[#cc332e] pl-4 space-y-1.5">
                <div className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-[#cc332e]">
                  Theme // Vanguard
                </div>
                <p className="text-base sm:text-lg font-extrabold text-[#ffffff]">
                  {THEME_CONTENT.title}
                </p>
                <p className="text-sm text-white/80 leading-relaxed max-w-xl">
                  {EXECUTIVE_SUMMARY.intro}
                </p>
              </div>

              {/* Interactive 3-Day Mission Selector */}
              <div className="animate-hero-3 rounded-2xl bg-black/45 border-2 border-white/15 p-4 space-y-3 shadow-[6px_6px_0px_rgba(204,51,46,0.65)]">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-white/60">
                    Tap Day to Preview Schedule
                  </span>
                  <div className="flex gap-1.5">
                    {MISSION_DAYS.map((day, idx) => (
                      <button
                        key={day.code}
                        type="button"
                        onClick={() => setActiveDayIdx(idx)}
                        className={`px-3.5 py-1 rounded-full font-mono text-[11px] font-extrabold transition-all duration-200 ${
                          activeDayIdx === idx
                            ? 'bg-[#cc332e] text-[#ffffff] scale-105 shadow-[2px_2px_0px_#ffffff]'
                            : 'bg-white/10 text-white/70 hover:text-white hover:bg-white/20'
                        }`}
                      >
                        {day.code}
                      </button>
                    ))}
                  </div>
                </div>

                <div
                  key={activeDay.code}
                  className="animate-page-enter flex flex-col sm:flex-row sm:items-center justify-between gap-2 pt-2 border-t border-white/10"
                >
                  <div>
                    <div className="text-xs font-mono font-bold text-[#cc332e]">{activeDay.date}</div>
                    <div className="text-sm font-black text-[#ffffff]">{activeDay.title}</div>
                    <p className="text-xs text-white/75 mt-0.5">{activeDay.detail}</p>
                  </div>
                  <span className="px-3 py-1.5 rounded-xl bg-white/10 border border-white/15 text-[11px] font-bold text-white/95 shrink-0 self-start">
                    {activeDay.audience}
                  </span>
                </div>
              </div>

              {/* Kinetic CTAs */}
              <div className="animate-hero-4 flex flex-wrap items-center gap-3.5 pt-1">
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
                  <span>Explore Events</span>
                </a>
              </div>
            </div>

            {/* Right 5 cols: 3D Mouse-Tilt Emblem Card */}
            <div className="lg:col-span-5 animate-hero-4">
              <div
                onMouseMove={handleCardMouseMove}
                onMouseLeave={() => setTilt({ x: 0, y: 0 })}
                style={{
                  transform: `perspective(900px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
                  transition: 'transform 180ms ease-out',
                }}
                className="relative rounded-3xl bg-black/80 border-2 border-white/20 p-6 sm:p-8 shadow-[10px_10px_0px_#cc332e] space-y-6"
              >
                {/* Radar glow ring behind emblem */}
                <div className="flex items-center justify-between text-[11px] font-mono text-white/60">
                  <span>UNIT // NCC OF KI</span>
                  <span className="text-[#cc332e] font-bold">KCT · COIMBATORE</span>
                </div>

                <div className="relative flex justify-center py-2">
                  <div
                    className="animate-radar absolute inset-0 m-auto w-52 h-52 rounded-full border-2 border-[#cc332e]/50 pointer-events-none"
                    aria-hidden="true"
                  />
                  <div className="animate-float-slow relative w-52 h-52 sm:w-60 sm:h-60 rounded-2xl overflow-hidden bg-black border-2 border-[#cc332e] p-2 shadow-2xl">
                    <img
                      src="/assets/dce-logo.jpg"
                      alt="Defence Career Expo 2027 Logo"
                      className="w-full h-full object-contain"
                    />
                  </div>
                </div>

                {/* Quick Jump Pills */}
                <div className="space-y-2.5">
                  <div className="font-mono text-[10px] font-bold uppercase tracking-widest text-white/55 text-center">
                    Instant Competition Jump
                  </div>
                  <div className="grid grid-cols-2 gap-2.5">
                    <button
                      type="button"
                      onClick={() => onNavigate('/competitions/warfare')}
                      className="group rounded-xl bg-white/5 hover:bg-[#cc332e] border border-white/15 p-3 text-center transition-all duration-200 hover:-translate-y-1"
                    >
                      <div className="text-xs font-extrabold text-[#ffffff]">Warfare</div>
                      <div className="font-mono text-[11px] font-bold text-[#cc332e] group-hover:text-white mt-0.5">
                        Drill ₹450 · OT ₹200
                      </div>
                    </button>
                    <button
                      type="button"
                      onClick={() => onNavigate('/competitions/triquest')}
                      className="group rounded-xl bg-white/5 hover:bg-[#cc332e] border border-white/15 p-3 text-center transition-all duration-200 hover:-translate-y-1"
                    >
                      <div className="text-xs font-extrabold text-[#ffffff]">TriQuest</div>
                      <div className="font-mono text-[11px] font-bold text-[#cc332e] group-hover:text-white mt-0.5">
                        SSB · ₹500
                      </div>
                    </button>
                  </div>
                </div>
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
                <span className="font-mono text-xs font-black px-2 py-0.5 rounded bg-[#cc332e] text-[#ffffff] mt-0.5">
                  0{idx + 1}
                </span>
                <div>
                  <div className="font-mono text-[10px] font-bold uppercase tracking-widest text-white/55">
                    {item.label}
                  </div>
                  <div className="mt-0.5 text-sm font-bold text-[#ffffff]">{item.value}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Kinetic Infinite Marquee Ticker */}
      <div className="marquee-wrapper bg-[#cc332e] text-[#ffffff] border-y-2 border-[#252525] overflow-hidden py-3 select-none">
        <div className="animate-marquee items-center gap-8 font-mono text-xs sm:text-sm font-black uppercase tracking-widest">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((txt, i) => (
            <span key={`${txt}-${i}`} className="inline-flex items-center gap-8 whitespace-nowrap">
              <span>{txt}</span>
              <span className="text-[#252525] text-base">✦</span>
            </span>
          ))}
        </div>
      </div>

      {/* 2. Events & Competitions SINE-Style Showcase */}
      <section id="events" className="py-16 lg:py-24 bg-[#ffffff] dce-grid-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="reveal-up flex flex-col md:flex-row md:items-end justify-between gap-4 border-b-2 border-[#252525] pb-6">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#252525] text-[#ffffff] font-mono text-[11px] font-extrabold uppercase tracking-[0.18em] mb-3">
                <span>02 // EVENTS &amp; COMPETITIONS</span>
              </div>
              <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-[#252525]">
                Events &amp; Competitions
              </h2>
              <p className="mt-2 text-sm sm:text-base text-[#252525]/75 max-w-2xl">
                Overview of DCE 2027 ({EVENT_DATES_SHORT}). Tap any card to preview details, then click{' '}
                <strong>Explore More</strong> to open its full page.
              </p>
            </div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border-2 border-[#252525] font-mono text-xs font-extrabold text-[#252525] bg-[#ffffff] shadow-[3px_3px_0px_#cc332e]">
              <span>TAP CARD TO EXPLORE</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#cc332e]" />
            </div>
          </div>

          {/* SINE IIT Bombay-Style Interactive Photo/Expand Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {SHOWCASE_CARDS.map((card, idx) => {
              const isExpanded = expandedCardId === card.id;

              return (
                <div
                  key={card.id}
                  style={{ transitionDelay: `${idx * 60}ms` }}
                  className="reveal-up group relative h-[320px] sm:h-[340px] rounded-3xl overflow-hidden border-2 border-[#252525] shadow-[6px_6px_0px_#252525] hover:shadow-[10px_10px_0px_#cc332e] transition-all duration-300"
                >
                  {!isExpanded ? (
                    <button
                      type="button"
                      onClick={() => setExpandedCardId(card.id)}
                      className="relative w-full h-full text-left focus:outline-none"
                    >
                      <img
                        src={card.image}
                        alt={card.title}
                        className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div
                        className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-black/20"
                        aria-hidden="true"
                      />

                      <div className="relative h-full p-6 sm:p-7 flex flex-col justify-between">
                        <div>
                          <span className="inline-block px-3 py-1 rounded-full bg-[#cc332e] text-[#ffffff] font-mono text-[11px] font-extrabold uppercase tracking-wider shadow-sm">
                            {card.tag}
                          </span>
                        </div>

                        <div className="flex items-end justify-between gap-4">
                          <div>
                            <h3 className="text-2xl sm:text-3xl font-black text-[#ffffff] leading-tight">
                              {card.title}
                            </h3>
                            {card.subEvents && (
                              <div className="mt-2 flex flex-wrap gap-1.5">
                                {card.subEvents.map((sub) => (
                                  <span
                                    key={sub.label}
                                    className="px-2.5 py-0.5 rounded-full bg-white/15 backdrop-blur-sm border border-white/25 text-[11px] font-bold text-[#ffffff]"
                                  >
                                    {sub.label} · {sub.fee}
                                  </span>
                                ))}
                              </div>
                            )}
                          </div>
                          <span className="w-11 h-11 rounded-full bg-white/15 backdrop-blur-sm border border-white/30 text-[#ffffff] flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:translate-x-1 group-hover:bg-[#cc332e] group-hover:border-[#cc332e]">
                            <ArrowRight className="w-5 h-5" />
                          </span>
                        </div>
                      </div>
                    </button>
                  ) : (
                    <div className="relative w-full h-full bg-gradient-to-br from-[#0f2942] via-[#1b3a5c] to-[#252525] text-[#ffffff] p-6 sm:p-8 flex flex-col justify-between">
                      <div className="space-y-3">
                        <div className="flex items-center justify-between gap-3">
                          <span className="px-3 py-1 rounded-full bg-[#cc332e] text-[#ffffff] font-mono text-[10px] font-extrabold uppercase tracking-wider">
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
              <span className="inline-block px-3 py-1 rounded-full bg-[#cc332e] text-[#ffffff] font-mono text-[11px] font-extrabold uppercase tracking-widest mb-2.5">
                03 // LIVE FEE CHECKER
              </span>
              <h2 className="text-3xl sm:text-4xl font-black">Registration Fees &amp; Eligibility</h2>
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
                      <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-white/60">
                        {row.category}
                      </span>
                      <span className="px-2 py-0.5 rounded-full bg-[#cc332e]/20 text-[#cc332e] font-mono text-[10px] font-bold">
                        {row.status}
                      </span>
                    </div>
                    <h3 className="text-lg font-black text-[#ffffff]">{row.name}</h3>
                    <div className="mt-3 text-3xl font-black text-[#cc332e] font-mono">
                      {selectedFee}
                    </div>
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

      {/* 4. Vanguard Blueprint */}
      <section className="py-16 lg:py-20 bg-[#ffffff] text-[#252525] border-b border-[#252525]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-8 items-start">
          <div className="reveal-up lg:col-span-5 space-y-6">
            <div className="rounded-3xl bg-[#252525] text-[#ffffff] p-7 sm:p-8 space-y-4 border-2 border-[#252525] shadow-[8px_8px_0px_#cc332e]">
              <div className="font-mono text-[11px] font-extrabold uppercase tracking-widest text-[#cc332e]">
                04 // VANGUARD MANIFESTO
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
              <div className="inline-flex items-center gap-2 font-mono text-xs font-extrabold uppercase tracking-widest text-[#cc332e]">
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
                  <span className="font-mono text-[11px] font-extrabold uppercase tracking-widest text-[#cc332e]">
                    CORE OBJECTIVES
                  </span>
                  <h3 className="text-2xl font-black text-[#252525]">
                    Strategic Objectives of DCE 2027
                  </h3>
                </div>
                <span className="font-mono text-xs font-bold px-3 py-1 rounded-full bg-[#cc332e] text-[#ffffff]">
                  06 GOALS
                </span>
              </div>

              <div className="grid sm:grid-cols-2 gap-3.5">
                {OBJECTIVES.map((obj, idx) => (
                  <div
                    key={obj}
                    className="group rounded-2xl border-2 border-[#252525]/15 hover:border-[#cc332e] bg-[#ffffff] p-4 flex items-start gap-3 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[4px_4px_0px_#cc332e]"
                  >
                    <span className="w-7 h-7 rounded-lg bg-[#252525] group-hover:bg-[#cc332e] text-[#ffffff] font-mono text-xs font-bold flex items-center justify-center shrink-0 transition-colors">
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
                  <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-white/60">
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
                  <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#252525]/60">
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
