import React from 'react';
import { ArrowRight, GraduationCap, Shield } from 'lucide-react';
import { SPONSORSHIP_PILLARS } from '../data/dceData';
import { RegistrationTrack } from './Navbar';
import { useTemplate } from '../context/TemplateContext';

interface SponsorshipSectionProps {
  onOpenModal: (track?: RegistrationTrack) => void;
}

const ICONS = {
  ssb: GraduationCap,
  startups: Shield,
};

export const SponsorshipSection: React.FC<SponsorshipSectionProps> = ({ onOpenModal }) => {
  const { template } = useTemplate();
  const isTactical = template === 'tactical';
  const isEditorial = template === 'editorial';

  return (
    <section
      id="sponsors"
      className={`py-20 lg:py-28 transition-colors duration-300 ${
        isTactical
          ? 'bg-[#0B1120] text-white'
          : isEditorial
            ? 'bg-[#FAF9F6] text-slate-900'
            : 'bg-white text-slate-900'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="reveal-block flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div>
            <span
              className={`inline-block px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-widest mb-3 border ${
                isTactical
                  ? 'bg-orange-500/15 text-orange-300 border-orange-500/30'
                  : 'bg-orange-50 text-orange-700 border-orange-200'
              }`}
            >
              Sponsorship &amp; Partners
            </span>
            <h2 className={`text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight ${isEditorial ? 'font-serif' : ''}`}>
              Defence &amp; Career Ecosystem Partners
            </h2>
            <p className={`mt-3 text-base sm:text-lg max-w-2xl ${isTactical ? 'text-slate-300' : 'text-slate-600'}`}>
              Kumaraguru DCE collaborates with <strong className={isTactical ? 'text-white' : 'text-slate-900'}>SSB coaching institutions</strong> and{' '}
              <strong className={isTactical ? 'text-white' : 'text-slate-900'}>defence start-ups</strong> to support
              aspirant preparation, mentorship, and career guidance.
            </p>
          </div>

          <button
            type="button"
            onClick={() => onOpenModal('sponsor')}
            className={`inline-flex items-center gap-2 px-6 py-3 rounded-full text-xs sm:text-sm font-bold shadow-sm transition-colors self-start ${
              isTactical
                ? 'bg-sky-500 hover:bg-orange-500 text-slate-950 hover:text-white'
                : 'bg-slate-900 hover:bg-orange-600 text-white'
            }`}
          >
            <span>Partner with Kumaraguru DCE</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {SPONSORSHIP_PILLARS.map((pillar) => {
            const Icon = ICONS[pillar.id as keyof typeof ICONS] ?? Shield;

            return (
              <div
                key={pillar.id}
                className={`reveal-block rounded-3xl p-7 border transition-all duration-300 hover:shadow-xl flex flex-col justify-between ${
                  isTactical
                    ? 'bg-slate-900/80 border-slate-800'
                    : 'bg-slate-50/70 border-slate-200 hover:bg-white'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-5">
                    <div className="w-12 h-12 rounded-2xl flex items-center justify-center bg-slate-900 text-white">
                      <Icon className="w-6 h-6" />
                    </div>

                    <span
                      className={`inline-flex items-center px-3 py-1 rounded-full text-[11px] font-bold border ${
                        isTactical
                          ? 'bg-slate-800 text-slate-300 border-slate-700'
                          : 'bg-white text-slate-700 border-slate-200'
                      }`}
                    >
                      {pillar.category}
                    </span>
                  </div>

                  <h3 className={`text-xl sm:text-2xl font-black ${isEditorial ? 'font-serif' : ''}`}>
                    {pillar.headline}
                  </h3>
                  <p className={`mt-3 text-sm sm:text-base leading-relaxed ${isTactical ? 'text-slate-300' : 'text-slate-600'}`}>
                    {pillar.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-200/20 flex flex-wrap items-center justify-between gap-2">
                  <span className={`text-xs font-semibold ${isTactical ? 'text-slate-400' : 'text-slate-500'}`}>
                    {pillar.alignment}
                  </span>
                  <button
                    type="button"
                    onClick={() => onOpenModal('sponsor')}
                    className="text-xs font-bold text-orange-500 hover:underline inline-flex items-center gap-1"
                  >
                    <span>Inquire</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
