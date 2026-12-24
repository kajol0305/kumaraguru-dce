import React, { useEffect, useState } from 'react';
import { onAuthStateChanged, signInWithPopup, User } from 'firebase/auth';
import { ChevronDown, Menu, QrCode, X } from 'lucide-react';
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
  { label: 'Drill', sub: '₹450 per contingent', route: '/competitions/warfare-drill' },
  { label: 'Obstacle Training', sub: '₹200 per cadet', route: '/competitions/warfare-ot' },
  { label: 'Physical Fitness', sub: '₹250 per cadet', route: '/competitions/warfare-fitness' },
  { label: 'TriQuest', sub: '₹500 per entry', route: '/competitions/triquest' },
];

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
      // The profile page shows its own sign-in button if the popup was closed.
    }
    go('/profile');
  };

  const isActive = (route: DceRoute) =>
    route === '/competitions' ? currentRoute.startsWith('/competitions') : currentRoute === route;

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-ink/10 bg-white">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-8">
        <button type="button" onClick={() => go('/')} className="flex shrink-0 items-center gap-2.5 text-left">
          <DceLogoMark className="h-10 w-10" />
          <span className="font-display text-xl font-extrabold leading-none">
            DCE 2027
            <span className="hidden font-sans text-xs font-medium text-ink/60 sm:block">
              Kumaraguru Institutions
            </span>
          </span>
        </button>

        <nav className="hidden h-full items-center gap-7 lg:flex" aria-label="Main">
          {LINKS.map((item) => (
            <div key={item.route} className="group relative flex h-full items-center">
              <button
                type="button"
                onClick={() => go(item.route)}
                aria-current={isActive(item.route) ? 'page' : undefined}
                className={`flex h-full items-center gap-1 border-b-[3px] pt-[3px] text-[15px] font-semibold transition-colors ${
                  isActive(item.route) ? 'border-red text-red' : 'border-transparent hover:text-red'
                }`}
              >
                {item.label}
                {item.route === '/competitions' && <ChevronDown className="h-4 w-4" />}
              </button>
              {item.route === '/competitions' && (
                <div className="panel invisible absolute left-0 top-full w-64 py-2 opacity-0 shadow-xl transition-opacity group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
                  {COMPETITIONS.map((c) => (
                    <button
                      key={c.route}
                      type="button"
                      onClick={() => go(c.route)}
                      className="block w-full px-4 py-2 text-left hover:bg-red hover:text-white"
                    >
                      <span className="block font-semibold">{c.label}</span>
                      <span className="block text-sm opacity-70">{c.sub}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          {user ? (
            <button type="button" onClick={() => go('/profile')} className="btn-line btn-sm hidden sm:inline-flex">
              <QrCode className="h-4 w-4" /> My passes
            </button>
          ) : (
            <button type="button" onClick={signIn} className="btn-line btn-sm hidden sm:inline-flex">
              Sign in
            </button>
          )}
          <button type="button" onClick={() => onOpenModal('triquest')} className="btn-red btn-sm">
            Register
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="rounded-md p-2 lg:hidden"
            aria-label="Menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav className="max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-ink/10 bg-white px-4 py-3 lg:hidden">
          {[{ label: 'Home', route: '/' as DceRoute }, ...LINKS].map((item) => (
            <button
              key={item.route}
              type="button"
              onClick={() => go(item.route)}
              className={`block w-full border-b border-ink/10 py-3 text-left font-display text-2xl font-bold ${
                isActive(item.route) ? 'text-red' : ''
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
