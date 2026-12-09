import React, { useState } from 'react';
import {
  ArrowUpRight,
  ChevronDown,
  ChevronUp,
  HelpCircle,
  Mail,
  MapPin,
  Instagram,
  Linkedin,
  ExternalLink,
} from 'lucide-react';
import { FAQS, NCC_UNITS } from '../data/dceData';
import { useTemplate } from '../context/TemplateContext';

const THEME_STYLES = {
  orange: {
    pill: 'bg-orange-50 text-orange-700 border-orange-200',
    cta: 'text-orange-600',
    hoverBorder: 'hover:border-orange-300',
  },
  pink: {
    pill: 'bg-pink-50 text-pink-700 border-pink-200',
    cta: 'text-pink-600',
    hoverBorder: 'hover:border-pink-300',
  },
  blue: {
    pill: 'bg-blue-50 text-blue-700 border-blue-200',
    cta: 'text-blue-600',
    hoverBorder: 'hover:border-blue-300',
  },
  green: {
    pill: 'bg-green-50 text-green-700 border-green-200',
    cta: 'text-green-600',
    hoverBorder: 'hover:border-green-300',
  },
};

export const UnitsAndReachSection: React.FC = () => {
  const [openUnitId, setOpenUnitId] = useState<string | null>('4tn');
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);
  const { template } = useTemplate();
  const isTactical = template === 'tactical';
  const isEditorial = template === 'editorial';

  return (
    <div
      id="units"
      className={`border-t transition-colors duration-300 ${
        isTactical
          ? 'bg-[#070B14] border-slate-800 text-white'
          : isEditorial
            ? 'bg-[#FAF9F6] border-stone-200 text-slate-900'
            : 'bg-slate-50 border-slate-200 text-slate-900'
      }`}
    >
      {/* Wings & Battalions (4-Card Grid with official emblems from ncc.kumaraguru.in) */}
      <section className="py-20 lg:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="reveal-block text-center max-w-2xl mx-auto mb-12">
          <span
            className={`inline-block px-3.5 py-1 rounded-full border text-xs font-bold uppercase tracking-widest mb-3 ${
              isTactical
                ? 'bg-slate-900 border-slate-700 text-slate-300'
                : 'bg-white border-slate-200 text-slate-600'
            }`}
          >
            Organising Units
          </span>
          <h2 className={`text-3xl sm:text-4xl font-black tracking-tight ${isEditorial ? 'font-serif' : ''}`}>
            NCC Wings &amp; Battalions
          </h2>
          <p className={`mt-3 text-sm sm:text-base ${isTactical ? 'text-slate-400' : 'text-slate-600'}`}>
            Powered by the NCC units of Kumaraguru Institutions (KCT &amp; KIA).
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 items-start">
          {NCC_UNITS.map((unit) => {
            const isOpen = openUnitId === unit.id;
            const style = THEME_STYLES[unit.theme];

            return (
              <div
                key={unit.id}
                className={`rounded-3xl border p-5 shadow-sm hover:shadow-xl transition-all duration-300 ${style.hoverBorder} ${
                  isTactical ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200/90'
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span
                    className={`inline-block px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider border ${style.pill}`}
                  >
                    {unit.wing}
                  </span>
                </div>

                <div className="h-28 rounded-2xl overflow-hidden bg-slate-100 border border-slate-200/50 mb-4 flex items-center justify-center">
                  <img
                    src={unit.image}
                    alt={unit.name}
                    className="w-full h-full object-cover"
                  />
                </div>

                <h3 className="text-base font-black leading-snug">{unit.name}</h3>
                <p className={`mt-2 text-xs leading-relaxed ${isTactical ? 'text-slate-400' : 'text-slate-500'}`}>
                  {unit.shortDesc}
                </p>

                <button
                  type="button"
                  onClick={() => setOpenUnitId(isOpen ? null : unit.id)}
                  className={`mt-4 inline-flex items-center gap-1.5 text-xs font-bold ${
                    isTactical ? 'text-sky-400' : style.cta
                  }`}
                >
                  <span>{isOpen ? 'Hide Full Details' : 'Read Full Description'}</span>
                  {isOpen ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                </button>

                {isOpen && (
                  <div
                    className={`mt-4 pt-4 border-t space-y-2.5 text-xs leading-relaxed ${
                      isTactical ? 'border-slate-800 text-slate-300' : 'border-slate-100 text-slate-600'
                    }`}
                  >
                    <p>{unit.fullDesc}</p>
                    {unit.ano && (
                      <div
                        className={`px-3 py-2 rounded-xl border font-semibold ${
                          isTactical
                            ? 'bg-slate-950 border-slate-800 text-white'
                            : 'bg-slate-50 border-slate-200 text-slate-800'
                        }`}
                      >
                        ANO: {unit.ano}
                      </div>
                    )}
                    {unit.instagramUrl && (
                      <a
                        href={unit.instagramUrl}
                        target="_blank"
                        rel="noreferrer"
                        className={`inline-flex items-center gap-1 font-bold ${
                          isTactical ? 'text-sky-400 hover:text-orange-400' : 'text-slate-800 hover:text-blue-700'
                        }`}
                      >
                        <span>{unit.instagramHandle}</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* FAQ Accordion */}
      <section
        className={`py-16 border-y ${
          isTactical
            ? 'bg-[#0B1120] border-slate-800'
            : isEditorial
              ? 'bg-[#F5F2EB] border-stone-200'
              : 'bg-white border-slate-200'
        }`}
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="reveal-block text-center mb-10">
            <span
              className={`inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-widest mb-3 border ${
                isTactical
                  ? 'bg-sky-500/15 text-sky-300 border-sky-500/30'
                  : 'bg-blue-50 text-blue-700 border-blue-100'
              }`}
            >
              <HelpCircle className="w-3.5 h-3.5" />
              <span>Frequently Asked Questions</span>
            </span>
            <h2 className={`text-2xl sm:text-4xl font-black ${isEditorial ? 'font-serif' : ''}`}>
              Everything About DCE 2027
            </h2>
          </div>

          <div className="space-y-3">
            {FAQS.map((faq, idx) => {
              const isOpen = openFaqIdx === idx;
              return (
                <div
                  key={faq.question}
                  className={`rounded-2xl border overflow-hidden ${
                    isTactical
                      ? 'border-slate-800 bg-slate-900'
                      : 'border-slate-200 bg-slate-50/60'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                    className={`w-full px-6 py-4 text-left flex items-center justify-between gap-4 transition-colors ${
                      isTactical ? 'hover:bg-slate-800/80' : 'hover:bg-white'
                    }`}
                  >
                    <span className="text-sm sm:text-base font-bold">{faq.question}</span>
                    {isOpen ? (
                      <ChevronUp className="w-4 h-4 text-slate-400 shrink-0" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-slate-400 shrink-0" />
                    )}
                  </button>
                  {isOpen && (
                    <div
                      className={`px-6 pb-5 text-sm leading-relaxed border-t pt-3 ${
                        isTactical
                          ? 'bg-slate-950/60 border-slate-800 text-slate-300'
                          : 'bg-white border-slate-100 text-slate-600'
                      }`}
                    >
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Reach Us Section */}
      <section
        id="reach"
        className={`py-20 lg:py-24 ${
          isTactical ? 'bg-[#070B14]' : isEditorial ? 'bg-[#FAF9F6]' : 'bg-white'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="reveal-block grid lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5 space-y-6">
              <span
                className={`inline-block px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-widest border ${
                  isTactical
                    ? 'bg-orange-500/15 text-orange-300 border-orange-500/30'
                    : 'bg-orange-50 text-orange-700 border-orange-200'
                }`}
              >
                Get In Touch
              </span>
              <h2 className={`text-3xl sm:text-4xl font-black ${isEditorial ? 'font-serif' : ''}`}>Reach Us</h2>
              <p className={`text-sm sm:text-base leading-relaxed ${isTactical ? 'text-slate-300' : 'text-slate-600'}`}>
                Have questions regarding TriQuest, Warfare (Obstacle Training, Contingent Drill, Fitness Challenge), or
                partnerships? Connect with the NCC &amp; DCE organising team at Kumaraguru Institutions.
              </p>

              <div className="space-y-4">
                <a
                  href="mailto:ncc@kct.ac.in"
                  className={`flex items-center gap-4 p-4 rounded-2xl border transition-colors ${
                    isTactical
                      ? 'bg-slate-900 border-slate-800 hover:border-orange-500/50'
                      : 'bg-slate-50 border-slate-200 hover:border-orange-300'
                  }`}
                >
                  <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-orange-500 to-red-600 text-white flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Email Us</div>
                    <div className="text-sm font-bold">ncc@kct.ac.in</div>
                  </div>
                </a>

                <div
                  className={`flex items-start gap-4 p-4 rounded-2xl border ${
                    isTactical ? 'bg-slate-900 border-slate-800' : 'bg-slate-50 border-slate-200'
                  }`}
                >
                  <div className="w-11 h-11 rounded-xl bg-slate-800 text-white flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Campus Venue</div>
                    <div className="text-sm font-bold">
                      Kumaraguru College of Technology (KCT), Chinnavedampatti, Coimbatore, Tamil Nadu 641049
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-2">
                <div className="text-[11px] font-bold uppercase tracking-widest text-slate-400 mb-3">
                  Follow Official Digital Hub
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href="https://www.instagram.com/ncc_of_kumaraguru/"
                    target="_blank"
                    rel="noreferrer"
                    className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-colors ${
                      isTactical
                        ? 'bg-slate-900 border border-slate-800 text-slate-200 hover:border-pink-500'
                        : 'bg-slate-100 hover:bg-pink-50 hover:text-pink-700 text-slate-700'
                    }`}
                  >
                    <Instagram className="w-4 h-4" />
                    <span>@ncc_of_kumaraguru</span>
                  </a>
                  <a
                    href="https://www.linkedin.com/company/nccofkumaraguru/"
                    target="_blank"
                    rel="noreferrer"
                    className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-colors ${
                      isTactical
                        ? 'bg-slate-900 border border-slate-800 text-slate-200 hover:border-sky-500'
                        : 'bg-slate-100 hover:bg-blue-50 hover:text-blue-700 text-slate-700'
                    }`}
                  >
                    <Linkedin className="w-4 h-4" />
                    <span>NCC of Kumaraguru</span>
                  </a>
                  <a
                    href="https://ncc.kumaraguru.in/"
                    target="_blank"
                    rel="noreferrer"
                    className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-colors ${
                      isTactical
                        ? 'bg-slate-900 border border-slate-800 text-slate-200 hover:border-slate-500'
                        : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                    }`}
                  >
                    <ExternalLink className="w-4 h-4" />
                    <span>ncc.kumaraguru.in</span>
                  </a>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 relative">
              <div
                className="pointer-events-none absolute -inset-3 rounded-[2rem] bg-gradient-to-tr from-orange-200/40 via-blue-200/30 to-green-200/40 blur-2xl"
                aria-hidden="true"
              />
              <div className="relative rounded-3xl overflow-hidden border-4 border-white shadow-2xl bg-slate-100 h-[360px] sm:h-[420px]">
                <iframe
                  title="Kumaraguru College of Technology Map"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3915.4687340715345!2d76.98564437476982!3d11.07840100355166!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba8f81b7514a15f%3A0x155e29f8d14154fc!2sKumaraguru%20College%20of%20Technology!5e0!3m2!1sen!2sin!4v1769320563589!5m2!1sen!2sin"
                  className="w-full h-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
