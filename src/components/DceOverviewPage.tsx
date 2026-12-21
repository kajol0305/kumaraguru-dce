import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowDown,
  ArrowRight,
  Award,
  Calendar,
  Compass,
  Image as ImageIcon,
  MapPin,
  Shield,
  Store,
  Trophy,
} from 'lucide-react';
import {
  DceRoute,
  EVENT_DATES,
  EXECUTIVE_SUMMARY,
  THEME_CONTENT,
} from '../data/dceData';
import { RegistrationTrack } from '../types/registration';
import { CountdownTimer } from './CountdownTimer';

interface DceOverviewPageProps {
  onNavigate: (route: DceRoute, hash?: string) => void;
  onOpenModal: (track?: RegistrationTrack, sponsorPreset?: string) => void;
}

const EXPLORE_ROUTES: {
  label: string;
  sub: string;
  route: DceRoute;
  icon: React.FC<{ className?: string }>;
}[] = [
  {
    label: 'Competitions',
    sub: 'Warfare (Drill · OT · Fitness) & TriQuest',
    route: '/competitions',
    icon: Trophy,
  },
  {
    label: 'Defence Conclave',
    sub: 'Army · Navy · Air Force · Coast Guard · Paramilitary',
    route: '/events/sessions',
    icon: Compass,
  },
  {
    label: 'Title Sponsor & Partners',
    sub: 'Title · Diamond · Gold · Silver · Takeaway',
    route: '/sponsors',
    icon: Award,
  },
  {
    label: 'Stall Exhibitor',
    sub: '1 Day · 2 Days · 3 Days Exhibition Stalls',
    route: '/exhibitors',
    icon: Store,
  },
  {
    label: 'Photo Gallery',
    sub: 'Highlights from Kumaraguru DCE',
    route: '/gallery',
    icon: ImageIcon,
  },
];

export const DceOverviewPage: React.FC<DceOverviewPageProps> = ({
  onNavigate,
  onOpenModal,
}) => {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    let raf = 0;
    const handleScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const el = trackRef.current;
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const scrollable = Math.max(1, el.offsetHeight - window.innerHeight);
        const travelled = Math.min(scrollable, Math.max(0, -rect.top));
        setScrollProgress(travelled / scrollable);
      });
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  // Scroll phases replicating last year's DCE scroll choreography:
  // 0.0 -> 0.45: Foreground headline/widgets blur, scale slightly, and fade out
  // 0.15 -> 0.85: Monochrome Armed Forces collage & red DCE 2027 shield sharpen into focus
  const textFade = Math.min(1, scrollProgress / 0.45);
  const backdropReveal = Math.min(1, Math.max(0, (scrollProgress - 0.05) / 0.65));

  return (
    <div className="bg-[#111111] text-[#ffffff] overflow-x-clip">
      {/* SCROLL STAGE: Sticky Fullscreen Military Backdrop + Blur-Fade Typography */}
      <div ref={trackRef} className="relative h-[180vh] sm:h-[195vh]">
        <section className="sticky top-0 h-screen w-full overflow-hidden flex flex-col items-center justify-center px-4 sm:px-6 lg:px-20 pt-16 pb-16 lg:pb-8 bg-[#0e0e0e]">
          {/* Monochrome 3-Panel Composite Backdrop (Cadets · Officers · Artillery) */}
          <div
            className="pointer-events-none absolute inset-0 grid grid-cols-1 md:grid-cols-3 transition-transform duration-75"
            style={{
              transform: `scale(${1.06 - backdropReveal * 0.05})`,
              filter: `grayscale(100%) contrast(${1.18 + backdropReveal * 0.14}) brightness(${0.44 + backdropReveal * 0.42})`,
            }}
            aria-hidden="true"
          >
            <div className="relative h-full overflow-hidden hidden md:block">
              <img
                src="/assets/DSC01462.jpg"
                alt=""
                className="w-full h-full object-cover object-center"
              />
            </div>
            <div className="relative h-full overflow-hidden">
              <img
                src="/assets/DSC01691.jpg"
                alt=""
                className="w-full h-full object-cover object-center"
              />
            </div>
            <div className="relative h-full overflow-hidden hidden md:block">
              <img
                src="/assets/DSC03156.jpg"
                alt=""
                className="w-full h-full object-cover object-center"
              />
            </div>
          </div>

          {/* Smooth Radial & Edge Scrim — clears as you scroll down */}
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background: `radial-gradient(circle at 50% 45%, rgba(14,14,14,${
                0.55 - backdropReveal * 0.35
              }) 0%, rgba(12,12,12,${0.86 - backdropReveal * 0.3}) 100%)`,
            }}
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#0e0e0e] to-transparent"
            aria-hidden="true"
          />

          {/* Embedded Red DCE 2027 Shield Emblem in Lower-Center Backdrop (sharpened on scroll!) */}
          <div
            className="pointer-events-none absolute inset-x-0 bottom-14 sm:bottom-10 flex justify-center z-10"
            style={{
              opacity: 0.28 + backdropReveal * 0.72,
              transform: `scale(${0.92 + backdropReveal * 0.14}) translateY(${
                (1 - backdropReveal) * 16
              }px)`,
            }}
            aria-hidden="true"
          >
            <img
              src="/assets/dce-logo.jpg"
              alt="Defence Career Expo 2027"
              className="w-52 sm:w-72 md:w-80 h-auto object-contain mix-blend-screen drop-shadow-[0_12px_40px_rgba(204,51,46,0.5)]"
            />
          </div>

          {/* Foreground Hero Content — Sharp at rest, smoothly blurs & scales away on scroll */}
          <div
            className="relative z-20 max-w-5xl w-full mx-auto text-center space-y-4 sm:space-y-5 will-change-transform"
            style={{
              opacity: Math.max(0, 1 - textFade * 1.25),
              filter: `blur(${textFade * 14}px)`,
              transform: `scale(${1 + textFade * 0.1}) translateY(${-textFade * 20}px)`,
              pointerEvents: textFade > 0.55 ? 'none' : 'auto',
            }}
          >
            <div className="animate-hero-1 inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-black/55 border border-white/20 backdrop-blur-md text-[10px] sm:text-xs font-extrabold uppercase tracking-[0.22em] text-[#ffffff]">
              <span className="w-2 h-2 rounded-full bg-[#cc332e]" />
              <span>7th Edition of DCE · {THEME_CONTENT.title}</span>
            </div>

            <h1 className="animate-hero-2 text-4xl sm:text-6xl md:text-7xl lg:text-[82px] font-black tracking-tight uppercase leading-[0.95] text-[#ffffff] drop-shadow-[0_8px_30px_rgba(0,0,0,0.85)]">
              DEFENCE CAREER
              <span className="block">
                EXPO <span className="text-[#cc332e]">2027</span>
              </span>
            </h1>

            {/* Twin Frosted Pill Boxes Matching Last Year's STATUS / VENUE Silhouette */}
            <div className="animate-hero-3 grid grid-cols-2 gap-3 max-w-md mx-auto pt-1">
              <div className="rounded-2xl bg-black/60 backdrop-blur-md border border-white/20 px-3 sm:px-4 py-2.5 text-center shadow-xl">
                <div className="text-[9px] sm:text-[10px] font-bold uppercase tracking-[0.2em] text-white/60">
                  DATES
                </div>
                <div className="mt-0.5 text-xs sm:text-sm font-black text-[#cc332e]">
                  Feb 9, 10 &amp; 11, 2027
                </div>
              </div>

              <div className="rounded-2xl bg-black/60 backdrop-blur-md border border-white/20 px-3 sm:px-4 py-2.5 text-center shadow-xl">
                <div className="text-[9px] sm:text-[10px] font-bold uppercase tracking-[0.2em] text-white/60">
                  VENUE
                </div>
                <div className="mt-0.5 text-xs sm:text-sm font-black text-[#ffffff]">
                  Kumaraguru Campus
                </div>
              </div>
            </div>

            {/* Live 5-Unit Countdown */}
            <div className="animate-hero-3 pt-0.5">
              <CountdownTimer />
            </div>

            {/* Action Pills + Scroll Prompt */}
            <div className="animate-hero-4 flex flex-col sm:flex-row items-center justify-center gap-2.5 sm:gap-3 pt-1">
              <button
                type="button"
                onClick={() => onNavigate('/competitions')}
                className="btn-shine w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3 rounded-full bg-[#cc332e] hover:bg-[#b52b27] text-[#ffffff] text-xs sm:text-sm font-extrabold shadow-xl transition-all"
              >
                <span>Explore Competitions</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onOpenModal('triquest')}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3 rounded-full bg-[#ffffff] hover:bg-white/90 text-[#252525] text-xs sm:text-sm font-extrabold shadow-xl transition-all"
              >
                <span>Register Now</span>
              </button>
            </div>

            <div className="pt-1 hidden sm:flex justify-center">
              <a
                href="#dce-summary"
                className="inline-flex flex-col items-center gap-1.5 text-[10px] font-extrabold uppercase tracking-[0.28em] text-white/75 hover:text-[#cc332e] transition-colors"
              >
                <span>SCROLL TO EXPLORE</span>
                <span className="w-7 h-7 rounded-full bg-white/15 border border-white/25 flex items-center justify-center">
                  <ArrowDown className="w-3.5 h-3.5 text-[#ffffff]" />
                </span>
              </a>
            </div>
          </div>
        </section>
      </div>

      {/* BOTTOM CLEAN SUMMARY CURTAIN — Slides cleanly over backdrop (matching 00:08–00:12) */}
      <section
        id="dce-summary"
        className="relative z-30 bg-[#f4f5f7] text-[#252525] py-12 sm:py-16 px-4 sm:px-6 lg:px-20 border-t-4 border-[#cc332e] shadow-[0_-20px_60px_rgba(0,0,0,0.45)]"
      >
        <div className="max-w-6xl mx-auto grid lg:grid-cols-12 gap-6 items-start">
          {/* Left 8 Cols: Crisp Event Overview Card (matching last year's white card layout) */}
          <div className="lg:col-span-8 rounded-3xl bg-[#ffffff] border border-[#252525]/10 p-6 sm:p-8 shadow-lg space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-2.5">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#cc332e]/10 text-[#cc332e] text-[11px] font-extrabold uppercase tracking-wider">
                  <Shield className="w-3.5 h-3.5" />
                  <span>7th Edition · Defence · Vanguard</span>
                </span>
                <h2 className="text-2xl sm:text-4xl font-black tracking-tight text-[#252525]">
                  Defence Career Expo 2027
                </h2>
                <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 text-xs sm:text-sm font-semibold text-[#252525]/70">
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="w-4 h-4 text-[#cc332e]" />
                    <span>{EVENT_DATES}</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="w-4 h-4 text-[#cc332e]" />
                    <span>Kumaraguru Campus</span>
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => onOpenModal('triquest')}
                className="btn-shine shrink-0 px-6 py-3 rounded-xl bg-[#cc332e] hover:bg-[#b52b27] text-[#ffffff] text-sm font-extrabold shadow-md transition-colors"
              >
                Register / Sign In
              </button>
            </div>

            <div className="border-t border-[#252525]/10 pt-5">
              <p className="text-sm sm:text-base text-[#252525]/85 leading-relaxed">
                {EXECUTIVE_SUMMARY.intro}
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-3 pt-1">
              <div className="rounded-2xl bg-[#f4f5f7] border border-[#252525]/10 p-4">
                <div className="text-[11px] font-extrabold uppercase tracking-wider text-[#cc332e]">
                  {EXECUTIVE_SUMMARY.schedule[0].days}
                </div>
                <div className="mt-1 text-xs sm:text-sm font-bold text-[#252525]">
                  {EXECUTIVE_SUMMARY.schedule[0].audience}
                </div>
              </div>
              <div className="rounded-2xl bg-[#f4f5f7] border border-[#252525]/10 p-4">
                <div className="text-[11px] font-extrabold uppercase tracking-wider text-[#cc332e]">
                  {EXECUTIVE_SUMMARY.schedule[1].days}
                </div>
                <div className="mt-1 text-xs sm:text-sm font-bold text-[#252525]">
                  {EXECUTIVE_SUMMARY.schedule[1].audience}
                </div>
              </div>
            </div>
          </div>

          {/* Right 4 Cols: Crimson Accent Header Navigation Card */}
          <div className="lg:col-span-4 rounded-3xl bg-[#ffffff] border border-[#252525]/10 overflow-hidden shadow-lg">
            <div className="bg-[#cc332e] text-[#ffffff] px-6 py-4 text-center">
              <div className="text-xs font-extrabold uppercase tracking-widest text-white/80">
                Explore Sections
              </div>
              <div className="text-lg font-black">DCE 2027 Directory</div>
            </div>

            <div className="p-4 space-y-2">
              {EXPLORE_ROUTES.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.route}
                    type="button"
                    onClick={() => onNavigate(item.route)}
                    className="w-full text-left px-3.5 py-3 rounded-2xl bg-[#f4f5f7] hover:bg-[#252525] hover:text-[#ffffff] border border-[#252525]/10 flex items-center justify-between gap-3 transition-colors group"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="w-8 h-8 rounded-xl bg-[#ffffff] group-hover:bg-[#cc332e] text-[#cc332e] group-hover:text-[#ffffff] flex items-center justify-center shrink-0 transition-colors">
                        <Icon className="w-4 h-4" />
                      </span>
                      <div className="min-w-0">
                        <div className="text-xs sm:text-sm font-black truncate">
                          {item.label}
                        </div>
                        <div className="text-[11px] opacity-70 truncate">{item.sub}</div>
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-[#cc332e] shrink-0" />
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
