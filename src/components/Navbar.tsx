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
  { label: 'Warfare Drill', route: '/competitions/warfare-drill' },
  { label: 'Warfare OT', route: '/competitions/warfare-ot' },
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
    <header className="fixed top-0 inset-x-0 z-50 bg-[#252525]/95 backdrop-blur-md text-[#ffffff] border-b border-white/10 shadow-md">
      <div className="h-1 w-full bg-[#cc332e]" aria-hidden="true" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3">
        {/* Left: NCC of KI back-link + Official DCE 2027 Logo */}
        <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
          <a
            href="https://ncc.kumaraguru.in/"
            target="_blank"
            rel="noreferrer"
            title="NCC of Kumaraguru Institutions"
            className="hidden sm:inline-flex items-center gap-1.5 opacity-90 hover:opacity-100 transition-opacity"
          >
            <img
              src="/assets/ncc-ki-logo.png"
              alt="NCC of Kumaraguru Institutions"
              className="h-9 w-auto object-contain brightness-0 invert"
            />
          </a>

          <div className="hidden sm:block h-6 w-px bg-white/20" />

          <button
            type="button"
            onClick={() => handleNav('/')}
            className="flex items-center gap-2.5 text-left group"
          >
            <DceLogoMark className="w-10 h-10 transition-transform duration-200 group-hover:scale-105" />
            <div>
              <div className="text-sm font-black tracking-tight leading-none text-[#ffffff]">
                Kumaraguru <span className="text-[#cc332e]">DCE</span>
              </div>
              <div className="font-mono text-[10px] font-bold uppercase tracking-widest text-white/60 mt-0.5">
                FEB 9–11 // 2027
              </div>
            </div>
          </button>
        </div>

        {/* Center: Page Links */}
        <nav className="hidden lg:flex items-center gap-1 text-xs font-bold">
          {NAV_LINKS.map((item) => {
            const active =
              currentRoute === item.route ||
              (currentRoute === '/competitions/warfare' &&
                (item.route === '/competitions/warfare-drill' || item.route === '/competitions/warfare-ot'));
            return (
              <button
                key={item.route}
                type="button"
                onClick={() => handleNav(item.route)}
                className={`px-3 py-1.5 rounded-full transition-colors whitespace-nowrap ${
                  active
                    ? 'bg-[#cc332e] text-[#ffffff]'
                    : 'text-white/80 hover:text-[#ffffff] hover:bg-white/10'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Right: NCC Site Link + Review Desk + Register */}
        <div className="flex items-center gap-2 shrink-0">
          <a
            href="https://ncc.kumaraguru.in/"
            target="_blank"
            rel="noreferrer"
            className="hidden xl:inline-flex items-center gap-1 px-3 py-1.5 rounded-full border border-white/20 text-[11px] font-bold text-white/85 hover:text-white hover:border-white/40 transition-colors"
          >
            <span>NCC Portal</span>
            <ExternalLink className="w-3 h-3" />
          </a>

          <button
            type="button"
            onClick={onOpenOrganizer}
            title="Organizer Review Desk"
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-white/20 text-xs font-bold text-white/90 hover:border-[#cc332e] hover:text-white transition-colors"
          >
            <ClipboardList className="w-3.5 h-3.5 text-[#cc332e]" />
            <span className="hidden md:inline">Review Desk</span>
          </button>

          <button
            type="button"
            onClick={() => onOpenModal('triquest')}
            className="px-4 sm:px-5 py-2 rounded-full bg-[#cc332e] hover:bg-[#b52b27] text-[#ffffff] text-xs font-extrabold tracking-wide shadow-sm transition-colors whitespace-nowrap"
          >
            Register DCE
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden p-2 rounded-lg text-white/85 hover:bg-white/10 transition-colors"
            aria-label="Toggle navigation menu"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#252525] border-t border-white/10 px-4 py-4 space-y-2 shadow-xl">
          <div className="grid grid-cols-2 gap-2">
            {NAV_LINKS.map((item) => {
              const active = currentRoute === item.route;
              return (
                <button
                  key={item.route}
                  type="button"
                  onClick={() => handleNav(item.route)}
                  className={`px-3 py-2 rounded-xl text-left text-xs font-bold transition-colors ${
                    active ? 'bg-[#cc332e] text-[#ffffff]' : 'bg-white/5 text-white/85 hover:bg-white/10'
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
              className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl border border-white/20 text-xs font-bold text-white"
            >
              <ClipboardList className="w-3.5 h-3.5 text-[#cc332e]" />
              <span>Review Desk</span>
            </button>
            <a
              href="https://ncc.kumaraguru.in/"
              target="_blank"
              rel="noreferrer"
              className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl border border-white/20 text-xs font-bold text-white/85"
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
