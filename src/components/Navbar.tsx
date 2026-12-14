import React, { useState } from 'react';
import { ClipboardList, ExternalLink, Menu, X } from 'lucide-react';
import { DceRoute } from '../data/dceData';
import { RegistrationTrack } from '../types/registration';
import { DceLogoMark } from './BrandMarks';

interface NavbarProps {
  currentRoute: DceRoute;
  onNavigate: (route: DceRoute) => void;
  onOpenModal: (track?: RegistrationTrack) => void;
  onOpenOrganizer: () => void;
}

const NAV_LINKS: { label: string; route: DceRoute }[] = [
  { label: 'Overview', route: '/' },
  { label: 'Officer Conclave', route: '/events/sessions' },
  { label: 'Warfare', route: '/competitions/warfare' },
  { label: 'TriQuest', route: '/competitions/triquest' },
  { label: 'Exhibits', route: '/events/exhibits' },
];

export const Navbar: React.FC<NavbarProps> = ({
  currentRoute,
  onNavigate,
  onOpenModal,
  onOpenOrganizer,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNav = (route: DceRoute) => {
    setMobileOpen(false);
    onNavigate(route);
  };

  return (
    <header className="fixed top-0 inset-x-0 z-50 bg-white/95 backdrop-blur-md text-slate-900 border-b border-slate-200/90 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3">
        {/* Left: Institutional Logos */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="https://ncc.kumaraguru.in/"
            target="_blank"
            rel="noreferrer"
            title="NCC of Kumaraguru Institutions"
            className="hidden sm:inline-flex items-center opacity-90 hover:opacity-100 transition-opacity"
          >
            <img
              src="/assets/ncc-ki-logo.png"
              alt="NCC of Kumaraguru Institutions"
              className="h-9 w-auto object-contain"
            />
          </a>

          <div className="hidden sm:block h-6 w-px bg-slate-200" />

          <button
            type="button"
            onClick={() => handleNav('/')}
            className="flex items-center gap-2.5 text-left group"
          >
            <DceLogoMark className="w-9 h-9 transition-transform duration-200 group-hover:scale-105" />
            <div>
              <div className="font-display text-sm font-bold tracking-tight leading-none text-slate-900">
                Kumaraguru <span className="text-[#cc332e]">DCE</span>
              </div>
              <div className="text-[11px] font-medium text-slate-500 mt-0.5">
                Feb 9–11, 2027
              </div>
            </div>
          </button>
        </div>

        {/* Center: Clean Navigation Links */}
        <nav className="hidden lg:flex items-center gap-1 text-sm font-medium">
          {NAV_LINKS.map((item) => {
            const active =
              currentRoute === item.route ||
              (item.route === '/competitions/warfare' &&
                (currentRoute === '/competitions/warfare-drill' || currentRoute === '/competitions/warfare-ot'));
            return (
              <button
                key={item.route}
                type="button"
                onClick={() => handleNav(item.route)}
                className={`px-3.5 py-1.5 rounded-lg transition-colors whitespace-nowrap ${
                  active
                    ? 'bg-[#17365d] text-white font-semibold'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Right: Actions */}
        <div className="flex items-center gap-2 shrink-0">
          <a
            href="https://ncc.kumaraguru.in/"
            target="_blank"
            rel="noreferrer"
            className="hidden xl:inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-medium text-slate-600 hover:text-slate-900 hover:border-slate-300 transition-colors"
          >
            <span>NCC Portal</span>
            <ExternalLink className="w-3 h-3" />
          </a>

          <button
            type="button"
            onClick={onOpenOrganizer}
            title="Organizer Review Desk"
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-semibold text-slate-700 hover:border-slate-300 hover:bg-slate-50 transition-colors"
          >
            <ClipboardList className="w-3.5 h-3.5 text-[#17365d]" />
            <span className="hidden md:inline">Review Desk</span>
          </button>

          <button
            type="button"
            onClick={() => onOpenModal('triquest')}
            className="px-4 sm:px-5 py-2 rounded-lg bg-[#1d63b8] hover:bg-[#17365d] text-white text-xs sm:text-sm font-semibold shadow-sm transition-colors whitespace-nowrap"
          >
            Register DCE
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden p-2 rounded-lg text-slate-700 hover:bg-slate-100 transition-colors"
            aria-label="Toggle navigation menu"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-white border-t border-slate-200 px-4 py-4 space-y-3 shadow-lg">
          <div className="grid grid-cols-2 gap-2">
            {NAV_LINKS.map((item) => {
              const active = currentRoute === item.route;
              return (
                <button
                  key={item.route}
                  type="button"
                  onClick={() => handleNav(item.route)}
                  className={`px-3 py-2 rounded-lg text-left text-xs font-semibold transition-colors ${
                    active ? 'bg-[#17365d] text-white' : 'bg-slate-50 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          <div className="pt-2 border-t border-slate-100 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenOrganizer();
              }}
              className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg border border-slate-200 text-xs font-semibold text-slate-700"
            >
              <ClipboardList className="w-3.5 h-3.5 text-[#17365d]" />
              <span>Review Desk</span>
            </button>
            <a
              href="https://ncc.kumaraguru.in/"
              target="_blank"
              rel="noreferrer"
              className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg border border-slate-200 text-xs font-semibold text-slate-700"
            >
              <span>ncc.kumaraguru.in</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
