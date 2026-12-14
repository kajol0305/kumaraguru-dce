import React, { useEffect } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  CheckCircle2,
  Clock,
  CreditCard,
  Crosshair,
  ExternalLink,
  ShieldCheck,
  Trophy,
} from 'lucide-react';
import {
  DceRoute,
  EVENT_DATES,
  EVENT_PAGES,
  EventPageSpec,
  PAYMENT_LINKS,
} from '../data/dceData';
import { RegistrationTrack } from '../types/registration';

interface EventDetailPageProps {
  spec: EventPageSpec;
  isWarfareHub?: boolean;
  onNavigate: (route: DceRoute) => void;
  onOpenModal: (track?: RegistrationTrack) => void;
}

export const EventDetailPage: React.FC<EventDetailPageProps> = ({
  spec,
  isWarfareHub = false,
  onNavigate,
  onOpenModal,
}) => {
  const drillSpec = EVENT_PAGES.find((p) => p.route === '/competitions/warfare-drill')!;
  const otSpec = EVENT_PAGES.find((p) => p.route === '/competitions/warfare-ot')!;
  const otherPages = EVENT_PAGES.filter((p) =>
    isWarfareHub
      ? p.route !== '/competitions/warfare-drill' && p.route !== '/competitions/warfare-ot'
      : p.route !== spec.route
  );
  const paymentUrl = PAYMENT_LINKS[spec.registerTrack];

  useEffect(() => {
    const els = document.querySelectorAll('.reveal-up');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [spec.route]);

  return (
    <div key={spec.route} className="animate-page-enter bg-[#ffffff] text-[#252525] min-h-screen">
      {/* Header Banner */}
      <section className="relative pt-24 pb-14 bg-[#252525] text-[#ffffff] dce-grid-dark overflow-hidden">
        <div
          className="pointer-events-none absolute -top-24 right-0 w-96 h-96 rounded-full bg-[#cc332e]/25 blur-3xl animate-pulse"
          aria-hidden="true"
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="animate-hero-1 flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => onNavigate('/')}
              className="group inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 hover:bg-[#cc332e] border border-white/20 text-xs font-bold text-[#ffffff] transition-all duration-200 hover:-translate-x-0.5"
            >
              <ArrowLeft className="w-3.5 h-3.5 transition-transform group-hover:-translate-x-0.5" />
              <span>Back to DCE Overview</span>
            </button>

            <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#cc332e] text-[#ffffff] font-mono text-xs font-extrabold uppercase tracking-wider shadow-[3px_3px_0px_#ffffff]">
              {spec.category === 'Competition' ? (
                <Trophy className="w-3.5 h-3.5" />
              ) : (
                <Crosshair className="w-3.5 h-3.5" />
              )}
              <span>
                {spec.comingSoon
                  ? 'STATUS · WILL UPDATE SOON'
                  : `DOSSIER · ${spec.category.toUpperCase()}`}
              </span>
            </span>
          </div>

          <div className="max-w-4xl space-y-4">
            <div className="animate-hero-1 font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#cc332e]">
              {isWarfareHub ? `Competition Arena · ${EVENT_DATES}` : spec.subtitle}
            </div>
            <h1 className="animate-hero-2 text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight text-[#ffffff] leading-[1.02]">
              {isWarfareHub ? 'Warfare — Drill & OT' : spec.title}
            </h1>
            <p className="animate-hero-3 text-base sm:text-lg text-white/80 leading-relaxed border-l-4 border-[#cc332e] pl-4">
              {isWarfareHub
                ? 'Warfare unites Contingent Drill and Obstacle Training (OT) under one competition field. Choose your event below to view full rules or register.'
                : spec.overviewDesc}
            </p>

            {isWarfareHub ? (
              <div className="animate-hero-4 pt-2 flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={() => onOpenModal('warfare-drill')}
                  className="btn-shine group inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#cc332e] hover:bg-[#b52b27] text-[#ffffff] text-sm font-extrabold shadow-[5px_5px_0px_#ffffff] hover:shadow-[2px_2px_0px_#ffffff] hover:translate-x-[3px] hover:translate-y-[3px] transition-all duration-200"
                >
                  <span>Register Warfare: Drill (₹450)</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </button>
                <button
                  type="button"
                  onClick={() => onOpenModal('warfare-ot')}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#ffffff] hover:bg-white/90 text-[#252525] text-sm font-extrabold border-2 border-[#ffffff] shadow-[5px_5px_0px_#cc332e] hover:shadow-[2px_2px_0px_#cc332e] hover:translate-x-[3px] hover:translate-y-[3px] transition-all duration-200"
                >
                  <span>Register Warfare: OT (₹200)</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            ) : spec.comingSoon ? (
              <div className="animate-hero-4 pt-2 flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#cc332e] text-[#ffffff] text-sm font-extrabold shadow-[4px_4px_0px_#ffffff]">
                  <Clock className="w-4 h-4 animate-spin" style={{ animationDuration: '6s' }} />
                  <span>Will update soon</span>
                </span>
                <span className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white/10 border border-white/15 font-mono text-xs font-bold text-[#ffffff]">
                  <Calendar className="w-3.5 h-3.5 text-[#cc332e]" />
                  <span>{EVENT_DATES}</span>
                </span>
              </div>
            ) : (
              <div className="animate-hero-4 pt-2 flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={() => onOpenModal(spec.registerTrack)}
                  className="btn-shine group inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#cc332e] hover:bg-[#b52b27] text-[#ffffff] text-sm font-extrabold shadow-[5px_5px_0px_#ffffff] hover:shadow-[2px_2px_0px_#ffffff] hover:translate-x-[3px] hover:translate-y-[3px] transition-all duration-200"
                >
                  <span>Register for {spec.title}</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </button>
                <span className="px-4 py-2.5 rounded-full bg-white/10 border border-white/20 font-mono text-xs font-bold text-[#ffffff]">
                  FEE: {spec.feeSummary}
                </span>
              </div>
            )}
          </div>
        </div>
      </section>

      <div className="h-3 w-full dce-hazard-stripe" aria-hidden="true" />

      {/* Main Content */}
      <section className="py-14 lg:py-20 bg-[#ffffff] dce-grid-light">
        {isWarfareHub ? (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
            <div className="grid lg:grid-cols-2 gap-8">
              {[drillSpec, otSpec].map((sub) => (
                <div
                  key={sub.id}
                  className="reveal-up rounded-3xl border-2 border-[#252525] bg-[#ffffff] p-7 sm:p-8 shadow-[8px_8px_0px_#cc332e] flex flex-col justify-between space-y-6"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-3">
                      <span className="px-3 py-1 rounded-full bg-[#cc332e] text-[#ffffff] font-mono text-xs font-extrabold uppercase tracking-wider">
                        Under Warfare
                      </span>
                      <span className="px-3.5 py-1 rounded-full bg-[#252525] text-[#ffffff] font-mono text-xs font-black">
                        {sub.feeSummary}
                      </span>
                    </div>

                    <div>
                      <h2 className="text-2xl sm:text-3xl font-black text-[#252525]">{sub.title}</h2>
                      <p className="mt-2 text-sm text-[#252525]/80 leading-relaxed">{sub.overviewDesc}</p>
                    </div>

                    <div className="space-y-2.5 pt-2">
                      {sub.highlights.map((hl) => (
                        <div key={hl} className="flex items-start gap-2.5 text-sm text-[#252525]/90">
                          <CheckCircle2 className="w-4 h-4 text-[#cc332e] shrink-0 mt-0.5" />
                          <span>{hl}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="pt-4 border-t border-[#252525]/15 flex flex-wrap items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => onNavigate(sub.route)}
                      className="text-xs font-extrabold text-[#252525] hover:text-[#cc332e] inline-flex items-center gap-1.5"
                    >
                      <span>View Full Rules &amp; Details</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onOpenModal(sub.registerTrack)}
                      className="btn-shine inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#cc332e] hover:bg-[#b52b27] text-[#ffffff] text-xs font-extrabold"
                    >
                      <span>Register ({sub.feeSummary})</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-10 items-start">
            {/* Left 8 cols */}
            <div className="lg:col-span-8 space-y-8">
              {spec.comingSoon && (
                <div className="reveal-up rounded-3xl bg-[#252525] text-[#ffffff] p-8 sm:p-10 space-y-4 border-2 border-[#252525] shadow-[8px_8px_0px_#cc332e]">
                  <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#cc332e] text-[#ffffff] font-mono text-xs font-extrabold uppercase tracking-widest">
                    <Clock className="w-3.5 h-3.5" />
                    <span>Officer Conclave Status</span>
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-black text-[#ffffff]">
                    Will update soon
                  </h2>
                  <p className="text-sm sm:text-base text-white/80 leading-relaxed max-w-2xl">
                    The Officer Conclave speaker lineup, event timings for{' '}
                    <strong className="text-[#ffffff]">{EVENT_DATES}</strong>, and conclave registration will be updated soon. Meanwhile, competition registrations for Warfare (Drill &amp; OT) and TriQuest are active.
                  </p>
                  <div className="pt-2 flex flex-wrap gap-2.5">
                    <button
                      type="button"
                      onClick={() => onNavigate('/competitions/warfare-drill')}
                      className="btn-shine px-5 py-2.5 rounded-full bg-[#cc332e] hover:bg-[#b52b27] text-[#ffffff] text-xs font-extrabold transition-colors"
                    >
                      Warfare Drill (₹450)
                    </button>
                    <button
                      type="button"
                      onClick={() => onNavigate('/competitions/warfare-ot')}
                      className="px-5 py-2.5 rounded-full bg-white/10 hover:bg-white/20 text-[#ffffff] text-xs font-extrabold transition-colors"
                    >
                      Warfare OT (₹200)
                    </button>
                    <button
                      type="button"
                      onClick={() => onNavigate('/competitions/triquest')}
                      className="px-5 py-2.5 rounded-full bg-white/10 hover:bg-white/20 text-[#ffffff] text-xs font-extrabold transition-colors"
                    >
                      TriQuest (₹500)
                    </button>
                  </div>
                </div>
              )}

              <div className="reveal-up rounded-3xl border-2 border-[#252525] p-6 sm:p-8 bg-[#ffffff] space-y-4 shadow-[6px_6px_0px_#252525]">
                <div className="font-mono text-[11px] font-extrabold uppercase tracking-widest text-[#cc332e]">
                  01 · BRIEFING HIGHLIGHTS
                </div>
                <h2 className="text-xl font-black text-[#252525]">Key Highlights</h2>
                <div className="grid sm:grid-cols-2 gap-3">
                  {spec.highlights.map((hl) => (
                    <div
                      key={hl}
                      className="rounded-2xl bg-[#252525]/[0.03] border border-[#252525]/15 hover:border-[#cc332e] p-4 flex items-start gap-2.5 transition-all hover:-translate-y-0.5"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#cc332e] shrink-0 mt-0.5" />
                      <span className="text-sm font-medium text-[#252525]/90">{hl}</span>
                    </div>
                  ))}
                </div>
              </div>

              {spec.details.map((block, idx) => (
                <div
                  key={block.heading}
                  className="reveal-up rounded-3xl border-2 border-[#252525] p-6 sm:p-8 bg-[#ffffff] space-y-4 shadow-[6px_6px_0px_#252525]"
                >
                  <div className="font-mono text-[11px] font-extrabold uppercase tracking-widest text-[#cc332e]">
                    0{idx + 2} · MISSION PROTOCOL
                  </div>
                  <h2 className="text-xl font-black text-[#252525]">{block.heading}</h2>
                  <ul className="space-y-3">
                    {block.points.map((pt) => (
                      <li key={pt} className="flex items-start gap-3 text-sm sm:text-base text-[#252525]/85">
                        <span className="w-2.5 h-2.5 rounded-full bg-[#cc332e] shrink-0 mt-2" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {/* Right 4 cols */}
            <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-24">
              <div className="reveal-up rounded-3xl bg-[#252525] text-[#ffffff] p-6 sm:p-7 space-y-5 border-2 border-[#252525] shadow-[8px_8px_0px_#cc332e]">
                <div>
                  <div className="font-mono text-[11px] font-extrabold uppercase tracking-widest text-[#cc332e]">
                    COMMAND DESK · FEES
                  </div>
                  <h3 className="text-xl font-black mt-1">Registration &amp; Eligibility</h3>
                </div>

                <div className="space-y-3">
                  {spec.feeBreakdown.map((fb) => (
                    <div
                      key={fb.label}
                      className="rounded-2xl bg-white/5 border border-white/15 p-4 space-y-1"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-bold text-white/80">{fb.label}</span>
                        <span className="font-mono text-base font-black text-[#cc332e]">{fb.fee}</span>
                      </div>
                      <p className="text-xs text-white/65 leading-relaxed">{fb.note}</p>
                    </div>
                  ))}
                </div>

                <div className="rounded-2xl bg-[#cc332e]/15 border border-[#cc332e]/40 p-3.5 flex items-start gap-2.5 text-xs text-white/90">
                  <ShieldCheck className="w-4 h-4 text-[#cc332e] shrink-0 mt-0.5" />
                  <span>
                    NCC Cadets must provide their <strong>Regiment Number</strong> in the registration form.
                  </span>
                </div>

                {spec.category === 'Competition' && (
                  <div className="rounded-2xl bg-white/5 border border-white/15 p-3.5 flex items-start gap-2.5 text-xs text-white/85">
                    <CreditCard className="w-4 h-4 text-[#cc332e] shrink-0 mt-0.5" />
                    {paymentUrl ? (
                      <a
                        href={paymentUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 font-bold text-[#ffffff] underline decoration-[#cc332e]"
                      >
                        <span>Proceed to Payment Link</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    ) : (
                      <span>
                        <strong>Payment Link:</strong> Will be updated shortly once the official payment link is received.
                      </span>
                    )}
                  </div>
                )}

                {spec.comingSoon ? (
                  <div className="w-full text-center px-6 py-3.5 rounded-full bg-white/10 border border-white/20 text-[#ffffff] font-mono text-xs font-extrabold uppercase tracking-wider">
                    Will update soon
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => onOpenModal(spec.registerTrack)}
                    className="btn-shine group w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#cc332e] hover:bg-[#b52b27] text-[#ffffff] text-sm font-extrabold shadow-[4px_4px_0px_#ffffff] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_#ffffff] transition-all duration-200"
                  >
                    <span>Register Now</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </button>
                )}
              </div>

              {/* Other Events & Competitions */}
              <div className="reveal-up rounded-3xl border-2 border-[#252525] p-6 bg-[#ffffff] space-y-3 shadow-[6px_6px_0px_#252525]">
                <div className="font-mono text-xs font-extrabold uppercase tracking-widest text-[#252525]/60">
                  OTHER EVENTS
                </div>
                <div className="space-y-2">
                  {otherPages.map((other) => (
                    <button
                      key={other.id}
                      type="button"
                      onClick={() => onNavigate(other.route)}
                      className="w-full text-left px-4 py-3 rounded-2xl border border-[#252525]/15 hover:border-[#cc332e] hover:translate-x-1 flex items-center justify-between gap-2 transition-all duration-200 group"
                    >
                      <div>
                        <div className="text-xs font-bold text-[#252525] group-hover:text-[#cc332e]">
                          {other.title}
                        </div>
                        <div className="font-mono text-[11px] text-[#252525]/60">{other.feeSummary}</div>
                      </div>
                      <ArrowRight className="w-3.5 h-3.5 text-[#cc332e] shrink-0 transition-transform group-hover:translate-x-0.5" />
                    </button>
                  ))}
                </div>
              </div>
            </aside>
          </div>
        )}
      </section>
    </div>
  );
};
