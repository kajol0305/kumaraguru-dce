import React from 'react';
import { Check } from 'lucide-react';
import { ContactLeadCard } from './ContactLeadCard';
import {
  DCE_CONTACTS,
  DceRoute,
  SPONSOR_AUDIENCE,
  SPONSOR_BENEFIT_TABLE,
  SPONSOR_BENEFITS,
  SPONSOR_CLOSING,
  SPONSOR_LEGACY_POINTS,
  SPONSOR_LEGACY_STATS,
  SPONSOR_NETWORKING,
  SPONSOR_PACKAGES,
  SPONSOR_PACKAGES_NOTE,
  SPONSOR_VISIBILITY,
  SPONSOR_WHY_BRAND,
  TAKEAWAY_SPONSORSHIP,
  TITLE_SPONSOR,
} from '../data/dceData';
import { RegistrationTrack } from '../types/registration';

interface SponsorsPageProps {
  onNavigate: (route: DceRoute) => void;
  onOpenModal: (track?: RegistrationTrack, sponsorPreset?: string) => void;
}

const Ticks: React.FC<{ items: string[]; cols?: boolean }> = ({ items, cols }) => (
  <ul className={cols ? 'grid gap-x-6 gap-y-2.5 sm:grid-cols-2' : 'space-y-2.5'}>
    {items.map((p) => (
      <li key={p} className="flex gap-2.5">
        <Check className="mt-1 h-4 w-4 shrink-0 text-red" />
        <span>{p}</span>
      </li>
    ))}
  </ul>
);

const TitledGrid: React.FC<{ items: { title: string; desc: string }[] }> = ({ items }) => (
  <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
    {items.map((b) => (
      <div key={b.title} className="panel p-5">
        <h3 className="text-2xl">{b.title}</h3>
        <p className="mt-1 text-white/70">{b.desc}</p>
      </div>
    ))}
  </div>
);

export const SponsorsPage: React.FC<SponsorsPageProps> = ({ onNavigate, onOpenModal }) => (
  <>
    <header className="band grid-bg">
      <div className="wrap py-14">
        <p className="kicker">Corporate sponsorship proposal</p>
        <h1 className="h-page">Sponsor DCE 2027</h1>
        <p className="mt-3 max-w-2xl text-lg text-white/75">More than sponsorship. An opportunity to connect.</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <a href="#packages" className="btn-red btn-sm">
            See packages
          </a>
          <button type="button" onClick={() => onNavigate('/exhibitors')} className="btn-line btn-sm">
            Looking for a stall instead?
          </button>
        </div>
      </div>
      <div className="h-2 bg-red" />
    </header>

    <div className="wrap space-y-20 py-14">
      {/* Slide 4 */}
      <section>
        <p className="kicker">Credibility</p>
        <h2 className="h-section">DCE 2026: a successful legacy</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {SPONSOR_LEGACY_STATS.map((s) => (
            <div key={s.label} className="border-l-4 border-red pl-4">
              <p className="font-display text-5xl font-extrabold">{s.value}</p>
              <p className="text-white/70">{s.label}</p>
            </div>
          ))}
        </div>
        <div className="mt-8 grid items-center gap-8 lg:grid-cols-2">
          <img src="/assets/DSC01575.jpg" alt="Officers and guests at DCE 2026" loading="lazy" className="w-full rounded-2xl" />
          <Ticks items={SPONSOR_LEGACY_POINTS} />
        </div>
      </section>

      {/* Slide 6 */}
      <section className="panel grid gap-8 p-6 sm:p-8 lg:grid-cols-2">
        <div>
          <p className="kicker">DCE 2027 audience and reach</p>
          <h2 className="h-section">Connecting with the next generation</h2>
          <p className="mt-5 font-display text-7xl font-extrabold text-red">{SPONSOR_AUDIENCE.expected}</p>
          <p className="font-semibold">{SPONSOR_AUDIENCE.expectedLabel}</p>
          <p className="mt-1 text-sm text-white/55">{SPONSOR_AUDIENCE.note}</p>
          <h3 className="mt-6 text-2xl">Proposed three-day format</h3>
          <dl className="mt-2 divide-y divide-white/10">
            {SPONSOR_AUDIENCE.days.map((d) => (
              <div key={d.day} className="flex gap-4 py-2.5">
                <dt className="w-16 shrink-0 font-display text-xl font-bold text-red">{d.day}</dt>
                <dd>{d.who}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div>
          <h3 className="mb-4 text-2xl">Expected audience</h3>
          <Ticks items={SPONSOR_AUDIENCE.groups} />
        </div>
      </section>

      {/* Slide 7 */}
      <section>
        <p className="kicker">Why partner with DCE 2027</p>
        <h2 className="h-section">More than sponsorship. An opportunity to connect</h2>
        <div className="mt-6">
          <TitledGrid items={SPONSOR_BENEFITS} />
        </div>
      </section>

      {/* Slide 8 */}
      <section className="grid items-center gap-8 lg:grid-cols-2">
        <img src="/assets/DSC01634.jpg" alt="Hands-on stall interaction at DCE 2026" loading="lazy" className="w-full rounded-2xl" />
        <div>
          <p className="kicker">Networking and industry engagement</p>
          <h2 className="h-section">Meet. Connect. Collaborate</h2>
          <div className="mt-5">
            <Ticks items={SPONSOR_NETWORKING} />
          </div>
        </div>
      </section>

      {/* Slide 9 */}
      <section id="packages" className="scroll-mt-24">
        <p className="kicker">Sponsorship</p>
        <h2 className="h-section">Sponsorship packages</h2>
        <p className="mt-4 text-sm text-white/60 md:hidden">Swipe the table sideways to see Gold and Silver.</p>
        <div className="panel relative mt-2 md:mt-6 overflow-x-auto">
          <table className="w-full min-w-[600px] border-collapse text-left">
            <thead>
              <tr className="border-b border-white/15 align-bottom">
                <th scope="col" className="w-[40%] p-4 font-display text-2xl font-bold">Benefits</th>
                {SPONSOR_PACKAGES.map((pkg) => (
                  <th key={pkg.tier} scope="col" className="p-4 text-center">
                    <span className="block font-display text-2xl font-bold">{pkg.tier}</span>
                    <span className="block font-display text-3xl font-extrabold text-red">{pkg.price}</span>
                    <span className="block text-sm font-normal text-white/60">({pkg.slots})</span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10">
              {SPONSOR_BENEFIT_TABLE.map(([benefit, ...tiers]) => (
                <tr key={benefit}>
                  <th scope="row" className="p-4 font-semibold">{benefit}</th>
                  {tiers.map((v, i) => (
                    <td key={i} className="p-4 text-center">
                      {v === true ? (
                        <Check className="mx-auto h-5 w-5 text-red" aria-label="Included" />
                      ) : v ? (
                        <span className="font-display text-2xl font-bold">{v}</span>
                      ) : (
                        <span className="sr-only">Not included</span>
                      )}
                    </td>
                  ))}
                </tr>
              ))}
              <tr>
                <td className="p-4" />
                {SPONSOR_PACKAGES.map((pkg) => (
                  <td key={pkg.tier} className="p-4 text-center">
                    <button type="button" onClick={() => onOpenModal('sponsor', `${pkg.tier} (${pkg.price})`)} className="btn-red btn-sm w-full">
                      Book {pkg.tier.replace(' Sponsor', '')}
                    </button>
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
        <p className="mt-4 text-white/70">
          {SPONSOR_PACKAGES_NOTE}{' '}
          <button type="button" onClick={() => onNavigate('/exhibitors')} className="font-semibold text-red hover:underline">
            See stall booking
          </button>
        </p>
      </section>

      {/* Slides 10–11 */}
      <section>
        <p className="kicker">DCE 2027 sponsor visibility</p>
        <h2 className="h-section">Brand visibility &amp; sponsor recognition</h2>
        <p className="mt-2 text-white/70">{SPONSOR_VISIBILITY.subtitle}</p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {SPONSOR_VISIBILITY.spots.map((spot) => (
            <figure key={spot.label} className="panel overflow-hidden">
              <img src={spot.image} alt={spot.label} loading="lazy" className="aspect-[3/2] w-full object-cover" />
              <figcaption className="p-4 font-display text-2xl font-bold">{spot.label}</figcaption>
            </figure>
          ))}
        </div>
        <div className="notice mt-4">
          <p className="font-semibold">{SPONSOR_VISIBILITY.note}</p>
          <p className="mt-1 text-white/70">{SPONSOR_VISIBILITY.caveat}</p>
        </div>
      </section>

      {/* Slide 12 */}
      <section className="grid gap-6 rounded-2xl bg-red p-6 sm:p-10 lg:grid-cols-[1fr_auto] lg:items-center">
        <div>
          <h2 className="h-section">{TITLE_SPONSOR.tier}</h2>
          <p className="mt-3 text-xl font-semibold">{TITLE_SPONSOR.headline}</p>
          <p className="mt-2 max-w-3xl text-white/90">{TITLE_SPONSOR.description}</p>
        </div>
        <button type="button" onClick={() => onOpenModal('sponsor', 'Title Sponsor')} className="btn-light">
          Enquire about title sponsorship
        </button>
      </section>

      {/* Slide 14 */}
      <section className="grid gap-10 lg:grid-cols-2">
        <div>
          <p className="kicker">{TAKEAWAY_SPONSORSHIP.title}</p>
          <h2 className="h-section">Take your brand beyond the event</h2>
          <div className="mt-5">
            <Ticks items={TAKEAWAY_SPONSORSHIP.items} cols />
          </div>
          <p className="mt-5 text-white/70">{TAKEAWAY_SPONSORSHIP.note}</p>
          <button type="button" onClick={() => onOpenModal('sponsor', 'Takeaway Sponsorship')} className="btn-red mt-6">
            Sponsor takeaways
          </button>
        </div>
        <div className="panel h-fit p-6">
          <h3 className="text-2xl">Why it works</h3>
          <div className="mt-3">
            <Ticks items={TAKEAWAY_SPONSORSHIP.why} />
          </div>
        </div>
      </section>

      {/* Slide 15 */}
      <section>
        <p className="kicker">Why your brand should be part of DCE 2027</p>
        <h2 className="h-section">Be visible. Build connections. Support the next generation</h2>
        <div className="mt-6">
          <TitledGrid items={SPONSOR_WHY_BRAND} />
        </div>
      </section>

      {/* Slide 16 */}
      <section className="grid gap-6 lg:grid-cols-2">
        <div className="panel p-6 sm:p-8">
          <h2 className="text-3xl">Sponsorship enquiries invited</h2>
          <blockquote className="mt-3 border-l-4 border-red pl-4 text-lg text-white/85">“{SPONSOR_CLOSING}”</blockquote>
          <p className="mt-4 text-white/65">
            Organised by NCC of KI (Kumaraguru Institutions). Please reach out to the DCE 2027 organising team to confirm
            your partnership.
          </p>
        </div>
        <ContactLeadCard title="Sponsorship enquiries" leads={[DCE_CONTACTS.sponsorAndStall]} />
      </section>
    </div>
  </>
);
