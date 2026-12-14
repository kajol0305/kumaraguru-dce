import { useCallback, useEffect, useState } from 'react';
import { DceRoute, EVENT_PAGES } from './data/dceData';
import { Navbar } from './components/Navbar';
import { DceOverviewPage } from './components/DceOverviewPage';
import { EventDetailPage } from './components/EventDetailPage';
import { Footer } from './components/Footer';
import { RegistrationModal } from './components/RegistrationModal';
import { OrganizerPortal } from './components/OrganizerPortal';
import { RegistrationTrack } from './types/registration';

function parseRoute(pathname: string): DceRoute {
  const clean = pathname.replace(/\/+$/, '') || '/';
  if (clean === '/events/sessions') return '/events/sessions';
  if (clean === '/competitions/warfare') return '/competitions/warfare';
  if (clean === '/competitions/warfare-drill') return '/competitions/warfare-drill';
  if (clean === '/competitions/warfare-ot') return '/competitions/warfare-ot';
  if (clean === '/competitions/triquest') return '/competitions/triquest';
  if (clean === '/events/exhibits') return '/events/exhibits';
  return '/';
}

export function App() {
  const [route, setRoute] = useState<DceRoute>(() => parseRoute(window.location.pathname));
  const [modalOpen, setModalOpen] = useState(false);
  const [modalTrack, setModalTrack] = useState<RegistrationTrack>('triquest');
  const [organizerOpen, setOrganizerOpen] = useState(false);

  const navigate = useCallback((nextRoute: DceRoute) => {
    setRoute(nextRoute);
    if (window.location.pathname !== nextRoute) {
      window.history.pushState({}, '', nextRoute);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  useEffect(() => {
    const onPopState = () => {
      setRoute(parseRoute(window.location.pathname));
      window.scrollTo(0, 0);
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const handleOpenModal = (track: RegistrationTrack = 'triquest') => {
    setModalTrack(track);
    setModalOpen(true);
  };

  const activeEventSpec = EVENT_PAGES.find((p) => p.route === route);

  return (
    <div className="min-h-screen flex flex-col bg-[#ffffff] text-[#252525]">
      <Navbar
        currentRoute={route}
        onNavigate={navigate}
        onOpenModal={handleOpenModal}
        onOpenOrganizer={() => setOrganizerOpen(true)}
      />

      <main className="flex-1">
        {route === '/competitions/warfare' ? (
          <EventDetailPage
            spec={EVENT_PAGES.find((p) => p.route === '/competitions/warfare-drill')!}
            isWarfareHub
            onNavigate={navigate}
            onOpenModal={handleOpenModal}
          />
        ) : activeEventSpec ? (
          <EventDetailPage
            spec={activeEventSpec}
            onNavigate={navigate}
            onOpenModal={handleOpenModal}
          />
        ) : (
          <div key="/" className="animate-page-enter">
            <DceOverviewPage onNavigate={navigate} onOpenModal={handleOpenModal} />
          </div>
        )}
      </main>

      <Footer onNavigate={navigate} onOpenOrganizer={() => setOrganizerOpen(true)} />

      <RegistrationModal
        isOpen={modalOpen}
        initialTrack={modalTrack}
        onClose={() => setModalOpen(false)}
      />

      <OrganizerPortal
        isOpen={organizerOpen}
        onClose={() => setOrganizerOpen(false)}
      />
    </div>
  );
}

export default App;
