import React from 'react';
import { ArrowUpRight, Film, History, Instagram, Linkedin, ExternalLink } from 'lucide-react';
import {
  FEATURED_REELS,
  PAST_EXPERIENCE_HIGHLIGHTS,
  UNIT_DIRECTORIES,
} from '../data/dceData';
import { useTemplate } from '../context/TemplateContext';

const WING_DOT = {
  red: 'bg-[#D91E27]',
  navy: 'bg-[#002D62]',
  air: 'bg-[#5EB6E4]',
  orange: 'bg-orange-500',
};

const DIR_HOVER = {
  orange: 'hover:border-orange-400 hover:bg-orange-50/60',
  pink: 'hover:border-pink-400 hover:bg-pink-50/60',
  blue: 'hover:border-blue-400 hover:bg-blue-50/60',
  green: 'hover:border-green-400 hover:bg-green-50/60',
};

const DIR_HOVER_DARK = {
  orange: 'hover:border-orange-500/70 hover:bg-slate-800/80',
  pink: 'hover:border-pink-500/70 hover:bg-slate-800/80',
  blue: 'hover:border-sky-500/70 hover:bg-slate-800/80',
  green: 'hover:border-emerald-500/70 hover:bg-slate-800/80',
};

export const PastYearsAndDigitalHub: React.FC = () => {
  const { template } = useTemplate();
  const isTactical = template === 'tactical';
  const isEditorial = template === 'editorial';

  return (
    <section
      id="explore"
      className={`py-20 lg:py-28 border-t transition-colors duration-300 ${
        isTactical
          ? 'bg-[#070B14] border-slate-800 text-white'
          : isEditorial
            ? 'bg-[#F5F2EB] border-stone-200 text-slate-900'
            : 'bg-slate-50 border-slate-200 text-slate-900'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
        {/* Part 1: Past Years Experience (DCE 2020 - 2025/2026) */}
        <div className="reveal-block space-y-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <span
                className={`inline-flex items-center gap-2 px-3.5 py-1 rounded-md text-xs font-bold uppercase tracking-[0.2em] mb-3 ${
                  isTactical
                    ? 'bg-sky-500/15 text-sky-300 border border-sky-500/30'
                    : isEditorial
                      ? 'bg-[#002D62] text-white'
                      : 'bg-slate-900 text-white'
                }`}
              >
                <History className="w-3.5 h-3.5" />
                <span>Past Years&apos; Experience · DCE 2025 &amp; Legacy</span>
              </span>
              <h2
                className={`text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight ${
                  isEditorial ? 'font-serif' : ''
                }`}
              >
                Built on Proven DCE Editions
              </h2>
              <p
                className={`mt-3 text-base sm:text-lg max-w-2xl ${
                  isTactical ? 'text-slate-300' : 'text-slate-600'
                }`}
              >
                Since 2020, Kumaraguru’s Defence Career Expo has brought Armed Forces regiments, naval commands, air
                squadrons, and officer conclaves directly to campus — culminating in the strong DCE 2025 &amp; 2026
                foundation that powers 2027.
              </p>
            </div>

            <a
              href="https://ncc.kumaraguru.in/"
              target="_blank"
              rel="noreferrer"
              className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-bold border transition-colors self-start ${
                isTactical
                  ? 'border-slate-700 bg-slate-900 text-slate-200 hover:border-sky-400'
                  : 'border-slate-300 bg-white text-slate-800 hover:border-blue-600 hover:text-blue-700'
              }`}
            >
              <span>Visit Official NCC of KI Portal</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {PAST_EXPERIENCE_HIGHLIGHTS.map((item) => (
              <div
                key={item.title}
                className={`rounded-3xl p-6 border transition-all duration-300 hover:shadow-xl ${
                  isTactical
                    ? 'bg-slate-900/90 border-slate-800 hover:border-sky-500/40'
                    : isEditorial
                      ? 'bg-white border-stone-200 hover:border-[#002D62]/40'
                      : 'bg-white border-slate-200 hover:border-blue-300'
                }`}
              >
                <div className="flex items-center gap-2 mb-4">
                  <span className={`w-2.5 h-2.5 rounded-full ${WING_DOT[item.wingColor]}`} />
                  <span
                    className={`text-[11px] font-bold uppercase tracking-wider ${
                      isTactical ? 'text-slate-400' : 'text-slate-500'
                    }`}
                  >
                    {item.badge}
                  </span>
                </div>
                <h3 className="text-lg font-black leading-snug">{item.title}</h3>
                <p
                  className={`mt-2.5 text-xs sm:text-sm leading-relaxed ${
                    isTactical ? 'text-slate-300' : 'text-slate-600'
                  }`}
                >
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Part 2: Official Digital Hub matching ncc.kumaraguru.in (#explore) */}
        <div className="reveal-block space-y-10">
          <div className="text-center max-w-2xl mx-auto">
            <span
              className={`inline-block px-3.5 py-1 rounded-md text-xs font-bold uppercase tracking-[0.2em] mb-3 ${
                isTactical
                  ? 'bg-orange-500/20 text-orange-300 border border-orange-500/30'
                  : 'bg-slate-900 text-white'
              }`}
            >
              Explore Us · Official Digital Hub
            </span>
            <h2
              className={`text-3xl sm:text-4xl font-black tracking-tight ${
                isEditorial ? 'font-serif' : ''
              }`}
            >
              Connect with NCC of Kumaraguru
            </h2>
            <p className={`mt-2 text-sm sm:text-base ${isTactical ? 'text-slate-400' : 'text-slate-600'}`}>
              Follow real cadet moments, DCE highlights, and unit updates from{' '}
              <strong className={isTactical ? 'text-white' : 'text-slate-900'}>@ncc_of_kumaraguru</strong> and{' '}
              <strong className={isTactical ? 'text-white' : 'text-slate-900'}>NCC of Kumaraguru (LinkedIn)</strong>.
            </p>
          </div>

          {/* 12-Column Bento Row matching ncc.kumaraguru.in */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-stretch">
            {/* Left 4 cols: Official Instagram Embed */}
            <div
              className={`lg:col-span-4 rounded-3xl border p-5 flex flex-col justify-between shadow-sm ${
                isTactical ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
              }`}
            >
              <div className="flex items-center justify-between gap-2 mb-4">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-amber-500 via-pink-600 to-purple-600 text-white flex items-center justify-center">
                    <Instagram className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="text-sm font-black">Official Instagram</h3>
                    <p className={`text-xs ${isTactical ? 'text-slate-400' : 'text-slate-500'}`}>
                      @ncc_of_kumaraguru
                    </p>
                  </div>
                </div>
                <a
                  href="https://www.instagram.com/ncc_of_kumaraguru/"
                  target="_blank"
                  rel="noreferrer"
                  className="text-xs font-bold text-pink-600 hover:underline inline-flex items-center gap-1"
                >
                  <span>Open</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>

              <div className="rounded-2xl overflow-hidden border border-slate-200/30 bg-slate-100 h-[470px]">
                <iframe
                  title="Official Instagram ncc_of_kumaraguru"
                  src="https://www.instagram.com/ncc_of_kumaraguru/embed"
                  className="w-full h-full border-0"
                  loading="lazy"
                />
              </div>
            </div>

            {/* Middle 4 cols: Official LinkedIn Network */}
            <div
              className={`lg:col-span-4 rounded-3xl border p-5 flex flex-col justify-between shadow-sm ${
                isTactical ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
              }`}
            >
              <div className="flex items-center justify-between gap-2 mb-4">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-xl bg-[#0A66C2] text-white flex items-center justify-center">
                    <Linkedin className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="text-sm font-black">LinkedIn Network</h3>
                    <p className={`text-xs ${isTactical ? 'text-slate-400' : 'text-slate-500'}`}>
                      NCC of Kumaraguru
                    </p>
                  </div>
                </div>
                <span className="px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-700 text-[10px] font-bold uppercase tracking-wider">
                  Insights
                </span>
              </div>

              <a
                href="https://www.linkedin.com/company/nccofkumaraguru/"
                target="_blank"
                rel="noreferrer"
                className="group block flex-1 rounded-2xl overflow-hidden border border-slate-200/40 bg-slate-50 relative"
              >
                <img
                  src="/assets/linkedin-preview.png"
                  alt="NCC of Kumaraguru LinkedIn Page"
                  className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
                />
                <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-slate-950/90 via-slate-950/60 to-transparent text-white flex items-center justify-between">
                  <div>
                    <div className="text-xs font-bold uppercase tracking-wider text-sky-300">
                      Professional Insights
                    </div>
                    <div className="text-sm font-black">NCC of Kumaraguru Institutions</div>
                  </div>
                  <span className="w-9 h-9 rounded-full bg-white text-slate-900 flex items-center justify-center shrink-0 group-hover:bg-sky-400 transition-colors">
                    <ArrowUpRight className="w-4 h-4" />
                  </span>
                </div>
              </a>
            </div>

            {/* Right 4 cols: Unit Directories */}
            <div className="lg:col-span-4 flex flex-col gap-3">
              <div
                className={`rounded-2xl p-5 ${
                  isTactical
                    ? 'bg-slate-900 border border-slate-800 text-white'
                    : isEditorial
                      ? 'bg-[#002D62] text-white'
                      : 'bg-slate-900 text-white'
                }`}
              >
                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-orange-400">
                  Official Handles
                </span>
                <h3 className="mt-1 text-lg font-black">Unit Directories</h3>
                <p className="mt-1 text-xs text-slate-300">
                  Direct Instagram feeds from Kumaraguru’s Army, Girls, Air &amp; KIA NCC wings.
                </p>
              </div>

              <div className="flex-1 grid grid-cols-1 gap-3">
                {UNIT_DIRECTORIES.map((dir) => (
                  <a
                    key={dir.handle}
                    href={dir.url}
                    target="_blank"
                    rel="noreferrer"
                    className={`rounded-2xl border p-4 flex items-center justify-between transition-all duration-200 ${
                      isTactical
                        ? `bg-slate-900/90 border-slate-800 ${DIR_HOVER_DARK[dir.accent]}`
                        : `bg-white border-slate-200 ${DIR_HOVER[dir.accent]}`
                    }`}
                  >
                    <div>
                      <div className="text-xs font-semibold text-slate-400">{dir.wing}</div>
                      <div className="text-base font-black">{dir.name}</div>
                      <div className="text-xs font-mono text-blue-600 dark:text-sky-400">{dir.handle}</div>
                    </div>
                    <div
                      className={`w-9 h-9 rounded-full flex items-center justify-center ${
                        isTactical ? 'bg-slate-800 text-slate-200' : 'bg-slate-100 text-slate-700'
                      }`}
                    >
                      <ArrowUpRight className="w-4 h-4" />
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Bottom 2-Column Featured Reels Row: Cadets Life + Why Join NCC? */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {FEATURED_REELS.map((reel) => (
              <div
                key={reel.id}
                className={`rounded-[2.25rem] p-6 sm:p-8 text-white grid sm:grid-cols-12 gap-6 items-center shadow-xl border ${
                  isTactical
                    ? 'bg-slate-900 border-slate-800'
                    : isEditorial
                      ? 'bg-[#081A33] border-[#002D62]'
                      : 'bg-slate-900 border-slate-800'
                }`}
              >
                <div className="sm:col-span-6">
                  <div className="aspect-[9/14] w-full rounded-2xl overflow-hidden bg-slate-950 border border-white/10">
                    <iframe
                      title={reel.title}
                      src={reel.embedUrl}
                      className="w-full h-full border-0"
                      loading="lazy"
                      allowFullScreen
                    />
                  </div>
                </div>

                <div className="sm:col-span-6 space-y-4">
                  <span
                    className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider border ${
                      reel.pillTheme === 'orange'
                        ? 'border-orange-400/50 text-orange-300 bg-orange-500/10'
                        : 'border-emerald-400/50 text-emerald-300 bg-emerald-500/10'
                    }`}
                  >
                    <Film className="w-3 h-3" />
                    <span>{reel.pill}</span>
                  </span>

                  <h3 className={`text-2xl sm:text-3xl font-black ${isEditorial ? 'font-serif' : ''}`}>
                    {reel.title}
                  </h3>

                  <p className="text-sm text-slate-300 leading-relaxed">{reel.description}</p>

                  <a
                    href={reel.directUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-slate-900 hover:bg-orange-500 hover:text-white text-xs font-bold transition-colors"
                  >
                    <span>Watch Reel on Instagram</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
