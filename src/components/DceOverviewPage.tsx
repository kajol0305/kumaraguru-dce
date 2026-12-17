import React from 'react';
import { ArrowRight, Calendar } from 'lucide-react';
import { DceRoute, EVENT_DATES, EXECUTIVE_SUMMARY, THEME_CONTENT } from '../data/dceData';
import { RegistrationTrack } from '../types/registration';
import { CountdownTimer } from './CountdownTimer';

interface DceOverviewPageProps {
  onNavigate: (route: DceRoute, hash?: string) => void;
  onOpenModal: (track?: RegistrationTrack, sponsorPreset?: string) => void;
}

export const DceOverviewPage: React.FC<DceOverviewPageProps> = ({
  onNavigate,
  onOpenModal,
}) => {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 pb-24 sm:pt-24 sm:pb-12 px-4 sm:px-6 lg:px-24 bg-[#141414] text-[#ffffff] overflow-hidden">
      {/* Clean Architectural Dark Canvas — 100% Text & Typography Focus */}
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#111111] via-[#1c1c1c] to-[#252525]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 dce-grid-dark opacity-70"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[540px] sm:w-[780px] h-[420px] sm:h-[520px] rounded-full bg-[#cc332e]/[0.14] blur-[140px]"
        aria-hidden="true"
      />

      {/* Crisp Centered Single-Screen Front Page */}
      <div className="relative w-full max-w-4xl mx-auto text-center space-y-4 sm:space-y-5">
        <div className="animate-hero-1 flex justify-center">
          <div className="animate-float-slow w-20 h-20 sm:w-32 sm:h-32 rounded-2xl sm:rounded-3xl overflow-hidden bg-black border-2 border-[#cc332e] p-1.5 sm:p-2 shadow-[0_20px_50px_rgba(204,51,46,0.28)]">
            <img
              src="/assets/dce-logo.jpg"
              alt="Defence Career Expo 2027 Logo"
              className="w-full h-full object-contain"
            />
          </div>
        </div>

        <div className="animate-hero-1 text-[10px] sm:text-xs font-extrabold uppercase tracking-[0.2em] sm:tracking-[0.28em] text-[#cc332e]">
          7th Edition of DCE · Kumaraguru Institutions
        </div>

        <div className="animate-hero-2 space-y-3">
          <h1 className="text-3xl sm:text-6xl lg:text-[68px] font-black tracking-tight uppercase leading-[1.03] sm:leading-[0.98] text-[#ffffff]">
            Defence Career Expo{' '}
            <span className="text-[#cc332e]">2027</span>
          </h1>

          <div className="inline-flex flex-col sm:flex-row flex-wrap items-center justify-center gap-1.5 sm:gap-2.5 px-4 py-2 sm:py-1.5 rounded-2xl sm:rounded-full bg-[#252525] border border-white/15 shadow-lg text-xs sm:text-sm font-bold max-w-full">
            <span className="inline-flex items-center gap-1.5 text-[#ffffff]">
              <Calendar className="w-3.5 h-3.5 text-[#cc332e] shrink-0" />
              <span>{EVENT_DATES}</span>
            </span>
            <span className="px-2.5 py-0.5 rounded-full bg-[#cc332e] text-[#ffffff] text-[10px] sm:text-[11px] font-extrabold uppercase tracking-wider">
              {THEME_CONTENT.title}
            </span>
          </div>
        </div>

        <p className="animate-hero-3 text-xs sm:text-base text-white/80 max-w-2xl mx-auto leading-relaxed px-1">
          {EXECUTIVE_SUMMARY.intro}
        </p>

        <div className="animate-hero-3 pt-1">
          <CountdownTimer />
        </div>

        <div className="animate-hero-4 flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
          <button
            type="button"
            onClick={() => onNavigate('/competitions')}
            className="btn-shine w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#cc332e] hover:bg-[#b52b27] text-[#ffffff] text-sm font-extrabold shadow-[0_12px_30px_rgba(204,51,46,0.35)] transition-all"
          >
            <span>Explore Competitions</span>
            <ArrowRight className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => onOpenModal('triquest')}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#ffffff] hover:bg-white/90 text-[#252525] text-sm font-extrabold shadow-xl transition-all"
          >
            <span>Register Now</span>
          </button>
        </div>
      </div>
    </section>
  );
};
