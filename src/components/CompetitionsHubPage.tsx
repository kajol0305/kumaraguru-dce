import React from 'react';
import { ArrowLeft, ArrowRight, BookOpen, Phone, Trophy } from 'lucide-react';
import { DCE_CONTACTS, DceRoute, EVENT_DATES, EVENT_PAGES } from '../data/dceData';
import { RegistrationTrack } from '../types/registration';

interface CompetitionsHubPageProps {
  onNavigate: (route: DceRoute, hash?: string) => void;
  onOpenModal: (track?: RegistrationTrack) => void;
}

export const CompetitionsHubPage: React.FC<CompetitionsHubPageProps> = ({
  onNavigate,
  onOpenModal,
}) => {
  const warfareEvents = EVENT_PAGES.filter(
    (p) =>
      p.route === '/competitions/warfare-drill' ||
      p.route === '/competitions/warfare-ot' ||
      p.route === '/competitions/warfare-fitness'
  );
  const triquestEvent = EVENT_PAGES.find((p) => p.route === '/competitions/triquest')!;

  return (
    <div className="animate-page-enter bg-[#161616] text-[#ffffff] min-h-screen pb-24 lg:pb-16">
      {/* Clean Competitions Header */}
      <section className="relative pt-28 pb-12 overflow-hidden border-b border-white/10">
        <div
          className="pointer-events-none absolute inset-0 dce-grid-dark opacity-60"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[640px] h-[280px] rounded-full bg-[#cc332e]/12 blur-[120px]"
          aria-hidden="true"
        />

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-20 text-center space-y-4">
          <button
            type="button"
            onClick={() => onNavigate('/')}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 hover:bg-[#cc332e] border border-white/20 text-xs font-bold text-[#ffffff] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Front Page</span>
          </button>

          <div className="space-y-2">
            <div className="text-xs font-extrabold uppercase tracking-[0.25em] text-[#cc332e]">
              Defence Career Expo 2027 · {EVENT_DATES}
            </div>
            <h1 className="text-4xl sm:text-6xl font-black tracking-tight uppercase">
              COMPETITIONS
            </h1>
            <p className="text-sm sm:text-base text-white/75 max-w-2xl mx-auto">
              Select any competition below to inspect its dedicated rules, format, and registration fee. Complete your registration form to proceed to fee payment.
            </p>
          </div>
        </div>
      </section>

      {/* Group 1: WARFARE */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-20 py-10 sm:py-14 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 border-b border-white/15 pb-4">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#cc332e]">
              Military Skills Arena · NCC Cadets
            </span>
            <h2 className="text-2xl sm:text-3xl font-black uppercase tracking-tight">
              WARFARE
            </h2>
          </div>
          <span className="text-xs text-white/70 font-semibold">
            Click a competition to view its rules
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {warfareEvents.map((comp) => (
            <div
              key={comp.id}
              className="group rounded-2xl bg-[#222222] border border-white/15 hover:border-[#cc332e] overflow-hidden shadow-xl flex flex-col justify-between transition-all duration-300 hover:-translate-y-1"
            >
              <div>
                <button
                  type="button"
                  onClick={() => onNavigate(comp.route)}
                  className="w-full text-left block"
                >
                  <div className="relative h-48 overflow-hidden bg-black">
                    <img
                      src={comp.image}
                      alt={comp.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#222222] via-transparent to-transparent" />
                  </div>

                  <div className="p-5 space-y-2.5">
                    <h3 className="text-lg font-black text-[#ffffff] group-hover:text-[#cc332e] transition-colors leading-snug">
                      {comp.title.replace('Warfare — ', '')}
                    </h3>
                    <p className="text-xs text-white/75 line-clamp-3 leading-relaxed">
                      {comp.overviewDesc}
                    </p>
                  </div>
                </button>
              </div>

              <div>
                <div className="px-5 pb-4 grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => onNavigate(comp.route)}
                    className="py-2.5 px-3 rounded-xl border border-white/25 hover:border-[#ffffff] text-xs font-extrabold uppercase tracking-wider text-[#ffffff] transition-colors inline-flex items-center justify-center gap-1.5"
                  >
                    <BookOpen className="w-3.5 h-3.5 text-[#cc332e]" />
                    <span>Rules</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onOpenModal(comp.registerTrack)}
                    className="btn-shine py-2.5 px-3 rounded-xl bg-[#cc332e] hover:bg-[#b52b27] text-xs font-extrabold uppercase tracking-wider text-[#ffffff] transition-colors"
                  >
                    Register
                  </button>
                </div>

                <div className="px-5 py-3 bg-black/50 border-t border-white/10 flex items-center justify-between text-xs font-bold">
                  <span className="text-white/60 uppercase tracking-wider">Registration Fee</span>
                  <span className="text-[#cc332e] font-black text-sm">{comp.feeSummary}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Group 2: TRIQUEST */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-20 pb-10 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 border-b border-white/15 pb-4">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#cc332e]">
              Defence Career Competition · SSB Simulation
            </span>
            <h2 className="text-2xl sm:text-3xl font-black uppercase tracking-tight">
              TRIQUEST
            </h2>
          </div>
          <span className="text-xs text-white/70 font-semibold">
            Max 50 Entries · Psychology · PPDT · GPE · Mock Interview
          </span>
        </div>

        <div className="rounded-2xl bg-[#222222] border border-white/15 hover:border-[#cc332e] overflow-hidden shadow-xl grid md:grid-cols-12 transition-all">
          <div className="md:col-span-5 relative min-h-[220px] sm:min-h-[240px]">
            <img
              src={triquestEvent.image}
              alt={triquestEvent.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-transparent to-[#222222]/80 hidden md:block" />
          </div>

          <div className="md:col-span-7 p-6 sm:p-8 flex flex-col justify-between space-y-5">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#cc332e] text-[#ffffff] text-xs font-extrabold uppercase tracking-wider">
                <Trophy className="w-3.5 h-3.5" />
                <span>4-Stage SSB Simulation · Max 50 Entries</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-black text-[#ffffff]">
                {triquestEvent.title}
              </h3>
              <p className="text-sm text-white/80 leading-relaxed">
                {triquestEvent.overviewDesc}
              </p>
            </div>

            <div className="space-y-4">
              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate(triquestEvent.route)}
                  className="px-6 py-2.5 rounded-xl border border-white/25 hover:border-[#ffffff] text-xs font-extrabold uppercase tracking-wider text-[#ffffff] transition-colors inline-flex items-center gap-1.5"
                >
                  <BookOpen className="w-3.5 h-3.5 text-[#cc332e]" />
                  <span>View TriQuest Rules &amp; Stages</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => onOpenModal('triquest')}
                  className="btn-shine px-6 py-2.5 rounded-xl bg-[#cc332e] hover:bg-[#b52b27] text-xs font-extrabold uppercase tracking-wider text-[#ffffff] transition-colors"
                >
                  Register (₹500)
                </button>
              </div>

              <div className="pt-3 border-t border-white/10 flex items-center justify-between text-xs font-bold">
                <span className="text-white/60 uppercase tracking-wider">Registration Fee</span>
                <span className="text-[#cc332e] font-black text-base">₹500</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Competition Queries Contact Leads */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-20 pb-8">
        <div className="rounded-3xl bg-[#222222] border border-white/15 p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-xl">
          <div>
            <span className="text-[11px] font-extrabold uppercase tracking-widest text-[#cc332e]">
              Competition Queries
            </span>
            <h3 className="text-xl sm:text-2xl font-black text-[#ffffff] mt-1">
              Contact Competition Leads
            </h3>
            <p className="text-xs sm:text-sm text-white/70 mt-1">
              Reach out for Warfare (Drill · OT · Fitness) or TriQuest competition questions.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-3">
            {DCE_CONTACTS.competitions.map((lead) => (
              <a
                key={lead.phone}
                href={`tel:+91${lead.phone}`}
                className="flex items-center justify-between gap-4 px-5 py-3.5 rounded-2xl bg-black/45 border border-white/15 hover:border-[#cc332e] transition-colors"
              >
                <div>
                  <div className="text-[10px] font-extrabold uppercase tracking-wider text-[#cc332e]">
                    {lead.role}
                  </div>
                  <div className="text-sm font-black text-[#ffffff]">{lead.name}</div>
                  <div className="text-xs font-mono text-white/75">+91 {lead.phone}</div>
                </div>
                <span className="w-9 h-9 rounded-full bg-[#cc332e] text-[#ffffff] flex items-center justify-center shrink-0">
                  <Phone className="w-4 h-4" />
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
