import React from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Phone,
  Shield,
  Store,
  Users,
} from 'lucide-react';
import {
  DCE_CONTACTS,
  DceRoute,
  EVENT_DATES,
  EXPO_IMPACT_STATS,
  STALL_BENEFITS,
  STALL_PACKAGES,
} from '../data/dceData';
import { RegistrationTrack } from '../types/registration';

interface ExhibitorsPageProps {
  onNavigate: (route: DceRoute) => void;
  onOpenModal: (track?: RegistrationTrack, sponsorPreset?: string) => void;
}

export const ExhibitorsPage: React.FC<ExhibitorsPageProps> = ({
  onNavigate,
  onOpenModal,
}) => {
  return (
    <div className="animate-page-enter bg-[#252525] text-[#ffffff] min-h-screen pb-24 lg:pb-16">
      {/* Header */}
      <section className="relative pt-24 sm:pt-28 pb-14 border-b border-white/10 overflow-hidden">
        <div
          className="pointer-events-none absolute inset-0 bg-cover bg-center opacity-25"
          style={{ backgroundImage: "url('/assets/DSC01609.jpg')" }}
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#252525]/95 via-[#252525]/82 to-[#252525]"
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
              onClick={() => onNavigate('/sponsors')}
              className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#ffffff] hover:bg-[#cc332e] text-[#252525] hover:text-[#ffffff] text-xs font-extrabold transition-colors"
            >
              <span>Looking for Title &amp; Event Sponsorships?</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="max-w-3xl space-y-3">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#cc332e] text-[#ffffff] text-xs font-extrabold uppercase tracking-widest">
              <Store className="w-3.5 h-3.5" />
              <span>Stall Booking · Put Your Brand in the Spotlight</span>
            </span>
            <h1 className="text-3xl sm:text-5xl font-black tracking-tight">
              Stall Exhibitor Packages
            </h1>
            <p className="text-sm sm:text-base text-white/85 leading-relaxed">
              Showcase your products, technology, coaching institute, or defence startup to <strong>5,000+ expected footfall</strong> (following <strong>2,000+ footfall last year</strong>) and visiting senior military officers from the Army, Navy, Air Force, Coast Guard &amp; Paramilitary Forces ({EVENT_DATES}).
            </p>
          </div>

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

      {/* Stall Pricing Tiers */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-20 py-12 space-y-12">
        <div className="grid md:grid-cols-3 gap-6">
          {STALL_PACKAGES.map((stall, idx) => (
            <div
              key={stall.duration}
              className={`rounded-3xl p-7 flex flex-col justify-between space-y-6 border-2 transition-all hover:-translate-y-1 ${
                idx === 2
                  ? 'bg-[#ffffff] text-[#252525] border-[#cc332e] shadow-2xl'
                  : 'bg-[#1a1a1a] text-[#ffffff] border-white/15 hover:border-[#cc332e]'
              }`}
            >
              <div className="space-y-3">
                <span className="inline-block px-3 py-1 rounded-full bg-[#cc332e] text-[#ffffff] text-xs font-extrabold uppercase">
                  {idx === 2 ? 'Full 3-Day Expo · Best Value' : 'Stall Booking'}
                </span>
                <h2 className="text-2xl font-black">{stall.duration}</h2>
                <div className="flex items-baseline gap-2">
                  <span className="text-4xl font-black text-[#cc332e]">{stall.price}</span>
                  <span
                    className={`text-xs font-semibold ${
                      idx === 2 ? 'text-[#252525]/65' : 'text-white/65'
                    }`}
                  >
                    per stall
                  </span>
                </div>
                <p
                  className={`text-sm leading-relaxed ${
                    idx === 2 ? 'text-[#252525]/80' : 'text-white/75'
                  }`}
                >
                  {stall.highlight}
                </p>
              </div>

              <button
                type="button"
                onClick={() =>
                  onOpenModal('sponsor', `Stall Exhibitor — ${stall.duration} (${stall.price})`)
                }
                className={`w-full py-3.5 rounded-xl text-xs font-extrabold uppercase tracking-wider transition-colors inline-flex items-center justify-center gap-2 ${
                  idx === 2
                    ? 'bg-[#252525] hover:bg-[#cc332e] text-[#ffffff]'
                    : 'bg-[#cc332e] hover:bg-[#b52b27] text-[#ffffff]'
                }`}
              >
                <span>Book {stall.duration}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>

        {/* What You Get + Exhibition Photos */}
        <div className="grid lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 rounded-3xl bg-[#1a1a1a] border border-white/15 p-7 space-y-5">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-widest text-[#cc332e]">
                What You Get
              </span>
              <h3 className="text-2xl font-black mt-1">Exhibitor Benefits</h3>
            </div>
            <ul className="space-y-3">
              {STALL_BENEFITS.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-white/85">
                  <CheckCircle2 className="w-4 h-4 text-[#cc332e] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="rounded-2xl bg-white/5 border border-white/10 p-4 text-xs text-white/75 space-y-1.5">
              <div className="flex items-center gap-2 font-bold text-[#ffffff]">
                <Shield className="w-4 h-4 text-[#cc332e]" />
                <span>Important Booking Note</span>
              </div>
              <p>
                Stall booking is separate from sponsorship packages. Stalls may also be extended up to five days subject to arrangements with the organising committee.
              </p>
            </div>
          </div>

          <div className="lg:col-span-6 grid grid-cols-2 gap-4">
            <div className="rounded-2xl overflow-hidden border border-white/15 aspect-[4/3]">
              <img
                src="/assets/DSC02923.jpg"
                alt="Exhibition Stall Interaction"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="rounded-2xl overflow-hidden border border-white/15 aspect-[4/3]">
              <img
                src="/assets/DSC01634.jpg"
                alt="Equipment & Tech Display"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="col-span-2 rounded-2xl bg-[#ffffff] text-[#252525] p-5 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <Users className="w-6 h-6 text-[#cc332e] shrink-0" />
                <div>
                  <div className="text-sm font-black">5,000+ Expected Visitors</div>
                  <div className="text-xs text-[#252525]/70">
                    Students, NCC cadets, aspirants &amp; senior military officers
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => onOpenModal('sponsor', 'Stall Exhibitor — 3 Days Stall (₹15,000)')}
                className="px-4 py-2 rounded-full bg-[#cc332e] hover:bg-[#b52b27] text-[#ffffff] text-xs font-extrabold shrink-0"
              >
                Book Stall
              </button>
            </div>
          </div>
        </div>

        {/* Stall Exhibitor Lead Contact */}
        <div className="rounded-3xl bg-[#1a1a1a] border border-white/15 p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-xl">
          <div>
            <div className="text-[11px] font-extrabold uppercase tracking-widest text-[#cc332e]">
              Exhibition Stall Enquiries
            </div>
            <h3 className="text-xl font-black text-[#ffffff] mt-0.5">
              {DCE_CONTACTS.sponsorAndStall.name} · {DCE_CONTACTS.sponsorAndStall.role}
            </h3>
            <p className="text-xs text-white/70 mt-1">
              Contact for 1 Day, 2 Days, or 3 Days stall bookings and exhibition setup.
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
