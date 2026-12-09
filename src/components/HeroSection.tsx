import React from 'react';
import { ChevronDown, ArrowRight, ShieldCheck, Award, Users, Dumbbell } from 'lucide-react';
import { RegistrationTrack } from './Navbar';
import { useTemplate } from '../context/TemplateContext';

interface HeroSectionProps {
  onOpenModal: (track?: RegistrationTrack) => void;
}

const HERO_STATS = [
  {
    icon: ShieldCheck,
    value: 'Since 2020',
    label: 'Organized by NCC of Kumaraguru',
    accentLight: 'text-red-600 bg-red-50',
    accentDark: 'text-red-400 bg-red-500/15',
  },
  {
    icon: Award,
    value: 'TriQuest (SSB)',
    label: 'PPDT · GPE · Mock Interview',
    accentLight: 'text-blue-700 bg-blue-50',
    accentDark: 'text-sky-400 bg-sky-500/15',
  },
  {
    icon: Dumbbell,
    value: 'Warfare (3 Events)',
    label: 'OT · Contingent Drill · Fitness',
    accentLight: 'text-orange-600 bg-orange-50',
    accentDark: 'text-orange-400 bg-orange-500/15',
  },
  {
    icon: Users,
    value: 'Officer Conclaves',
    label: 'Direct Armed Forces Interaction',
    accentLight: 'text-green-700 bg-green-50',
    accentDark: 'text-emerald-400 bg-emerald-500/15',
  },
];

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenModal }) => {
  const { template } = useTemplate();
  const isTactical = template === 'tactical';
  const isEditorial = template === 'editorial';

  return (
    <section
      id="home"
      className={`relative min-h-screen pt-24 pb-16 flex flex-col justify-center overflow-hidden transition-colors duration-300 ${
        isTactical
          ? 'bg-[#020617] text-white tactical-grid-dark'
          : isEditorial
            ? 'bg-[#FAF9F6] text-slate-900'
            : 'bg-slate-50 text-slate-900'
      }`}
    >
      {/* Campus Tricolour Backdrop Image from ncc.kumaraguru.in */}
      <div
        className="pointer-events-none absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: "url('/assets/mvb-tricolour.jpg')" }}
        aria-hidden="true"
      />
      <div
        className={`pointer-events-none absolute inset-0 ${
          isTactical
            ? 'bg-gradient-to-b from-slate-950/90 via-slate-950/85 to-[#020617]'
            : isEditorial
              ? 'bg-gradient-to-b from-[#FAF9F6]/90 via-[#FAF9F6]/85 to-[#FAF9F6]'
              : 'bg-gradient-to-b from-white/80 via-white/75 to-orange-50/75'
        }`}
        aria-hidden="true"
      />

      {/* Ambient glows */}
      <div
        className={`pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[42rem] h-[42rem] rounded-full blur-3xl ${
          isTactical ? 'bg-sky-500/15 opacity-70' : 'bg-orange-100/60 opacity-60'
        }`}
        aria-hidden="true"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full text-center">
        {/* Tricolor Pill Badge */}
        <div
          className={`inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full border shadow-sm mb-8 ${
            isTactical
              ? 'bg-slate-900/90 border-slate-700 text-slate-200'
              : 'bg-white/95 border-slate-200 text-slate-700'
          }`}
        >
          <span className="inline-flex items-center gap-1" aria-hidden="true">
            <span className="w-2.5 h-2.5 rounded-full bg-orange-500" />
            <span className="w-2.5 h-2.5 rounded-full bg-white border border-slate-300" />
            <span className="w-2.5 h-2.5 rounded-full bg-green-600" />
          </span>
          <span className="text-[11px] font-bold uppercase tracking-[0.22em]">
            Unity and Discipline · NCC of Kumaraguru Institutions
          </span>
        </div>

        {/* Display Headline */}
        <h1
          className={`text-4xl sm:text-6xl lg:text-7xl font-black tracking-tight leading-[1.06] max-w-5xl mx-auto ${
            isEditorial ? 'font-serif text-[#002D62]' : ''
          }`}
        >
          Kumaraguru{' '}
          <span
            className={
              isTactical
                ? 'bg-gradient-to-r from-orange-400 via-white to-sky-400 bg-clip-text text-transparent'
                : isEditorial
                  ? 'text-[#D91E27]'
                  : 'bg-gradient-to-r from-red-600 via-blue-700 to-slate-900 bg-clip-text text-transparent'
            }
          >
            Defence Career Expo
          </span>
        </h1>

        <div className="mt-5 flex justify-center">
          <span
            className={`inline-flex flex-wrap items-center justify-center gap-2 px-5 py-2 rounded-full text-xs sm:text-sm font-extrabold uppercase tracking-[0.16em] sm:tracking-[0.22em] border shadow-sm text-center ${
              isTactical
                ? 'bg-sky-500/15 border-sky-400/40 text-sky-300'
                : isEditorial
                  ? 'bg-[#002D62] border-[#002D62] text-white'
                  : 'bg-slate-900 border-slate-800 text-orange-400'
            }`}
          >
            Theme :{' '}
            <span className="text-white">Vanguard — Towards a Strategic Horizon</span>
          </span>
        </div>

        <p
          className={`mt-6 text-base sm:text-xl leading-relaxed max-w-3xl mx-auto ${
            isTactical ? 'text-slate-300' : 'text-slate-700'
          }`}
        >
          An exclusive flagship initiative by the{' '}
          <span
            className={`font-semibold underline decoration-4 underline-offset-4 ${
              isTactical
                ? 'text-white decoration-sky-400'
                : 'text-slate-900 decoration-blue-700'
            }`}
          >
            NCC of Kumaraguru Institutions
          </span>{' '}
          connecting defence aspirants, NCC cadets, and students with the Indian Armed Forces through officer-led
          career sessions, live defence demonstrations, and{' '}
          <strong className={isTactical ? 'text-white' : 'text-slate-900'}>TriQuest &amp; Warfare</strong> competitions.
        </p>

        {/* Action Buttons */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <button
            type="button"
            onClick={() => onOpenModal('visitor')}
            className={`inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-white text-sm font-bold tracking-wide shadow-lg transition-all duration-200 hover:scale-[1.02] ${
              isEditorial
                ? 'bg-[#D91E27] hover:bg-[#002D62] shadow-red-900/20'
                : 'bg-red-600 hover:bg-blue-700 shadow-red-600/20'
            }`}
          >
            <span>Register for DCE</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          <a
            href="#competitions"
            className={`inline-flex items-center gap-2 px-7 py-3.5 rounded-full border text-sm font-bold shadow-sm transition-all duration-200 ${
              isTactical
                ? 'bg-slate-900/90 hover:bg-slate-800 text-white border-slate-700'
                : 'bg-white/95 hover:bg-slate-50 text-slate-800 border-slate-200'
            }`}
          >
            <span>Explore Competitions</span>
          </a>

          <a
            href="#explore"
            className={`inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-sm font-bold shadow-sm transition-all duration-200 ${
              isTactical
                ? 'bg-sky-500 hover:bg-orange-500 text-slate-950 hover:text-white'
                : isEditorial
                  ? 'bg-[#002D62] hover:bg-slate-900 text-white'
                  : 'bg-slate-900 hover:bg-slate-800 text-white'
            }`}
          >
            <span>DCE Legacy &amp; Reels</span>
          </a>
        </div>

        {/* 4-Metric Glance Bar */}
        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-left">
          {HERO_STATS.map((stat) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.value}
                className={`rounded-2xl backdrop-blur border p-5 shadow-sm hover:shadow-md transition-all ${
                  isTactical
                    ? 'bg-slate-900/85 border-slate-800 text-white'
                    : 'bg-white/95 border-slate-200/90 text-slate-900'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                      isTactical ? stat.accentDark : stat.accentLight
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-base font-black">{stat.value}</div>
                    <div className={`text-xs font-medium ${isTactical ? 'text-slate-400' : 'text-slate-500'}`}>
                      {stat.label}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Scroll Cue */}
        <div className="mt-12 flex justify-center">
          <a
            href="#overview"
            aria-label="Scroll to About Kumaraguru DCE"
            className={`p-2 rounded-full animate-bounce ${
              isTactical ? 'text-slate-400 hover:text-white' : 'text-slate-500 hover:text-slate-900'
            }`}
          >
            <ChevronDown className="w-6 h-6" />
          </a>
        </div>
      </div>
    </section>
  );
};
