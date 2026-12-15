import React, { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { ChevronDown, Globe, Menu, X } from 'lucide-react';
import { GLOBENTRA_LOGO_PATH } from '../lib/firebase';
import { useAppContext } from '../context/AppContext';

export const Navbar: React.FC = () => {
  const { sectors, openRequirementModal, language, setLanguage, t } = useAppContext();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [sectorsDropdownOpen, setSectorsDropdownOpen] = useState(false);
  const navigate = useNavigate();

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `text-[12.5px] font-medium whitespace-nowrap shrink-0 transition-colors duration-150 py-1 border-b-2 ${
      isActive
        ? 'text-[#E2C06D] border-[#C89B3C]'
        : 'text-slate-200 border-transparent hover:text-white hover:border-[#C89B3C]/60'
    }`;

  return (
    <header className="sticky top-0 z-40 bg-[#050B16]/95 backdrop-blur-md border-b border-white/10">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
        {/* Zone 1: Brand Wordmark */}
        <Link
          to="/"
          className="flex items-center gap-2.5 shrink-0 focus-visible:outline-2 focus-visible:outline-[#C89B3C] rounded-md"
          onClick={() => setMobileOpen(false)}
        >
          <img
            src={GLOBENTRA_LOGO_PATH}
            alt="Globentra Logo"
            referrerPolicy="no-referrer"
            className="w-9 h-9 rounded-full object-cover border border-[#C89B3C]/70 shrink-0"
          />
          <span className="font-display text-base sm:text-lg font-bold tracking-wider text-white whitespace-nowrap shrink-0">
            GLOBENTRA
          </span>
        </Link>

        {/* Zone 2: Desktop Navigation */}
        <nav className="hidden xl:flex items-center gap-3.5 2xl:gap-4" aria-label="Primary Navigation">
          <NavLink to="/" end className={navLinkClass}>
            {t.nav.home}
          </NavLink>
          <NavLink to="/about" className={navLinkClass}>
            {t.nav.about}
          </NavLink>

          <div
            className="relative"
            onMouseEnter={() => setSectorsDropdownOpen(true)}
            onMouseLeave={() => setSectorsDropdownOpen(false)}
          >
            <div className="flex items-center gap-0.5">
              <NavLink to="/sectors" className={navLinkClass}>
                {t.nav.sectors}
              </NavLink>
              <button
                type="button"
                aria-label="Toggle Business Sectors Menu"
                aria-expanded={sectorsDropdownOpen}
                onClick={() => setSectorsDropdownOpen((prev) => !prev)}
                className="text-slate-300 hover:text-white p-0.5 rounded focus-visible:outline-2 focus-visible:outline-[#C89B3C]"
              >
                <ChevronDown className="w-3.5 h-3.5" />
              </button>
            </div>

            {sectorsDropdownOpen && (
              <div className="absolute left-0 top-full pt-2 w-[540px] z-50">
                <div className="bg-[#0A1628] border border-white/15 rounded-xl p-4 shadow-2xl grid grid-cols-2 gap-1.5">
                  {sectors.map((sector) => (
                    <Link
                      key={sector.slug}
                      to={`/sectors/${sector.slug}`}
                      onClick={() => setSectorsDropdownOpen(false)}
                      className="px-3 py-2 rounded-lg text-xs text-slate-200 hover:bg-white/10 hover:text-[#E2C06D] transition-colors flex items-center justify-between gap-2"
                    >
                      <span className="truncate font-medium">{sector.name}</span>
                      <span className="font-mono text-[11px] text-slate-400 shrink-0">{sector.indexNumber}</span>
                    </Link>
                  ))}
                  <Link
                    to="/metal-rates"
                    onClick={() => setSectorsDropdownOpen(false)}
                    className="col-span-2 mt-1 pt-2 border-t border-white/10 px-3 py-2 rounded-lg text-xs font-semibold text-[#E2C06D] hover:bg-white/5 flex items-center justify-between"
                  >
                    <span>{t.nav.metalRates}</span>
                    <span>→</span>
                  </Link>
                </div>
              </div>
            )}
          </div>

          <NavLink to="/services" className={navLinkClass}>
            {t.nav.services}
          </NavLink>
          <NavLink to="/network" className={navLinkClass}>
            {t.nav.network}
          </NavLink>
          <NavLink to="/projects" className={navLinkClass}>
            {t.nav.projects}
          </NavLink>
          <NavLink to="/trade-partner" className={navLinkClass}>
            {t.nav.membership}
          </NavLink>
          <NavLink to="/contact" className={navLinkClass}>
            {t.nav.contact}
          </NavLink>
        </nav>

        {/* Zone 3: Language Switcher + Primary Actions */}
        <div className="flex items-center gap-2 shrink-0">
          {/* Language Switcher EN / हिंदी */}
          <div
            className="flex items-center bg-white/10 border border-white/15 rounded-lg p-0.5 shrink-0"
            role="group"
            aria-label="Language selection"
          >
            <button
              type="button"
              onClick={() => setLanguage('en')}
              className={`px-2 py-1 rounded-md text-[11px] font-semibold whitespace-nowrap cursor-pointer transition-colors ${
                language === 'en' ? 'bg-[#C89B3C] text-[#050B16]' : 'text-slate-300 hover:text-white'
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => setLanguage('hi')}
              className={`px-2 py-1 rounded-md text-[11px] font-semibold whitespace-nowrap cursor-pointer transition-colors ${
                language === 'hi' ? 'bg-[#C89B3C] text-[#050B16]' : 'text-slate-300 hover:text-white'
              }`}
            >
              हिंदी
            </button>
          </div>

          <button
            type="button"
            onClick={() => openRequirementModal({})}
            className="hidden sm:inline-flex px-3 py-2 rounded-lg gold-gradient-bg text-[#050B16] font-semibold text-xs whitespace-nowrap shrink-0 transition-transform active:scale-95 cursor-pointer"
          >
            {t.nav.submitReq}
          </button>
          <button
            type="button"
            onClick={() => navigate('/trade-partner')}
            className="hidden md:inline-flex px-3 py-2 rounded-lg border border-[#C89B3C]/65 text-[#E2C06D] hover:bg-[#C89B3C]/10 font-semibold text-xs whitespace-nowrap shrink-0 transition-colors cursor-pointer"
          >
            {t.nav.becomePartner}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="xl:hidden p-2 rounded-lg text-slate-200 hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-[#C89B3C]"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Responsive Mobile Menu */}
      {mobileOpen && (
        <div className="xl:hidden bg-[#081224] border-t border-white/10 max-h-[82vh] overflow-y-auto">
          <div className="px-4 py-4 space-y-1">
            {[
              { to: '/', label: t.nav.home },
              { to: '/about', label: t.nav.about },
              { to: '/sectors', label: t.nav.sectors },
              { to: '/services', label: t.nav.services },
              { to: '/network', label: t.nav.network },
              { to: '/projects', label: t.nav.projects },
              { to: '/metal-rates', label: t.nav.metalRates },
              { to: '/trade-partner', label: t.nav.membership },
              { to: '/contact', label: t.nav.contact },
            ].map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setMobileOpen(false)}
                className="block px-3 py-2.5 rounded-lg text-sm font-medium text-slate-200 hover:bg-white/10 hover:text-[#E2C06D]"
              >
                {item.label}
              </Link>
            ))}

            <div className="pt-3 mt-3 border-t border-white/10 flex items-center justify-between px-3 py-2">
              <span className="text-xs text-slate-400 flex items-center gap-1.5">
                <Globe className="w-3.5 h-3.5" /> Language / भाषा
              </span>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setLanguage('en')}
                  className={`px-3 py-1 rounded text-xs font-semibold ${
                    language === 'en' ? 'bg-[#C89B3C] text-[#050B16]' : 'bg-white/10 text-white'
                  }`}
                >
                  English
                </button>
                <button
                  type="button"
                  onClick={() => setLanguage('hi')}
                  className={`px-3 py-1 rounded text-xs font-semibold ${
                    language === 'hi' ? 'bg-[#C89B3C] text-[#050B16]' : 'bg-white/10 text-white'
                  }`}
                >
                  हिंदी
                </button>
              </div>
            </div>

            <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  openRequirementModal({});
                }}
                className="w-full py-2.5 px-4 rounded-lg gold-gradient-bg text-[#050B16] font-semibold text-sm text-center"
              >
                {t.nav.submitReq}
              </button>
              <Link
                to="/trade-partner"
                onClick={() => setMobileOpen(false)}
                className="w-full py-2.5 px-4 rounded-lg border border-[#C89B3C]/70 text-[#E2C06D] font-semibold text-sm text-center"
              >
                {t.nav.becomePartner}
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
