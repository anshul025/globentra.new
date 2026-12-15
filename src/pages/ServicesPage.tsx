import React from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { OUR_SERVICES } from '../data/globentraData';
import { useAppContext } from '../context/AppContext';
import { usePageMetadata } from '../components/SeoTitle';

export const ServicesPage: React.FC = () => {
  const { openRequirementModal, t } = useAppContext();

  usePageMetadata({
    title: 'Our Services',
    description:
      'Explore Globentra B2B facilitation services: lead generation, sourcing & procurement, project coordination, documentation, financial facilitation, and supply chain support.',
  });

  return (
    <div className="bg-slate-50 min-h-screen">
      <section className="bg-[#050B16] text-white py-14 lg:py-20 border-b border-white/10">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <p className="text-xs font-semibold tracking-[0.16em] text-[#E2C06D] uppercase">
            {t.servicesPage.eyebrow}
          </p>
          <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight">{t.servicesPage.title}</h1>
          <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-3xl">
            {t.servicesPage.subtitle}
          </p>
        </div>
      </section>

      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {OUR_SERVICES.map((service) => (
            <article
              key={service.index}
              className="bg-white border border-slate-200 rounded-xl p-7 flex flex-col justify-between space-y-6 hover:border-[#C89B3C] transition-colors"
            >
              <div className="space-y-3">
                <div className="font-mono text-xs font-semibold text-[#A67C22]">{service.index}.</div>
                <h2 className="font-display text-xl font-bold text-[#0A1628]">{service.title}</h2>
                <p className="text-sm text-slate-600 leading-relaxed">{service.description}</p>
                <ul className="space-y-2 pt-2">
                  {service.deliverables.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-xs text-slate-700">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#A67C22] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                onClick={() =>
                  openRequirementModal({
                    prefillService: service.title,
                    prefillTitle: `Request Service — ${service.title}`,
                  })
                }
                className="inline-flex items-center gap-2 text-xs font-semibold text-[#0A1628] hover:text-[#A67C22] pt-4 border-t border-slate-100 cursor-pointer"
              >
                {t.servicesPage.requestService}
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
};
