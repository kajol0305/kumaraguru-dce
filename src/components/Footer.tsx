import React from 'react';
import { Instagram, Linkedin, Mail } from 'lucide-react';
import { DceRoute, EVENT_DATES, EVENT_LOCATION, EVENT_MAP_URL, EVENT_VENUE, EVENT_VENUE_MAP_URL } from '../data/dceData';
import { DceAccentStripe, DceLogoMark } from './BrandMarks';

interface FooterProps {
  onNavigate: (route: DceRoute) => void;
}

const LINKS: [string, DceRoute][] = [
  ['Home', '/'],
  ['Competitions', '/competitions'],
  ['Defence Conclave', '/events/sessions'],
  ['Sponsors', '/sponsors'],
  ['Stalls', '/exhibitors'],
  ['Gallery', '/gallery'],
  ['My passes', '/profile'],
];

const SOCIAL = [
  { href: 'https://www.instagram.com/ncc_of_kumaraguru/', label: 'Instagram', Icon: Instagram },
  { href: 'https://www.linkedin.com/company/nccofkumaraguru/', label: 'LinkedIn', Icon: Linkedin },
  { href: 'mailto:ncc@kct.ac.in', label: 'Email ncc@kct.ac.in', Icon: Mail },
];

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => (
  <footer className="band border-t border-white/10 text-white">
    <div className="wrap grid gap-10 py-12 md:grid-cols-12">
      <div className="space-y-4 md:col-span-5">
        <div className="flex items-center gap-3">
          <DceLogoMark className="h-14 w-14" />
          <p className="font-display text-3xl font-extrabold leading-none">
            Defence Career
            <br />
            Expo 2027
          </p>
        </div>
        <p className="max-w-sm text-white/70">
          {EVENT_DATES}
          <a href={EVENT_VENUE_MAP_URL} target="_blank" rel="noreferrer" aria-label={`${EVENT_VENUE}, open in Google Maps`} className="link mt-1 block w-fit font-normal">
            {EVENT_VENUE}
          </a>
          <a href={EVENT_MAP_URL} target="_blank" rel="noreferrer" aria-label={`${EVENT_LOCATION}, open in Google Maps`} className="link mt-1 block w-fit font-normal">
            {EVENT_LOCATION}
          </a>
        </p>
        <div className="flex w-fit items-center gap-4 rounded-xl bg-white px-4 py-2">
          <img src="/assets/ncc-ki-logo.png" alt="NCC of Kumaraguru Institutions" className="h-9 w-auto" />
          <img src="/assets/ki-logo.png" alt="Kumaraguru Institutions" className="h-6 w-auto" />
        </div>
      </div>

      <nav className="grid grid-cols-2 content-start gap-x-6 gap-y-3 md:col-span-5" aria-label="Footer">
        {LINKS.map(([label, route]) => (
          <button key={route} type="button" onClick={() => onNavigate(route)} className="text-left text-white/80 hover:text-white hover:underline">
            {label}
          </button>
        ))}
      </nav>

      <div className="flex gap-2 md:col-span-2 md:justify-end">
        {SOCIAL.map(({ href, label, Icon }) => (
          <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={label} className="flex h-10 w-10 items-center justify-center rounded-full border border-white/30 hover:border-red hover:bg-red">
            <Icon className="h-5 w-5" />
          </a>
        ))}
      </div>
    </div>
    <p className="wrap border-t border-white/15 py-4 text-sm text-white/60">
      © 2027 Defence Career Expo, Kumaraguru Institutions
    </p>
    <DceAccentStripe heightClass="h-2" />
  </footer>
);
