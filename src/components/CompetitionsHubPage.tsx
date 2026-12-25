import React from 'react';
import { ArrowDown, Download } from 'lucide-react';
import {
  COMPETITION_GROUPS,
  DCE_CONTACTS,
  DceRoute,
  pagesInGroup,
  registerLabel,
  registrationState,
  titleInGroup,
} from '../data/dceData';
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
  'warfare-fitness': 'Will be updated soon',
  triquest: '50 entries',
  quiz: '30 teams',
};

export const CompetitionsHubPage: React.FC<CompetitionsHubPageProps> = ({ onNavigate, onOpenModal }) => (
  <>
    <header className="band grid-bg">
      <div className="wrap py-14">
        <h1 className="h-page">Competitions</h1>
        <p className="mt-3 max-w-2xl text-lg text-white/75">
          Two categories: Warfare, with four competitions for NCC cadets, and TriQuest, for cadets and defence
          aspirants. Places are first-come, first-served.
        </p>
        <DeadlineNote track="triquest" className="notice mt-6 w-fit" />
        <div className="mt-6 flex flex-wrap gap-3">
          {COMPETITION_GROUPS.map((g) => (
            <button
              key={g.id}
              type="button"
              onClick={() => document.getElementById(g.id)?.scrollIntoView({ behavior: 'smooth' })}
              className="btn-line btn-sm"
            >
              {g.title} <ArrowDown className="h-4 w-4" />
            </button>
          ))}
        </div>
      </div>
      <div className="h-2 bg-red" />
    </header>

    {COMPETITION_GROUPS.map((g, i) => (
      <section key={g.id} id={g.id} className={`scroll-mt-16 py-14 ${i % 2 ? 'band border-y border-white/10' : ''}`}>
        <div className="wrap">
          <h2 className="h-section">{g.title}</h2>
          <p className="mt-2 text-lg text-white/75">{g.text}</p>
          <div className="mt-2 divide-y divide-white/15">
            {pagesInGroup(g.tracks).map((c) => (
            <article key={c.id} className="grid gap-6 py-10 md:grid-cols-12">
              <button type="button" onClick={() => onNavigate(c.route)} className="overflow-hidden rounded-2xl md:col-span-5" aria-label={`Open ${c.title}`}>
                <img src={c.image} alt="" loading="lazy" className="aspect-[3/2] h-full w-full object-cover" />
              </button>
              <div className="flex flex-col md:col-span-7">
                {/* TriQuest stands alone, so its category heading is already its title */}
                  {c.title !== g.title && <h3 className="text-3xl sm:text-4xl">{titleInGroup(c.title)}</h3>}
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
                    <span className="px-2 text-sm text-white/60">Rulebook will be updated soon</span>
                  )}
                </div>
              </div>
            </article>
            ))}
          </div>
        </div>
      </section>
    ))}

    <div className="wrap py-16">
      <ContactLeadCard title="Competition queries" leads={DCE_CONTACTS.competitions} />
    </div>
  </>
);
