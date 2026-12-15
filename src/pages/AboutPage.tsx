import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Compass, Target } from 'lucide-react';
import { CORE_CAPABILITIES, WHY_CHOOSE_GLOBENTRA } from '../data/globentraData';
import { useAppContext } from '../context/AppContext';
import { GLOBENTRA_LOGO_PATH } from '../lib/firebase';
import { usePageMetadata } from '../components/SeoTitle';

export const AboutPage: React.FC = () => {
  const { openRequirementModal, t, language } = useAppContext();

  usePageMetadata({
    title: 'About Us',
    description:
      'Learn about Globentra Global Trade Network — our vision, mission, multi-sector facilitation model, and PAN India and international reach.',
  });

  return (
    <div className="bg-slate-50 min-h-screen">
      <section className="bg-[#050B16] text-white py-14 lg:py-20 border-b border-white/10">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-8 space-y-5">
            <p className="text-xs font-semibold tracking-[0.16em] text-[#E2C06D] uppercase">
              {t.aboutPage.eyebrow}
            </p>
            <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight">
              {t.aboutPage.title}
            </h1>
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-3xl">
              {t.aboutPage.subtitle}
            </p>
          </div>
          <div className="lg:col-span-4 flex justify-start lg:justify-end">
            <img
              src={GLOBENTRA_LOGO_PATH}
              alt="Globentra Official Emblem"
              referrerPolicy="no-referrer"
              className="w-40 h-40 rounded-full object-cover border-2 border-[#C89B3C]"
            />
          </div>
        </div>
      </section>

      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-14 grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-[#0A1628] text-white rounded-2xl p-8 sm:p-10 space-y-4">
          <div className="flex items-center gap-2.5 text-[#E2C06D] text-xs font-semibold tracking-wider uppercase">
            <Compass className="w-4 h-4" />
            <span>{t.aboutPage.visionLabel}</span>
          </div>
          <p className="font-display text-xl sm:text-2xl font-semibold leading-snug">
            {t.aboutPage.visionText}
          </p>
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl p-8 sm:p-10 space-y-4">
          <div className="flex items-center gap-2.5 text-[#A67C22] text-xs font-semibold tracking-wider uppercase">
            <Target className="w-4 h-4" />
            <span>{t.aboutPage.missionLabel}</span>
          </div>
          <p className="font-display text-xl sm:text-2xl font-semibold text-[#0A1628] leading-snug">
            {t.aboutPage.missionText}
          </p>
        </div>
      </section>

      <section className="bg-white border-y border-slate-200 py-16">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="max-w-3xl space-y-2">
            <p className="text-xs font-semibold tracking-[0.16em] text-[#A67C22] uppercase">
              {t.aboutPage.approachEyebrow}
            </p>
            <h2 className="font-display text-3xl font-bold text-[#0A1628]">{t.aboutPage.approachTitle}</h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">{t.aboutPage.approachDesc}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {CORE_CAPABILITIES.map((c) => (
              <div key={c.index} className="p-6 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                <span className="font-mono text-xs font-bold text-[#A67C22]">{c.index}.</span>
                <h3 className="font-display text-lg font-bold text-[#0A1628]">
                  {language === 'hi' ? c.titleHi : c.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {language === 'hi' ? c.descriptionHi : c.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-2">
            <p className="text-xs font-semibold tracking-[0.16em] text-[#A67C22] uppercase">{t.whyChoose.eyebrow}</p>
            <h2 className="font-display text-3xl font-bold text-[#0A1628]">{t.whyChoose.title}</h2>
          </div>
          <div className="flex gap-3">
            <button
              type="button"
              onClick={() => openRequirementModal({})}
              className="px-5 py-2.5 rounded-lg gold-gradient-bg text-[#050B16] font-semibold text-xs cursor-pointer"
            >
              {t.nav.submitReq}
            </button>
            <Link
              to="/trade-partner"
              className="px-5 py-2.5 rounded-lg bg-[#0A1628] text-white font-semibold text-xs"
            >
              {t.nav.becomePartner}
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {WHY_CHOOSE_GLOBENTRA.map((w) => (
            <div key={w.title} className="bg-white border border-slate-200 rounded-xl p-6 space-y-2">
              <CheckCircle2 className="w-5 h-5 text-[#A67C22]" />
              <h3 className="font-display text-base font-bold text-[#0A1628]">
                {language === 'hi' ? w.titleHi : w.title}
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                {language === 'hi' ? w.descriptionHi : w.description}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
