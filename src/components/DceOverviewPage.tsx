import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, CalendarDays, MapPin } from 'lucide-react';
import { ContactLeadCard } from './ContactLeadCard';
import { CountdownTimer } from './CountdownTimer';
import {
  COMPETITION_GROUPS,
  CONCLAVE_DESCRIPTION,
  DCE_CONTACTS,
  DceRoute,
  EVENT_LOCATION,
  EVENT_MAP_URL,
  EVENT_VENUE,
  EVENT_VENUE_MAP_URL,
  EXECUTIVE_SUMMARY,
  NO_ON_SPOT,
  REGISTRATION_DEADLINES,
  pagesInGroup,
  registerLabel,
  registrationState,
  titleInGroup,
} from '../data/dceData';
import { RegistrationTrack } from '../types/registration';

interface DceOverviewPageProps {
  onNavigate: (route: DceRoute, hash?: string) => void;
  onOpenModal: (track?: RegistrationTrack, sponsorPreset?: string) => void;
}

const DAYS = [
  {
    date: '9',
    weekday: 'Tuesday',
    who: 'NCC SD and SW cadets, students and civilians',
    what: 'Defence Conclave, cultural performances and competitions',
  },
  {
    date: '10',
    weekday: 'Wednesday',
    who: 'NCC SD and SW cadets, students and civilians',
    what: 'Defence Conclave, cultural performances and competitions',
  },
  {
    date: '11',
    weekday: 'Thursday',
    who: 'Only NCC JD and JW cadets',
    what: 'Defence Conclave and expo, free entry. JD and JW cadets can attend only on this day.',
  },
];

/** 0 at the top of the hero, 1 once it has scrolled past. Stays 0 when motion is reduced. */
function useHeroProgress() {
  const ref = useRef<HTMLDivElement | null>(null);
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let raf = 0;
    const update = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const el = ref.current;
        if (!el) return;
        const scrollable = Math.max(1, el.offsetHeight - window.innerHeight);
        setProgress(Math.min(1, Math.max(0, -el.getBoundingClientRect().top / scrollable)));
      });
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);
  return { ref, progress };
}

export const DceOverviewPage: React.FC<DceOverviewPageProps> = ({ onNavigate, onOpenModal }) => {
  const [warfare, triquest] = COMPETITION_GROUPS;
  const [triquestPage] = pagesInGroup(triquest.tracks);
  const { ref, progress } = useHeroProgress();
  const fade = Math.min(1, progress / 0.45);
  const reveal = Math.min(1, Math.max(0, (progress - 0.05) / 0.65));

  return (
    <>
      {/* Hero: text sits over the dimmed artwork, then fades as the officers come into full view */}
      <div ref={ref} className="hero relative h-[150vh] sm:h-[180vh]">
        <section className="sticky top-16 flex h-[calc(100dvh-4rem)] min-h-[500px] items-center justify-center overflow-hidden px-4 lg:top-0 lg:h-[100dvh] lg:pt-16">
          <div
            className="absolute inset-0 flex items-center justify-center overflow-hidden md:items-end"
            style={{ filter: `brightness(${0.4 + reveal * 0.6})`, transform: `scale(${1.06 - reveal * 0.06})` }}
          >
            {/* Phones show the whole artwork, a little wider than the screen, as on the earlier site */}
            <img
              src="/assets/hero-dce-2027.jpg"
              alt="Officers of the Indian Army, Navy and Air Force with the Defence Career Expo 2027 shield"
              className="hero-art h-auto w-[138%] max-w-none md:h-full md:w-full md:max-w-[1280px] md:object-contain md:object-bottom"
            />
          </div>
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background: `radial-gradient(circle at 50% 45%, rgba(37,37,37,${0.45 - reveal * 0.4}) 0%, rgba(37,37,37,${0.9 - reveal * 0.7}) 100%)`,
            }}
          />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-ink to-transparent" />

          <div
            className="relative z-10 mx-auto max-w-4xl text-center"
            style={{
              opacity: Math.max(0, 1 - fade * 1.25),
              transform: `translateY(${-fade * 24}px)`,
              pointerEvents: fade > 0.55 ? 'none' : 'auto',
            }}
          >
            <p className="mx-auto inline-block rounded-full border border-white/15 bg-ink/70 px-3 py-1 text-xs font-semibold backdrop-blur-md sm:px-4 sm:py-1.5 sm:text-sm">
              7th edition · Vanguard: Towards a Stronger Strategic Horizon
            </p>
            <h1 className="mt-4 font-display text-[clamp(2.6rem,13.6vw,3.4rem)] sm:text-[clamp(3.4rem,10vw,7.5rem)] font-extrabold uppercase leading-[0.88]">
              Defence Career
              <br />
              Expo <span className="text-red">2027</span>
            </h1>
            <div className="mt-4 flex flex-wrap justify-center gap-2 text-left text-sm sm:mt-6 sm:gap-3 sm:text-base">
              <p className="flex items-center gap-2 rounded-2xl border border-red/50 bg-ink/70 px-3 py-2 sm:px-4 sm:py-2.5 backdrop-blur-md">
                <CalendarDays className="h-5 w-5 text-red" />
                <span className="font-semibold">9, 10 and 11 February 2027</span>
              </p>
              <div className="flex items-center gap-2 rounded-2xl border border-white/15 bg-ink/70 px-3 py-2 sm:px-4 sm:py-2.5 backdrop-blur-md">
                <MapPin className="h-5 w-5 shrink-0 text-red" />
                <p className="leading-snug">
                  {[
                    [EVENT_VENUE, EVENT_VENUE_MAP_URL],
                    [EVENT_LOCATION, EVENT_MAP_URL],
                  ].map(([place, url]) => (
                    <a key={place} href={url} target="_blank" rel="noreferrer" aria-label={`${place}, open in Google Maps`} className="link block py-0.5">
                      {place}
                    </a>
                  ))}
                </p>
              </div>
            </div>
            <div className="mt-4 sm:mt-5">
              <CountdownTimer />
            </div>
            <div className="mt-5 flex justify-center gap-2 sm:mt-7 sm:gap-3">
              <button type="button" onClick={() => onNavigate('/competitions')} className="btn-red whitespace-nowrap px-4 sm:px-6">
                Competitions <ArrowRight className="h-4 w-4" />
              </button>
              <button type="button" onClick={() => onOpenModal('triquest')} className="btn-light whitespace-nowrap px-4 sm:px-6">
                Register now
              </button>
            </div>
            <p className="mt-3 text-sm font-semibold sm:mt-4 sm:text-base">
              Last date to register: competitions {REGISTRATION_DEADLINES.triquest?.label}, conclave{' '}
              {REGISTRATION_DEADLINES.visitor?.label}. {NO_ON_SPOT}
            </p>
          </div>
        </section>
      </div>

      <section className="wrap relative z-10 py-16">
        <div className="max-w-3xl">
          <h2 className="h-section">Three days with the armed forces</h2>
          <p className="mt-4 text-lg text-white/75">{EXECUTIVE_SUMMARY.intro}</p>
        </div>

        <h3 className="mt-14 text-3xl">Which day is yours?</h3>
        <div className="mt-5 grid gap-4 md:grid-cols-3">
          {DAYS.map((d) => (
            <div key={d.date} className={`rounded-2xl border p-6 ${d.date === '11' ? 'border-red/50 bg-red/10' : 'panel'}`}>
              <p className="font-display text-7xl font-extrabold leading-none text-red">{d.date}</p>
              <p className="font-semibold text-white/70">{d.weekday}, February</p>
              <p className="mt-4 text-lg font-semibold leading-snug">{d.who}</p>
              <p className="mt-1 text-white/65">{d.what}</p>
            </div>
          ))}
        </div>
        <p className="mt-3 text-sm text-white/55">Cultural performances are subject to availability.</p>
      </section>

      <section className="band border-y border-white/10 py-16">
        <div className="wrap">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="h-section">Competitions</h2>
              <p className="mt-2 text-lg text-white/75">Two categories: Warfare and TriQuest.</p>
            </div>
            <button type="button" onClick={() => onNavigate('/competitions')} className="btn-line btn-sm">
              Compare all competitions
            </button>
          </div>
          <div className="mt-10">
            <h3 className="text-4xl">{warfare.title}</h3>
            <p className="mt-1 text-white/75">{warfare.text}</p>
          </div>
          <div className="mt-5 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {pagesInGroup(warfare.tracks).map((c) => (
              <article key={c.id} className="panel flex flex-col overflow-hidden">
                <button type="button" onClick={() => onNavigate(c.route)} className="overflow-hidden" aria-label={`Open ${c.title}`}>
                  <img src={c.image} alt="" loading="lazy" className="h-56 w-full object-cover transition-transform duration-500 hover:scale-105" />
                </button>
                <div className="flex flex-1 flex-col p-5">
                  <h4 className="font-display text-2xl font-bold leading-tight">{titleInGroup(c.title)}</h4>
                  <p className="mt-1 font-display text-3xl font-extrabold text-red">{c.feeSummary}</p>
                  <div className="mt-auto flex flex-wrap gap-2 pt-5">
                    <button type="button" onClick={() => onNavigate(c.route)} className="btn-line btn-sm flex-1 whitespace-nowrap px-3">
                      Rules
                    </button>
                    <button
                      type="button"
                      disabled={registrationState(c.registerTrack) !== 'open'}
                      onClick={() => onOpenModal(c.registerTrack)}
                      className="btn-red btn-sm flex-1 whitespace-nowrap px-3 disabled:pointer-events-none disabled:opacity-100"
                    >
                      {registerLabel(c.registerTrack)}
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <article className="panel mt-12 grid overflow-hidden lg:grid-cols-2">
            <button type="button" onClick={() => onNavigate(triquestPage.route)} className="overflow-hidden" aria-label={`Open ${triquestPage.title}`}>
              <img src={triquestPage.image} alt="" loading="lazy" className="h-56 w-full object-cover transition-transform duration-500 hover:scale-105 sm:h-72 lg:h-full" />
            </button>
            <div className="p-5 sm:p-8">
              <h3 className="text-4xl">{triquest.title}</h3>
              <p className="mt-1 text-white/75">{triquest.text}</p>
              <p className="mt-4 text-white/75">{triquestPage.overviewDesc}</p>
              <p className="mt-4 font-display text-3xl font-extrabold text-red">{triquestPage.feeSummary}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                <button type="button" onClick={() => onNavigate(triquestPage.route)} className="btn-line btn-sm">
                  Rules
                </button>
                <button
                  type="button"
                  disabled={registrationState('triquest') !== 'open'}
                  onClick={() => onOpenModal('triquest')}
                  className="btn-red btn-sm disabled:pointer-events-none disabled:opacity-100"
                >
                  {registerLabel('triquest')}
                </button>
              </div>
            </div>
          </article>
        </div>
      </section>

      <section className="wrap grid items-center gap-10 py-16 lg:grid-cols-2">
        <img src="/assets/DSC01575.jpg" alt="Senior officers and guests at a previous Defence Career Expo" loading="lazy" className="w-full rounded-2xl" />
        <div>
          <p className="kicker">Defence Conclave</p>
          <h2 className="h-section">Meet serving officers</h2>
          <p className="mt-4 text-lg text-white/75">
            {CONCLAVE_DESCRIPTION}
          </p>
          <dl className="panel mt-6 divide-y divide-white/10 px-5">
            {[
              ['NCC cadets (SD & SW)', 'Free'],
              ['Students (non-NCC cadets)', '₹250'],
              ['Civilians', '₹500'],
              ['NCC cadets (JD & JW), Day 3 only', 'Free'],
            ].map(([who, price]) => (
              <div key={who} className="flex items-center justify-between gap-4 py-3">
                <dt>{who}</dt>
                <dd className="font-display text-2xl font-bold text-red">{price}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-5 flex flex-col gap-3 sm:flex-row">
            <button type="button" onClick={() => onNavigate('/events/sessions')} className="btn-line">
              Conclave details
            </button>
          </div>
        </div>
      </section>

      <section className="band border-y border-white/10 py-16">
        <div className="wrap">
          <div className="grid gap-8 md:grid-cols-3">
            {[
              ['2,000+', 'visitors last year, from 25+ colleges'],
              ['5,000+', 'visitors expected in 2027'],
              ['3', 'days of sessions, stalls and competitions'],
            ].map(([n, text]) => (
              <div key={n} className="border-l-4 border-red pl-5">
                <p className="font-display text-6xl font-extrabold">{n}</p>
                <p className="text-white/70">{text}</p>
              </div>
            ))}
          </div>
          <div className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-4">
            {['IMG_0029', 'DSC01634', 'DSC03126', 'conclave-culturals'].map((n) => (
              <img key={n} src={`/assets/${n}.jpg`} alt="Scene from a previous Defence Career Expo" loading="lazy" className="aspect-[4/3] w-full rounded-xl object-cover" />
            ))}
          </div>
          <button type="button" onClick={() => onNavigate('/gallery')} className="btn-line btn-sm mt-5">
            Open the gallery
          </button>
        </div>
      </section>

      <section className="wrap grid gap-6 py-16 lg:grid-cols-2">
        <div className="rounded-2xl bg-red p-6 sm:p-8">
          <h2 className="text-3xl">Partner with the expo</h2>
          <p className="mt-2 max-w-md text-white">
            Put your brand in front of students, cadets and aspirants with a sponsorship or an exhibition stall.
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <button type="button" onClick={() => onNavigate('/sponsors')} className="btn-light">
              Sponsorship packages
            </button>
            <button type="button" onClick={() => onNavigate('/exhibitors')} className="btn-line-light">
              Book a stall
            </button>
          </div>
        </div>
        <ContactLeadCard title="Any queries?" subtitle="Call the event lead." leads={[DCE_CONTACTS.overall]} />
      </section>
    </>
  );
};
