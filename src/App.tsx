import { useEffect, useState } from 'react';
import { TemplateProvider } from './context/TemplateContext';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { EvolutionOverview } from './components/EvolutionOverview';
import { LeadershipBanner } from './components/LeadershipBanner';
import { CompetitionsSection } from './components/CompetitionsSection';
import { SponsorshipSection } from './components/SponsorshipSection';
import { PastYearsAndDigitalHub } from './components/PastYearsAndDigitalHub';
import { UnitsAndReachSection } from './components/UnitsAndReachSection';
import { Footer } from './components/Footer';
import { RegistrationModal } from './components/RegistrationModal';
import { OrganizerPortal } from './components/OrganizerPortal';
import { RegistrationTrack } from './types/registration';

export function App() {
  const [modalOpen, setModalOpen] = useState(false);
  const [modalTrack, setModalTrack] = useState<RegistrationTrack>('visitor');
  const [organizerOpen, setOrganizerOpen] = useState(false);

  const handleOpenModal = (track: RegistrationTrack = 'visitor') => {
    setModalTrack(track);
    setModalOpen(true);
  };

  useEffect(() => {
    const blocks = document.querySelectorAll('.reveal-block');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );

    blocks.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <TemplateProvider>
      <div className="min-h-screen flex flex-col">
        <Navbar
          onOpenModal={handleOpenModal}
          onOpenOrganizer={() => setOrganizerOpen(true)}
        />

        <main className="flex-1">
          <HeroSection onOpenModal={handleOpenModal} />
          <EvolutionOverview />
          <LeadershipBanner onOpenModal={handleOpenModal} />
          <CompetitionsSection onOpenModal={handleOpenModal} />
          <SponsorshipSection onOpenModal={handleOpenModal} />
          <PastYearsAndDigitalHub />
          <UnitsAndReachSection />
        </main>

        <Footer onOpenOrganizer={() => setOrganizerOpen(true)} />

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
    </TemplateProvider>
  );
}

export default App;
