import React, { useState } from 'react';
import { Menu, X, Palette, ClipboardList } from 'lucide-react';
import { TEMPLATES, useTemplate } from '../context/TemplateContext';
import { RegistrationTrack } from '../types/registration';

export type { RegistrationTrack };

interface NavbarProps {
  onOpenModal: (track?: RegistrationTrack) => void;
  onOpenOrganizer: () => void;
}

const NAV_ITEMS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#overview' },
  { label: 'Competitions', href: '#competitions' },
  { label: 'Partners', href: '#sponsors' },
  { label: 'DCE Legacy & Hub', href: '#explore' },
  { label: 'Reach Us', href: '#reach' },
];

export const Navbar: React.FC<NavbarProps> = ({ onOpenModal, onOpenOrganizer }) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { template, setTemplate } = useTemplate();

  const isTactical = template === 'tactical';
  const isEditorial = template === 'editorial';

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 backdrop-blur-md border-b shadow-sm transition-colors duration-300 ${
        isTactical
          ? 'bg-slate-950/85 border-slate-800 text-white'
          : isEditorial
            ? 'bg-[#FAF9F6]/90 border-stone-200 text-slate-900'
            : 'bg-white/80 border-slate-200/80 text-slate-900'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3">
        {/* Left: Official Logos matching ncc.kumaraguru.in */}
        <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
          <a href="#home" className="flex items-center gap-2 group">
            <img
              src="/assets/ncc-ki-logo.png"
              alt="NCC of Kumaraguru Institutions"
              className={`h-12 w-auto object-contain transition-transform duration-300 group-hover:scale-105 ${
                isTactical ? 'brightness-0 invert' : ''
              }`}
            />
          </a>

          <div className={`hidden sm:block h-7 w-px ${isTactical ? 'bg-slate-700' : 'bg-slate-300'}`} />

          <a
            href="https://kumaraguru.in/"
            target="_blank"
            rel="noreferrer"
            title="Kumaraguru Institutions"
            className="hidden sm:inline-flex items-center"
          >
            <img
              src="/assets/ki-logo.png"
              alt="Kumaraguru Institutions"
              className={`h-8 w-auto object-contain ${isTactical ? 'brightness-0 invert' : ''}`}
            />
          </a>

          <span
            className={`hidden md:inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider border ${
              isTactical
                ? 'bg-red-500/20 text-red-300 border-red-500/30'
                : 'bg-red-50 text-red-700 border-red-200'
            }`}
          >
            Kumaraguru DCE
          </span>
        </div>

        {/* Center: Desktop Nav Links */}
        <nav
          className={`hidden xl:flex items-center gap-5 text-sm font-semibold ${
            isTactical ? 'text-slate-300' : 'text-slate-700'
          }`}
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={`transition-colors whitespace-nowrap ${
                isTactical ? 'hover:text-sky-400' : 'hover:text-orange-600'
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right: Template Switcher + Organizer Desk + NCC Common Logo + Register CTA */}
        <div className="flex items-center gap-2 sm:gap-2.5">
          <div
            className={`hidden md:flex items-center gap-1 p-1 rounded-full border text-[11px] font-bold ${
              isTactical
                ? 'bg-slate-900 border-slate-700'
                : 'bg-slate-100 border-slate-200'
            }`}
            title="Switch Professional Website Template"
          >
            <Palette className={`w-3.5 h-3.5 ml-1.5 ${isTactical ? 'text-sky-400' : 'text-slate-500'}`} />
            {TEMPLATES.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setTemplate(t.id)}
                className={`px-2 py-1 rounded-full transition-all ${
                  template === t.id
                    ? isTactical
                      ? 'bg-sky-500 text-slate-950'
                      : isEditorial
                        ? 'bg-[#002D62] text-white'
                        : 'bg-slate-900 text-white'
                    : isTactical
                      ? 'text-slate-400 hover:text-white'
                      : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {t.shortName}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={onOpenOrganizer}
            title="Organizer Review Desk"
            className={`hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-bold transition-colors ${
              isTactical
                ? 'bg-slate-900 border-slate-700 text-slate-200 hover:border-sky-400'
                : 'bg-white border-slate-200 text-slate-700 hover:border-slate-400'
            }`}
          >
            <ClipboardList className="w-3.5 h-3.5" />
            <span className="hidden lg:inline">Review Desk</span>
          </button>

          <a
            href="https://nccindia.gov.in"
            target="_blank"
            rel="noreferrer"
            title="National Cadet Corps India"
            className="hidden sm:inline-flex items-center"
          >
            <img
              src="/assets/ncc-common-logo.png"
              alt="NCC India"
              className="h-9 w-auto object-contain"
            />
          </a>

          <button
            type="button"
            onClick={() => onOpenModal('visitor')}
            className={`px-4 sm:px-5 py-2 rounded-full text-xs font-bold tracking-wide shadow-sm transition-all duration-200 hover:scale-[1.02] whitespace-nowrap ${
              isEditorial
                ? 'bg-[#D91E27] hover:bg-[#002D62] text-white'
                : 'bg-red-600 hover:bg-blue-700 text-white'
            }`}
          >
            Register DCE
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className={`xl:hidden p-2 rounded-lg transition-colors ${
              isTactical ? 'text-slate-200 hover:bg-slate-800' : 'text-slate-700 hover:bg-slate-100'
            }`}
            aria-label="Toggle navigation menu"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          className={`xl:hidden border-t px-4 py-4 space-y-3 shadow-lg ${
            isTactical
              ? 'bg-slate-950 border-slate-800 text-white'
              : 'bg-white border-slate-200 text-slate-900'
          }`}
        >
          <div className="flex flex-wrap items-center gap-1.5 pb-2 border-b border-slate-200/20">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mr-1">
              Template:
            </span>
            {TEMPLATES.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setTemplate(t.id)}
                className={`px-3 py-1 rounded-full text-xs font-bold ${
                  template === t.id
                    ? 'bg-red-600 text-white'
                    : isTactical
                      ? 'bg-slate-800 text-slate-300'
                      : 'bg-slate-100 text-slate-700'
                }`}
              >
                {t.shortName}
              </button>
            ))}
          </div>

          <div className="space-y-1">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={`block px-3 py-2 rounded-xl text-sm font-semibold ${
                  isTactical ? 'hover:bg-slate-900 text-slate-200' : 'hover:bg-slate-50 text-slate-700'
                }`}
              >
                {item.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenOrganizer();
              }}
              className="w-full text-left px-3 py-2 rounded-xl text-sm font-semibold text-blue-600 hover:bg-slate-50 flex items-center gap-2"
            >
              <ClipboardList className="w-4 h-4" />
              <span>Organizer Review Desk</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
