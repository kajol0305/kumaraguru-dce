import React from 'react';
import { DceRoute, EVENT_DATES } from '../data/dceData';
import { DceAccentStripe, DceLogoMark } from './BrandMarks';

interface FooterProps {
  onNavigate: (route: DceRoute) => void;
  onOpenOrganizer: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, onOpenOrganizer }) => {
  return (
    <footer className="bg-slate-900 text-white border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-center space-y-6">
        <div className="text-xs font-semibold uppercase tracking-[0.2em] text-sky-300">
          Vanguard · Towards a Stronger Strategic Horizon
        </div>

        <div className="flex flex-wrap items-center justify-center gap-4">
          <DceLogoMark className="w-11 h-11" />
          <div className="h-8 w-px bg-white/15" />
          <img
            src="/assets/ncc-ki-logo.png"
            alt="NCC of Kumaraguru Institutions"
            className="h-10 w-auto object-contain brightness-0 invert"
          />
          <div className="h-8 w-px bg-white/15" />
          <img
            src="/assets/ki-logo.png"
            alt="Kumaraguru Institutions"
            className="h-9 w-auto object-contain brightness-0 invert"
          />
        </div>

        <p className="text-sm text-slate-300 max-w-2xl mx-auto">
          Defence Career Expo 2027 (Kumaraguru DCE) · {EVENT_DATES} · Ramanandha Adigalar Auditorium · NCC of Kumaraguru Institutions ·{' '}
          <a href="mailto:ncc@kct.ac.in" className="text-white underline decoration-sky-400">
            ncc@kct.ac.in
          </a>
        </p>

        <div className="flex flex-wrap items-center justify-center gap-6 text-xs font-semibold text-slate-300">
          <button type="button" onClick={() => onNavigate('/')} className="hover:text-white transition-colors">
            DCE Overview
          </button>
          <button
            type="button"
            onClick={() => onNavigate('/events/sessions')}
            className="hover:text-white transition-colors"
          >
            Officer Conclave
          </button>
          <button
            type="button"
            onClick={() => onNavigate('/competitions/warfare')}
            className="hover:text-white transition-colors"
          >
            Warfare (OT &amp; Drill)
          </button>
          <button
            type="button"
            onClick={() => onNavigate('/competitions/triquest')}
            className="hover:text-white transition-colors"
          >
            TriQuest
          </button>
          <button
            type="button"
            onClick={() => onNavigate('/events/exhibits')}
            className="hover:text-white transition-colors"
          >
            Exhibits
          </button>
          <a
            href="https://ncc.kumaraguru.in/"
            target="_blank"
            rel="noreferrer"
            className="hover:text-white transition-colors"
          >
            ncc.kumaraguru.in
          </a>
          <button
            type="button"
            onClick={onOpenOrganizer}
            className="text-sky-300 hover:text-white transition-colors"
          >
            Organizer Review Desk
          </button>
        </div>

        <div className="border-t border-white/10 pt-5 text-xs text-slate-400">
          <p>© Kumaraguru DCE 2027 · NCC of Kumaraguru Institutions. All rights reserved.</p>
        </div>
      </div>

      <DceAccentStripe heightClass="h-2" />
    </footer>
  );
};
