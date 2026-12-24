import React from 'react';
import { Check } from 'lucide-react';
import { ContactLeadCard } from './ContactLeadCard';
import { DCE_CONTACTS, DceRoute, FOOD_STALL, STALL_BENEFITS, STALL_NOTES, STALL_PACKAGES } from '../data/dceData';
import { RegistrationTrack } from '../types/registration';

interface ExhibitorsPageProps {
  onNavigate: (route: DceRoute) => void;
  onOpenModal: (track?: RegistrationTrack, sponsorPreset?: string) => void;
}

export const ExhibitorsPage: React.FC<ExhibitorsPageProps> = ({ onNavigate, onOpenModal }) => (
  <>
    <header className="band grid-bg">
      <div className="wrap py-14">
        <p className="kicker">Stall booking</p>
        <h1 className="h-page">Put your brand in the spotlight</h1>
        <button type="button" onClick={() => onNavigate('/sponsors')} className="btn-line btn-sm mt-6">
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
            <p className="mt-2 font-display text-6xl font-extrabold text-red">{s.price}</p>
            <p className="mb-6 text-white/60">per stall</p>
            <button
              type="button"
              onClick={() => onOpenModal('sponsor', `Stall Exhibitor — ${s.duration} Stall (${s.price})`)}
              className="btn-ink mt-auto"
            >
              Book {s.duration.toLowerCase()}
            </button>
          </article>
        ))}
        <article className="panel flex flex-col gap-5 border-t-4 border-t-red p-6 sm:flex-row sm:items-center sm:justify-between md:col-span-3">
          <div>
            <h2 className="text-3xl">{FOOD_STALL.title}</h2>
            <p className="mt-2 font-display text-6xl font-extrabold text-red">
              {FOOD_STALL.price} <span className="font-sans text-lg font-semibold text-white/75">{FOOD_STALL.unit}</span>
            </p>
            <p className="mt-2 text-white/75">{FOOD_STALL.text}</p>
          </div>
          <button type="button" onClick={() => onOpenModal('sponsor', FOOD_STALL.option)} className="btn-ink shrink-0">
            Book a food stall
          </button>
        </article>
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
          <div className="notice mt-6 space-y-1">
            {STALL_NOTES.map((n) => (
              <p key={n}>{n}</p>
            ))}
          </div>
        </div>
        <div className="grid gap-3">
          <img src="/assets/DSC01634.jpg" alt="Students at an equipment display" loading="lazy" className="w-full rounded-2xl" />
          <img src="/assets/DSC02923.jpg" alt="Visitors at an exhibition stall" loading="lazy" className="w-full rounded-2xl" />
        </div>
      </section>

      <ContactLeadCard title="Stall enquiries" leads={[DCE_CONTACTS.sponsorAndStall]} />
    </div>
  </>
);
