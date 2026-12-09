import React, { useState } from 'react';
import { ArrowRight, Brain, Dumbbell, Flame, Shield } from 'lucide-react';
import { COMPETITIONS } from '../data/dceData';
import { RegistrationTrack } from './Navbar';
import { useTemplate } from '../context/TemplateContext';

interface CompetitionsSectionProps {
  onOpenModal: (track?: RegistrationTrack) => void;
}

export const CompetitionsSection: React.FC<CompetitionsSectionProps> = ({ onOpenModal }) => {
  const [activeFilter, setActiveFilter] = useState<'all' | 'triquest' | 'warfare'>('all');
  const { template } = useTemplate();
  const isTactical = template === 'tactical';
  const isEditorial = template === 'editorial';

  const filtered =
    activeFilter === 'all' ? COMPETITIONS : COMPETITIONS.filter((track) => track.id === activeFilter);

  return (
    <section
      id="competitions"
      className={`py-20 lg:py-28 border-y transition-colors duration-300 ${
        isTactical
          ? 'bg-[#0B1120] border-slate-800 text-white'
          : isEditorial
            ? 'bg-[#F5F2EB] border-stone-200 text-slate-900'
            : 'bg-slate-50 border-slate-200/80 text-slate-900'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="reveal-block flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div>
            <span
              className={`inline-block px-3.5 py-1 rounded-md text-xs font-bold uppercase tracking-[0.2em] mb-3 ${
                isTactical
                  ? 'bg-sky-500/20 text-sky-300 border border-sky-500/30'
                  : isEditorial
                    ? 'bg-[#002D62] text-white'
                    : 'bg-slate-900 text-white'
              }`}
            >
              Competitions
            </span>
            <h2 className={`text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight ${isEditorial ? 'font-serif' : ''}`}>
              TriQuest &amp; Warfare
            </h2>
            <p className={`mt-3 text-base sm:text-lg max-w-2xl ${isTactical ? 'text-slate-300' : 'text-slate-600'}`}>
              Register for <strong className={isTactical ? 'text-white' : 'text-slate-900'}>TriQuest</strong> (SSB
              assessment) or register separately for each <strong className={isTactical ? 'text-white' : 'text-slate-900'}>Warfare</strong> event —{' '}
              <strong>Obstacle Training (OT)</strong>, <strong>Contingent Drill</strong>, and{' '}
              <strong>Fitness Challenge</strong>.
            </p>
          </div>

          <div
            className={`inline-flex p-1.5 rounded-full border shadow-sm self-start ${
              isTactical ? 'bg-slate-900 border-slate-700' : 'bg-white border-slate-200'
            }`}
          >
            {[
              { id: 'all', label: 'Both Events' },
              { id: 'triquest', label: 'TriQuest (SSB)' },
              { id: 'warfare', label: 'Warfare (NCC)' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveFilter(tab.id as 'all' | 'triquest' | 'warfare')}
                className={`px-4 py-2 rounded-full text-xs font-bold transition-all ${
                  activeFilter === tab.id
                    ? isTactical
                      ? 'bg-sky-500 text-slate-950 shadow-sm'
                      : 'bg-slate-900 text-white shadow-sm'
                    : isTactical
                      ? 'text-slate-400 hover:text-white'
                      : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Competition Track Cards */}
        <div
          className={`grid gap-8 ${
            filtered.length === 1 ? 'grid-cols-1 max-w-3xl mx-auto' : 'grid-cols-1 lg:grid-cols-2'
          }`}
        >
          {filtered.map((track) => {
            const isTriquest = track.id === 'triquest';
            return (
              <div
                key={track.id}
                className={`reveal-block rounded-3xl border border-t-4 ${track.accentBorder} p-7 sm:p-9 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between ${
                  isTactical ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
                }`}
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                    <span className={`px-3 py-1 rounded-full text-xs font-bold border ${track.badgeColor}`}>
                      {track.subtitle}
                    </span>
                    <div
                      className={`inline-flex items-center gap-1.5 text-xs font-semibold ${
                        isTactical ? 'text-slate-400' : 'text-slate-500'
                      }`}
                    >
                      {isTriquest ? (
                        <Brain className="w-4 h-4 text-blue-500" />
                      ) : (
                        <Flame className="w-4 h-4 text-red-500" />
                      )}
                      <span>{track.audience}</span>
                    </div>
                  </div>

                  <h3 className={`text-2xl sm:text-3xl font-black flex items-center gap-3 ${isEditorial ? 'font-serif' : ''}`}>
                    <span>{track.title}</span>
                    <span
                      className={`text-xs font-mono font-bold px-2.5 py-1 rounded-lg ${
                        isTactical ? 'bg-slate-800 text-slate-300' : 'bg-slate-100 text-slate-600'
                      }`}
                    >
                      {track.activities.length} {isTriquest ? 'Stages' : 'Separate Events'}
                    </span>
                  </h3>

                  <p className={`mt-3 text-sm sm:text-base leading-relaxed ${isTactical ? 'text-slate-300' : 'text-slate-600'}`}>
                    {track.description}
                  </p>

                  <div className="mt-7 space-y-3.5">
                    {track.activities.map((act) => (
                      <div
                        key={act.step}
                        className={`rounded-2xl p-4 border transition-colors ${
                          isTactical
                            ? 'bg-slate-950/70 border-slate-800'
                            : 'bg-slate-50/80 border-slate-200/80'
                        }`}
                      >
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                          <div className="flex items-start gap-3">
                            <span
                              className={`mt-0.5 w-7 h-7 rounded-lg flex items-center justify-center text-xs font-mono font-bold shrink-0 ${
                                isTactical ? 'bg-slate-800 text-sky-400' : 'bg-slate-900 text-white'
                              }`}
                            >
                              {act.step}
                            </span>
                            <div>
                              <h4 className="text-sm sm:text-base font-bold">{act.name}</h4>
                              <p className={`mt-1 text-xs sm:text-sm leading-relaxed ${isTactical ? 'text-slate-300' : 'text-slate-600'}`}>
                                {act.summary}
                              </p>
                            </div>
                          </div>

                          {act.registerTrack && (
                            <button
                              type="button"
                              onClick={() => onOpenModal(act.registerTrack)}
                              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-red-600 hover:bg-blue-700 text-white text-xs font-bold shrink-0 self-start sm:self-center transition-colors"
                            >
                              <span>Register</span>
                              <ArrowRight className="w-3.5 h-3.5" />
                            </button>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-8 pt-6 border-t border-slate-200/20 flex flex-wrap items-center justify-between gap-4">
                  <div className={`inline-flex items-center gap-2 text-xs font-semibold ${isTactical ? 'text-slate-400' : 'text-slate-500'}`}>
                    {isTriquest ? (
                      <>
                        <Shield className="w-4 h-4 text-blue-500" />
                        <span>SSB Selection Simulation</span>
                      </>
                    ) : (
                      <>
                        <Dumbbell className="w-4 h-4 text-red-500" />
                        <span>Separate Registration per Warfare Event</span>
                      </>
                    )}
                  </div>

                  {isTriquest ? (
                    <button
                      type="button"
                      onClick={() => onOpenModal('triquest')}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-bold text-white bg-blue-700 hover:bg-orange-600 transition-all duration-200 hover:scale-[1.02]"
                    >
                      <span>Register for TriQuest</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  ) : (
                    <div className="flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={() => onOpenModal('warfare-ot')}
                        className="px-3.5 py-2 rounded-full text-[11px] font-bold text-white bg-red-600 hover:bg-blue-700 transition-colors"
                      >
                        OT Reg
                      </button>
                      <button
                        type="button"
                        onClick={() => onOpenModal('warfare-drill')}
                        className="px-3.5 py-2 rounded-full text-[11px] font-bold text-white bg-slate-900 hover:bg-blue-700 transition-colors"
                      >
                        Drill Reg
                      </button>
                      <button
                        type="button"
                        onClick={() => onOpenModal('warfare-fitness')}
                        className="px-3.5 py-2 rounded-full text-[11px] font-bold text-white bg-orange-600 hover:bg-blue-700 transition-colors"
                      >
                        Fitness Reg
                      </button>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
