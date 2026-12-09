import React from 'react';
import { Award, ArrowRight, Compass, Shield, Users } from 'lucide-react';
import { RegistrationTrack } from './Navbar';
import { useTemplate } from '../context/TemplateContext';

interface LeadershipBannerProps {
  onOpenModal: (track?: RegistrationTrack) => void;
}

const HIGHLIGHTS = [
  {
    icon: Shield,
    title: 'Direct Officer Interaction',
    desc: 'Interactive sessions and Q&A conclaves with serving and retired officers across the Indian Army, Navy, Air Force & Coast Guard.',
  },
  {
    icon: Compass,
    title: 'Entry Schemes & SSB Roadmaps',
    desc: 'Clear guidance on NDA, CDS, AFCAT, NCC Special Entry, Technical Entry Schemes, and officer selection readiness.',
  },
  {
    icon: Users,
    title: 'Live Exhibits & Demonstrations',
    desc: 'Regimental stalls, equipment & weapon displays, field drills, and aeromodelling demonstrations on campus.',
  },
];

export const LeadershipBanner: React.FC<LeadershipBannerProps> = ({ onOpenModal }) => {
  const { template } = useTemplate();
  const isTactical = template === 'tactical';
  const isEditorial = template === 'editorial';

  return (
    <section
      id="leadership"
      className={`py-10 px-4 sm:px-6 lg:px-8 transition-colors duration-300 ${
        isTactical ? 'bg-[#070B14]' : isEditorial ? 'bg-[#FAF9F6]' : 'bg-white'
      }`}
    >
      <div
        className={`reveal-block max-w-6xl mx-auto relative overflow-hidden rounded-[2rem] text-white shadow-2xl border ${
          isEditorial ? 'bg-[#002D62] border-[#001F45]' : 'bg-slate-900 border-slate-800'
        }`}
      >
        <div
          className="h-1 w-full bg-gradient-to-r from-red-600 via-blue-600 to-cyan-400"
          aria-hidden="true"
        />

        <div
          className="pointer-events-none absolute -top-24 -left-24 w-72 h-72 rounded-full bg-red-600/20 blur-3xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -bottom-24 -right-24 w-80 h-80 rounded-full bg-blue-600/20 blur-3xl"
          aria-hidden="true"
        />

        <div className="relative p-8 sm:p-12 lg:p-14">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 border border-white/15 text-[11px] font-bold uppercase tracking-[0.2em] text-orange-300">
              <Award className="w-3.5 h-3.5" />
              <span>Flagship Conclave · Kumaraguru DCE</span>
            </span>
          </div>

          <h2
            className={`text-2xl sm:text-4xl lg:text-5xl font-black uppercase tracking-tight leading-tight ${
              isEditorial ? 'font-serif' : ''
            }`}
          >
            Kumaraguru{' '}
            <span className="bg-gradient-to-r from-red-400 via-orange-300 to-sky-400 bg-clip-text text-transparent">
              Defence Career Expo
            </span>
          </h2>

          <p className="mt-4 text-slate-200 text-base sm:text-lg leading-relaxed max-w-3xl">
            Since 2020, <strong className="text-white">Kumaraguru Institutions</strong> has organized the Defence Career
            Expo to inspire young minds through direct interaction with Defence officers, live military demonstrations,
            and technology showcases — highlighting diverse career pathways in the Indian Armed Forces.
          </p>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
            {HIGHLIGHTS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-2xl bg-white/5 border border-white/10 p-5 backdrop-blur-sm"
                >
                  <Icon className="w-5 h-5 text-sky-400 mb-3" />
                  <h3 className="text-sm font-bold text-white">{item.title}</h3>
                  <p className="mt-1.5 text-xs sm:text-sm text-slate-300 leading-relaxed">{item.desc}</p>
                </div>
              );
            })}
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => onOpenModal('visitor')}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-red-600 hover:bg-blue-700 text-white text-xs sm:text-sm font-bold uppercase tracking-wider transition-all duration-200 hover:scale-[1.02]"
            >
              <span>Register for Expo Pass</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
