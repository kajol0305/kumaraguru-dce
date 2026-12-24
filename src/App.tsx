import { useCallback, useEffect, useState } from 'react';
import { DceRoute, EVENT_PAGES } from './data/dceData';
import { Navbar } from './components/Navbar';
import { DceOverviewPage } from './components/DceOverviewPage';
import { CompetitionsHubPage } from './components/CompetitionsHubPage';
import { EventDetailPage } from './components/EventDetailPage';
import { SponsorsPage } from './components/SponsorsPage';
import { ExhibitorsPage } from './components/ExhibitorsPage';
import { GalleryPage } from './components/GalleryPage';
import { ProfileDashboardPage } from './components/ProfileDashboardPage';
import { RegistrationsExcelPage } from './components/RegistrationsExcelPage';
import { Footer } from './components/Footer';
import { RegistrationModal } from './components/RegistrationModal';
import { RegistrationTrack } from './types/registration';

function parseRoute(pathname: string): DceRoute {
  const clean = pathname.replace(/\/+$/, '') || '/';
  if (clean === '/competitions') return '/competitions';
  if (clean === '/events/sessions') return '/events/sessions';
  if (clean === '/competitions/warfare') return '/competitions/warfare';
  if (clean === '/competitions/warfare-drill') return '/competitions/warfare-drill';
  if (clean === '/competitions/warfare-ot') return '/competitions/warfare-ot';
  if (clean === '/competitions/warfare-fitness') return '/competitions/warfare-fitness';
  if (clean === '/competitions/quiz') return '/competitions/quiz';
  if (clean === '/competitions/triquest') return '/competitions/triquest';
  if (clean === '/sponsors') return '/sponsors';
  if (clean === '/exhibitors') return '/exhibitors';
  if (clean === '/gallery') return '/gallery';
  if (clean === '/profile') return '/profile';
  if (clean === '/registrations-excel') return '/registrations-excel';
  return '/';
}

export function App() {
  const [route, setRoute] = useState<DceRoute>(() => parseRoute(window.location.pathname));
  const [modalOpen, setModalOpen] = useState(false);
  const [modalTrack, setModalTrack] = useState<RegistrationTrack>('triquest');
  const [modalSponsorPreset, setModalSponsorPreset] = useState<string | undefined>(undefined);

  const navigate = useCallback((nextRoute: DceRoute, hash?: string) => {
    setRoute(nextRoute);
    const targetUrl = hash ? `${nextRoute}#${hash}` : nextRoute;
    if (window.location.pathname + window.location.hash !== targetUrl) {
      window.history.pushState({}, '', targetUrl);
    }
    if (hash) {
      setTimeout(() => {
        const el = document.getElementById(hash);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  useEffect(() => {
    const onPopState = () => {
      setRoute(parseRoute(window.location.pathname));
      window.scrollTo(0, 0);
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const handleOpenModal = (track: RegistrationTrack = 'triquest', sponsorPreset?: string) => {
    setModalTrack(track);
    setModalSponsorPreset(sponsorPreset);
    setModalOpen(true);
  };

  const activeEventSpec = EVENT_PAGES.find((p) => p.route === route);
  useEffect(() => {
    const name =
      activeEventSpec?.title ??
      {
        '/competitions': 'Competitions',
        '/competitions/warfare': 'Competitions',
        '/sponsors': 'Sponsors',
        '/exhibitors': 'Stalls',
        '/gallery': 'Gallery',
        '/profile': 'My passes',
        '/registrations-excel': 'Registrations sheet',
      }[route as string];
    document.title = name ? `${name} | Defence Career Expo 2027` : 'Defence Career Expo 2027 | Kumaraguru Institutions';
  }, [route, activeEventSpec]);

  const showFooter = route !== '/registrations-excel';

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar
        currentRoute={route}
        onNavigate={navigate}
        onOpenModal={handleOpenModal}
      />

      <main className="flex-1 pt-16 lg:pt-0">
        {route === '/competitions' || route === '/competitions/warfare' ? (
          <CompetitionsHubPage
            onNavigate={navigate}
            onOpenModal={handleOpenModal}
          />
        ) : route === '/sponsors' ? (
          <SponsorsPage
            onNavigate={navigate}
            onOpenModal={handleOpenModal}
          />
        ) : route === '/exhibitors' ? (
          <ExhibitorsPage
            onNavigate={navigate}
            onOpenModal={handleOpenModal}
          />
        ) : route === '/gallery' ? (
          <GalleryPage onNavigate={navigate} />
        ) : route === '/profile' ? (
          <ProfileDashboardPage
            onNavigate={navigate}
            onOpenModal={handleOpenModal}
          />
        ) : route === '/registrations-excel' ? (
          <RegistrationsExcelPage onNavigate={navigate} />
        ) : activeEventSpec ? (
          <EventDetailPage
            spec={activeEventSpec}
            onNavigate={navigate}
            onOpenModal={handleOpenModal}
          />
        ) : (
          <div key="/">
            <DceOverviewPage onNavigate={navigate} onOpenModal={handleOpenModal} />
          </div>
        )}
      </main>

      {showFooter && <Footer onNavigate={navigate} />}

      <RegistrationModal
        isOpen={modalOpen}
        initialTrack={modalTrack}
        initialSponsorCategory={modalSponsorPreset}
        onClose={() => setModalOpen(false)}
        onOpenProfile={() => navigate('/profile')}
      />
    </div>
  );
}

export default App;
