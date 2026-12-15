import React from 'react';
import { Link } from 'react-router-dom';
import { GLOBENTRA_LOGO_PATH } from '../lib/firebase';
import { useAppContext } from '../context/AppContext';

export const Footer: React.FC = () => {
  const { sectors, siteSettings, openRequirementModal, t } = useAppContext();

  return (
    <footer className="bg-[#050B16] text-slate-300 border-t border-white/10">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Brand Summary */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <img
                src={GLOBENTRA_LOGO_PATH}
                alt="Globentra Official Emblem"
                referrerPolicy="no-referrer"
                className="w-12 h-12 rounded-full object-cover border border-[#C89B3C]/80"
              />
              <div>
                <div className="font-display text-lg font-bold tracking-wider text-white">GLOBENTRA</div>
                <div className="text-xs tracking-widest text-slate-400 uppercase">Global Trade Network</div>
              </div>
            </div>
            <p className="text-xs font-semibold tracking-[0.22em] text-[#E2C06D]">
              CONNECT • TRADE • GROW
            </p>
            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">{t.footer.desc}</p>
            <div className="flex flex-wrap gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => openRequirementModal({})}
                className="px-4 py-2 rounded-lg gold-gradient-bg text-[#050B16] font-semibold text-xs whitespace-nowrap cursor-pointer"
              >
                {t.nav.submitReq}
              </button>
              <Link
                to="/trade-partner"
                className="px-4 py-2 rounded-lg border border-white/20 text-white hover:border-[#C89B3C] text-xs font-semibold whitespace-nowrap transition-colors"
              >
                {t.nav.becomePartner}
              </Link>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="font-display text-sm font-semibold text-white">{t.footer.quickLinks}</h3>
            <ul className="space-y-2 text-sm text-slate-400">
              <li><Link to="/" className="hover:text-[#E2C06D] transition-colors">{t.nav.home}</Link></li>
              <li><Link to="/about" className="hover:text-[#E2C06D] transition-colors">{t.nav.about}</Link></li>
              <li><Link to="/services" className="hover:text-[#E2C06D] transition-colors">{t.nav.services}</Link></li>
              <li><Link to="/network" className="hover:text-[#E2C06D] transition-colors">{t.nav.network}</Link></li>
              <li><Link to="/projects" className="hover:text-[#E2C06D] transition-colors">{t.nav.projects}</Link></li>
              <li><Link to="/metal-rates" className="hover:text-[#E2C06D] transition-colors">{t.nav.metalRates}</Link></li>
              <li><Link to="/trade-partner" className="hover:text-[#E2C06D] transition-colors">{t.nav.membership}</Link></li>
              <li><Link to="/contact" className="hover:text-[#E2C06D] transition-colors">{t.nav.contact}</Link></li>
            </ul>
          </div>

          {/* Business Sectors */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="font-display text-sm font-semibold text-white">{t.footer.sectors}</h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-1.5 text-sm text-slate-400">
              {sectors.map((s) => (
                <li key={s.slug}>
                  <Link to={`/sectors/${s.slug}`} className="hover:text-[#E2C06D] transition-colors">
                    {s.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Information */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="font-display text-sm font-semibold text-white">{t.footer.contactInfo}</h3>
            <div className="space-y-2.5 text-sm text-slate-400">
              <div>
                <div className="text-xs text-slate-500">{t.contactPage.emailLabel}</div>
                <a
                  href={`mailto:${siteSettings.officialEmail}`}
                  className="text-slate-200 hover:text-[#E2C06D] break-all transition-colors"
                >
                  {siteSettings.officialEmail}
                </a>
              </div>
              <div>
                <div className="text-xs text-slate-500">{t.contactPage.phoneLabel}</div>
                <a
                  href={`tel:${siteSettings.contactNumber.replace(/[^+\d]/g, '')}`}
                  className="text-slate-200 hover:text-[#E2C06D] font-mono tabular-nums transition-colors"
                >
                  {siteSettings.contactNumber}
                </a>
              </div>
              <div>
                <div className="text-xs text-slate-500">{t.contactPage.addressLabel}</div>
                <div className="text-slate-300 leading-relaxed">{siteSettings.officeAddress}</div>
              </div>
              <div className="pt-2">
                <Link
                  to="/admin"
                  className="text-xs text-slate-400 hover:text-[#E2C06D] underline underline-offset-4 transition-colors"
                >
                  {t.footer.adminLink}
                </Link>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} GLOBENTRA — Global Trade Network. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link to="/privacy-policy" className="hover:text-slate-300 transition-colors">
              {t.footer.privacy}
            </Link>
            <Link to="/terms" className="hover:text-slate-300 transition-colors">
              {t.footer.terms}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
