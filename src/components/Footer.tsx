import React from 'react';
import { DceRoute, EVENT_DATES } from '../data/dceData';
import { DceAccentStripe, DceLogoMark } from './BrandMarks';

interface FooterProps {
  onNavigate: (route: DceRoute) => void;
  onOpenOrganizer: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, onOpenOrganizer }) => {
  return (
    <footer className="bg-[#252525] text-[#ffffff] border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-center space-y-6">
        <div className="text-sm font-extrabold uppercase tracking-[0.2em] text-[#ff6b66]">
          Vanguard · Towards a Stronger Strategic Horizon
        </div>

        <div className="flex flex-wrap items-center justify-center gap-4">
          <DceLogoMark className="w-11 h-11" />
          <div className="h-8 w-px bg-white/20" />
          <div className="px-3 py-1.5 rounded-xl bg-white/95">
            <img
              src="/assets/ncc-ki-logo.png"
              alt="NCC of Kumaraguru Institutions"
              className="h-8 w-auto object-contain"
            />
          </div>
          <div className="h-8 w-px bg-white/20" />
          <div className="px-3 py-1.5 rounded-xl bg-white/95">
            <img
              src="/assets/ki-logo.png"
              alt="Kumaraguru Institutions"
              className="h-7 w-auto object-contain"
            />
          </div>
        </div>

        <p className="text-base sm:text-lg text-white/80 max-w-2xl mx-auto">
          Defence Career Expo 2027 (Kumaraguru DCE) · {EVENT_DATES} · Ramanandha Adigalar Auditorium · NCC of Kumaraguru Institutions ·{' '}
          <a href="mailto:ncc@kct.ac.in" className="text-[#ffffff] underline decoration-[#cc332e]">
            ncc@kct.ac.in
          </a>
        </p>

        <div className="flex flex-wrap items-center justify-center gap-6 text-sm font-bold text-white/85">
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
            onClick={() => onNavigate('/competitions/warfare')}
            className="hover:text-[#cc332e] transition-colors"
          >
            Warfare (OT &amp; Drill)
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
            className="text-[#cc332e] hover:text-[#ffffff] transition-colors"
          >
            Organizer Review Desk
          </button>
        </div>

        <div className="border-t border-white/10 pt-5 text-xs text-white/55">
          <p>© Kumaraguru DCE 2027 · NCC of Kumaraguru Institutions. All rights reserved.</p>
        </div>
      </div>

      <DceAccentStripe heightClass="h-2.5" />
    </footer>
  );
};
