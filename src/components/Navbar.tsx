import React, { useEffect, useState } from 'react';
import { onAuthStateChanged, signInWithPopup, User } from 'firebase/auth';
import { ChevronDown, Menu, QrCode, UserRound, X } from 'lucide-react';
import { DceRoute } from '../data/dceData';
import { auth, googleProvider } from '../lib/firebase';
import { RegistrationTrack } from '../types/registration';
import { DceLogoMark } from './BrandMarks';

interface NavbarProps {
  currentRoute: DceRoute;
  onNavigate: (route: DceRoute, hash?: string) => void;
  onOpenModal: (track?: RegistrationTrack, sponsorPreset?: string) => void;
}

const LINKS: { label: string; route: DceRoute }[] = [
  { label: 'Competitions', route: '/competitions' },
  { label: 'Conclave', route: '/events/sessions' },
  { label: 'Sponsors', route: '/sponsors' },
  { label: 'Stalls', route: '/exhibitors' },
  { label: 'Gallery', route: '/gallery' },
];

const COMPETITIONS: { label: string; sub: string; route: DceRoute }[] = [
  { label: 'Drill Competition', sub: '₹450 per contingent', route: '/competitions/warfare-drill' },
  { label: 'Obstacle Training (OT)', sub: '₹200 per cadet', route: '/competitions/warfare-ot' },
  { label: 'Military Physical Fitness Challenge', sub: '₹250 per cadet', route: '/competitions/warfare-fitness' },
  { label: 'Quiz Competition', sub: '₹300 per team of 3', route: '/competitions/quiz' },
  { label: 'TriQuest', sub: '₹500 per participant', route: '/competitions/triquest' },
];

const pill = 'border border-white/15 bg-ink/90 backdrop-blur-md shadow-lg';

export const Navbar: React.FC<NavbarProps> = ({ currentRoute, onNavigate, onOpenModal }) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [user, setUser] = useState<User | null>(auth.currentUser);

  useEffect(() => onAuthStateChanged(auth, setUser), []);

  const go = (route: DceRoute) => {
    setMobileOpen(false);
    (document.activeElement as HTMLElement | null)?.blur();
    onNavigate(route);
  };

  const signIn = async () => {
    setMobileOpen(false);
    try {
      await signInWithPopup(auth, googleProvider);
    } catch {
      // The profile page shows its own sign-in button and message.
    }
    go('/profile');
  };

  const isActive = (route: DceRoute) =>
    route === '/competitions' ? currentRoute.startsWith('/competitions') : currentRoute === route;

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-white/10 bg-ink/95 backdrop-blur-md lg:border-0 lg:bg-transparent lg:backdrop-blur-none">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6">
        <button
          type="button"
          onClick={() => go('/')}
          className="flex shrink-0 items-center gap-2.5 rounded-full text-left lg:border lg:border-white/15 lg:bg-ink/90 lg:py-1.5 lg:pl-1.5 lg:pr-4 lg:shadow-lg lg:backdrop-blur-md"
        >
          <DceLogoMark className="h-9 w-9 rounded-full" />
          <span className="font-display text-xl font-extrabold leading-none">
            DCE <span className="text-red">2027</span>
            <span className="hidden font-sans text-xs font-medium text-white/60 sm:block">9 to 11 Feb, Kumaraguru</span>
          </span>
        </button>

        <nav className={`hidden items-center gap-1 rounded-full p-1.5 lg:flex ${pill}`} aria-label="Main">
          {LINKS.map((item) => (
            <div key={item.route} className="group relative">
              <button
                type="button"
                onClick={() => go(item.route)}
                aria-current={isActive(item.route) ? 'page' : undefined}
                className={`flex items-center gap-1 rounded-full px-4 py-1.5 text-[15px] font-semibold transition-colors ${
                  isActive(item.route) ? 'bg-red text-white' : 'text-white/85 hover:bg-white/10 hover:text-white'
                }`}
              >
                {item.label}
                {item.route === '/competitions' && <ChevronDown className="h-4 w-4" />}
              </button>
              {item.route === '/competitions' && (
                <div className="invisible absolute left-0 top-full pt-2 opacity-0 transition-opacity group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
                  <div className="w-80 rounded-2xl border border-white/15 bg-ink p-2 shadow-2xl">
                    <p className="px-3 pb-1 pt-2 font-display text-xl font-bold">Warfare</p>
                    {COMPETITIONS.map((c) => (
                      <button
                        key={c.route}
                        type="button"
                        onClick={() => go(c.route)}
                        className={`block w-full rounded-xl px-3 py-2 text-left hover:bg-red ${
                          c.label === 'TriQuest' ? 'mt-3' : ''
                        }`}
                      >
                        <span className={c.label === 'TriQuest' ? 'block font-display text-xl font-bold' : 'block font-semibold'}>
                          {c.label}
                        </span>
                        <span className="block text-sm text-white/70">{c.sub}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={user ? () => go('/profile') : signIn}
            className={`hidden items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold hover:border-red sm:inline-flex ${pill}`}
          >
            {user ? <QrCode className="h-4 w-4 text-red" /> : <UserRound className="h-4 w-4 text-red" />}
            {user ? 'My passes' : 'Sign in'}
          </button>
          <button type="button" onClick={() => onOpenModal('triquest')} className="btn-red btn-sm shadow-lg">
            Register
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="rounded-full border border-white/15 bg-white/10 p-2 lg:hidden"
            aria-label="Menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav className="max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-white/10 bg-ink px-4 py-3 lg:hidden">
          {[{ label: 'Home', route: '/' as DceRoute }, ...LINKS].map((item) => (
            <button
              key={item.route}
              type="button"
              onClick={() => go(item.route)}
              className={`block w-full border-b border-white/10 py-3 text-left font-display text-2xl font-bold ${
                isActive(item.route) ? 'underline decoration-red decoration-4 underline-offset-8' : ''
              }`}
            >
              {item.label}
            </button>
          ))}
          <button type="button" onClick={user ? () => go('/profile') : signIn} className="btn-ink mt-4 w-full">
            <QrCode className="h-4 w-4" /> {user ? 'My passes' : 'Sign in with Google'}
          </button>
        </nav>
      )}
    </header>
  );
};
