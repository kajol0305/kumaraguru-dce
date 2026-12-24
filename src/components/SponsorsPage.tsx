import React from 'react';
import { Check } from 'lucide-react';
import { ContactLeadCard } from './ContactLeadCard';
import {
  DCE_CONTACTS,
  DceRoute,
  SPONSOR_BENEFITS,
  SPONSOR_PACKAGES,
  TAKEAWAY_SPONSORSHIP,
  TITLE_SPONSOR,
} from '../data/dceData';
import { RegistrationTrack } from '../types/registration';

interface SponsorsPageProps {
  onNavigate: (route: DceRoute) => void;
  onOpenModal: (track?: RegistrationTrack, sponsorPreset?: string) => void;
}

const Perks: React.FC<{ items: string[] }> = ({ items }) => (
  <ul className="space-y-2">
    {items.map((p) => (
      <li key={p} className="flex gap-2.5">
        <Check className="mt-1 h-4 w-4 shrink-0 text-red" />
        <span>{p}</span>
      </li>
    ))}
  </ul>
);

export const SponsorsPage: React.FC<SponsorsPageProps> = ({ onNavigate, onOpenModal }) => (
  <>
    <header className="bg-ink text-white">
      <div className="wrap py-14">
        <h1 className="h-page">Sponsor the expo</h1>
        <p className="mt-3 max-w-2xl text-lg text-white/75">
          Reach 5,000+ expected visitors, up from 2,000+ last year, alongside senior officers of the armed and
          paramilitary forces.
        </p>
        <button type="button" onClick={() => onNavigate('/exhibitors')} className="btn-line-light btn-sm mt-6">
          Looking for a stall instead?
        </button>
      </div>
      <div className="h-2 bg-red" />
    </header>

    <div className="wrap space-y-16 py-14">
      <section className="grid gap-8 rounded-lg bg-red p-6 text-white sm:p-10 lg:grid-cols-2">
        <div>
          <h2 className="h-section">{TITLE_SPONSOR.tier}</h2>
          <p className="mt-1 font-semibold">One partner only</p>
          <p className="mt-4 text-white/90">{TITLE_SPONSOR.description}</p>
          <button type="button" onClick={() => onOpenModal('sponsor', 'Title Sponsor')} className="btn-light mt-6 hover:border-ink hover:bg-ink">
            Enquire about title sponsorship
          </button>
        </div>
        <ul className="space-y-3 lg:border-l lg:border-white/30 lg:pl-8">
          {TITLE_SPONSOR.perks.map((p) => (
            <li key={p} className="flex gap-2.5">
              <Check className="mt-1 h-4 w-4 shrink-0" />
              {p}
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h2 className="h-section">Packages</h2>
        <div className="mt-6 grid gap-5 md:grid-cols-3">
          {SPONSOR_PACKAGES.map((pkg) => (
            <article key={pkg.tier} className="panel flex flex-col border-t-4 border-t-red p-6">
              <h3 className="text-3xl">{pkg.tier.replace(' Sponsor', '')}</h3>
              <p className="font-display text-5xl font-extrabold text-red">{pkg.price}</p>
              <p className="mb-4 text-sm text-ink/60">
                {pkg.slots}, {pkg.passes.toLowerCase()}
              </p>
              <Perks items={pkg.perks} />
              <div className="mt-auto pt-6">
                <button type="button" onClick={() => onOpenModal('sponsor', `${pkg.tier} (${pkg.price})`)} className="btn-ink w-full">
                  Book {pkg.tier.replace(' Sponsor', '')}
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="grid gap-10 lg:grid-cols-2">
        <div>
          <h2 className="h-section">Takeaways</h2>
          <p className="mt-2 text-ink/70">{TAKEAWAY_SPONSORSHIP.note}</p>
          <div className="mt-4">
            <Perks items={TAKEAWAY_SPONSORSHIP.items} />
          </div>
          <button type="button" onClick={() => onOpenModal('sponsor', 'Takeaway Sponsorship')} className="btn-red mt-6">
            Sponsor takeaways
          </button>
        </div>
        <div>
          <h2 className="h-section">Why partner</h2>
          <dl className="mt-4 divide-y divide-ink/15">
            {SPONSOR_BENEFITS.map((b) => (
              <div key={b.title} className="py-3">
                <dt className="font-semibold">{b.title}</dt>
                <dd className="text-ink/70">{b.desc}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <ContactLeadCard title="Sponsorship enquiries" leads={[DCE_CONTACTS.sponsorAndStall]} />
    </div>
  </>
);
