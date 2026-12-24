import React from 'react';
import { Check } from 'lucide-react';
import { ContactLeadCard } from './ContactLeadCard';
import { DCE_CONTACTS, DceRoute, STALL_BENEFITS, STALL_PACKAGES } from '../data/dceData';
import { RegistrationTrack } from '../types/registration';

interface ExhibitorsPageProps {
  onNavigate: (route: DceRoute) => void;
  onOpenModal: (track?: RegistrationTrack, sponsorPreset?: string) => void;
}

export const ExhibitorsPage: React.FC<ExhibitorsPageProps> = ({ onNavigate, onOpenModal }) => (
  <>
    <header className="bg-ink text-white">
      <div className="wrap py-14">
        <h1 className="h-page">Book a stall</h1>
        <p className="mt-3 max-w-2xl text-lg text-white/75">
          Show your products, technology, coaching institute or defence start-up to students, cadets and officers.
        </p>
        <button type="button" onClick={() => onNavigate('/sponsors')} className="btn-line-light btn-sm mt-6">
          See sponsorship packages
        </button>
      </div>
      <div className="h-2 bg-red" />
    </header>

    <div className="wrap space-y-14 py-14">
      <section className="grid gap-5 md:grid-cols-3">
        {STALL_PACKAGES.map((s) => (
          <article key={s.duration} className="panel flex flex-col border-t-4 border-t-red p-6">
            <h2 className="text-3xl">{s.duration}</h2>
            <p className="font-display text-6xl font-extrabold text-red">{s.price}</p>
            <p className="mb-6 text-ink/70">{s.highlight}</p>
            <button type="button" onClick={() => onOpenModal('sponsor', `Stall Exhibitor — ${s.duration} (${s.price})`)} className="btn-ink mt-auto">
              Book {s.duration.toLowerCase()}
            </button>
          </article>
        ))}
      </section>

      <section className="grid items-start gap-10 lg:grid-cols-2">
        <div>
          <h2 className="h-section">What you get</h2>
          <ul className="mt-5 space-y-3">
            {STALL_BENEFITS.map((b) => (
              <li key={b} className="flex gap-3">
                <Check className="mt-1 h-4 w-4 shrink-0 text-red" />
                {b}
              </li>
            ))}
          </ul>
          <p className="notice mt-6">
            Stall booking is separate from sponsorship. Stalls may be extended up to five days by arrangement with the
            organising committee.
          </p>
        </div>
        <div className="grid gap-3">
          <img src="/assets/DSC01634.jpg" alt="Students at an equipment display" loading="lazy" className="w-full rounded-lg" />
          <img src="/assets/DSC02923.jpg" alt="Visitors at an exhibition stall" loading="lazy" className="w-full rounded-lg" />
        </div>
      </section>

      <ContactLeadCard title="Stall enquiries" leads={[DCE_CONTACTS.sponsorAndStall]} />
    </div>
  </>
);
