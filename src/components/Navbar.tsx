import React, { useEffect, useState } from 'react';
import { onAuthStateChanged, signInWithPopup, User } from 'firebase/auth';
import {
  Award,
  ChevronRight,
  Compass,
  Home,
  Image as ImageIcon,
  Instagram,
  Linkedin,
  Mail,
  Menu,
  QrCode,
  Store,
  Trophy,
  User as UserIcon,
  X,
} from 'lucide-react';
import { DceRoute } from '../data/dceData';
import { auth, googleProvider } from '../lib/firebase';
import { RegistrationTrack } from '../types/registration';
import { DceLogoMark } from './BrandMarks';

interface NavbarProps {
  currentRoute: DceRoute;
  onNavigate: (route: DceRoute, hash?: string) => void;
  onOpenModal: (track?: RegistrationTrack, sponsorPreset?: string) => void;
}

const TOP_CENTER_LINKS: { label: string; route: DceRoute }[] = [
  { label: 'Competitions', route: '/competitions' },
  { label: 'Defence Conclave', route: '/events/sessions' },
  { label: 'Title Sponsor', route: '/sponsors' },
  { label: 'Stall Exhibitor', route: '/exhibitors' },
];

const COMPETITIONS_FLYOUT: { label: string; sub: string; route: DceRoute }[] = [
  { label: 'All Competitions', sub: 'Warfare & TriQuest Arena', route: '/competitions' },
  { label: 'Warfare: Drill', sub: '₹450 · Max 25 Teams · 9+1 or 12+1', route: '/competitions/warfare-drill' },
  { label: 'Warfare: OT', sub: '₹200 · Max 60 Cadets · 10M / 6W Obstacles', route: '/competitions/warfare-ot' },
  { label: 'Warfare: Fitness', sub: '₹250 · On-Spot Rules & Challenges', route: '/competitions/warfare-fitness' },
  { label: 'TriQuest (SSB)', sub: '₹500 · Max 50 Entries · 4 Stages', route: '/competitions/triquest' },
];

export const Navbar: React.FC<NavbarProps> = ({
  currentRoute,
  onNavigate,
  onOpenModal,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [compFlyout, setCompFlyout] = useState(false);
  const [user, setUser] = useState<User | null>(auth.currentUser);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, setUser);
    return () => unsub();
  }, []);

  const handleNav = (route: DceRoute) => {
    setMobileOpen(false);
    setCompFlyout(false);
    onNavigate(route);
  };

  const handleGoogleLogin = async () => {
    setMobileOpen(false);
    try {
      await signInWithPopup(auth, googleProvider);
      handleNav('/profile');
    } catch {
      handleNav('/profile');
    }
  };

  const isCompActive =
    currentRoute === '/competitions' || currentRoute.startsWith('/competitions/');

  const firstName = user?.displayName?.split(' ')[0] || 'Profile';

  return (
    <>
      {/* Standard Clean Top Bar on Mobile · Perimeter Bar on Desktop */}
      <header className="fixed top-0 inset-x-0 z-50 h-16 px-4 sm:px-6 flex items-center justify-between gap-3 bg-[#141414]/95 backdrop-blur-md border-b border-white/10 lg:bg-transparent lg:backdrop-blur-none lg:border-b-0 lg:pointer-events-none">
        {/* Top-Left: DCE Brand */}
        <button
          type="button"
          onClick={() => handleNav('/')}
          className="lg:pointer-events-auto flex items-center gap-2.5 lg:bg-[#1b1b1b]/92 lg:backdrop-blur-md lg:border lg:border-white/15 lg:hover:border-[#cc332e]/60 rounded-full lg:pl-2 lg:pr-4 lg:py-1.5 lg:shadow-lg text-left group transition-colors shrink-0"
        >
          <DceLogoMark className="w-8 h-8 rounded-full transition-transform duration-200 group-hover:scale-105" />
          <div>
            <div className="text-sm font-black tracking-tight leading-none text-[#ffffff]">
              DCE <span className="text-[#cc332e]">2027</span>
            </div>
            <div className="text-[10px] font-semibold text-white/60 tracking-wide mt-0.5">
              7th Edition · Feb 9–11
            </div>
          </div>
        </button>

        {/* Top-Center: Desktop Navigation Bar */}
        <nav className="pointer-events-auto hidden lg:flex items-center gap-1 bg-[#1b1b1b]/92 backdrop-blur-md border border-white/15 rounded-full px-2 py-1.5 shadow-xl">
          {TOP_CENTER_LINKS.map((item) => {
            const active =
              item.route === '/competitions'
                ? isCompActive
                : currentRoute === item.route;
            return (
              <button
                key={item.route}
                type="button"
                onClick={() => handleNav(item.route)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-extrabold tracking-wide transition-all whitespace-nowrap ${
                  active
                    ? 'bg-[#cc332e] text-[#ffffff]'
                    : 'text-white/85 hover:text-white hover:bg-white/10'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Top-Right: Profile / Sign In + Register + Mobile Hamburger */}
        <div className="lg:pointer-events-auto flex items-center gap-2 shrink-0">
          {user ? (
            <button
              type="button"
              onClick={() => handleNav('/profile')}
              className={`hidden sm:inline-flex items-center gap-2 pl-1.5 pr-3.5 py-1.5 rounded-full backdrop-blur-md border text-xs font-extrabold shadow-lg transition-colors ${
                currentRoute === '/profile'
                  ? 'bg-[#ffffff] text-[#252525] border-[#ffffff]'
                  : 'bg-[#1b1b1b]/92 text-[#ffffff] border-white/20 hover:border-[#cc332e]'
              }`}
            >
              {user.photoURL ? (
                <img
                  src={user.photoURL}
                  alt={firstName}
                  referrerPolicy="no-referrer"
                  className="w-6 h-6 rounded-full border border-[#cc332e]"
                />
              ) : (
                <UserIcon className="w-4 h-4 text-[#cc332e]" />
              )}
              <span>{firstName} · QR</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={handleGoogleLogin}
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#1b1b1b]/92 backdrop-blur-md border border-white/20 hover:border-[#cc332e] text-xs font-extrabold text-[#ffffff] shadow-lg transition-colors whitespace-nowrap"
            >
              <UserIcon className="w-3.5 h-3.5 text-[#cc332e]" />
              <span>Google Sign In</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => onOpenModal('triquest')}
            className="btn-shine px-3.5 sm:px-5 py-2 rounded-full bg-[#cc332e] hover:bg-[#b52b27] text-[#ffffff] text-xs font-extrabold shadow-lg transition-colors whitespace-nowrap"
          >
            Register
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden p-2 rounded-full bg-white/10 border border-white/15 text-[#ffffff]"
            aria-label="Toggle navigation menu"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </header>

      {/* Left Floating Vertical Icon Rail (Desktop Only) */}
      <aside
        className="hidden lg:flex fixed left-4 top-1/2 -translate-y-1/2 z-40 flex-col gap-1 p-2 rounded-2xl bg-[#1b1b1b]/90 backdrop-blur-md border border-white/15 shadow-2xl text-[#ffffff]"
        onMouseLeave={() => setCompFlyout(false)}
      >
        <button
          type="button"
          onClick={() => handleNav('/')}
          className={`flex flex-col items-center justify-center w-14 py-2 rounded-xl text-[10px] font-bold transition-colors ${
            currentRoute === '/'
              ? 'bg-[#cc332e] text-[#ffffff]'
              : 'text-white/75 hover:bg-white/10 hover:text-white'
          }`}
        >
          <Home className="w-4 h-4 mb-1" />
          <span>Home</span>
        </button>

        <button
          type="button"
          onMouseEnter={() => setCompFlyout(true)}
          onClick={() => handleNav('/competitions')}
          className={`flex flex-col items-center justify-center w-14 py-2 rounded-xl text-[10px] font-bold transition-colors ${
            compFlyout || isCompActive
              ? 'bg-[#cc332e] text-[#ffffff]'
              : 'text-white/75 hover:bg-white/10 hover:text-white'
          }`}
        >
          <Trophy className="w-4 h-4 mb-1" />
          <span>Compete</span>
        </button>

        <button
          type="button"
          onClick={() => handleNav('/events/sessions')}
          className={`flex flex-col items-center justify-center w-14 py-2 rounded-xl text-[10px] font-bold transition-colors ${
            currentRoute === '/events/sessions'
              ? 'bg-[#cc332e] text-[#ffffff]'
              : 'text-white/75 hover:bg-white/10 hover:text-white'
          }`}
        >
          <Compass className="w-4 h-4 mb-1" />
          <span>Conclave</span>
        </button>

        <button
          type="button"
          onClick={() => handleNav('/sponsors')}
          className={`flex flex-col items-center justify-center w-14 py-2 rounded-xl text-[10px] font-bold transition-colors ${
            currentRoute === '/sponsors'
              ? 'bg-[#cc332e] text-[#ffffff]'
              : 'text-white/75 hover:bg-white/10 hover:text-white'
          }`}
        >
          <Award className="w-4 h-4 mb-1" />
          <span>Sponsors</span>
        </button>

        <button
          type="button"
          onClick={() => handleNav('/exhibitors')}
          className={`flex flex-col items-center justify-center w-14 py-2 rounded-xl text-[10px] font-bold transition-colors ${
            currentRoute === '/exhibitors'
              ? 'bg-[#cc332e] text-[#ffffff]'
              : 'text-white/75 hover:bg-white/10 hover:text-white'
          }`}
        >
          <Store className="w-4 h-4 mb-1" />
          <span>Stalls</span>
        </button>

        <button
          type="button"
          onClick={() => handleNav('/gallery')}
          className={`flex flex-col items-center justify-center w-14 py-2 rounded-xl text-[10px] font-bold transition-colors ${
            currentRoute === '/gallery'
              ? 'bg-[#cc332e] text-[#ffffff]'
              : 'text-white/75 hover:bg-white/10 hover:text-white'
          }`}
        >
          <ImageIcon className="w-4 h-4 mb-1" />
          <span>Gallery</span>
        </button>

        <button
          type="button"
          onClick={() => handleNav('/profile')}
          className={`flex flex-col items-center justify-center w-14 py-2 rounded-xl text-[10px] font-bold transition-colors ${
            currentRoute === '/profile'
              ? 'bg-[#cc332e] text-[#ffffff]'
              : 'text-white/75 hover:bg-white/10 hover:text-white'
          }`}
        >
          <QrCode className="w-4 h-4 mb-1" />
          <span>Profile</span>
        </button>

        {compFlyout && (
          <div className="absolute left-full top-8 ml-3 w-64 rounded-2xl bg-[#1b1b1b]/95 backdrop-blur-md border border-white/20 p-3 shadow-2xl space-y-1.5 animate-page-enter">
            <div className="px-2 py-1 text-[10px] font-extrabold uppercase tracking-widest text-[#cc332e]">
              Select Competition for Rules
            </div>
            {COMPETITIONS_FLYOUT.map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={() => handleNav(item.route)}
                className="w-full text-left px-3 py-2 rounded-xl hover:bg-white/10 flex items-center justify-between gap-2 transition-colors group"
              >
                <div>
                  <div className="text-xs font-extrabold text-[#ffffff] group-hover:text-[#cc332e]">
                    {item.label}
                  </div>
                  <div className="text-[10px] text-white/60">{item.sub}</div>
                </div>
                <ChevronRight className="w-3.5 h-3.5 text-[#cc332e] shrink-0" />
              </button>
            ))}
          </div>
        )}
      </aside>

      {/* Right Floating Vertical Social Rail (Desktop Only) */}
      <aside className="hidden lg:flex fixed right-4 top-1/2 -translate-y-1/2 z-40 flex-col gap-2 p-2 rounded-2xl bg-[#1b1b1b]/90 backdrop-blur-md border border-white/15 shadow-2xl text-[#ffffff]">
        <a
          href="https://www.instagram.com/ncc_of_kumaraguru/"
          target="_blank"
          rel="noreferrer"
          title="Instagram @ncc_of_kumaraguru"
          className="p-2.5 rounded-xl text-white/75 hover:bg-[#cc332e] hover:text-white transition-colors"
        >
          <Instagram className="w-4 h-4" />
        </a>
        <a
          href="https://www.linkedin.com/company/nccofkumaraguru/"
          target="_blank"
          rel="noreferrer"
          title="LinkedIn NCC of Kumaraguru"
          className="p-2.5 rounded-xl text-white/75 hover:bg-[#cc332e] hover:text-white transition-colors"
        >
          <Linkedin className="w-4 h-4" />
        </a>
        <a
          href="mailto:ncc@kct.ac.in"
          title="Email ncc@kct.ac.in"
          className="p-2.5 rounded-xl text-white/75 hover:bg-[#cc332e] hover:text-white transition-colors"
        >
          <Mail className="w-4 h-4" />
        </a>
      </aside>

      {/* Clean Standard Mobile Slide-Down Menu (No Awkward Bottom Dock!) */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-x-0 top-16 z-40 bg-[#141414]/98 backdrop-blur-lg border-b border-white/15 p-5 space-y-4 shadow-2xl text-[#ffffff] max-h-[calc(100vh-4rem)] overflow-y-auto animate-page-enter">
          <div className="flex flex-col space-y-1.5">
            {[
              { label: 'Front Page', route: '/' as DceRoute },
              { label: 'Competitions (Warfare & TriQuest)', route: '/competitions' as DceRoute },
              { label: 'Defence Conclave', route: '/events/sessions' as DceRoute },
              { label: 'Title Sponsor & Sponsorships', route: '/sponsors' as DceRoute },
              { label: 'Stall Exhibitor', route: '/exhibitors' as DceRoute },
              { label: 'Photo Gallery', route: '/gallery' as DceRoute },
            ].map((item) => (
              <button
                key={item.route}
                type="button"
                onClick={() => handleNav(item.route)}
                className={`w-full px-4 py-3 rounded-xl text-left text-sm font-bold flex items-center justify-between transition-colors ${
                  currentRoute === item.route
                    ? 'bg-[#cc332e] text-[#ffffff]'
                    : 'bg-white/5 hover:bg-white/10 text-[#ffffff]'
                }`}
              >
                <span>{item.label}</span>
                <ChevronRight className="w-4 h-4 opacity-70" />
              </button>
            ))}
          </div>

          <div className="pt-2 border-t border-white/10 space-y-2.5">
            {user ? (
              <button
                type="button"
                onClick={() => handleNav('/profile')}
                className="w-full py-3 px-4 rounded-xl bg-white/10 border border-[#cc332e]/60 text-sm font-extrabold flex items-center justify-center gap-2"
              >
                <QrCode className="w-4 h-4 text-[#cc332e]" />
                <span>{firstName}&apos;s Profile &amp; QR Passes</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={handleGoogleLogin}
                className="w-full py-3 px-4 rounded-xl bg-white/10 border border-white/20 text-sm font-extrabold flex items-center justify-center gap-2"
              >
                <UserIcon className="w-4 h-4 text-[#cc332e]" />
                <span>Google Sign In · View Profile &amp; QR</span>
              </button>
            )}
          </div>

          <div className="pt-2 border-t border-white/10 flex items-center justify-center gap-4 text-white/75">
            <a
              href="https://www.instagram.com/ncc_of_kumaraguru/"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
              className="p-2.5 rounded-full bg-white/5 hover:bg-[#cc332e] hover:text-white transition-colors"
            >
              <Instagram className="w-4 h-4" />
            </a>
            <a
              href="https://www.linkedin.com/company/nccofkumaraguru/"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="p-2.5 rounded-full bg-white/5 hover:bg-[#cc332e] hover:text-white transition-colors"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <a
              href="mailto:ncc@kct.ac.in"
              aria-label="Email"
              className="p-2.5 rounded-full bg-white/5 hover:bg-[#cc332e] hover:text-white transition-colors"
            >
              <Mail className="w-4 h-4" />
            </a>
          </div>
        </div>
      )}

      {/* Mobile Bottom Tab Bar — Defence Conclave instead of Register */}
      <nav className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-[#141414]/95 backdrop-blur-md border-t border-white/15 px-1.5 py-1.5 grid grid-cols-5 gap-1 text-[#ffffff]">
        <button
          type="button"
          onClick={() => handleNav('/')}
          className={`flex flex-col items-center py-1.5 rounded-xl text-[10px] font-bold ${
            currentRoute === '/' ? 'text-[#cc332e]' : 'text-white/75'
          }`}
        >
          <Home className="w-4 h-4 mb-0.5" />
          <span>Home</span>
        </button>
        <button
          type="button"
          onClick={() => handleNav('/competitions')}
          className={`flex flex-col items-center py-1.5 rounded-xl text-[10px] font-bold ${
            isCompActive ? 'text-[#cc332e]' : 'text-white/75'
          }`}
        >
          <Trophy className="w-4 h-4 mb-0.5" />
          <span>Compete</span>
        </button>
        <button
          type="button"
          onClick={() => handleNav('/events/sessions')}
          className={`flex flex-col items-center py-1.5 rounded-xl text-[10px] font-bold ${
            currentRoute === '/events/sessions' ? 'text-[#cc332e]' : 'text-white/75'
          }`}
        >
          <Compass className="w-4 h-4 mb-0.5" />
          <span>Conclave</span>
        </button>
        <button
          type="button"
          onClick={() => handleNav('/sponsors')}
          className={`flex flex-col items-center py-1.5 rounded-xl text-[10px] font-bold ${
            currentRoute === '/sponsors' ? 'text-[#cc332e]' : 'text-white/75'
          }`}
        >
          <Award className="w-4 h-4 mb-0.5" />
          <span>Sponsors</span>
        </button>
        <button
          type="button"
          onClick={() => handleNav('/profile')}
          className={`flex flex-col items-center py-1.5 rounded-xl text-[10px] font-bold ${
            currentRoute === '/profile' ? 'text-[#cc332e]' : 'text-white/75'
          }`}
        >
          <QrCode className="w-4 h-4 mb-0.5" />
          <span>Profile</span>
        </button>
      </nav>
    </>
  );
};
