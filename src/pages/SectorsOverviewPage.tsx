import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Search } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import { SectorArtwork, SectorIcon } from '../components/TradeVisuals';
import { usePageMetadata } from '../components/SeoTitle';

export const SectorsOverviewPage: React.FC = () => {
  const { sectors, openRequirementModal, t, language } = useAppContext();
  const [searchQuery, setSearchQuery] = useState('');

  usePageMetadata({
    title: t.nav.sectors,
    description: t.sectorsSection.subtitle,
  });

  const filtered = sectors.filter((s) => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return true;
    return (
      s.name.toLowerCase().includes(q) ||
      s.summary.toLowerCase().includes(q) ||
      s.categories.some((c) => c.toLowerCase().includes(q))
    );
  });

  return (
    <div className="bg-slate-50 min-h-screen">
      <section className="bg-[#050B16] text-white py-14 border-b border-white/10">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-3 max-w-3xl">
            <p className="text-xs font-semibold tracking-[0.16em] text-[#E2C06D] uppercase">
              {t.sectorsSection.eyebrow}
            </p>
            <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight">
              {t.sectorsSection.title}
            </h1>
            <p className="text-base text-slate-300 leading-relaxed">
              {t.sectorsSection.subtitle}
            </p>
          </div>

          <div className="w-full lg:w-80 relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={language === 'hi' ? 'सेक्टर या उत्पाद खोजें...' : 'Filter sectors or products...'}
              aria-label="Filter business sectors or products"
              className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-[#0C192E] border border-white/15 text-sm text-white placeholder:text-slate-400 focus:outline-none focus:border-[#C89B3C]"
            />
          </div>
        </div>
      </section>

      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-14">
        {filtered.length === 0 ? (
          <div className="bg-white border border-slate-200 rounded-xl p-10 text-center space-y-3">
            <p className="text-base font-semibold text-[#0A1628]">
              {language === 'hi' ? 'कोई संबंधित व्यापार क्षेत्र नहीं मिला' : 'No matching business sectors found'}
            </p>
            <p className="text-sm text-slate-500">
              {language === 'hi'
                ? 'सभी 11 सेक्टर देखने के लिए फ़िल्टर साफ़ करें।'
                : 'Clear your filter query to browse all 11 Globentra industry sectors.'}
            </p>
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              className="px-4 py-2 rounded-lg bg-[#0A1628] text-white text-xs font-semibold cursor-pointer"
            >
              {language === 'hi' ? 'फ़िल्टर हटाएं' : 'Reset Filter'}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((sector) => (
              <article
                key={sector.slug}
                className="bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col hover:border-[#C89B3C] transition-colors"
              >
                <div className="h-44 relative bg-[#071224]">
                  <SectorArtwork slug={sector.slug} />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#050B16]/90 via-transparent to-transparent" />
                  <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-white">
                    <span className="font-mono text-xs text-[#E2C06D]">
                      {t.sectorsSection.sectorPrefix} {sector.indexNumber}
                    </span>
                    <SectorIcon slug={sector.slug} className="w-5 h-5 text-[#E2C06D]" />
                  </div>
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
                  <div className="space-y-3">
                    <h2 className="font-display text-xl font-bold text-[#0A1628]">{sector.name}</h2>
                    <p className="text-sm text-slate-600 leading-relaxed">{sector.summary}</p>
                    <ul className="space-y-1.5 pt-2 text-xs text-slate-600">
                      {sector.categories.slice(0, 5).map((cat) => (
                        <li key={cat} className="flex items-start gap-2">
                          <span className="text-[#A67C22] font-bold">·</span>
                          <span>{cat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                    <Link
                      to={`/sectors/${sector.slug}`}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0A1628] hover:text-[#A67C22] whitespace-nowrap"
                    >
                      {t.sectorsSection.exploreMore}
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                    <button
                      type="button"
                      onClick={() => openRequirementModal({ sectorSlug: sector.slug })}
                      className="px-3.5 py-2 rounded-lg gold-gradient-bg text-[#050B16] text-xs font-semibold whitespace-nowrap cursor-pointer"
                    >
                      {t.sectorsSection.applyNow}
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};
