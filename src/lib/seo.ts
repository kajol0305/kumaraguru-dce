import { DceRoute } from '../data/dceData';

/** The public address. Copies of the site on other addresses point search engines here. */
export const SITE_URL = 'https://dce.kumaraguru.in';

const HOME = {
  title: 'Defence Career Expo 2027 (DCE 2027) | Kumaraguru Institutions, Coimbatore',
  description:
    'Defence Career Expo 2027 at Kumaraguru Institutions, Coimbatore, 9 to 11 February 2027. Defence Conclave with serving officers, Warfare and TriQuest competitions for NCC cadets, and defence stalls. Register online.',
};

const PAGES: Partial<Record<DceRoute, { title: string; description: string }>> = {
  '/competitions': {
    title: 'Competitions',
    description:
      'Warfare and TriQuest competitions at Defence Career Expo 2027, Coimbatore: Drill, Obstacle Training, Military Physical Fitness Challenge, Quiz and an SSB simulation. Last date to register: 31 January 2027.',
  },
  '/competitions/warfare-drill': {
    title: 'Drill Competition',
    description:
      'NCC Drill Competition at Defence Career Expo 2027, Coimbatore. 25 contingents, ₹450 per contingent. Rules, rulebook and registration.',
  },
  '/competitions/warfare-ot': {
    title: 'Obstacle Training (OT) Competition',
    description:
      'NCC Obstacle Training competition at Defence Career Expo 2027, Coimbatore. 60 cadets, ₹200 per cadet. Obstacle order, rules and registration.',
  },
  '/competitions/warfare-fitness': {
    title: 'Military Physical Fitness Challenge',
    description: 'Military Physical Fitness Challenge for NCC cadets at Defence Career Expo 2027, Coimbatore. ₹250 per cadet.',
  },
  '/competitions/quiz': {
    title: 'Quiz Competition',
    description: 'Quiz Competition for NCC cadets at Defence Career Expo 2027, Coimbatore. Teams of 3, ₹300 per team.',
  },
  '/competitions/triquest': {
    title: 'TriQuest, SSB Simulation',
    description:
      'TriQuest is a four-stage SSB simulation at Defence Career Expo 2027, Coimbatore: Psychology Test, PPDT, GPE and Mock SSB Personal Interview. 50 entries, ₹500 per participant.',
  },
  '/events/sessions': {
    title: 'Defence Conclave',
    description:
      'Talks and interactive sessions with senior officers of the Army, Navy, Air Force, Coast Guard and Paramilitary Forces at Defence Career Expo 2027, Coimbatore.',
  },
  '/sponsors': {
    title: 'Sponsors',
    description: 'Sponsorship packages, media coverage and brand visibility at Defence Career Expo 2027, Kumaraguru Institutions, Coimbatore.',
  },
  '/exhibitors': {
    title: 'Stalls',
    description: 'Book an exhibition or food stall at Defence Career Expo 2027, Kumaraguru Institutions, Coimbatore.',
  },
  '/gallery': {
    title: 'Gallery',
    description: 'Photos of officer sessions, equipment displays and competitions from previous Defence Career Expos at Kumaraguru Institutions, Coimbatore.',
  },
  '/profile': { title: 'My passes', description: HOME.description },
  '/registrations-excel': { title: 'Registrations sheet', description: HOME.description },
};

/** Personal and organiser pages stay out of search results. */
const PRIVATE: DceRoute[] = ['/profile', '/registrations-excel'];

function setTag(selector: string, create: () => HTMLElement, attribute: string, value: string) {
  let el = document.head.querySelector<HTMLElement>(selector);
  if (!el) {
    el = create();
    document.head.appendChild(el);
  }
  el.setAttribute(attribute, value);
}

const meta = (key: 'name' | 'property', id: string, value: string) =>
  setTag(
    `meta[${key}="${id}"]`,
    () => {
      const el = document.createElement('meta');
      el.setAttribute(key, id);
      return el;
    },
    'content',
    value
  );

export function setPageMeta(route: DceRoute) {
  const path: DceRoute = route === '/competitions/warfare' ? '/competitions' : route;
  const page = PAGES[path];
  const title = page ? `${page.title} | Defence Career Expo 2027` : HOME.title;
  const description = page?.description ?? HOME.description;
  const url = SITE_URL + path;
  document.title = title;
  meta('name', 'description', description);
  meta('name', 'robots', PRIVATE.includes(path) ? 'noindex' : 'index, follow, max-image-preview:large');
  meta('property', 'og:title', title);
  meta('property', 'og:description', description);
  meta('property', 'og:url', url);
  setTag(
    'link[rel="canonical"]',
    () => {
      const el = document.createElement('link');
      el.setAttribute('rel', 'canonical');
      return el;
    },
    'href',
    url
  );
}
