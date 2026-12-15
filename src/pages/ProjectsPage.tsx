import React, { useState } from 'react';
import { ArrowRight, Info, MapPin } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import { usePageMetadata } from '../components/SeoTitle';

const PROJECT_CATEGORIES = [
  'All Categories',
  'Infrastructure Projects',
  'Industrial Projects',
  'Government Projects',
  'Renewable Energy Projects',
  'Agricultural Projects',
  'Food Processing Projects',
  'Healthcare Infrastructure',
  'IT and Digital Transformation',
  'PPP and Institutional Projects',
  'Business Expansion and Investment Opportunities',
];

export const ProjectsPage: React.FC = () => {
  const { projects, projectsLoading, openRequirementModal, t, language } = useAppContext();
  const [selectedCategory, setSelectedCategory] = useState('All Categories');

  usePageMetadata({
    title: t.projectsPage.title,
    description: t.projectsPage.subtitle,
  });

  const filtered =
    selectedCategory === 'All Categories'
      ? projects
      : projects.filter((p) => p.category === selectedCategory);

  const hasIllustrativeOnly = projects.every((p) => p.isIllustrative);

  return (
    <div className="bg-slate-50 min-h-screen">
      <section className="bg-[#050B16] text-white py-14 border-b border-white/10">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <p className="text-xs font-semibold tracking-[0.16em] text-[#E2C06D] uppercase">
            {t.projectsPage.eyebrow}
          </p>
          <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight">
            {t.projectsPage.title}
          </h1>
          <p className="text-base text-slate-300 leading-relaxed max-w-3xl">
            {t.projectsPage.subtitle}
          </p>
        </div>
      </section>

      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
        {hasIllustrativeOnly && (
          <div className="bg-white border border-amber-200 rounded-xl p-4 sm:p-5 flex items-start gap-3 text-xs sm:text-sm text-slate-700">
            <Info className="w-5 h-5 text-[#A67C22] shrink-0 mt-0.5" />
            <div>
              <strong className="text-[#0A1628]">{t.projectsPage.illustrativeLabel}</strong>{' '}
              {t.projectsPage.illustrativeDesc}
            </div>
          </div>
        )}

        {/* Filter Bar */}
        <div className="flex flex-wrap gap-2">
          {PROJECT_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`px-3.5 py-2 rounded-lg text-xs font-semibold cursor-pointer transition-colors ${
                selectedCategory === cat
                  ? 'bg-[#0A1628] text-[#E2C06D]'
                  : 'bg-white border border-slate-200 text-slate-700 hover:border-slate-400'
              }`}
            >
              {cat === 'All Categories' && language === 'hi' ? 'सभी श्रेणियाँ' : cat}
            </button>
          ))}
        </div>

        {projectsLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((n) => (
              <div key={n} className="h-56 bg-white border border-slate-200 rounded-xl p-6 animate-pulse" />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div className="bg-white border border-slate-200 rounded-xl p-10 text-center space-y-3">
            <p className="font-semibold text-[#0A1628]">
              {language === 'hi'
                ? `${selectedCategory} के अंतर्गत कोई अवसर सूचीबद्ध नहीं है`
                : `No opportunities listed under ${selectedCategory}`}
            </p>
            <button
              type="button"
              onClick={() => setSelectedCategory('All Categories')}
              className="px-4 py-2 rounded-lg bg-[#0A1628] text-white text-xs font-semibold cursor-pointer"
            >
              {language === 'hi' ? 'सभी श्रेणियाँ देखें' : 'Show All Categories'}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((proj) => (
              <article
                key={proj.id}
                className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between space-y-5 hover:border-[#C89B3C] transition-colors"
              >
                <div className="space-y-3">
                  <div className="text-xs text-slate-500 font-medium">
                    <span>{proj.category}</span>
                    <span aria-hidden="true"> · </span>
                    <span className={proj.isIllustrative ? 'text-[#A67C22] font-semibold' : 'text-emerald-700 font-semibold'}>
                      {proj.projectStatus}
                    </span>
                  </div>

                  <h2 className="font-display text-lg font-bold text-[#0A1628] leading-snug">{proj.title}</h2>

                  <p className="text-sm text-slate-600 leading-relaxed">{proj.shortDescription}</p>
                </div>

                <div className="pt-4 border-t border-slate-100 space-y-4">
                  <div className="flex items-center justify-between text-xs text-slate-500">
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-[#A67C22]" />
                      {proj.location || 'Location on Request'}
                    </span>
                    {proj.estimatedScale && <span className="font-mono">{proj.estimatedScale}</span>}
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      openRequirementModal({
                        sectorSlug: 'project-business-connections',
                        prefillService: proj.category,
                        prefillTitle: `${t.projectsPage.enquireNow}: ${proj.title}`,
                      })
                    }
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#0A1628] hover:bg-[#14294A] text-white text-xs font-semibold cursor-pointer transition-colors"
                  >
                    {t.projectsPage.enquireNow}
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};
