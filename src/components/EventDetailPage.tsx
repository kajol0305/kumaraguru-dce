import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  CheckCircle2,
  Clock,
  Download,
  ExternalLink,
  FileText,
  Music,
  ShieldCheck,
  Trophy,
} from 'lucide-react';
import { ContactLeadCard } from './ContactLeadCard';
import {
  DCE_CONTACTS,
  DceRoute,
  EVENT_DATES,
  EVENT_PAGES,
  EventPageSpec,
  RULEBOOK_TRIQUEST,
  TRIQUEST_ENTRY_RULES,
  WARFARE_FITNESS_STANDARDS,
  WARFARE_OBSTACLES,
} from '../data/dceData';
import { RegistrationTrack } from '../types/registration';

interface EventDetailPageProps {
  spec: EventPageSpec;
  onNavigate: (route: DceRoute, hash?: string) => void;
  onOpenModal: (track?: RegistrationTrack) => void;
}

type DetailTab = 'rules' | 'about' | 'schedule';

export const EventDetailPage: React.FC<EventDetailPageProps> = ({
  spec,
  onNavigate,
  onOpenModal,
}) => {
  const [activeTab, setActiveTab] = useState<DetailTab>(
    spec.category === 'Competition' ? 'rules' : 'about'
  );
  const otherPages = EVENT_PAGES.filter((p) => p.route !== spec.route);

  useEffect(() => {
    setActiveTab(spec.category === 'Competition' ? 'rules' : 'about');
  }, [spec.route, spec.category]);

  return (
    <div
      key={spec.route}
      className="animate-page-enter bg-[#161616] text-[#ffffff] min-h-screen w-full overflow-x-clip pt-20 sm:pt-24 pb-24 lg:pb-16"
    >
      <div className="max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-20 space-y-6 sm:space-y-8">
        {/* Top Back Navigation */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() =>
              onNavigate(spec.category === 'Competition' ? '/competitions' : '/')
            }
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 hover:bg-[#cc332e] border border-white/20 text-xs font-bold text-[#ffffff] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>
              {spec.category === 'Competition'
                ? 'Back to Competitions'
                : 'Back to Front Page'}
            </span>
          </button>

          <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#cc332e] text-[#ffffff] text-xs font-extrabold uppercase tracking-wider">
            {spec.category === 'Competition' && <Trophy className="w-3.5 h-3.5" />}
            <span>{spec.comingSoon ? 'Will update soon' : spec.category}</span>
          </span>
        </div>

        {/* 2-Column Detail Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* Left 8 cols */}
          <div className="lg:col-span-8 min-w-0 w-full space-y-6">
            <div className="rounded-3xl bg-[#ffffff] text-[#252525] border-2 border-white/20 overflow-hidden shadow-2xl w-full">
              <div className="p-4 sm:p-8 border-b border-[#252525]/10 space-y-3">
                <div className="text-[11px] sm:text-xs font-extrabold uppercase tracking-[0.16em] sm:tracking-[0.2em] text-[#cc332e] break-words">
                  {spec.subtitle}
                </div>
                <h1 className="text-2xl sm:text-4xl font-black text-[#252525] break-words">
                  {spec.title}
                </h1>
                {spec.id === 'sessions' ? (
                  <ul className="space-y-2 pt-1">
                    {spec.highlights.map((pt) => (
                      <li
                        key={pt}
                        className="flex items-start gap-2.5 text-sm sm:text-base text-[#252525]/85"
                      >
                        <CheckCircle2 className="w-4 h-4 text-[#cc332e] shrink-0 mt-1" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-sm sm:text-base text-[#252525]/80 leading-relaxed">
                    {spec.overviewDesc}
                  </p>
                )}
              </div>

              {/* Tabs */}
              <div className="px-4 sm:px-8 pt-3 bg-[#f5f5f5] border-b border-[#252525]/10 flex flex-wrap sm:flex-nowrap gap-1.5 max-w-full">
                {(spec.category === 'Competition'
                  ? [
                      { id: 'rules', label: 'Rulebook PDF & Format' },
                      { id: 'about', label: 'Key Highlights' },
                      { id: 'schedule', label: 'Dates & Venue' },
                    ]
                  : [
                      { id: 'about', label: 'Overview' },
                      { id: 'schedule', label: 'Dates & Venue' },
                    ]
                ).map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setActiveTab(t.id as DetailTab)}
                    className={`px-3 sm:px-4 py-2 sm:py-2.5 rounded-t-xl text-[11px] sm:text-xs font-extrabold whitespace-nowrap transition-colors ${
                      activeTab === t.id
                        ? 'bg-[#ffffff] text-[#cc332e] border-t-2 border-x border-[#252525]/15'
                        : 'text-[#252525]/65 hover:text-[#252525]'
                    }`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>

              {/* Tab Content */}
              <div className="p-4 sm:p-8 space-y-6">
                {spec.comingSoon && (
                  <div className="rounded-2xl bg-[#252525] text-[#ffffff] p-5 flex items-start gap-3 border-l-4 border-[#cc332e]">
                    <Clock className="w-5 h-5 text-[#cc332e] shrink-0 mt-0.5" />
                    <div>
                      <div className="text-sm font-black">Will update soon</div>
                      <p className="text-xs text-white/80 mt-1">
                        Speaker schedule and registration for {EVENT_DATES} will be announced soon.
                      </p>
                    </div>
                  </div>
                )}

                {activeTab === 'rules' && spec.category === 'Competition' && (
                  <div className="space-y-6 animate-page-enter">
                    {/* Separate Downloadable PDF Rulebook Card */}
                    {spec.rulebookPdfUrl && (
                      <div className="rounded-2xl bg-[#252525] text-[#ffffff] p-4 sm:p-6 border-2 border-[#cc332e]/70 shadow-lg flex flex-col sm:flex-row sm:items-center justify-between gap-4 sm:gap-5 min-w-0">
                        <div className="flex items-start gap-3 sm:gap-4 min-w-0">
                          <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-2xl bg-[#cc332e] text-[#ffffff] flex items-center justify-center shrink-0">
                            <FileText className="w-5 h-5 sm:w-6 sm:h-6" />
                          </div>
                          <div className="min-w-0">
                            <div className="text-[11px] font-extrabold uppercase tracking-widest text-[#cc332e]">
                              Official Rulebook (PDF)
                            </div>
                            <h2 className="text-base sm:text-xl font-black text-[#ffffff] mt-0.5 break-words">
                              {spec.title} Rulebook
                            </h2>
                            <p className="text-xs text-white/75 mt-1">
                              Download the complete official PDF rulebook to study all rules, scoring, eligibility, and reporting requirements.
                            </p>
                          </div>
                        </div>

                        <div className="flex flex-wrap sm:flex-col gap-2 shrink-0">
                          <a
                            href={spec.rulebookPdfUrl}
                            download
                            className="btn-shine inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#cc332e] hover:bg-[#b52b27] text-[#ffffff] text-xs font-extrabold transition-colors"
                          >
                            <Download className="w-4 h-4" />
                            <span>Download PDF</span>
                          </a>
                          <a
                            href={spec.rulebookPdfUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center justify-center gap-1.5 px-5 py-2 rounded-xl border border-white/25 hover:border-[#cc332e] text-[#ffffff] text-xs font-bold transition-colors"
                          >
                            <span>View Online</span>
                            <ExternalLink className="w-3.5 h-3.5" />
                          </a>
                        </div>
                      </div>
                    )}

                    {/* Clean Format Snapshot per Competition */}
                    {spec.id === 'triquest' && (
                      <div className="space-y-4">
                        <div className="rounded-2xl bg-[#f4f5f7] border border-[#252525]/10 p-4 space-y-2">
                          <div className="text-xs font-extrabold uppercase tracking-wider text-[#cc332e]">
                            50-Entry Limit &amp; Stage Sequence
                          </div>
                          <div className="flex flex-wrap items-center gap-2 pt-1">
                            {RULEBOOK_TRIQUEST.map((st, idx) => (
                              <React.Fragment key={st.stage}>
                                <span className="px-3 py-1.5 rounded-xl bg-[#252525] text-[#ffffff] text-xs font-bold">
                                  {st.title.split('—')[0].trim()}
                                </span>
                                {idx < RULEBOOK_TRIQUEST.length - 1 && (
                                  <ArrowRight className="w-3.5 h-3.5 text-[#cc332e]" />
                                )}
                              </React.Fragment>
                            ))}
                          </div>
                          <ul className="space-y-1.5 pt-2">
                            {TRIQUEST_ENTRY_RULES.map((pt) => (
                              <li
                                key={pt}
                                className="flex items-start gap-2 text-xs sm:text-sm text-[#252525]/85"
                              >
                                <CheckCircle2 className="w-4 h-4 text-[#cc332e] shrink-0 mt-0.5" />
                                <span>{pt}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    )}

                    {spec.id === 'warfare-drill' && (
                      <div className="rounded-2xl bg-[#f4f5f7] border border-[#252525]/10 p-4 sm:p-5 space-y-2">
                        <div className="text-xs font-extrabold uppercase tracking-wider text-[#cc332e]">
                          Quick Format Snapshot
                        </div>
                        <div className="grid sm:grid-cols-2 gap-3 text-sm font-bold text-[#252525]">
                          <div className="p-3 rounded-xl bg-[#ffffff] border border-[#252525]/10">
                            Entry Cap: Maximum 25 Teams Only
                          </div>
                          <div className="p-3 rounded-xl bg-[#ffffff] border border-[#252525]/10">
                            Team Strength: 9 + 1 or 12 + 1 (includes 1 Squad Commander)
                          </div>
                        </div>
                      </div>
                    )}

                    {spec.id === 'warfare-ot' && (
                      <div className="space-y-4">
                        <div className="grid sm:grid-cols-3 gap-3 text-sm font-bold text-[#252525]">
                          <div className="p-3.5 rounded-xl bg-[#f4f5f7] border border-[#252525]/10">
                            Entry Cap: <span className="text-[#cc332e]">Max 60 Cadets</span>
                          </div>
                          <div className="p-3.5 rounded-xl bg-[#f4f5f7] border border-[#252525]/10">
                            Men Category: <span className="text-[#cc332e]">10 Obstacles</span>
                          </div>
                          <div className="p-3.5 rounded-xl bg-[#f4f5f7] border border-[#252525]/10">
                            Women Category: <span className="text-[#cc332e]">6 Obstacles</span>
                          </div>
                        </div>
                        <div className="grid sm:grid-cols-2 gap-2">
                          {WARFARE_OBSTACLES.map((obs, idx) => (
                            <div
                              key={obs}
                              className="px-3.5 py-2 rounded-xl bg-[#252525] text-[#ffffff] text-xs font-bold"
                            >
                              {idx + 1}. {obs}
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {spec.id === 'warfare-fitness' && (
                      <div className="overflow-hidden rounded-2xl border border-[#252525]/15">
                        <table className="w-full text-left text-sm">
                          <thead className="bg-[#252525] text-[#ffffff] text-xs uppercase">
                            <tr>
                              <th className="py-3 px-4">Challenge</th>
                              <th className="py-3 px-4">Male Standard</th>
                              <th className="py-3 px-4">Female Standard</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-[#252525]/10">
                            {WARFARE_FITNESS_STANDARDS.map((r) => (
                              <tr key={r.challenge}>
                                <td className="py-3 px-4 font-bold">{r.challenge}</td>
                                <td className="py-3 px-4 font-black text-[#cc332e]">{r.male}</td>
                                <td className="py-3 px-4 font-black text-[#cc332e]">{r.female}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    )}
                  </div>
                )}

                {activeTab === 'about' && (
                  <div className="space-y-5 animate-page-enter">
                    <h2 className="text-lg font-black text-[#252525]">Key Highlights</h2>
                    <div className="grid sm:grid-cols-2 gap-3">
                      {spec.highlights.map((hl) => (
                        <div
                          key={hl}
                          className="rounded-2xl bg-[#252525]/[0.03] border border-[#252525]/10 p-4 flex items-start gap-2.5"
                        >
                          <CheckCircle2 className="w-4 h-4 text-[#cc332e] shrink-0 mt-0.5" />
                          <span className="text-sm font-medium text-[#252525]/90">{hl}</span>
                        </div>
                      ))}
                    </div>

                    {/* Cultural Performances Card in Defence Conclave */}
                    {spec.id === 'sessions' && (
                      <div className="rounded-2xl overflow-hidden border border-[#252525]/15 bg-[#1b1b1b] text-[#ffffff] shadow-lg grid sm:grid-cols-12 items-center mt-2">
                        <div className="sm:col-span-5 h-52 sm:h-full bg-black">
                          <img
                            src="/assets/conclave-culturals.jpg"
                            alt="Defence Conclave Cultural Performances"
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="sm:col-span-7 p-5 sm:p-6 space-y-2.5">
                          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#cc332e] text-[#ffffff] text-[10px] font-extrabold uppercase tracking-wider">
                            <Music className="w-3.5 h-3.5" />
                            <span>Culturals · All 3 Expo Days · Subject to Availability</span>
                          </span>
                          <h3 className="text-xl font-black text-[#ffffff]">
                            Cultural Performances (Subject to Availability)
                          </h3>
                          <p className="text-xs sm:text-sm text-white/80 leading-relaxed">
                            Live cultural showcases across all 3 days of Defence Career Expo 2027 (Feb 9, 10 &amp; 11), subject to availability.
                          </p>
                          <div className="inline-block px-3 py-1.5 rounded-xl bg-white/10 border border-white/20 text-xs font-bold text-[#ffffff]">
                            Performer Reveal Coming Soon — Performing Regiment / Military Unit Will Be Announced Soon
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {activeTab === 'schedule' && (
                  <div className="space-y-4 animate-page-enter">
                    <h2 className="text-lg font-black">Event Dates &amp; Audience</h2>
                    {spec.id === 'sessions' ? (
                      <div className="grid sm:grid-cols-2 gap-4">
                        <div className="rounded-2xl border border-[#252525]/15 p-4 space-y-1">
                          <div className="text-xs font-extrabold uppercase text-[#cc332e]">
                            Feb 9 &amp; 10, 2027
                          </div>
                          <div className="text-sm font-bold">
                            For Working Professionals (₹500), Civilians (₹250), and NCC SD &amp; SW Cadets (Free)
                          </div>
                        </div>
                        <div className="rounded-2xl border border-[#252525]/15 p-4 space-y-1">
                          <div className="text-xs font-extrabold uppercase text-[#cc332e]">
                            Feb 11, 2027
                          </div>
                          <div className="text-sm font-bold">
                            For School JD &amp; JW Cadets and School Students — Defence Conclave &amp; Culturals (Subject to availability; No registration fee for school students)
                          </div>
                        </div>
                      </div>
                    ) : (
                      <div className="rounded-2xl border border-[#252525]/15 p-4 space-y-1">
                        <div className="text-xs font-extrabold uppercase text-[#cc332e]">
                          Feb 9 &amp; 10, 2027
                        </div>
                        <div className="text-sm font-bold">
                          {spec.id === 'triquest'
                            ? 'Open to NCC SD & SW Cadets and Defence Aspirants.'
                            : 'Open to NCC SD & SW Cadets.'}
                        </div>
                      </div>
                    )}
                    <div className="rounded-2xl bg-[#252525] text-[#ffffff] p-4 flex items-center gap-3 text-sm font-bold">
                      <Calendar className="w-4 h-4 text-[#cc332e] shrink-0" />
                      <span>Venue: Ramanandha Adigalar Auditorium, Kumaraguru Institutions</span>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Right 4 cols: Poster, Fee, Register & Rulebook Download */}
          <aside className="lg:col-span-4 min-w-0 w-full space-y-5 lg:sticky lg:top-24">
            <div className="rounded-3xl bg-[#222222] border border-white/15 overflow-hidden shadow-2xl">
              <div className="relative h-52 bg-black">
                <img
                  src={spec.image}
                  alt={spec.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#222222] via-transparent to-transparent" />
                <span className="absolute bottom-3 left-4 px-3 py-1 rounded-full bg-[#cc332e] text-[#ffffff] text-xs font-extrabold">
                  Fee: {spec.feeSummary}
                </span>
              </div>

              <div className="p-6 space-y-3">
                {spec.feeBreakdown.map((fb) => (
                  <div
                    key={fb.label}
                    className="rounded-2xl bg-white/5 border border-white/10 p-3.5 space-y-1"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold text-white/80">{fb.label}</span>
                      <span className="text-sm font-black text-[#cc332e]">{fb.fee}</span>
                    </div>
                    <p className="text-[11px] text-white/65 leading-relaxed">{fb.note}</p>
                  </div>
                ))}

                <div className="rounded-xl bg-[#cc332e]/15 border border-[#cc332e]/40 p-3 flex items-start gap-2 text-[11px] text-white/90">
                  <ShieldCheck className="w-4 h-4 text-[#cc332e] shrink-0 mt-0.5" />
                  <span>NCC Cadets must provide their Regiment Number.</span>
                </div>

                <div className="pt-2 space-y-2.5">
                  {spec.comingSoon ? (
                    <div className="w-full text-center py-3 rounded-xl bg-white/10 border border-white/20 text-xs font-extrabold uppercase tracking-wider">
                      Will update soon
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => onOpenModal(spec.registerTrack)}
                      className="btn-shine w-full inline-flex items-center justify-center gap-2 py-3.5 rounded-xl bg-[#cc332e] hover:bg-[#b52b27] text-[#ffffff] text-xs font-extrabold uppercase tracking-wider transition-colors shadow-lg"
                    >
                      <span>Register Now</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  )}

                  {spec.rulebookPdfUrl && (
                    <a
                      href={spec.rulebookPdfUrl}
                      download
                      className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-xl border border-white/25 hover:border-[#cc332e] text-[#ffffff] text-xs font-extrabold uppercase tracking-wider transition-colors"
                    >
                      <Download className="w-4 h-4 text-[#cc332e]" />
                      <span>Download Rulebook PDF</span>
                    </a>
                  )}
                </div>
              </div>
            </div>

            {/* Role-Specific Contact Lead Card (Uniform Sizing) */}
            <ContactLeadCard
              title={spec.id === 'sessions' ? 'Conclave Contact' : 'Competition Contacts'}
              leads={
                spec.id === 'sessions'
                  ? [DCE_CONTACTS.conclave]
                  : DCE_CONTACTS.competitions
              }
              compactSidebar
            />

            {/* Quick Switcher */}
            <div className="rounded-3xl bg-[#222222] border border-white/15 p-5 space-y-2.5">
              <div className="text-[11px] font-extrabold uppercase tracking-widest text-white/60">
                Other Events &amp; Competitions
              </div>
              {otherPages.map((other) => (
                <button
                  key={other.id}
                  type="button"
                  onClick={() => onNavigate(other.route)}
                  className="w-full text-left px-3.5 py-2.5 rounded-xl bg-white/5 hover:bg-[#cc332e]/20 border border-white/10 hover:border-[#cc332e] flex items-center justify-between gap-2 transition-colors group"
                >
                  <div>
                    <div className="text-xs font-bold text-[#ffffff]">{other.title}</div>
                    <div className="text-[10px] text-white/60">{other.feeSummary}</div>
                  </div>
                  <ArrowRight className="w-3.5 h-3.5 text-[#cc332e] shrink-0" />
                </button>
              ))}
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
};
