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
    <header className="fixed top-0 inset-x-0 z-50 bg-[#ffffff]/90 backdrop-blur-md text-[#252525] border-b border-[#252525]/10 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3">
        {/* Left: Institutional Logos */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="https://ncc.kumaraguru.in/"
            target="_blank"
            rel="noreferrer"
            title="Official NCC of Kumaraguru Institutions"
            className="hidden sm:inline-flex items-center hover:opacity-85 transition-opacity"
          >
            <img
              src="/assets/ncc-ki-logo.png"
              alt="NCC of Kumaraguru Institutions"
              className="h-9 w-auto object-contain"
            />
          </a>

          <div className="hidden sm:block h-7 w-px bg-[#252525]/15" />

          <button
            type="button"
            onClick={() => handleNav('/')}
            className="flex items-center gap-2.5 text-left group"
          >
            <DceLogoMark className="w-9 h-9 transition-transform duration-200 group-hover:scale-105" />
            <div>
              <div className="font-display text-lg font-extrabold uppercase tracking-wide leading-none text-[#252525]">
                Kumaraguru <span className="text-[#cc332e]">DCE</span>
              </div>
              <div className="text-[11px] font-medium text-[#252525]/60 mt-0.5">
                Feb 9–11, 2027
              </div>
            </div>
          </button>
        </div>

        {/* Center: Clean Navigation Links (matching ncc.kumaraguru.in) */}
        <nav className="hidden lg:flex items-center gap-1.5 text-sm font-semibold">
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
                className={`px-3.5 py-1.5 rounded-full transition-colors whitespace-nowrap ${
                  active
                    ? 'bg-[#252525] text-[#ffffff]'
                    : 'text-[#252525]/75 hover:text-[#cc332e] hover:bg-[#252525]/5'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Right: Review Desk + Red Pill Register CTA */}
        <div className="flex items-center gap-2 shrink-0">
          <a
            href="https://ncc.kumaraguru.in/"
            target="_blank"
            rel="noreferrer"
            className="hidden xl:inline-flex items-center gap-1 px-3 py-1.5 rounded-full border border-[#252525]/15 text-xs font-semibold text-[#252525]/70 hover:text-[#cc332e] hover:border-[#cc332e] transition-colors"
          >
            <span>NCC Portal</span>
            <ExternalLink className="w-3 h-3" />
          </a>

          <button
            type="button"
            onClick={onOpenOrganizer}
            title="Organizer Review Desk"
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-[#252525]/20 text-xs font-bold text-[#252525] hover:border-[#cc332e] hover:text-[#cc332e] transition-colors"
          >
            <ClipboardList className="w-3.5 h-3.5 text-[#cc332e]" />
            <span className="hidden md:inline">Review Desk</span>
          </button>

          <button
            type="button"
            onClick={() => onOpenModal('triquest')}
            className="px-4 sm:px-5 py-2 rounded-full bg-[#cc332e] hover:bg-[#b52b27] text-[#ffffff] text-xs font-bold shadow-sm transition-colors whitespace-nowrap"
          >
            Register DCE
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden p-2 rounded-lg text-[#252525] hover:bg-[#252525]/5 transition-colors"
            aria-label="Toggle navigation menu"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#ffffff] border-t border-[#252525]/10 px-4 py-4 space-y-3 shadow-lg">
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
                      ? 'bg-[#252525] text-[#ffffff]'
                      : 'bg-[#252525]/5 text-[#252525]/80 hover:text-[#cc332e]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          <div className="pt-2 border-t border-[#252525]/10 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenOrganizer();
              }}
              className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl border border-[#252525]/15 text-xs font-bold text-[#252525]"
            >
              <ClipboardList className="w-3.5 h-3.5 text-[#cc332e]" />
              <span>Review Desk</span>
            </button>
            <a
              href="https://ncc.kumaraguru.in/"
              target="_blank"
              rel="noreferrer"
              className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl border border-[#252525]/15 text-xs font-semibold text-[#252525]"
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
