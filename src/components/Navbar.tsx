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
    <header className="fixed top-0 inset-x-0 z-50 bg-[#252525]/95 backdrop-blur-md text-[#ffffff] border-b border-white/15">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 grid grid-cols-[auto_1fr_auto] lg:grid-cols-3 items-center gap-3">
        {/* Left: Navigation Links (Desktop) / Menu Toggle (Mobile) */}
        <div className="flex items-center">
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden p-2 rounded-lg text-white/85 hover:bg-white/10 transition-colors"
            aria-label="Toggle navigation menu"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>

          <nav className="hidden lg:flex items-center gap-0.5 text-xs font-semibold">
            {NAV_LINKS.map((item) => {
              const active =
                currentRoute === item.route ||
                (item.route === '/competitions/warfare' &&
                  (currentRoute === '/competitions/warfare-drill' ||
                    currentRoute === '/competitions/warfare-ot'));
              return (
                <button
                  key={item.route}
                  type="button"
                  onClick={() => handleNav(item.route)}
                  className={`px-2.5 py-1.5 rounded-full transition-all whitespace-nowrap ${
                    active
                      ? 'bg-[#cc332e] text-[#ffffff]'
                      : 'text-white/75 hover:text-white hover:bg-white/10'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Center: Official DCE Emblem Logo */}
        <div className="flex items-center justify-center">
          <button
            type="button"
            onClick={() => handleNav('/')}
            className="flex items-center gap-2.5 text-center group"
          >
            <a
              href="https://ncc.kumaraguru.in/"
              target="_blank"
              rel="noreferrer"
              onClick={(e) => e.stopPropagation()}
              title="Official NCC of Kumaraguru Institutions"
              className="hidden sm:inline-flex items-center px-1.5 py-1 rounded-lg bg-white/95 hover:bg-white transition-colors"
            >
              <img
                src="/assets/ncc-ki-logo.png"
                alt="NCC of Kumaraguru Institutions"
                className="h-6 w-auto object-contain"
              />
            </a>
            <DceLogoMark className="w-10 h-10 border-[#cc332e] shadow-[0_0_16px_rgba(204,51,46,0.35)] transition-transform duration-200 group-hover:scale-105" />
            <div className="text-left">
              <div className="font-display text-sm sm:text-base font-black tracking-tight leading-none text-[#ffffff]">
                Kumaraguru <span className="text-[#cc332e]">DCE</span>
              </div>
              <div className="text-[10px] font-bold uppercase tracking-wider text-white/65 mt-0.5">
                Feb 9–11, 2027
              </div>
            </div>
          </button>
        </div>

        {/* Right: Actions */}
        <div className="flex items-center justify-end gap-2 shrink-0">
          <a
            href="https://ncc.kumaraguru.in/"
            target="_blank"
            rel="noreferrer"
            className="hidden xl:inline-flex items-center gap-1 px-3 py-1.5 rounded-full border border-white/20 text-[11px] font-semibold text-white/80 hover:text-white hover:border-[#cc332e] transition-colors"
          >
            <span>NCC Portal</span>
            <ExternalLink className="w-3 h-3" />
          </a>

          <button
            type="button"
            onClick={onOpenOrganizer}
            title="Organizer Review Desk"
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-white/25 text-xs font-bold text-[#ffffff] hover:border-[#cc332e] hover:bg-white/10 transition-colors"
          >
            <ClipboardList className="w-3.5 h-3.5 text-[#cc332e]" />
            <span className="hidden md:inline">Review Desk</span>
          </button>

          <button
            type="button"
            onClick={() => onOpenModal('triquest')}
            className="btn-shine px-4 sm:px-5 py-2 rounded-full bg-[#cc332e] hover:bg-[#b52b27] text-[#ffffff] text-xs font-extrabold transition-colors whitespace-nowrap"
          >
            Register DCE
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#252525] border-t border-white/10 px-4 py-4 space-y-3">
          <div className="grid grid-cols-2 gap-2">
            {NAV_LINKS.map((item) => {
              const active = currentRoute === item.route;
              return (
                <button
                  key={item.route}
                  type="button"
                  onClick={() => handleNav(item.route)}
                  className={`px-3 py-2 rounded-xl text-left text-xs font-bold transition-colors ${
                    active
                      ? 'bg-[#cc332e] text-[#ffffff]'
                      : 'bg-white/5 text-white/80 hover:bg-white/10'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          <div className="pt-2 border-t border-white/10 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenOrganizer();
              }}
              className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl border border-white/20 text-xs font-bold text-[#ffffff]"
            >
              <ClipboardList className="w-3.5 h-3.5 text-[#cc332e]" />
              <span>Review Desk</span>
            </button>
            <a
              href="https://ncc.kumaraguru.in/"
              target="_blank"
              rel="noreferrer"
              className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl border border-white/20 text-xs font-semibold text-white/85"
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
