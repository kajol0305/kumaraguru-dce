import React from 'react';
import { DceRoute, EVENT_DATES } from '../data/dceData';
import { DceAccentStripe, DceLogoMark } from './BrandMarks';

interface FooterProps {
  onNavigate: (route: DceRoute) => void;
  onOpenOrganizer: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, onOpenOrganizer }) => {
  return (
    <footer className="bg-[#252525] text-[#ffffff] dce-grid-dark border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-center space-y-6">
        <div className="font-mono text-[11px] font-extrabold uppercase tracking-[0.25em] text-[#cc332e]">
          VANGUARD // TOWARDS A STRONGER STRATEGIC HORIZON
        </div>

        <div className="flex flex-wrap items-center justify-center gap-4">
          <DceLogoMark className="w-12 h-12" />
          <div className="h-8 w-px bg-white/20" />
          <img
            src="/assets/ncc-ki-logo.png"
            alt="NCC of Kumaraguru Institutions"
            className="h-11 w-auto object-contain brightness-0 invert"
          />
          <div className="h-8 w-px bg-white/20" />
          <img
            src="/assets/ki-logo.png"
            alt="Kumaraguru Institutions"
            className="h-9 w-auto object-contain brightness-0 invert"
          />
        </div>

        <p className="text-sm text-white/75 max-w-xl mx-auto">
          Defence Career Expo 2027 (Kumaraguru DCE) · {EVENT_DATES} · Ramanandha Adigalar Auditorium · NCC of Kumaraguru Institutions ·{' '}
          <a href="mailto:ncc@kct.ac.in" className="text-[#ffffff] underline decoration-[#cc332e]">
            ncc@kct.ac.in
          </a>
        </p>

        <div className="flex flex-wrap items-center justify-center gap-5 text-xs font-bold text-white/80">
          <button type="button" onClick={() => onNavigate('/')} className="hover:text-[#cc332e] transition-colors">
            DCE Overview
          </button>
          <button
            type="button"
            onClick={() => onNavigate('/events/sessions')}
            className="hover:text-[#cc332e] transition-colors"
          >
            Officer Conclave
          </button>
          <button
            type="button"
            onClick={() => onNavigate('/competitions/warfare-drill')}
            className="hover:text-[#cc332e] transition-colors"
          >
            Warfare Drill
          </button>
          <button
            type="button"
            onClick={() => onNavigate('/competitions/warfare-ot')}
            className="hover:text-[#cc332e] transition-colors"
          >
            Warfare OT
          </button>
          <button
            type="button"
            onClick={() => onNavigate('/competitions/triquest')}
            className="hover:text-[#cc332e] transition-colors"
          >
            TriQuest
          </button>
          <button
            type="button"
            onClick={() => onNavigate('/events/exhibits')}
            className="hover:text-[#cc332e] transition-colors"
          >
            Exhibits
          </button>
          <a
            href="https://ncc.kumaraguru.in/"
            target="_blank"
            rel="noreferrer"
            className="hover:text-[#cc332e] transition-colors"
          >
            ncc.kumaraguru.in
          </a>
          <button
            type="button"
            onClick={onOpenOrganizer}
            className="text-[#cc332e] hover:text-white transition-colors"
          >
            Organizer Review Desk
          </button>
        </div>

        <div className="border-t border-white/10 pt-5 text-xs text-white/50">
          <p>© Kumaraguru DCE 2027 · NCC of Kumaraguru Institutions. All rights reserved.</p>
        </div>
      </div>

      <DceAccentStripe heightClass="h-2" />
    </footer>
  );
};
