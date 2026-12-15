import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import { SectorArtwork, SectorIcon } from '../components/TradeVisuals';
import { usePageMetadata } from '../components/SeoTitle';

export const SectorDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { sectors, openRequirementModal, t, language } = useAppContext();

  const sector = sectors.find((s) => s.slug === slug);

  usePageMetadata({
    title: sector ? sector.name : 'Sector Not Found',
    description: sector?.summary || 'Explore Globentra business sector facilitation.',
  });

  if (!sector) {
    return (
      <div className="min-h-[65vh] bg-slate-50 flex items-center justify-center px-6">
        <div className="max-w-md w-full bg-white border border-slate-200 rounded-xl p-8 text-center space-y-4">
          <h1 className="font-display text-2xl font-bold text-[#0A1628]">
            {language === 'hi' ? 'सेक्टर नहीं मिला' : 'Sector Not Found'}
          </h1>
          <p className="text-sm text-slate-600">
            {language === 'hi'
              ? 'अनुरोधित व्यापार क्षेत्र उपलब्ध नहीं है। नीचे दिए गए सभी 11 सेक्टर देखें।'
              : 'The requested business sector could not be located. Browse our 11 active sectors below.'}
          </p>
          <Link
            to="/sectors"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#0A1628] text-white text-sm font-semibold"
          >
            {t.nav.allSectors}
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-slate-50 min-h-screen">
      {/* Sector Hero */}
      <section className="bg-[#050B16] text-white border-b border-white/10 py-14 lg:py-18">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            to="/sectors"
            className="inline-flex items-center gap-2 text-xs font-medium text-slate-300 hover:text-[#E2C06D] mb-6 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            {t.nav.allSectors}
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-5">
              <div className="flex items-center gap-2.5 text-xs font-mono text-[#E2C06D]">
                <SectorIcon slug={sector.slug} className="w-4 h-4" />
                <span>
                  {t.sectorsSection.sectorPrefix} {sector.indexNumber} · {sector.tagline}
                </span>
              </div>

              <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-white">
                {sector.name}
              </h1>

              <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
                {sector.extendedOverview}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => openRequirementModal({ sectorSlug: sector.slug })}
                  className="px-6 py-3.5 rounded-lg gold-gradient-bg text-[#050B16] font-semibold text-sm whitespace-nowrap cursor-pointer transition-transform active:scale-95"
                >
                  {t.sectorsSection.applyNow} — {sector.shortTitle}
                </button>
                {sector.slug === 'metals-scrap' && (
                  <Link
                    to="/metal-rates"
                    className="px-5 py-3.5 rounded-lg border border-[#C89B3C]/70 text-[#E2C06D] hover:bg-[#C89B3C]/10 text-sm font-semibold whitespace-nowrap transition-colors"
                  >
                    {t.nav.metalRates}
                  </Link>
                )}
              </div>
            </div>

            <div className="lg:col-span-5 h-64 sm:h-72 rounded-xl overflow-hidden border border-white/15 bg-[#071224]">
              <SectorArtwork slug={sector.slug} />
            </div>
          </div>
        </div>
      </section>

      {/* Product Categories & Facilitation Capabilities */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20 space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Categories */}
          <div className="lg:col-span-6 bg-white border border-slate-200 rounded-xl p-8 space-y-6">
            <div className="space-y-1.5">
              <p className="text-xs font-semibold tracking-[0.16em] text-[#A67C22] uppercase">
                {language === 'hi' ? 'उत्पाद, सामग्री और श्रेणियाँ' : 'Products, Materials & Verticals'}
              </p>
              <h2 className="font-display text-2xl font-bold text-[#0A1628]">
                {language === 'hi' ? 'शामिल श्रेणियाँ' : 'Covered Categories'}
              </h2>
            </div>

            <ul className="divide-y divide-slate-100">
              {sector.categories.map((cat, idx) => (
                <li key={cat} className="py-3 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs text-[#A67C22] tabular-nums">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span className="text-sm font-medium text-slate-800">{cat}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      openRequirementModal({
                        sectorSlug: sector.slug,
                        prefillService: cat,
                      })
                    }
                    className="text-xs font-semibold text-[#0A1628] hover:text-[#A67C22] whitespace-nowrap cursor-pointer"
                  >
                    {t.projectsPage.enquireNow}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Capabilities & Participants */}
          <div className="lg:col-span-6 space-y-6">
            <div className="bg-white border border-slate-200 rounded-xl p-8 space-y-5">
              <div className="space-y-1.5">
                <p className="text-xs font-semibold tracking-[0.16em] text-[#A67C22] uppercase">
                  {language === 'hi' ? 'ग्लोबेंट्रा की भूमिका' : 'Globentra Role'}
                </p>
                <h2 className="font-display text-2xl font-bold text-[#0A1628]">
                  {language === 'hi' ? 'सेक्टर फैसिलिटेशन क्षमताएँ' : 'Sector Facilitation Capabilities'}
                </h2>
              </div>
              <ul className="space-y-3.5">
                {sector.capabilities.map((cap) => (
                  <li key={cap} className="flex items-start gap-3 text-sm text-slate-700 leading-relaxed">
                    <CheckCircle2 className="w-4 h-4 text-[#A67C22] shrink-0 mt-0.5" />
                    <span>{cap}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-[#0A1628] text-white rounded-xl p-8 space-y-5">
              <div className="space-y-1.5">
                <p className="text-xs font-semibold tracking-[0.16em] text-[#E2C06D] uppercase">
                  {language === 'hi' ? 'कौन आवेदन कर सकता है' : 'Who Should Apply'}
                </p>
                <h3 className="font-display text-xl font-bold">
                  {language === 'hi' ? 'लक्षित नेटवर्क भागीदार' : 'Target Network Participants'}
                </h3>
              </div>
              <p className="text-sm text-slate-300 leading-relaxed">
                {sector.targetParticipants.join(' · ')}
              </p>
              <div className="pt-2 border-t border-white/10 space-y-3">
                <p className="text-xs text-slate-400">
                  {language === 'hi'
                    ? `हमारा आवेदन फॉर्म ${sector.shortTitle} सेक्टर के लिए आवश्यक विवरण एकत्र करता है:`
                    : `Our streamlined intake form collects key ${sector.shortTitle} specifics:`}{' '}
                  {sector.dynamicFields.map((f) => f.label).join(', ')}.
                </p>
                <button
                  type="button"
                  onClick={() => openRequirementModal({ sectorSlug: sector.slug })}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-lg gold-gradient-bg text-[#050B16] font-semibold text-sm cursor-pointer"
                >
                  {t.sectorsSection.applyNow} — {sector.shortTitle}
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Other Sectors Navigation */}
        <div className="pt-8 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4">
          <span className="text-sm font-semibold text-[#0A1628]">
            {language === 'hi' ? 'अन्य व्यापार क्षेत्र देखें:' : 'Explore Other Sectors:'}
          </span>
          <div className="flex flex-wrap gap-2">
            {sectors
              .filter((s) => s.slug !== sector.slug)
              .slice(0, 5)
              .map((other) => (
                <Link
                  key={other.slug}
                  to={`/sectors/${other.slug}`}
                  className="px-3.5 py-2 rounded-lg bg-white border border-slate-200 hover:border-[#C89B3C] text-xs font-medium text-slate-700 hover:text-[#0A1628] transition-colors"
                >
                  {other.shortTitle}
                </Link>
              ))}
          </div>
        </div>
      </section>
    </div>
  );
};
