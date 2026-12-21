import React from 'react';
import { DceRoute, EVENT_DATES } from '../data/dceData';
import { DceAccentStripe, DceLogoMark } from './BrandMarks';

interface FooterProps {
  onNavigate: (route: DceRoute) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="bg-[#1b1b1b] text-[#ffffff] border-t border-white/10 pb-20 lg:pb-0">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 text-center space-y-5">
        <div className="text-xs font-bold uppercase tracking-[0.22em] text-[#cc332e]">
          Vanguard · Towards a Stronger Strategic Horizon
        </div>

        <div className="flex flex-wrap items-center justify-center gap-4">
          <DceLogoMark className="w-10 h-10" />
          <div className="h-7 w-px bg-white/20" />
          <div className="px-3 py-1.5 rounded-xl bg-white/95">
            <img
              src="/assets/ncc-ki-logo.png"
              alt="NCC of Kumaraguru Institutions"
              className="h-8 w-auto object-contain"
            />
          </div>
          <div className="h-7 w-px bg-white/20" />
          <div className="px-3 py-1.5 rounded-xl bg-white/95">
            <img
              src="/assets/ki-logo.png"
              alt="Kumaraguru Institutions"
              className="h-6 w-auto object-contain"
            />
          </div>
        </div>

        <p className="text-xs sm:text-sm text-white/75 max-w-2xl mx-auto">
          Defence Career Expo 2027 · {EVENT_DATES} · Ramanandha Adigalar Auditorium, Kumaraguru Institutions ·{' '}
          <a href="mailto:ncc@kct.ac.in" className="text-[#ffffff] underline decoration-[#cc332e]">
            ncc@kct.ac.in
          </a>
        </p>

        <div className="flex flex-wrap items-center justify-center gap-5 text-xs font-bold text-white/80">
          <button type="button" onClick={() => onNavigate('/')} className="hover:text-[#cc332e] transition-colors">
            Front Page
          </button>
          <button
            type="button"
            onClick={() => onNavigate('/competitions')}
            className="hover:text-[#cc332e] transition-colors"
          >
            Competitions
          </button>
          <button
            type="button"
            onClick={() => onNavigate('/events/sessions')}
            className="hover:text-[#cc332e] transition-colors"
          >
            Defence Conclave
          </button>
          <button
            type="button"
            onClick={() => onNavigate('/sponsors')}
            className="hover:text-[#cc332e] transition-colors"
          >
            Title Sponsor
          </button>
          <button
            type="button"
            onClick={() => onNavigate('/exhibitors')}
            className="hover:text-[#cc332e] transition-colors"
          >
            Stall Exhibitor
          </button>
          <button
            type="button"
            onClick={() => onNavigate('/gallery')}
            className="hover:text-[#cc332e] transition-colors"
          >
            Gallery
          </button>
          <button
            type="button"
            onClick={() => onNavigate('/profile')}
            className="hover:text-[#cc332e] transition-colors"
          >
            Profile &amp; QR Passes
          </button>
        </div>

        <div className="border-t border-white/10 pt-4 text-xs text-white/55">
          <p>© Defence Career Expo 2027 · Kumaraguru Institutions. All rights reserved.</p>
        </div>
      </div>

      <DceAccentStripe heightClass="h-2" />
    </footer>
  );
};
