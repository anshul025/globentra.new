import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Globe2, ShieldCheck } from 'lucide-react';
import {
  BUYER_SELLER_STEPS,
  CORE_CAPABILITIES,
  WHY_CHOOSE_GLOBENTRA,
} from '../data/globentraData';
import { useAppContext } from '../context/AppContext';
import { GLOBENTRA_LOGO_PATH } from '../lib/firebase';
import { GlobalTradeHeroVisual, SectorArtwork, SectorIcon } from '../components/TradeVisuals';
import { usePageMetadata } from '../components/SeoTitle';

export const HomePage: React.FC = () => {
  const { sectors, openRequirementModal, t, language } = useAppContext();

  usePageMetadata({
    title: 'Connect • Trade • Grow',
    description:
      'Globentra — Global Trade Network. Multi-sector B2B business facilitation, buyer-seller networking, procurement, and project integration across India and global markets.',
  });

  return (
    <div className="bg-slate-50 text-slate-900">
      {/* 1. Hero Section */}
      <section className="bg-[#050B16] text-white border-b border-white/10">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
              <div className="flex items-center gap-3.5">
                <img
                  src={GLOBENTRA_LOGO_PATH}
                  alt="Globentra Global Trade Network"
                  referrerPolicy="no-referrer"
                  className="w-12 h-12 rounded-full object-cover border border-[#C89B3C]/80 shrink-0"
                />
                <div className="text-xs font-medium tracking-[0.16em] text-[#E2C06D] uppercase">
                  {t.hero.eyebrow}
                </div>
              </div>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-[52px] font-bold tracking-tight leading-[1.12] text-white">
                {t.hero.headline}
              </h1>

              <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
                {t.hero.subtext}
              </p>

              <p className="text-sm text-slate-400 leading-relaxed max-w-xl">
                {t.hero.desc}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => openRequirementModal({})}
                  className="px-6 py-3.5 rounded-lg gold-gradient-bg text-[#050B16] font-semibold text-sm whitespace-nowrap cursor-pointer transition-transform active:scale-95"
                >
                  {t.hero.ctaPrimary}
                </button>
                <a
                  href="#business-sectors"
                  className="px-5 py-3.5 rounded-lg bg-white/10 hover:bg-white/15 text-white border border-white/15 font-semibold text-sm whitespace-nowrap transition-colors"
                >
                  {t.hero.ctaSecondary}
                </a>
                <Link
                  to="/trade-partner"
                  className="px-5 py-3.5 rounded-lg border border-[#C89B3C]/70 text-[#E2C06D] hover:bg-[#C89B3C]/10 font-semibold text-sm whitespace-nowrap transition-colors"
                >
                  {t.hero.ctaTertiary}
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6 flex items-stretch">
              <GlobalTradeHeroVisual />
            </div>
          </div>
        </div>
      </section>

      {/* 2. About Globentra & Core Facilitation Pillars */}
      <section className="py-16 lg:py-24 bg-white border-b border-slate-200">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-5 space-y-5 lg:sticky lg:top-24">
              <p className="text-xs font-semibold tracking-[0.16em] text-[#A67C22] uppercase">
                {t.aboutSection.eyebrow}
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0A1628] tracking-tight">
                {t.aboutSection.title}
              </h2>
              <p className="text-base text-slate-600 leading-relaxed">{t.aboutSection.p1}</p>
              <p className="text-sm text-slate-600 leading-relaxed">{t.aboutSection.p2}</p>
              <div className="pt-2 flex flex-wrap gap-3">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#0A1628] hover:text-[#A67C22] transition-colors"
                >
                  {t.aboutSection.readMore}
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <span aria-hidden="true" className="text-slate-300">/</span>
                <Link
                  to="/services"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#A67C22] hover:text-[#0A1628] transition-colors"
                >
                  {t.aboutSection.viewServices}
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7 divide-y divide-slate-200 border-t border-b border-slate-200">
              {CORE_CAPABILITIES.map((cap) => (
                <div key={cap.index} className="py-5 flex items-start gap-5">
                  <span className="font-mono text-sm font-semibold text-[#A67C22] tabular-nums pt-0.5 shrink-0">
                    {cap.index}.
                  </span>
                  <div className="space-y-1">
                    <h3 className="font-display text-lg font-semibold text-[#0A1628]">
                      {language === 'hi' ? cap.titleHi : cap.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {language === 'hi' ? cap.descriptionHi : cap.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. Our Business Sectors (11 Dedicated Sectors) */}
      <section id="business-sectors" className="py-16 lg:py-24 bg-slate-50 border-b border-slate-200">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-3 max-w-2xl">
              <p className="text-xs font-semibold tracking-[0.16em] text-[#A67C22] uppercase">
                {t.sectorsSection.eyebrow}
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0A1628] tracking-tight">
                {t.sectorsSection.title}
              </h2>
              <p className="text-base text-slate-600 leading-relaxed">{t.sectorsSection.subtitle}</p>
            </div>
            <Link
              to="/sectors"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-slate-300 bg-white hover:border-[#0A1628] text-sm font-semibold text-[#0A1628] whitespace-nowrap self-start md:self-auto transition-colors"
            >
              {t.sectorsSection.viewAll}
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {sectors.map((sector) => (
              <article
                key={sector.slug}
                className="bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col hover:border-[#C89B3C] transition-colors"
              >
                <div className="h-44 w-full bg-[#071224] relative overflow-hidden">
                  <SectorArtwork slug={sector.slug} />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#050B16]/90 via-[#050B16]/25 to-transparent" />
                  <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-white">
                    <span className="font-mono text-xs text-[#E2C06D] tabular-nums">
                      {t.sectorsSection.sectorPrefix} {sector.indexNumber}
                    </span>
                    <SectorIcon slug={sector.slug} className="w-5 h-5 text-[#E2C06D]" />
                  </div>
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
                  <div className="space-y-2.5">
                    <h3 className="font-display text-xl font-bold text-[#0A1628]">{sector.name}</h3>
                    <p className="text-sm text-slate-600 leading-relaxed">{sector.summary}</p>
                    <p className="text-xs text-slate-500 pt-1">
                      {sector.categories.slice(0, 4).join(' · ')}
                      {sector.categories.length > 4 ? ` · +${sector.categories.length - 4}` : ''}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                    <Link
                      to={`/sectors/${sector.slug}`}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0A1628] hover:text-[#A67C22] whitespace-nowrap transition-colors"
                    >
                      {t.sectorsSection.exploreMore}
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                    <button
                      type="button"
                      onClick={() => openRequirementModal({ sectorSlug: sector.slug })}
                      className="px-3.5 py-2 rounded-lg bg-[#0A1628] hover:bg-[#14294A] text-white text-xs font-semibold whitespace-nowrap cursor-pointer transition-colors"
                    >
                      {t.sectorsSection.applyNow}
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Core Buyer-Seller Network Section */}
      <section className="py-16 lg:py-24 bg-[#071224] text-white border-b border-white/10">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          <div className="max-w-3xl space-y-3">
            <p className="text-xs font-semibold tracking-[0.16em] text-[#E2C06D] uppercase">
              {t.networkSection.eyebrow}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white tracking-tight">
              {t.networkSection.title}
            </h2>
            <p className="text-base text-slate-300 leading-relaxed">{t.networkSection.subtitle}</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {BUYER_SELLER_STEPS.map((item) => (
              <div key={item.step} className="bg-[#0B1A33] border border-white/10 rounded-xl p-5 space-y-2.5">
                <div className="font-mono text-xs font-semibold text-[#E2C06D]">{item.step}</div>
                <h3 className="font-display text-base font-bold text-white">
                  {language === 'hi' ? item.titleHi : item.title}
                </h3>
                <p className="text-xs text-slate-300 leading-relaxed">
                  {language === 'hi' ? item.descriptionHi : item.description}
                </p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-[#0C1D38] border border-[#C89B3C]/40 rounded-xl p-8 flex flex-col justify-between space-y-6">
              <div className="space-y-3">
                <div className="text-xs font-semibold tracking-wider text-[#E2C06D] uppercase">
                  {t.networkSection.buyerTag}
                </div>
                <h3 className="font-display text-2xl font-bold text-white">{t.networkSection.buyerTitle}</h3>
                <p className="text-sm text-slate-300 leading-relaxed">{t.networkSection.buyerDesc}</p>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => openRequirementModal({ applicantType: 'Buyer' })}
                  className="px-5 py-3 rounded-lg gold-gradient-bg text-[#050B16] font-semibold text-sm whitespace-nowrap cursor-pointer"
                >
                  {t.networkSection.buyerBtn}
                </button>
                <Link
                  to="/network"
                  className="px-4 py-3 rounded-lg border border-white/20 hover:border-white/40 text-sm font-medium text-white whitespace-nowrap transition-colors"
                >
                  {t.networkSection.howWorks}
                </Link>
              </div>
            </div>

            <div className="bg-[#0C1D38] border border-white/15 rounded-xl p-8 flex flex-col justify-between space-y-6">
              <div className="space-y-3">
                <div className="text-xs font-semibold tracking-wider text-[#E2C06D] uppercase">
                  {t.networkSection.sellerTag}
                </div>
                <h3 className="font-display text-2xl font-bold text-white">{t.networkSection.sellerTitle}</h3>
                <p className="text-sm text-slate-300 leading-relaxed">{t.networkSection.sellerDesc}</p>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => openRequirementModal({ applicantType: 'Supplier' })}
                  className="px-5 py-3 rounded-lg bg-white text-[#050B16] hover:bg-slate-100 font-semibold text-sm whitespace-nowrap cursor-pointer transition-colors"
                >
                  {t.networkSection.sellerBtn}
                </button>
                <Link
                  to="/network"
                  className="px-4 py-3 rounded-lg border border-white/20 hover:border-white/40 text-sm font-medium text-white whitespace-nowrap transition-colors"
                >
                  {t.networkSection.exploreNet}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Why Choose Globentra */}
      <section className="py-16 lg:py-24 bg-white border-b border-slate-200">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-semibold tracking-[0.16em] text-[#A67C22] uppercase">
              {t.whyChoose.eyebrow}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0A1628] tracking-tight">
              {t.whyChoose.title}
            </h2>
            <p className="text-base text-slate-600 leading-relaxed">{t.whyChoose.subtitle}</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {WHY_CHOOSE_GLOBENTRA.map((item) => (
              <div
                key={item.title}
                className="p-6 rounded-xl bg-slate-50 border border-slate-200 space-y-2.5"
              >
                <CheckCircle2 className="w-5 h-5 text-[#A67C22]" />
                <h3 className="font-display text-base font-bold text-[#0A1628]">
                  {language === 'hi' ? item.titleHi : item.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {language === 'hi' ? item.descriptionHi : item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Trade Partner Membership & Daily Metal Rates Callout */}
      <section className="py-16 lg:py-20 bg-slate-100">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-7 bg-[#0A1628] text-white rounded-2xl p-8 sm:p-10 flex flex-col justify-between space-y-6">
            <div className="space-y-3">
              <p className="text-xs font-semibold tracking-[0.16em] text-[#E2C06D] uppercase">
                {t.membershipCallout.eyebrow}
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">
                {t.membershipCallout.title}
              </h2>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-xl">
                {t.membershipCallout.desc}
              </p>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-6 pt-4 border-t border-white/10">
              <div className="flex items-center gap-6">
                <div>
                  <div className="text-xs text-slate-400">{t.membershipCallout.feeLabel}</div>
                  <div className="font-mono text-2xl font-bold text-[#E2C06D] tabular-nums">₹15,000</div>
                </div>
                <div className="h-9 w-px bg-white/15" />
                <div>
                  <div className="text-xs text-slate-400">{t.membershipCallout.validityLabel}</div>
                  <div className="font-mono text-2xl font-bold text-white tabular-nums">
                    {t.membershipCallout.validityValue}
                  </div>
                </div>
              </div>
              <Link
                to="/trade-partner"
                className="px-5 py-3 rounded-lg gold-gradient-bg text-[#050B16] font-semibold text-sm whitespace-nowrap"
              >
                {t.membershipCallout.exploreBtn}
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 bg-white border border-slate-200 rounded-2xl p-8 sm:p-10 flex flex-col justify-between space-y-6">
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-[#A67C22] text-xs font-semibold tracking-[0.16em] uppercase">
                <Globe2 className="w-4 h-4" />
                <span>{t.nav.metalRates}</span>
              </div>
              <h3 className="font-display text-2xl font-bold text-[#0A1628]">
                {t.membershipCallout.ratesTitle}
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">{t.membershipCallout.ratesDesc}</p>
            </div>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                to="/metal-rates"
                className="px-4 py-2.5 rounded-lg bg-[#0A1628] hover:bg-[#14294A] text-white text-xs font-semibold whitespace-nowrap transition-colors"
              >
                {t.membershipCallout.viewRates}
              </Link>
              <Link
                to="/projects"
                className="px-4 py-2.5 rounded-lg border border-slate-300 hover:border-[#0A1628] text-[#0A1628] text-xs font-semibold whitespace-nowrap transition-colors"
              >
                {t.membershipCallout.viewProjects}
              </Link>
            </div>
            <div className="flex items-center gap-2 text-xs text-slate-500 pt-2 border-t border-slate-100">
              <ShieldCheck className="w-4 h-4 text-[#A67C22] shrink-0" />
              <span>{t.membershipCallout.adminNote}</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
