import React, { useState } from 'react';
import { ArrowRight, Building2, PackageCheck } from 'lucide-react';
import { BUYER_SELLER_STEPS } from '../data/globentraData';
import { useAppContext } from '../context/AppContext';
import { RequirementApplicationForm } from '../components/RequirementApplicationForm';
import { usePageMetadata } from '../components/SeoTitle';
import { ApplicantType } from '../types/globentra';

export const NetworkPage: React.FC = () => {
  const { t, language } = useAppContext();
  const [selectedRole, setSelectedRole] = useState<ApplicantType>('Buyer');

  usePageMetadata({
    title: 'Buyer-Seller Network',
    description:
      'Find the right business partner with Globentra. Submit buyer requirements or register as a seller, manufacturer, supplier, or service provider.',
  });

  const scrollToForm = (role: ApplicantType) => {
    setSelectedRole(role);
    const el = document.getElementById('network-application-form');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="bg-slate-50 min-h-screen">
      <section className="bg-[#050B16] text-white py-14 lg:py-20 border-b border-white/10">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
          <p className="text-xs font-semibold tracking-[0.16em] text-[#E2C06D] uppercase">
            {t.networkSection.eyebrow}
          </p>
          <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight max-w-3xl">
            {t.networkSection.title}
          </h1>
          <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
            {t.networkSection.subtitle}
          </p>
        </div>
      </section>

      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-10">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          {BUYER_SELLER_STEPS.map((item) => (
            <div key={item.step} className="bg-white border border-slate-200 rounded-xl p-5 space-y-2">
              <div className="font-mono text-xs font-semibold text-[#A67C22]">{item.step}</div>
              <h3 className="font-display text-base font-bold text-[#0A1628]">
                {language === 'hi' ? item.titleHi : item.title}
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                {language === 'hi' ? item.descriptionHi : item.description}
              </p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 pt-4">
          <div
            className={`rounded-2xl p-8 border transition-colors ${
              selectedRole === 'Buyer'
                ? 'bg-[#0A1628] text-white border-[#C89B3C]'
                : 'bg-white text-slate-900 border-slate-200'
            }`}
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold tracking-wider text-[#C89B3C] uppercase">
                  {t.networkSection.buyerTag}
                </span>
                <PackageCheck className="w-6 h-6 text-[#C89B3C]" />
              </div>
              <h2 className="font-display text-2xl font-bold">{t.networkSection.buyerTitle}</h2>
              <p className={`text-sm leading-relaxed ${selectedRole === 'Buyer' ? 'text-slate-300' : 'text-slate-600'}`}>
                {t.networkSection.buyerDesc}
              </p>
              <button
                type="button"
                onClick={() => scrollToForm('Buyer')}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg gold-gradient-bg text-[#050B16] font-semibold text-sm cursor-pointer"
              >
                {t.networkSection.buyerBtn}
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div
            className={`rounded-2xl p-8 border transition-colors ${
              selectedRole === 'Supplier' || selectedRole === 'Seller'
                ? 'bg-[#0A1628] text-white border-[#C89B3C]'
                : 'bg-white text-slate-900 border-slate-200'
            }`}
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold tracking-wider text-[#C89B3C] uppercase">
                  {t.networkSection.sellerTag}
                </span>
                <Building2 className="w-6 h-6 text-[#C89B3C]" />
              </div>
              <h2 className="font-display text-2xl font-bold">{t.networkSection.sellerTitle}</h2>
              <p
                className={`text-sm leading-relaxed ${
                  selectedRole === 'Supplier' || selectedRole === 'Seller' ? 'text-slate-300' : 'text-slate-600'
                }`}
              >
                {t.networkSection.sellerDesc}
              </p>
              <button
                type="button"
                onClick={() => scrollToForm('Supplier')}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg gold-gradient-bg text-[#050B16] font-semibold text-sm cursor-pointer"
              >
                {t.networkSection.sellerBtn}
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      <section id="network-application-form" className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-20 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h2 className="font-display text-2xl font-bold text-[#0A1628]">
            {selectedRole === 'Buyer' ? t.networkSection.buyerBtn : t.networkSection.sellerBtn}
          </h2>

          <div className="flex items-center gap-1 p-1 bg-slate-200 rounded-lg">
            <button
              type="button"
              onClick={() => setSelectedRole('Buyer')}
              className={`px-3.5 py-1.5 rounded-md text-xs font-semibold cursor-pointer transition-colors ${
                selectedRole === 'Buyer' ? 'bg-white text-[#0A1628]' : 'text-slate-600'
              }`}
            >
              Buyer
            </button>
            <button
              type="button"
              onClick={() => setSelectedRole('Supplier')}
              className={`px-3.5 py-1.5 rounded-md text-xs font-semibold cursor-pointer transition-colors ${
                selectedRole === 'Supplier' ? 'bg-white text-[#0A1628]' : 'text-slate-600'
              }`}
            >
              Seller / Supplier
            </button>
          </div>
        </div>

        <RequirementApplicationForm initialApplicantType={selectedRole} />
      </section>
    </div>
  );
};
