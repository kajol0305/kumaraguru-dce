import React from 'react';
import { Download } from 'lucide-react';
import { DCE_CONTACTS, DceRoute, EVENT_PAGES, registerLabel, registrationState } from '../data/dceData';
import { RegistrationTrack } from '../types/registration';
import { ContactLeadCard } from './ContactLeadCard';
import { DeadlineNote } from './DeadlineNote';

interface CompetitionsHubPageProps {
  onNavigate: (route: DceRoute, hash?: string) => void;
  onOpenModal: (track?: RegistrationTrack) => void;
}

const CAPS: Record<string, string> = {
  'warfare-drill': '25 contingents',
  'warfare-ot': '60 cadets',
  'warfare-fitness': 'Will update soon',
  triquest: '50 entries',
  quiz: '30 teams',
};

export const CompetitionsHubPage: React.FC<CompetitionsHubPageProps> = ({ onNavigate, onOpenModal }) => (
  <>
    <header className="band grid-bg">
      <div className="wrap py-14">
        <h1 className="h-page">Competitions</h1>
        <p className="mt-3 max-w-2xl text-lg text-white/75">
          Three Warfare events and a team quiz for NCC cadets, and TriQuest for cadets and defence aspirants. Places are
          first come, first served.
        </p>
        <DeadlineNote track="triquest" className="notice mt-6 w-fit" />
      </div>
      <div className="h-2 bg-red" />
    </header>

    <div className="wrap divide-y divide-white/15 py-6">
      {EVENT_PAGES.filter((p) => p.category === 'Competition').map((c) => (
        <article key={c.id} className="grid gap-6 py-10 md:grid-cols-12">
          <button type="button" onClick={() => onNavigate(c.route)} className="overflow-hidden rounded-2xl md:col-span-5" aria-label={`Open ${c.title}`}>
            <img src={c.image} alt="" loading="lazy" className="aspect-[3/2] h-full w-full object-cover" />
          </button>
          <div className="flex flex-col md:col-span-7">
            <h2 className="text-3xl sm:text-4xl">{c.title}</h2>
            <p className="mt-3 text-white/75">{c.overviewDesc}</p>
            <div className="mt-4 flex items-end gap-8">
              <p>
                <span className="block font-display text-4xl font-extrabold text-red">{c.feeSummary}</span>
                <span className="text-sm text-white/60">entry fee</span>
              </p>
              <p>
                <span className="block font-display text-2xl font-bold">{CAPS[c.id]}</span>
                <span className="text-sm text-white/60">slots</span>
              </p>
            </div>
            <DeadlineNote track={c.registerTrack} className="mt-4 text-white/75" />
            <div className="mt-6 flex flex-wrap gap-3">
              <button
                type="button"
                disabled={registrationState(c.registerTrack) !== 'open'}
                onClick={() => onOpenModal(c.registerTrack)}
                className="btn-red btn-sm disabled:pointer-events-none disabled:opacity-100"
              >
                {registerLabel(c.registerTrack)}
              </button>
              <button type="button" onClick={() => onNavigate(c.route)} className="btn-line btn-sm">
                Rules and format
              </button>
              {c.rulebookPdfUrl && (
                <a href={c.rulebookPdfUrl} download className="inline-flex items-center gap-1.5 px-2 text-sm font-semibold hover:text-red">
                  <Download className="h-4 w-4" /> Rulebook PDF
                </a>
              )}
              {c.id === 'warfare-fitness' && (
                <span className="px-2 text-sm text-white/60">Rulebook: will update soon</span>
              )}
            </div>
          </div>
        </article>
      ))}
    </div>

    <div className="wrap pb-16">
      <ContactLeadCard title="Competition queries" leads={DCE_CONTACTS.competitions} />
    </div>
  </>
);
