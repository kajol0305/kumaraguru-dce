import React from 'react';
import { Award, Compass, Shield, Trophy } from 'lucide-react';
import { useTemplate } from '../context/TemplateContext';

const CONFIRMED_PILLARS = [
  {
    icon: Shield,
    title: 'Officer-Led Career Conclaves',
    desc: 'Direct interaction with serving and retired Armed Forces officers covering NDA, CDS, AFCAT, Permanent & Short Service Commissions.',
    accent: 'text-blue-600 bg-blue-50',
  },
  {
    icon: Trophy,
    title: 'TriQuest (SSB Selection)',
    desc: 'Three realistic SSB stages — Picture Perception & Discussion Test (PPDT), Group Planning Exercise (GPE), and Mock Interview.',
    accent: 'text-red-600 bg-red-50',
  },
  {
    icon: Award,
    title: 'Warfare (3 Separate Events)',
    desc: 'Individual NCC cadet challenges with separate registration for Obstacle Training (OT), Contingent Drill, and Fitness Challenge.',
    accent: 'text-orange-600 bg-orange-50',
  },
  {
    icon: Compass,
    title: 'Tri-Service Live Exhibits',
    desc: 'Live demonstrations, weapon & equipment stalls, aeromodelling showcases, and field displays with military and NCC units.',
    accent: 'text-emerald-600 bg-emerald-50',
  },
];

export const EvolutionOverview: React.FC = () => {
  const { template } = useTemplate();
  const isTactical = template === 'tactical';
  const isEditorial = template === 'editorial';

  return (
    <section
      id="overview"
      className={`py-20 lg:py-28 transition-colors duration-300 ${
        isTactical
          ? 'bg-[#070B14] text-white'
          : isEditorial
            ? 'bg-[#FAF9F6] text-slate-900'
            : 'bg-white text-slate-900'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
        {/* About Kumaraguru DCE */}
        <div className="reveal-block grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 flex justify-center">
            <div
              className={`relative p-10 rounded-[2.5rem] border shadow-lg ${
                isTactical
                  ? 'bg-slate-900 border-slate-800'
                  : isEditorial
                    ? 'bg-white border-stone-200'
                    : 'bg-gradient-to-br from-slate-50 via-white to-blue-50/70 border-slate-200'
              }`}
            >
              <div
                className="pointer-events-none absolute -inset-4 rounded-full bg-green-100/40 blur-3xl -z-10"
                aria-hidden="true"
              />
              <img
                src="/assets/ncc-ki-logo.png"
                alt="NCC of Kumaraguru Institutions"
                className={`w-56 h-56 sm:w-64 sm:h-64 object-contain mx-auto drop-shadow-xl transition-transform duration-300 hover:scale-105 ${
                  isTactical ? 'brightness-0 invert' : ''
                }`}
              />
              <div className="mt-6 text-center">
                <span
                  className={`inline-block px-3.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-[0.2em] ${
                    isTactical
                      ? 'bg-sky-500/20 text-sky-300 border border-sky-500/30'
                      : isEditorial
                        ? 'bg-[#002D62] text-white'
                        : 'bg-slate-900 text-white'
                  }`}
                >
                  Kumaraguru DCE · Since 2020
                </span>
                <p className={`mt-2 text-xs font-semibold ${isTactical ? 'text-slate-400' : 'text-slate-500'}`}>
                  Second Line of Defence · Unity and Discipline
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-5">
            <span
              className={`inline-block px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-widest border ${
                isTactical
                  ? 'bg-sky-500/15 text-sky-300 border-sky-500/30'
                  : 'bg-blue-50 text-blue-700 border-blue-100'
              }`}
            >
              About Kumaraguru DCE
            </span>
            <h2
              className={`text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight ${
                isEditorial ? 'font-serif text-[#002D62]' : ''
              }`}
            >
              Defence Career Expo at{' '}
              <span className={isTactical ? 'text-sky-400' : 'text-blue-700'}>Kumaraguru</span>
            </h2>
            <p className={`text-base sm:text-lg leading-relaxed ${isTactical ? 'text-slate-300' : 'text-slate-600'}`}>
              Organized since 2020 by the{' '}
              <strong className={isTactical ? 'text-white' : 'text-slate-900'}>
                NCC units of Kumaraguru Institutions
              </strong>
              , <strong className={isTactical ? 'text-white' : 'text-slate-900'}>Kumaraguru DCE</strong> is a premier
              two-day defence career conclave designed to inspire young minds toward service in the Indian Armed Forces.
            </p>
            <p className={`text-base sm:text-lg leading-relaxed ${isTactical ? 'text-slate-300' : 'text-slate-600'}`}>
              Bringing together serving officers, Tri-Service &amp; Coast Guard exhibitions, SSB-oriented competitions (
              <strong className={isTactical ? 'text-white' : 'text-slate-900'}>TriQuest</strong>), and NCC cadet
              challenges (<strong className={isTactical ? 'text-white' : 'text-slate-900'}>Warfare</strong> — Obstacle
              Training, Contingent Drill, and Fitness Challenge), the expo builds character, discipline, and national
              service readiness.
            </p>
            <div className={`h-1 w-20 rounded-full ${isTactical ? 'bg-sky-400' : 'bg-blue-600'}`} />
          </div>
        </div>

        {/* Confirmed Core Pillars Grid */}
        <div className="reveal-block grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {CONFIRMED_PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.title}
                className={`rounded-3xl border p-6 transition-all duration-300 hover:shadow-xl ${
                  isTactical
                    ? 'bg-slate-900/90 border-slate-800 hover:border-sky-500/40'
                    : isEditorial
                      ? 'bg-white border-stone-200'
                      : 'bg-slate-50/70 border-slate-200 hover:bg-white'
                }`}
              >
                <div className={`w-11 h-11 rounded-2xl flex items-center justify-center mb-4 ${pillar.accent}`}>
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-base font-black">{pillar.title}</h3>
                <p className={`mt-2 text-xs sm:text-sm leading-relaxed ${isTactical ? 'text-slate-300' : 'text-slate-600'}`}>
                  {pillar.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
