import React from 'react';
import { ArrowRight, MapPin } from 'lucide-react';
import { ContactLeadCard } from './ContactLeadCard';
import { CountdownTimer } from './CountdownTimer';
import { DCE_CONTACTS, DceRoute, EVENT_PAGES, EXECUTIVE_SUMMARY } from '../data/dceData';
import { RegistrationTrack } from '../types/registration';

interface DceOverviewPageProps {
  onNavigate: (route: DceRoute, hash?: string) => void;
  onOpenModal: (track?: RegistrationTrack, sponsorPreset?: string) => void;
}

const DAYS = [
  {
    date: '9',
    weekday: 'Tuesday',
    who: 'NCC SD and SW cadets, civilians and working professionals',
    what: 'Defence Conclave and culturals',
  },
  {
    date: '10',
    weekday: 'Wednesday',
    who: 'NCC SD and SW cadets, civilians and working professionals',
    what: 'Defence Conclave and culturals',
  },
  {
    date: '11',
    weekday: 'Thursday',
    who: 'School JD and JW cadets and school students',
    what: 'Defence Conclave and culturals, no registration fee',
  },
];

export const DceOverviewPage: React.FC<DceOverviewPageProps> = ({ onNavigate, onOpenModal }) => {
  const competitions = EVENT_PAGES.filter((p) => p.category === 'Competition');

  return (
    <>
      {/* Hero: the artwork has a white background, so it sits directly on the page */}
      <section className="mx-auto grid max-w-7xl items-center lg:grid-cols-[5fr_6fr]">
        <div className="order-2 px-5 pb-10 pt-6 sm:px-8 lg:order-1 lg:py-16">
          <h1 className="font-display text-[clamp(3.25rem,7vw,5.75rem)] font-extrabold leading-[0.9]">
            Defence Career Expo 2027
          </h1>
          <p className="mt-5 font-display text-2xl font-semibold text-red sm:text-3xl">
            Vanguard: towards a stronger strategic horizon
          </p>
          <p className="mt-4 max-w-xl text-lg text-ink/75">{EXECUTIVE_SUMMARY.intro}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <button type="button" onClick={() => onOpenModal('visitor')} className="btn-red">
              Register now
            </button>
            <button type="button" onClick={() => onNavigate('/competitions')} className="btn-line">
              See competitions
            </button>
          </div>
        </div>
        <div className="order-1 overflow-hidden lg:order-2">
          <img
            src="/assets/hero-dce-2027.jpg"
            alt="Officers of the Indian Army, Navy and Air Force with the Defence Career Expo 2027 shield"
            className="hero-art w-full"
          />
        </div>
      </section>

      <section className="bg-red text-white">
        <div className="wrap flex flex-col gap-6 py-6 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="font-display text-3xl font-bold">9, 10 and 11 February 2027</p>
            <p className="mt-1 flex items-start gap-2 text-white/90">
              <MapPin className="mt-1 h-4 w-4 shrink-0" />
              Ramanandha Adigalar Auditorium, Kumaraguru Institutions
            </p>
          </div>
          <CountdownTimer />
        </div>
      </section>

      <section className="wrap py-16">
        <h2 className="h-section">Which day is yours?</h2>
        <div className="mt-8 grid gap-px overflow-hidden rounded-lg border border-ink/15 bg-ink/15 md:grid-cols-3">
          {DAYS.map((d) => (
            <div key={d.date} className={`p-6 ${d.date === '11' ? 'bg-ink text-white' : 'bg-white'}`}>
              <p className="font-display text-7xl font-extrabold leading-none text-red">{d.date}</p>
              <p className="font-semibold">{d.weekday}, February</p>
              <p className="mt-4 text-lg font-semibold leading-snug">{d.who}</p>
              <p className="mt-1 opacity-70">{d.what}</p>
            </div>
          ))}
        </div>
        <p className="mt-3 text-sm text-ink/60">Culturals are subject to availability.</p>
      </section>

      <section className="border-t border-ink/10 py-16">
        <div className="wrap">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="h-section">Compete</h2>
            <button type="button" onClick={() => onNavigate('/competitions')} className="btn-line btn-sm">
              Compare all four
            </button>
          </div>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {competitions.map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => onNavigate(c.route)}
                className="group relative aspect-[3/4] overflow-hidden rounded-lg bg-ink text-left text-white"
              >
                <img src={c.image} alt="" loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                <span className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-transparent" />
                <span className="absolute inset-x-0 bottom-0 p-5">
                  <span className="block font-display text-3xl font-bold leading-none">
                    {c.title.replace('Warfare — ', '').replace(' — Defence Career Competition', '').replace(' (OT)', '')}
                  </span>
                  <span className="mt-3 flex items-center justify-between">
                    <span className="rounded bg-red px-2 py-0.5 font-semibold">{c.feeSummary}</span>
                    <ArrowRight className="h-5 w-5" />
                  </span>
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-ink text-white">
        <div className="wrap grid items-center gap-10 py-16 lg:grid-cols-2">
          <img src="/assets/DSC01575.jpg" alt="Senior officers and guests at a previous Defence Career Expo" loading="lazy" className="w-full rounded-lg" />
          <div>
            <h2 className="h-section">Meet serving officers</h2>
            <p className="mt-4 text-lg text-white/80">
              Talk directly with senior officers of the Army, Navy, Air Force, Coast Guard and Paramilitary Forces at the
              Defence Conclave.
            </p>
            <dl className="mt-6 divide-y divide-white/15 border-y border-white/15">
              {[
                ['Working professionals', '₹500'],
                ['Civilians and college students', '₹250'],
                ['NCC SD and SW cadets', 'Free'],
                ['School students, 11 February', 'Free'],
              ].map(([who, price]) => (
                <div key={who} className="flex justify-between gap-4 py-3">
                  <dt>{who}</dt>
                  <dd className="font-display text-2xl font-bold">{price}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <button type="button" onClick={() => onOpenModal('visitor')} className="btn-red hover:border-white hover:bg-white hover:text-ink">
                Book your seat
              </button>
              <button type="button" onClick={() => onNavigate('/events/sessions')} className="btn-line-light">
                Conclave details
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="wrap py-16">
        <div className="grid gap-8 md:grid-cols-3">
          {[
            ['2,000+', 'visitors last year, from 25+ colleges'],
            ['5,000+', 'visitors expected in 2027'],
            ['3', 'days of sessions, stalls and competitions'],
          ].map(([n, text]) => (
            <div key={n} className="border-t-4 border-red pt-4">
              <p className="font-display text-6xl font-extrabold">{n}</p>
              <p className="text-ink/70">{text}</p>
            </div>
          ))}
        </div>
        <div className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-4">
          {['IMG_0029', 'DSC01634', 'DSC03126', 'conclave-culturals'].map((n) => (
            <img key={n} src={`/assets/${n}.jpg`} alt="Scene from a previous Defence Career Expo" loading="lazy" className="aspect-[4/3] w-full rounded-md object-cover" />
          ))}
        </div>
        <button type="button" onClick={() => onNavigate('/gallery')} className="btn-line btn-sm mt-5">
          Open the gallery
        </button>
      </section>

      <section className="wrap grid gap-6 pb-16 lg:grid-cols-2">
        <div className="rounded-lg bg-red p-6 text-white sm:p-8">
          <h2 className="text-3xl">Partner with the expo</h2>
          <p className="mt-2 max-w-md text-white/90">
            Put your brand in front of students, cadets and aspirants with a sponsorship or an exhibition stall.
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <button type="button" onClick={() => onNavigate('/sponsors')} className="btn-light hover:border-ink hover:bg-ink">
              Sponsorship packages
            </button>
            <button type="button" onClick={() => onNavigate('/exhibitors')} className="btn-line-light">
              Book a stall
            </button>
          </div>
        </div>
        <ContactLeadCard title="Questions?" subtitle="Call the event lead." leads={[DCE_CONTACTS.overall]} />
      </section>
    </>
  );
};
