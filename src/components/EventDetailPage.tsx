import React from 'react';
import { ArrowLeft, Check, Download, ExternalLink, MapPin } from 'lucide-react';
import { ContactLeadCard } from './ContactLeadCard';
import { DeadlineNote } from './DeadlineNote';
import {
  DCE_CONTACTS,
  DceRoute,
  EVENT_LOCATION,
  EVENT_MAP_URL,
  EVENT_VENUE,
  EVENT_VENUE_MAP_URL,
  EVENT_PAGES,
  EventPageSpec,
  QUIZ_ROUNDS,
  registerLabel,
  registrationState,
  RULEBOOK_TRIQUEST,
  TRIQUEST_ENTRY_RULES,
  TRIQUEST_LECTURE_NOTE,
  WARFARE_OBSTACLES,
} from '../data/dceData';
import { RegistrationTrack } from '../types/registration';

interface EventDetailPageProps {
  spec: EventPageSpec;
  onNavigate: (route: DceRoute, hash?: string) => void;
  onOpenModal: (track?: RegistrationTrack) => void;
}

const Bullets: React.FC<{ items: string[] }> = ({ items }) => (
  <ul className="space-y-2.5">
    {items.map((item) => (
      <li key={item} className="flex gap-3">
        <Check className="mt-1 h-4 w-4 shrink-0 text-red" />
        <span>{item}</span>
      </li>
    ))}
  </ul>
);

const Section: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
  <section>
    <h2 className="mb-4 border-b border-white/15 pb-2 text-3xl">{title}</h2>
    {children}
  </section>
);

export const EventDetailPage: React.FC<EventDetailPageProps> = ({ spec, onNavigate, onOpenModal }) => {
  const isCompetition = spec.category === 'Competition';
  const isConclave = spec.id === 'sessions';
  const notOpen = registrationState(spec.registerTrack) !== 'open';

  return (
    <div key={spec.route}>
      <header className="band grid-bg">
        <div className="wrap grid items-center gap-8 py-10 md:grid-cols-2">
          <div>
            <button
              type="button"
              onClick={() => onNavigate(isCompetition ? '/competitions' : '/')}
              className="mb-5 inline-flex items-center gap-2 text-white/70 hover:text-white"
            >
              <ArrowLeft className="h-4 w-4" /> {isCompetition ? 'All competitions' : 'Home'}
            </button>
            <h1 className="text-4xl font-extrabold sm:text-6xl">{spec.title}</h1>
            <p className="mt-4 text-lg text-white/75">{spec.overviewDesc}</p>
            <button type="button" disabled={notOpen} onClick={() => onOpenModal(spec.registerTrack)} className="btn-red mt-6 disabled:pointer-events-none disabled:opacity-100">
              {registerLabel(spec.registerTrack, isConclave ? 'Register' : `Register, ${spec.feeSummary}`)}
            </button>
            <DeadlineNote track={spec.registerTrack} className="mt-4 text-white/80" />
          </div>
          <img src={spec.image} alt="" className="aspect-[3/2] w-full rounded-2xl object-cover" />
        </div>
        <div className="h-2 bg-red" />
      </header>

      <div className="wrap grid gap-12 py-12 lg:grid-cols-12">
        <div className="min-w-0 space-y-12 lg:col-span-8">
          {spec.id === 'triquest' && (
            <>
              <Section title="The four stages">
                <ol className="space-y-6">
                  {RULEBOOK_TRIQUEST.map((stage, i) => (
                    <li key={stage.title} className="flex gap-4">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-red font-display text-2xl font-bold text-white">
                        {i + 1}
                      </span>
                      <div className="min-w-0">
                        <h3 className="text-2xl">{stage.title}</h3>
                        <p className="mb-2 text-sm font-semibold text-white/70">{stage.who}</p>
                        <Bullets items={stage.rules} />
                      </div>
                    </li>
                  ))}
                </ol>
                <p className="notice mt-6 text-base">
                  <strong>Note:</strong> {TRIQUEST_LECTURE_NOTE}
                </p>
              </Section>
              <Section title="Entry and selection">
                <Bullets items={TRIQUEST_ENTRY_RULES} />
              </Section>
            </>
          )}

          {spec.id === 'warfare-ot' && (
            <Section title="Obstacle order">
              <ol className="grid gap-2 sm:grid-cols-2">
                {WARFARE_OBSTACLES.map((o, i) => (
                  <li key={o} className="panel flex items-center gap-3 p-3 font-semibold">
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-red font-display text-lg text-white">{i + 1}</span>
                    {o}
                  </li>
                ))}
              </ol>
              <p className="notice mt-4">Men complete all 10 obstacles. Women complete 6, as briefed on the ground.</p>
            </Section>
          )}

          {spec.id === 'quiz' && (
            <Section title="Rounds">
              <ol className="grid gap-3 sm:grid-cols-3">
                {QUIZ_ROUNDS.map((q) => (
                  <li key={q.round} className="panel p-5">
                    <p className="font-semibold text-white/70">{q.round}</p>
                    <p className="font-display text-4xl font-extrabold text-red">{q.teams}</p>
                  </li>
                ))}
              </ol>
            </Section>
          )}

          {isCompetition && spec.id !== 'triquest' && (
            <Section title="Rules">
              <Bullets items={spec.details[spec.details.length - 1].points} />
              {spec.id === 'warfare-fitness' && <p className="notice mt-4">More details will be updated soon.</p>}
            </Section>
          )}

          {isConclave && (
            <Section title="What to expect">
              <Bullets items={spec.highlights} />
            </Section>
          )}

          {isConclave && (
            <figure>
              <img src="/assets/conclave-culturals.jpg" alt="Cultural performance at a previous expo" loading="lazy" className="w-full rounded-2xl" />
              <figcaption className="mt-2 text-sm text-white/60">
                A cultural performance at a previous expo.
              </figcaption>
            </figure>
          )}

          <Section title="When and where">
            <p className="text-lg font-semibold">
              {isConclave ? '9, 10 and 11 February 2027' : '9 and 10 February 2027'}
            </p>
            <p>{EVENT_VENUE}</p>
            <p>{EVENT_LOCATION}</p>
            <p className="mt-2 flex flex-wrap items-center gap-x-5 gap-y-2">
              <a href={EVENT_VENUE_MAP_URL} target="_blank" rel="noreferrer" className="link inline-flex items-center gap-1.5">
                <MapPin className="h-4 w-4" /> Auditorium on Google Maps
              </a>
              <a href={EVENT_MAP_URL} target="_blank" rel="noreferrer" className="link inline-flex items-center gap-1.5">
                <MapPin className="h-4 w-4" /> Campus on Google Maps
              </a>
            </p>
            {!isConclave && spec.id !== 'triquest' && (
              <p className="mt-2 text-white/70">Bring your college or institution ID. NCC cadets also bring their regiment number.</p>
            )}
          </Section>
        </div>

        <aside className="space-y-5 lg:col-span-4">
          <div className="panel p-5">
            <h2 className="text-2xl">Entry fee</h2>
            <dl className="mt-2 divide-y divide-white/10">
              {spec.feeBreakdown.map((f) => (
                <div key={f.label} className="flex items-center justify-between gap-3 py-3">
                  <dt className="text-sm">{f.label}</dt>
                  <dd className="shrink-0 font-display text-2xl font-bold text-red">{f.fee}</dd>
                </div>
              ))}
            </dl>
            <button type="button" disabled={notOpen} onClick={() => onOpenModal(spec.registerTrack)} className="btn-red mt-3 w-full disabled:pointer-events-none disabled:opacity-100">
              {registerLabel(spec.registerTrack)}
            </button>
            {spec.rulebookPdfUrl && (
              <>
                <a href={spec.rulebookPdfUrl} download className="btn-line mt-2 w-full">
                  <Download className="h-4 w-4" /> Rulebook PDF
                </a>
                <a href={spec.rulebookPdfUrl} target="_blank" rel="noreferrer" className="mt-3 flex items-center justify-center gap-1.5 text-sm font-semibold hover:text-red">
                  View in browser <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </>
            )}
            {spec.id === 'warfare-fitness' && (
              <p className="mt-3 text-center text-sm text-white/60">Rulebook and slots will be updated soon</p>
            )}
          </div>

          <ContactLeadCard
            title={isConclave ? 'Conclave queries' : 'Competition queries'}
            leads={isConclave ? [DCE_CONTACTS.conclave] : DCE_CONTACTS.competitions}
            compactSidebar
          />

          <nav className="panel p-5" aria-label="Other events">
            <h2 className="text-2xl">Other events</h2>
            {EVENT_PAGES.filter((p) => p.route !== spec.route).map((p) => (
              <button key={p.id} type="button" onClick={() => onNavigate(p.route)} className="block w-full border-b border-white/10 py-2.5 text-left font-semibold last:border-0 hover:text-red">
                {p.title}
              </button>
            ))}
          </nav>
        </aside>
      </div>
    </div>
  );
};
