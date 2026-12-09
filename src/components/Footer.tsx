import React from 'react';
import { TriServiceStripe } from './BrandMarks';

interface FooterProps {
  onOpenOrganizer: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenOrganizer }) => {
  return (
    <footer className="bg-slate-950 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 text-center space-y-6">
        <div className="flex flex-wrap items-center justify-center gap-5">
          <img
            src="/assets/ncc-ki-logo.png"
            alt="NCC of Kumaraguru Institutions"
            className="h-14 w-auto object-contain brightness-0 invert"
          />
          <div className="h-9 w-px bg-white/20" />
          <img
            src="/assets/ki-logo.png"
            alt="Kumaraguru Institutions"
            className="h-10 w-auto object-contain brightness-0 invert"
          />
        </div>

        <p className="text-sm text-slate-400 max-w-xl mx-auto">
          Kumaraguru DCE (Defence Career Expo) · The National Cadet Corps at Kumaraguru Institutions.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-6 text-xs font-semibold text-slate-300">
          <a href="#home" className="hover:text-orange-400 transition-colors">
            Home
          </a>
          <a href="#overview" className="hover:text-orange-400 transition-colors">
            About DCE
          </a>
          <a href="#competitions" className="hover:text-orange-400 transition-colors">
            TriQuest &amp; Warfare
          </a>
          <a href="#sponsors" className="hover:text-orange-400 transition-colors">
            Partners
          </a>
          <a href="#explore" className="hover:text-orange-400 transition-colors">
            DCE Legacy &amp; Hub
          </a>
          <a href="#reach" className="hover:text-orange-400 transition-colors">
            Reach Us
          </a>
          <button
            type="button"
            onClick={onOpenOrganizer}
            className="text-sky-400 hover:text-orange-400 transition-colors"
          >
            Organizer Review Desk
          </button>
        </div>

        <div className="border-t border-white/10 pt-6 text-xs text-slate-500">
          <p>© Kumaraguru DCE · NCC of Kumaraguru Institutions. All rights reserved.</p>
        </div>
      </div>

      <TriServiceStripe heightClass="h-3" />
    </footer>
  );
};
