import React from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  CheckCircle2,
  Crown,
  Gift,
  Phone,
  Shield,
  Sparkles,
  Users,
} from 'lucide-react';
import {
  DCE_CONTACTS,
  DceRoute,
  EVENT_DATES,
  EXPO_IMPACT_STATS,
  SPONSOR_BENEFITS,
  SPONSOR_PACKAGES,
  TAKEAWAY_SPONSORSHIP,
  TITLE_SPONSOR,
} from '../data/dceData';
import { RegistrationTrack } from '../types/registration';

interface SponsorsPageProps {
  onNavigate: (route: DceRoute) => void;
  onOpenModal: (track?: RegistrationTrack, sponsorPreset?: string) => void;
}

export const SponsorsPage: React.FC<SponsorsPageProps> = ({
  onNavigate,
  onOpenModal,
}) => {
  return (
    <div className="animate-page-enter bg-[#252525] text-[#ffffff] min-h-screen pb-24 lg:pb-16">
      {/* Header */}
      <section className="relative pt-24 sm:pt-28 pb-14 border-b border-white/10 overflow-hidden">
        <div
          className="pointer-events-none absolute inset-0 bg-cover bg-center opacity-20"
          style={{ backgroundImage: "url('/assets/DSC01575.jpg')" }}
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#252525]/95 via-[#252525]/85 to-[#252525]"
          aria-hidden="true"
        />

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-20 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => onNavigate('/')}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 hover:bg-[#cc332e] border border-white/20 text-xs font-bold text-[#ffffff] transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Front Page</span>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('/exhibitors')}
              className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#ffffff] hover:bg-[#cc332e] text-[#252525] hover:text-[#ffffff] text-xs font-extrabold transition-colors"
            >
              <span>Looking for Stall Exhibitor Plans?</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="max-w-3xl space-y-3">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#cc332e] text-[#ffffff] text-xs font-extrabold uppercase tracking-widest">
              <Award className="w-3.5 h-3.5" />
              <span>Corporate Sponsorship · {EVENT_DATES}</span>
            </span>
            <h1 className="text-3xl sm:text-5xl font-black tracking-tight">
              Title Sponsor &amp; Sponsorship Packages
            </h1>
            <p className="text-sm sm:text-base text-white/80 leading-relaxed">
              Partner with Kumaraguru DCE 2027 to reach <strong>5,000+ expected footfall</strong> (building on <strong>2,000+ footfall last year</strong>) alongside senior military officers from the Indian Army, Navy, Air Force, Coast Guard, and Paramilitary Forces.
            </p>
          </div>

          {/* Reach & Officer Highlights */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-2">
            {EXPO_IMPACT_STATS.map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl bg-black/45 border border-white/15 p-4"
              >
                <div className="text-2xl font-black text-[#cc332e]">{stat.value}</div>
                <div className="text-xs font-extrabold uppercase text-[#ffffff] mt-0.5">
                  {stat.label}
                </div>
                <div className="text-[11px] text-white/65 mt-1">{stat.detail}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Title Sponsor Spotlight */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-20 py-12 space-y-12">
        <div className="rounded-3xl bg-gradient-to-br from-[#1a1a1a] via-[#2b1010] to-[#141414] border-2 border-[#cc332e] p-7 sm:p-10 shadow-2xl grid lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-4">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#cc332e] text-[#ffffff] text-xs font-extrabold uppercase tracking-wider">
              <Crown className="w-3.5 h-3.5" />
              <span>{TITLE_SPONSOR.badge}</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-black text-[#ffffff]">
              {TITLE_SPONSOR.tier}
            </h2>
            <p className="text-sm sm:text-base text-white/85 leading-relaxed">
              {TITLE_SPONSOR.description}
            </p>
            <div className="pt-2">
              <button
                type="button"
                onClick={() => onOpenModal('sponsor', 'Title Sponsor')}
                className="btn-shine inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#cc332e] hover:bg-[#b52b27] text-[#ffffff] text-sm font-extrabold shadow-lg transition-colors"
              >
                <span>Inquire for Title Sponsor</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 rounded-2xl bg-black/50 border border-white/15 p-6 space-y-3">
            <div className="text-xs font-extrabold uppercase tracking-widest text-[#cc332e]">
              Title Sponsor Benefits
            </div>
            {TITLE_SPONSOR.perks.map((p) => (
              <div key={p} className="flex items-start gap-2.5 text-sm text-white/90">
                <CheckCircle2 className="w-4 h-4 text-[#cc332e] shrink-0 mt-0.5" />
                <span>{p}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Diamond / Gold / Silver Tiers */}
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-widest text-[#cc332e]">
                Official Sponsorship Tiers
              </span>
              <h2 className="text-2xl sm:text-3xl font-black">
                Diamond, Gold &amp; Silver Packages
              </h2>
            </div>
            <span className="text-xs text-white/65">
              Stall bookings are separate unless included in Diamond/Gold tier
            </span>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {SPONSOR_PACKAGES.map((pkg, idx) => (
              <div
                key={pkg.tier}
                className={`rounded-3xl p-6 sm:p-7 flex flex-col justify-between space-y-6 border-2 transition-all hover:-translate-y-1 ${
                  idx === 0
                    ? 'bg-[#ffffff] text-[#252525] border-[#cc332e] shadow-2xl'
                    : 'bg-[#1a1a1a] text-[#ffffff] border-white/15 hover:border-[#cc332e]'
                }`}
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="px-3 py-1 rounded-full bg-[#cc332e] text-[#ffffff] text-xs font-extrabold">
                      {pkg.slots}
                    </span>
                    <span
                      className={`text-xs font-bold ${
                        idx === 0 ? 'text-[#252525]/70' : 'text-white/70'
                      }`}
                    >
                      {pkg.passes}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-2xl font-black">{pkg.tier}</h3>
                    <div className="mt-1 text-3xl font-black text-[#cc332e]">{pkg.price}</div>
                  </div>

                  <ul className="space-y-2.5 pt-2">
                    {pkg.perks.map((perk) => (
                      <li
                        key={perk}
                        className={`flex items-start gap-2.5 text-xs sm:text-sm ${
                          idx === 0 ? 'text-[#252525]/85' : 'text-white/80'
                        }`}
                      >
                        <CheckCircle2 className="w-4 h-4 text-[#cc332e] shrink-0 mt-0.5" />
                        <span>{perk}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => onOpenModal('sponsor', `${pkg.tier} (${pkg.price})`)}
                  className={`w-full py-3 rounded-xl text-xs font-extrabold uppercase tracking-wider transition-colors ${
                    idx === 0
                      ? 'bg-[#252525] hover:bg-[#cc332e] text-[#ffffff]'
                      : 'bg-[#cc332e] hover:bg-[#b52b27] text-[#ffffff]'
                  }`}
                >
                  Book {pkg.tier}
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Takeaway Sponsorship + Why Partner */}
        <div className="grid lg:grid-cols-12 gap-6">
          <div className="lg:col-span-5 rounded-3xl bg-[#ffffff] text-[#252525] p-6 sm:p-7 space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#252525] text-[#ffffff] text-xs font-extrabold uppercase">
              <Gift className="w-3.5 h-3.5 text-[#cc332e]" />
              <span>Takeaway Sponsorship</span>
            </div>
            <h3 className="text-2xl font-black">{TAKEAWAY_SPONSORSHIP.subtitle}</h3>
            <div className="grid grid-cols-2 gap-2">
              {TAKEAWAY_SPONSORSHIP.items.map((item) => (
                <div
                  key={item}
                  className="px-3 py-2 rounded-xl bg-[#252525]/[0.05] border border-[#252525]/10 text-xs font-bold"
                >
                  {item}
                </div>
              ))}
            </div>
            <p className="text-xs text-[#252525]/75">{TAKEAWAY_SPONSORSHIP.note}</p>
            <button
              type="button"
              onClick={() => onOpenModal('sponsor', 'Takeaway Sponsorship')}
              className="px-5 py-2.5 rounded-full bg-[#cc332e] hover:bg-[#b52b27] text-[#ffffff] text-xs font-extrabold transition-colors inline-flex items-center gap-1.5"
            >
              <span>Sponsor Takeaways</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="lg:col-span-7 rounded-3xl bg-[#1a1a1a] border border-white/15 p-6 sm:p-7 space-y-4">
            <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-widest text-[#cc332e]">
              <Sparkles className="w-4 h-4" />
              <span>Why Partner With DCE 2027</span>
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              {SPONSOR_BENEFITS.map((b) => (
                <div key={b.title} className="rounded-2xl bg-white/5 border border-white/10 p-4 space-y-1.5">
                  <div className="text-sm font-black text-[#ffffff] flex items-center gap-2">
                    <Shield className="w-4 h-4 text-[#cc332e] shrink-0" />
                    <span>{b.title}</span>
                  </div>
                  <p className="text-xs text-white/75 leading-relaxed">{b.desc}</p>
                </div>
              ))}
            </div>
            <div className="pt-1 flex items-center gap-2 text-xs text-white/70">
              <Users className="w-4 h-4 text-[#cc332e]" />
              <span>
                Senior Military Officers from Army, Navy, Air Force, Coast Guard &amp; Paramilitary Forces attending across all 3 days.
              </span>
            </div>
          </div>
        </div>

        {/* Sponsorship Lead Contact */}
        <div className="rounded-3xl bg-[#1a1a1a] border border-white/15 p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-xl">
          <div>
            <div className="text-[11px] font-extrabold uppercase tracking-widest text-[#cc332e]">
              Sponsorship &amp; Stall Enquiries
            </div>
            <h3 className="text-xl font-black text-[#ffffff] mt-0.5">
              {DCE_CONTACTS.sponsorAndStall.name} · {DCE_CONTACTS.sponsorAndStall.role}
            </h3>
            <p className="text-xs text-white/70 mt-1">
              Contact for Title, Diamond, Gold, Silver, and Takeaway sponsorship packages.
            </p>
          </div>
          <a
            href={`tel:+91${DCE_CONTACTS.sponsorAndStall.phone}`}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#cc332e] hover:bg-[#b52b27] text-[#ffffff] text-sm font-extrabold transition-colors shrink-0"
          >
            <Phone className="w-4 h-4" />
            <span>+91 {DCE_CONTACTS.sponsorAndStall.phone}</span>
          </a>
        </div>
      </section>
    </div>
  );
};
