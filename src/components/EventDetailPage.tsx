import React, { useEffect } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  CheckCircle2,
  Clock,
  CreditCard,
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
    <div key={spec.route} className="animate-page-enter bg-white text-slate-900 min-h-screen">
      {/* Header Banner */}
      <section className="relative pt-24 pb-14 bg-gradient-to-br from-[#0f172a] via-[#17365d] to-[#1e293b] text-white overflow-hidden">
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="animate-hero-1 flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => onNavigate('/')}
              className="group inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-white/10 hover:bg-white/15 border border-white/15 text-xs font-medium text-white transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5 transition-transform group-hover:-translate-x-0.5" />
              <span>Back to DCE Overview</span>
            </button>

            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-white/10 border border-white/15 text-white text-xs font-semibold">
              {spec.category === 'Competition' ? (
                <Trophy className="w-3.5 h-3.5 text-sky-300" />
              ) : (
                <Calendar className="w-3.5 h-3.5 text-sky-300" />
              )}
              <span>
                {spec.comingSoon ? 'Will update soon' : spec.category}
              </span>
            </span>
          </div>

          <div className="max-w-4xl space-y-4">
            <div className="animate-hero-1 text-xs font-semibold uppercase tracking-wider text-sky-300">
              {isWarfareHub ? `Competition Arena · ${EVENT_DATES}` : spec.subtitle}
            </div>
            <h1 className="animate-hero-2 text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-[1.1]">
              {isWarfareHub ? 'Warfare — Drill & OT' : spec.title}
            </h1>
            <p className="animate-hero-3 text-base sm:text-lg text-slate-200 leading-relaxed border-l-2 border-sky-400 pl-4">
              {isWarfareHub
                ? 'Warfare unites Contingent Drill and Obstacle Training (OT) under one competition field. Choose an event below to view full rules or register.'
                : spec.overviewDesc}
            </p>

            {isWarfareHub ? (
              <div className="animate-hero-4 pt-2 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onOpenModal('warfare-drill')}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#cc332e] hover:bg-[#b52b27] text-white text-sm font-semibold shadow-sm transition-colors"
                >
                  <span>Register Warfare: Drill (₹450)</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onOpenModal('warfare-ot')}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-white hover:bg-slate-100 text-slate-900 text-sm font-semibold shadow-sm transition-colors"
                >
                  <span>Register Warfare: OT (₹200)</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            ) : spec.comingSoon ? (
              <div className="animate-hero-4 pt-2 flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#cc332e] text-white text-sm font-semibold">
                  <Clock className="w-4 h-4" />
                  <span>Will update soon</span>
                </span>
                <span className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-white/10 border border-white/15 text-xs font-medium text-white">
                  <Calendar className="w-3.5 h-3.5 text-sky-300" />
                  <span>{EVENT_DATES}</span>
                </span>
              </div>
            ) : (
              <div className="animate-hero-4 pt-2 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onOpenModal(spec.registerTrack)}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#cc332e] hover:bg-[#b52b27] text-white text-sm font-semibold shadow-sm transition-colors"
                >
                  <span>Register for {spec.title}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <span className="px-4 py-2.5 rounded-lg bg-white/10 border border-white/15 text-xs font-semibold text-white">
                  Fee: {spec.feeSummary}
                </span>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-14 lg:py-20 bg-slate-50">
        {isWarfareHub ? (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
            <div className="grid lg:grid-cols-2 gap-8">
              {[drillSpec, otSpec].map((sub) => (
                <div
                  key={sub.id}
                  className="reveal-up rounded-2xl border border-slate-200 bg-white p-7 sm:p-8 shadow-sm flex flex-col justify-between space-y-6"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-3">
                      <span className="px-3 py-1 rounded-md bg-slate-100 text-[#17365d] text-xs font-semibold">
                        Warfare Event
                      </span>
                      <span className="px-3 py-1 rounded-md bg-[#17365d] text-white text-xs font-semibold">
                        {sub.feeSummary}
                      </span>
                    </div>

                    <div>
                      <h2 className="text-2xl font-bold text-slate-900">{sub.title}</h2>
                      <p className="mt-2 text-sm text-slate-600 leading-relaxed">{sub.overviewDesc}</p>
                    </div>

                    <div className="space-y-2.5 pt-2">
                      {sub.highlights.map((hl) => (
                        <div key={hl} className="flex items-start gap-2.5 text-sm text-slate-700">
                          <CheckCircle2 className="w-4 h-4 text-[#1d63b8] shrink-0 mt-0.5" />
                          <span>{hl}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => onNavigate(sub.route)}
                      className="text-xs font-semibold text-slate-700 hover:text-[#1d63b8] inline-flex items-center gap-1.5"
                    >
                      <span>View Full Rules &amp; Details</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onOpenModal(sub.registerTrack)}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#17365d] hover:bg-[#1d63b8] text-white text-xs font-semibold transition-colors"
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
            <div className="lg:col-span-8 space-y-6">
              {spec.comingSoon && (
                <div className="reveal-up rounded-2xl bg-[#17365d] text-white p-8 space-y-4 shadow-sm">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-white/15 text-white text-xs font-semibold">
                    <Clock className="w-3.5 h-3.5" />
                    <span>Officer Conclave Status</span>
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-bold text-white">Will update soon</h2>
                  <p className="text-sm sm:text-base text-slate-200 leading-relaxed max-w-2xl">
                    The Officer Conclave speaker lineup, event timings for{' '}
                    <strong className="text-white">{EVENT_DATES}</strong>, and conclave registration
                    will be updated soon. Meanwhile, competition registrations for Warfare (Drill &amp;
                    OT) and TriQuest are active.
                  </p>
                  <div className="pt-2 flex flex-wrap gap-2.5">
                    <button
                      type="button"
                      onClick={() => onNavigate('/competitions/warfare-drill')}
                      className="px-4 py-2 rounded-lg bg-[#cc332e] hover:bg-[#b52b27] text-white text-xs font-semibold transition-colors"
                    >
                      Warfare Drill (₹450)
                    </button>
                    <button
                      type="button"
                      onClick={() => onNavigate('/competitions/warfare-ot')}
                      className="px-4 py-2 rounded-lg bg-white/15 hover:bg-white/25 text-white text-xs font-semibold transition-colors"
                    >
                      Warfare OT (₹200)
                    </button>
                    <button
                      type="button"
                      onClick={() => onNavigate('/competitions/triquest')}
                      className="px-4 py-2 rounded-lg bg-white/15 hover:bg-white/25 text-white text-xs font-semibold transition-colors"
                    >
                      TriQuest (₹500)
                    </button>
                  </div>
                </div>
              )}

              <div className="reveal-up rounded-2xl border border-slate-200 p-6 sm:p-8 bg-white space-y-4 shadow-sm">
                <div className="text-xs font-semibold uppercase tracking-wider text-[#1d63b8]">
                  Overview
                </div>
                <h2 className="text-xl font-bold text-slate-900">Key Highlights</h2>
                <div className="grid sm:grid-cols-2 gap-3">
                  {spec.highlights.map((hl) => (
                    <div
                      key={hl}
                      className="rounded-xl bg-slate-50 border border-slate-200 p-4 flex items-start gap-2.5"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#1d63b8] shrink-0 mt-0.5" />
                      <span className="text-sm font-medium text-slate-700">{hl}</span>
                    </div>
                  ))}
                </div>
              </div>

              {spec.details.map((block) => (
                <div
                  key={block.heading}
                  className="reveal-up rounded-2xl border border-slate-200 p-6 sm:p-8 bg-white space-y-4 shadow-sm"
                >
                  <div className="text-xs font-semibold uppercase tracking-wider text-[#1d63b8]">
                    Guidelines &amp; Structure
                  </div>
                  <h2 className="text-xl font-bold text-slate-900">{block.heading}</h2>
                  <ul className="space-y-3">
                    {block.points.map((pt) => (
                      <li key={pt} className="flex items-start gap-3 text-sm sm:text-base text-slate-700">
                        <span className="w-2 h-2 rounded-full bg-[#1d63b8] shrink-0 mt-2" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {/* Right 4 cols */}
            <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-24">
              <div className="reveal-up rounded-2xl bg-[#17365d] text-white p-6 sm:p-7 space-y-5 shadow-sm">
                <div>
                  <div className="text-xs font-semibold uppercase tracking-wider text-sky-300">
                    Fee &amp; Eligibility
                  </div>
                  <h3 className="text-xl font-bold mt-1">Registration Details</h3>
                </div>

                <div className="space-y-3">
                  {spec.feeBreakdown.map((fb) => (
                    <div
                      key={fb.label}
                      className="rounded-xl bg-white/10 border border-white/10 p-4 space-y-1"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-semibold text-slate-200">{fb.label}</span>
                        <span className="text-base font-bold text-sky-300">{fb.fee}</span>
                      </div>
                      <p className="text-xs text-slate-300 leading-relaxed">{fb.note}</p>
                    </div>
                  ))}
                </div>

                <div className="rounded-xl bg-white/10 border border-white/15 p-3.5 flex items-start gap-2.5 text-xs text-slate-100">
                  <ShieldCheck className="w-4 h-4 text-sky-300 shrink-0 mt-0.5" />
                  <span>
                    NCC Cadets must provide their <strong>Regiment Number</strong> in the registration form.
                  </span>
                </div>

                {spec.category === 'Competition' && (
                  <div className="rounded-xl bg-white/10 border border-white/15 p-3.5 flex items-start gap-2.5 text-xs text-slate-100">
                    <CreditCard className="w-4 h-4 text-sky-300 shrink-0 mt-0.5" />
                    {paymentUrl ? (
                      <a
                        href={paymentUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 font-semibold text-white underline decoration-sky-300"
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
                  <div className="w-full text-center px-6 py-3 rounded-lg bg-white/10 border border-white/15 text-white text-xs font-semibold">
                    Will update soon
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => onOpenModal(spec.registerTrack)}
                    className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-[#cc332e] hover:bg-[#b52b27] text-white text-sm font-semibold shadow-sm transition-colors"
                  >
                    <span>Register Now</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                )}
              </div>

              {/* Other Events & Competitions */}
              <div className="reveal-up rounded-2xl border border-slate-200 p-6 bg-white space-y-3 shadow-sm">
                <div className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Other Events
                </div>
                <div className="space-y-2">
                  {otherPages.map((other) => (
                    <button
                      key={other.id}
                      type="button"
                      onClick={() => onNavigate(other.route)}
                      className="w-full text-left px-4 py-3 rounded-xl border border-slate-200 hover:border-[#1d63b8] hover:bg-slate-50 flex items-center justify-between gap-2 transition-colors group"
                    >
                      <div>
                        <div className="text-xs font-bold text-slate-900 group-hover:text-[#1d63b8]">
                          {other.title}
                        </div>
                        <div className="text-xs text-slate-500 mt-0.5">{other.feeSummary}</div>
                      </div>
                      <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-[#1d63b8] shrink-0" />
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
