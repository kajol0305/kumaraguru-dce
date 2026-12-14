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
      <section className="relative pt-24 pb-14 bg-gradient-to-b from-[#161616] via-[#252525] to-[#1a0d0d] text-[#ffffff] dce-grid-dark overflow-hidden">
        <div
          className="pointer-events-none absolute -top-24 right-0 w-96 h-96 rounded-full bg-[#cc332e]/25 blur-3xl animate-pulse"
          aria-hidden="true"
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="animate-hero-1 flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => onNavigate('/')}
              className="group inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 hover:bg-[#cc332e] border border-white/20 text-sm font-bold text-[#ffffff] transition-all duration-200 hover:-translate-x-0.5"
            >
              <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-0.5" />
              <span>Back to DCE Overview</span>
            </button>

            <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#cc332e] text-[#ffffff] text-sm font-bold uppercase tracking-wider shadow-md">
              {spec.category === 'Competition' ? (
                <Trophy className="w-4 h-4" />
              ) : (
                <Crosshair className="w-4 h-4" />
              )}
              <span>{spec.comingSoon ? 'Will update soon' : spec.category}</span>
            </span>
          </div>

          <div className="max-w-4xl space-y-4">
            <div className="animate-hero-1 text-sm font-extrabold uppercase tracking-[0.18em] text-[#ff6b66]">
              {isWarfareHub ? `Competition Arena · ${EVENT_DATES}` : spec.subtitle}
            </div>
            <h1 className="animate-hero-2 text-5xl sm:text-7xl lg:text-[5.25rem] font-extrabold uppercase tracking-tight text-[#ffffff] leading-[0.95]">
              {isWarfareHub ? 'Warfare — Drill & OT' : spec.title}
            </h1>
            <p className="animate-hero-3 text-base sm:text-xl text-white/90 leading-relaxed border-l-4 border-[#cc332e] pl-4">
              {isWarfareHub
                ? 'Warfare unites Contingent Drill and Obstacle Training (OT) under one competition field. Choose an event below to view full rules or register.'
                : spec.overviewDesc}
            </p>

            {isWarfareHub ? (
              <div className="animate-hero-4 pt-2 flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={() => onOpenModal('warfare-drill')}
                  className="btn-shine group inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#cc332e] hover:bg-[#b52b27] text-[#ffffff] text-base font-extrabold shadow-lg transition-all"
                >
                  <span>Register Warfare: Drill (₹450)</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </button>
                <button
                  type="button"
                  onClick={() => onOpenModal('warfare-ot')}
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#ffffff] hover:bg-white/90 text-[#252525] text-base font-extrabold border-2 border-[#cc332e] shadow-lg transition-all"
                >
                  <span>Register Warfare: OT (₹200)</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            ) : spec.comingSoon ? (
              <div className="animate-hero-4 pt-2 flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#cc332e] text-[#ffffff] text-base font-extrabold shadow-lg">
                  <Clock className="w-4 h-4" />
                  <span>Will update soon</span>
                </span>
                <span className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white/10 border border-white/20 text-sm font-bold text-[#ffffff]">
                  <Calendar className="w-4 h-4 text-[#ff6b66]" />
                  <span>{EVENT_DATES}</span>
                </span>
              </div>
            ) : (
              <div className="animate-hero-4 pt-2 flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={() => onOpenModal(spec.registerTrack)}
                  className="btn-shine group inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#cc332e] hover:bg-[#b52b27] text-[#ffffff] text-base font-extrabold shadow-lg transition-all"
                >
                  <span>Register for {spec.title}</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </button>
                <span className="px-5 py-3 rounded-full bg-white/10 border border-white/20 text-sm font-bold text-[#ffffff]">
                  Fee: {spec.feeSummary}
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
                  className="reveal-up rounded-tl-[2.5rem] rounded-br-[2.5rem] rounded-tr-xl rounded-bl-xl border-2 border-[#cc332e]/80 bg-[#ffffff] p-7 sm:p-9 shadow-[0_14px_35px_rgba(204,51,46,0.14)] flex flex-col justify-between space-y-6"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-3">
                      <span className="px-4 py-1 rounded-full bg-[#cc332e] text-[#ffffff] text-sm font-extrabold uppercase tracking-wider">
                        Under Warfare
                      </span>
                      <span className="px-4 py-1 rounded-full bg-[#252525] text-[#ffffff] text-sm font-extrabold">
                        {sub.feeSummary}
                      </span>
                    </div>

                    <div>
                      <h2 className="text-3xl sm:text-4xl font-extrabold uppercase text-[#252525]">
                        {sub.title}
                      </h2>
                      <p className="mt-2 text-base sm:text-lg text-[#252525]/85 leading-relaxed">
                        {sub.overviewDesc}
                      </p>
                    </div>

                    <div className="space-y-3 pt-2">
                      {sub.highlights.map((hl) => (
                        <div key={hl} className="flex items-start gap-2.5 text-base text-[#252525]/90 font-medium">
                          <CheckCircle2 className="w-5 h-5 text-[#cc332e] shrink-0 mt-0.5" />
                          <span>{hl}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="pt-5 border-t border-dashed border-[#252525]/20 flex flex-wrap items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => onNavigate(sub.route)}
                      className="text-sm sm:text-base font-extrabold text-[#252525] hover:text-[#cc332e] inline-flex items-center gap-1.5"
                    >
                      <span>View Full Rules &amp; Details</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onOpenModal(sub.registerTrack)}
                      className="btn-shine inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#cc332e] hover:bg-[#b52b27] text-[#ffffff] text-sm font-extrabold"
                    >
                      <span>Register ({sub.feeSummary})</span>
                      <ArrowRight className="w-4 h-4" />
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
                <div className="reveal-up rounded-tl-[2.5rem] rounded-br-[2.5rem] rounded-tr-xl rounded-bl-xl bg-[#252525] text-[#ffffff] p-8 sm:p-10 space-y-4 border-2 border-[#cc332e] shadow-xl">
                  <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#cc332e] text-[#ffffff] text-sm font-bold uppercase tracking-widest">
                    <Clock className="w-4 h-4" />
                    <span>Officer Conclave Status</span>
                  </div>
                  <h2 className="text-3xl sm:text-4xl font-extrabold uppercase text-[#ffffff]">
                    Will update soon
                  </h2>
                  <p className="text-base sm:text-lg text-white/85 leading-relaxed max-w-2xl">
                    The Officer Conclave speaker lineup, event timings for{' '}
                    <strong className="text-[#ffffff]">{EVENT_DATES}</strong>, and conclave registration will be updated soon. Meanwhile, competition registrations for Warfare (Drill &amp; OT) and TriQuest are active.
                  </p>
                  <div className="pt-2 flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={() => onNavigate('/competitions/warfare-drill')}
                      className="btn-shine px-6 py-3 rounded-full bg-[#cc332e] hover:bg-[#b52b27] text-[#ffffff] text-sm font-extrabold transition-colors"
                    >
                      Warfare Drill (₹450)
                    </button>
                    <button
                      type="button"
                      onClick={() => onNavigate('/competitions/warfare-ot')}
                      className="px-6 py-3 rounded-full bg-white/10 hover:bg-white/20 text-[#ffffff] text-sm font-extrabold transition-colors"
                    >
                      Warfare OT (₹200)
                    </button>
                    <button
                      type="button"
                      onClick={() => onNavigate('/competitions/triquest')}
                      className="px-6 py-3 rounded-full bg-white/10 hover:bg-white/20 text-[#ffffff] text-sm font-extrabold transition-colors"
                    >
                      TriQuest (₹500)
                    </button>
                  </div>
                </div>
              )}

              <div className="reveal-up rounded-tl-[2.5rem] rounded-br-[2.5rem] rounded-tr-xl rounded-bl-xl border-2 border-[#252525]/15 p-7 sm:p-8 bg-[#ffffff] space-y-5 shadow-md">
                <div className="text-sm font-extrabold uppercase tracking-widest text-[#cc332e]">
                  Overview
                </div>
                <h2 className="text-2xl sm:text-3xl font-extrabold uppercase text-[#252525]">
                  Key Highlights
                </h2>
                <div className="grid sm:grid-cols-2 gap-4">
                  {spec.highlights.map((hl) => (
                    <div
                      key={hl}
                      className="rounded-r-2xl rounded-l-lg bg-[#252525]/[0.03] border border-[#252525]/15 border-l-4 border-l-[#cc332e] p-4 flex items-start gap-3 transition-all hover:translate-x-0.5"
                    >
                      <CheckCircle2 className="w-5 h-5 text-[#cc332e] shrink-0 mt-0.5" />
                      <span className="text-base font-medium text-[#252525]/90">{hl}</span>
                    </div>
                  ))}
                </div>
              </div>

              {spec.details.map((block) => (
                <div
                  key={block.heading}
                  className="reveal-up rounded-tr-[2.5rem] rounded-bl-[2.5rem] rounded-tl-xl rounded-br-xl border-2 border-[#252525]/15 p-7 sm:p-8 bg-[#ffffff] space-y-4 shadow-md"
                >
                  <div className="text-sm font-extrabold uppercase tracking-widest text-[#cc332e]">
                    Guidelines &amp; Structure
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-extrabold uppercase text-[#252525]">
                    {block.heading}
                  </h2>
                  <ul className="space-y-3.5">
                    {block.points.map((pt) => (
                      <li key={pt} className="flex items-start gap-3 text-base sm:text-lg text-[#252525]/85 font-medium">
                        <span className="w-2.5 h-2.5 rounded-full bg-[#cc332e] shrink-0 mt-2.5" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {/* Right 4 cols */}
            <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-24">
              <div className="reveal-up rounded-tl-[2.25rem] rounded-br-[2.25rem] rounded-tr-xl rounded-bl-xl bg-[#252525] text-[#ffffff] p-6 sm:p-7 space-y-5 border-2 border-[#cc332e] shadow-xl">
                <div>
                  <div className="text-xs sm:text-sm font-extrabold uppercase tracking-widest text-[#ff6b66]">
                    Fees &amp; Eligibility
                  </div>
                  <h3 className="text-2xl font-extrabold mt-1">Registration Details</h3>
                </div>

                <div className="space-y-3">
                  {spec.feeBreakdown.map((fb) => (
                    <div
                      key={fb.label}
                      className="rounded-r-2xl rounded-l-lg bg-white/5 border border-white/15 border-l-4 border-l-[#cc332e] p-4 space-y-1.5"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-sm font-bold text-white/90">{fb.label}</span>
                        <span className="font-display text-2xl font-extrabold tracking-wide text-[#ff5752]">
                          {fb.fee}
                        </span>
                      </div>
                      <p className="text-sm text-white/75 leading-relaxed">{fb.note}</p>
                    </div>
                  ))}
                </div>

                <div className="rounded-2xl bg-[#cc332e]/20 border border-[#cc332e]/50 p-4 flex items-start gap-2.5 text-sm text-white/95">
                  <ShieldCheck className="w-5 h-5 text-[#ff6b66] shrink-0 mt-0.5" />
                  <span>
                    NCC Cadets must provide their <strong>Regiment Number</strong> in the registration form.
                  </span>
                </div>

                {spec.category === 'Competition' && (
                  <div className="rounded-2xl bg-white/5 border border-white/15 p-4 flex items-start gap-2.5 text-sm text-white/90">
                    <CreditCard className="w-5 h-5 text-[#ff6b66] shrink-0 mt-0.5" />
                    {paymentUrl ? (
                      <a
                        href={paymentUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 font-bold text-[#ffffff] underline decoration-[#cc332e]"
                      >
                        <span>Proceed to Payment Link</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    ) : (
                      <span>
                        <strong>Payment Link:</strong> Will be updated shortly once the official payment link is received.
                      </span>
                    )}
                  </div>
                )}

                {spec.comingSoon ? (
                  <div className="w-full text-center px-6 py-3.5 rounded-full bg-white/10 border border-white/20 text-[#ffffff] text-sm font-bold uppercase tracking-wider">
                    Will update soon
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => onOpenModal(spec.registerTrack)}
                    className="btn-shine group w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#cc332e] hover:bg-[#b52b27] text-[#ffffff] text-base font-extrabold shadow-lg transition-all duration-200"
                  >
                    <span>Register Now</span>
                    <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
                  </button>
                )}
              </div>

              {/* Other Events & Competitions */}
              <div className="reveal-up rounded-tr-[2rem] rounded-bl-[2rem] rounded-tl-xl rounded-br-xl border-2 border-[#252525]/15 p-6 bg-[#ffffff] space-y-3 shadow-md">
                <div className="text-xs sm:text-sm font-extrabold uppercase tracking-widest text-[#252525]/65">
                  Other Events
                </div>
                <div className="space-y-2.5">
                  {otherPages.map((other) => (
                    <button
                      key={other.id}
                      type="button"
                      onClick={() => onNavigate(other.route)}
                      className="w-full text-left px-4 py-3.5 rounded-r-2xl rounded-l-lg border border-[#252525]/15 border-l-4 border-l-[#cc332e] hover:bg-[#252525]/[0.03] flex items-center justify-between gap-2 transition-all duration-200 group"
                    >
                      <div>
                        <div className="text-sm sm:text-base font-bold text-[#252525] group-hover:text-[#cc332e]">
                          {other.title}
                        </div>
                        <div className="text-xs sm:text-sm text-[#252525]/65">{other.feeSummary}</div>
                      </div>
                      <ArrowRight className="w-4 h-4 text-[#cc332e] shrink-0 transition-transform group-hover:translate-x-0.5" />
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
