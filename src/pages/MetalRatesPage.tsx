import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowDownRight, ArrowUpRight, Lock, Minus, RefreshCw } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import { usePageMetadata } from '../components/SeoTitle';
import { MetalName, MetalRateRecord } from '../types/globentra';

const CORE_METALS: MetalName[] = ['Copper', 'Aluminium', 'Iron', 'Brass'];

function formatTimestamp(ts: unknown): string {
  if (!ts) return 'Not yet updated';
  try {
    if (typeof ts === 'object' && ts !== null && 'toDate' in ts && typeof (ts as { toDate: () => Date }).toDate === 'function') {
      return (ts as { toDate: () => Date }).toDate().toLocaleString();
    }
    return new Date(String(ts)).toLocaleString();
  } catch {
    return 'Updated manually';
  }
}

export const MetalRatesPage: React.FC = () => {
  const { metalRates, ratesLoading, refreshMetalRates, isAdmin, t, language } = useAppContext();

  usePageMetadata({
    title: t.metalRatesPage.title,
    description: t.metalRatesPage.subtitle,
  });

  const rateByMetal = new Map<MetalName, MetalRateRecord>();
  metalRates.forEach((r) => {
    rateByMetal.set(r.metalName, r);
  });

  return (
    <div className="bg-slate-50 min-h-screen">
      <section className="bg-[#050B16] text-white py-14 border-b border-white/10">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-3 max-w-3xl">
            <p className="text-xs font-semibold tracking-[0.16em] text-[#E2C06D] uppercase">
              {t.metalRatesPage.eyebrow}
            </p>
            <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight">
              {t.metalRatesPage.title}
            </h1>
            <p className="text-base text-slate-300 leading-relaxed">
              {t.metalRatesPage.subtitle}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => void refreshMetalRates()}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-white/10 hover:bg-white/15 text-xs font-semibold text-white cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              {t.metalRatesPage.refresh}
            </button>
            <Link
              to="/trade-partner"
              className="px-4 py-2.5 rounded-lg gold-gradient-bg text-[#050B16] text-xs font-semibold whitespace-nowrap"
            >
              {t.metalRatesPage.unlock}
            </Link>
          </div>
        </div>
      </section>

      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-10">
        {/* Member Access Notice */}
        <div className="bg-[#0A1628] text-white rounded-xl p-6 flex flex-col md:flex-row md:items-center justify-between gap-5">
          <div className="flex items-start gap-3.5">
            <Lock className="w-5 h-5 text-[#E2C06D] shrink-0 mt-0.5" />
            <div className="space-y-1">
              <h2 className="font-display text-base font-bold">
                {t.metalRatesPage.memberNoticeTitle}
              </h2>
              <p className="text-xs sm:text-sm text-slate-300">
                {t.metalRatesPage.memberNoticeDesc}
              </p>
            </div>
          </div>
          <Link
            to="/trade-partner"
            className="px-4 py-2.5 rounded-lg border border-[#C89B3C] text-[#E2C06D] hover:bg-[#C89B3C]/10 text-xs font-semibold whitespace-nowrap self-start md:self-auto"
          >
            {t.nav.becomePartner}
          </Link>
        </div>

        {/* Loading Skeleton */}
        {ratesLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {CORE_METALS.map((m) => (
              <div key={m} className="bg-white border border-slate-200 rounded-xl p-6 h-56 animate-pulse space-y-4">
                <div className="h-5 w-32 bg-slate-200 rounded" />
                <div className="h-8 w-48 bg-slate-200 rounded" />
                <div className="h-4 w-full bg-slate-100 rounded" />
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {CORE_METALS.map((metalName) => {
              const rate = rateByMetal.get(metalName);
              const available = Boolean(rate && rate.isAvailable && rate.movement !== 'Unavailable');

              return (
                <article
                  key={metalName}
                  className="bg-white border border-slate-200 rounded-xl p-6 sm:p-7 flex flex-col justify-between space-y-5"
                >
                  <div className="flex items-start justify-between gap-4 border-b border-slate-100 pb-4">
                    <div>
                      <div className="text-xs text-slate-500 font-medium">
                        {rate?.gradeOrBenchmark || 'Standard Benchmark'} ·{' '}
                        {rate?.sourceLabel || 'Manually Updated (Admin Desk)'}
                      </div>
                      <h2 className="font-display text-2xl font-bold text-[#0A1628] mt-1">{metalName}</h2>
                    </div>

                    {available && rate ? (
                      <div className="text-right">
                        <div className="font-mono text-2xl font-bold text-[#0A1628] tabular-nums">
                          ₹{rate.latestPrice.toLocaleString('en-IN')}
                        </div>
                        <div className="text-xs text-slate-500 font-mono">{rate.unit}</div>
                      </div>
                    ) : (
                      <div className="text-right">
                        <div className="text-sm font-semibold text-slate-600">{t.metalRatesPage.unavailable}</div>
                        <div className="text-xs text-slate-400">{t.metalRatesPage.awaiting}</div>
                      </div>
                    )}
                  </div>

                  <div className="grid grid-cols-2 gap-4 text-xs">
                    <div>
                      <span className="text-slate-500 block">{t.metalRatesPage.movement}</span>
                      {available && rate ? (
                        <span
                          className={`inline-flex items-center gap-1 font-semibold mt-1 ${
                            rate.movement === 'Up'
                              ? 'text-emerald-700'
                              : rate.movement === 'Down'
                              ? 'text-red-700'
                              : 'text-slate-700'
                          }`}
                        >
                          {rate.movement === 'Up' && <ArrowUpRight className="w-3.5 h-3.5" />}
                          {rate.movement === 'Down' && <ArrowDownRight className="w-3.5 h-3.5" />}
                          {rate.movement === 'Unchanged' && <Minus className="w-3.5 h-3.5" />}
                          <span>
                            {rate.movement} {rate.movementDelta ? `(${rate.movementDelta})` : ''}
                          </span>
                        </span>
                      ) : (
                        <span className="text-slate-500 font-medium mt-1 block">
                          {language === 'hi' ? 'उपलब्ध नहीं' : 'Unavailable'}
                        </span>
                      )}
                    </div>

                    <div>
                      <span className="text-slate-500 block">{t.metalRatesPage.lastUpdated}</span>
                      <span className="font-mono text-slate-800 mt-1 block tabular-nums">
                        {rate ? formatTimestamp(rate.updatedAt) : language === 'hi' ? 'प्रकाशित नहीं' : 'Not published'}
                      </span>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-slate-100 space-y-2">
                    <div className="text-xs font-semibold text-[#0A1628]">{t.metalRatesPage.insights}</div>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {available && rate?.marketInsights
                        ? rate.marketInsights
                        : language === 'hi'
                        ? 'अभी कोई मार्केट नोट प्रकाशित नहीं है। अधिकृत ग्लोबेंट्रा एडमिन द्वारा सोमवार–शनिवार रेट्स अपडेट किए जाते हैं।'
                        : 'No manual market commentary published yet. Authorized Globentra administrators publish Monday–Saturday updates from the Admin Dashboard.'}
                    </p>
                    {rate?.memberOnlyNote && (
                      <div className="p-3 rounded-lg bg-slate-50 border border-slate-200 text-xs text-slate-600 flex items-start gap-2">
                        <Lock className="w-3.5 h-3.5 text-[#A67C22] shrink-0 mt-0.5" />
                        <span>
                          <strong className="text-[#0A1628]">
                            {language === 'hi' ? 'मेंबर-ओनली रेट डेस्क:' : 'Member-Only Rate Desk:'}
                          </strong>{' '}
                          {isAdmin
                            ? rate.memberOnlyNote
                            : language === 'hi'
                            ? 'सत्यापित ट्रेड पार्टनर सदस्यों के लिए विशेष मार्केट परामर्श उपलब्ध है।'
                            : 'Exclusive member-only rate advisory available to verified Trade Partners.'}
                        </span>
                      </div>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
};
