import React, { useRef, useState } from 'react';
import { doc, serverTimestamp, setDoc } from 'firebase/firestore';
import { AlertCircle, CheckCircle2, Copy, Info, Loader2, ShieldCheck } from 'lucide-react';
import { MEMBERSHIP_BENEFITS, MEMBERSHIP_PROCESS_STEPS } from '../data/globentraData';
import { useAppContext } from '../context/AppContext';
import { db, handleFirestoreError, OperationType } from '../lib/firebase';
import { FIELD_LIMITS, generateDocId, generateReferenceId, isValidEmail, sanitizeString } from '../lib/validation';
import { usePageMetadata } from '../components/SeoTitle';

export const TradePartnerPage: React.FC = () => {
  const { sectors, siteSettings, t, language } = useAppContext();
  const mountedAtRef = useRef<number>(Date.now());

  usePageMetadata({
    title: t.nav.membership,
    description: t.membershipPage.subtitle,
  });

  const [fullName, setFullName] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [businessEmail, setBusinessEmail] = useState('');
  const [countryCode, setCountryCode] = useState('+91');
  const [mobileNumber, setMobileNumber] = useState('');
  const [country, setCountry] = useState('India');
  const [city, setCity] = useState('');
  const [businessType, setBusinessType] = useState('Manufacturer / Trader');
  const [selectedSectors, setSelectedSectors] = useState<string[]>(['Metals & Scrap']);
  const [membershipNotes, setMembershipNotes] = useState('');
  const [honeypot, setHoneypot] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submittedRefId, setSubmittedRefId] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const toggleSector = (sectorName: string) => {
    setSelectedSectors((prev) =>
      prev.includes(sectorName) ? prev.filter((s) => s !== sectorName) : [...prev, sectorName]
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (honeypot.trim() !== '' || Date.now() - mountedAtRef.current < 1000) {
      setErrorMsg(
        language === 'hi'
          ? 'कृपया अपने आवेदन की जानकारी जांचें और पुनः प्रयास करें।'
          : 'Please review your membership enquiry details and try again.'
      );
      return;
    }
    if (fullName.trim().length < 2 || companyName.trim().length < 2) {
      setErrorMsg(
        language === 'hi'
          ? 'कृपया अपना पूरा नाम और कंपनी का नाम दर्ज करें।'
          : 'Please enter your full name and company name.'
      );
      return;
    }
    if (!isValidEmail(businessEmail)) {
      setErrorMsg(
        language === 'hi'
          ? 'कृपया एक मान्य बिजनेस ईमेल पता दर्ज करें।'
          : 'Please enter a valid business email address.'
      );
      return;
    }
    if (mobileNumber.trim().length < 6) {
      setErrorMsg(
        language === 'hi'
          ? 'कृपया एक मान्य मोबाइल नंबर दर्ज करें।'
          : 'Please enter a valid contact mobile number.'
      );
      return;
    }
    if (selectedSectors.length === 0) {
      setErrorMsg(
        language === 'hi'
          ? 'कृपया कम से कम एक प्रमुख व्यापार क्षेत्र चुनें।'
          : 'Please select at least one primary business sector.'
      );
      return;
    }

    setSubmitting(true);
    try {
      const refId = generateReferenceId('GLB-MBR');
      const docId = generateDocId('mbr');

      const payload = {
        referenceId: refId,
        fullName: sanitizeString(fullName, FIELD_LIMITS.fullName.max),
        companyName: sanitizeString(companyName, FIELD_LIMITS.companyName.max),
        businessEmail: sanitizeString(businessEmail.toLowerCase(), FIELD_LIMITS.email.max),
        countryCode: sanitizeString(countryCode, FIELD_LIMITS.countryCode.max),
        mobileNumber: sanitizeString(mobileNumber, FIELD_LIMITS.mobileNumber.max),
        country: sanitizeString(country, FIELD_LIMITS.country.max),
        city: sanitizeString(city, FIELD_LIMITS.city.max),
        businessType: sanitizeString(businessType, FIELD_LIMITS.businessType.max),
        primarySectors: sanitizeString(selectedSectors.join(', '), FIELD_LIMITS.primarySectors.max),
        membershipNotes: sanitizeString(membershipNotes, FIELD_LIMITS.membershipNotes.max),
        feeQuoted: 15000,
        validityYears: 3,
        status: 'Pending Review',
        internalNotes: '',
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      };

      try {
        await setDoc(doc(db, 'membershipEnquiries', docId), payload);
      } catch (err) {
        handleFirestoreError(err, OperationType.CREATE, `membershipEnquiries/${docId}`);
      }

      setSubmittedRefId(refId);
    } catch (err) {
      console.error(err);
      setErrorMsg(
        language === 'hi'
          ? 'सदस्यता आवेदन सबमिट नहीं हो सका। कृपया सभी विवरण जांचकर पुनः प्रयास करें।'
          : 'Could not submit membership enquiry. Please verify all inputs and try again.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-slate-50 min-h-screen">
      {/* Hero */}
      <section className="bg-[#050B16] text-white py-14 lg:py-20 border-b border-white/10">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-5">
            <p className="text-xs font-semibold tracking-[0.16em] text-[#E2C06D] uppercase">
              {t.membershipPage.eyebrow}
            </p>
            <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight">
              {t.membershipPage.title}
            </h1>
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
              {t.membershipPage.subtitle}
            </p>
          </div>

          <div className="lg:col-span-5 bg-[#0B1A33] border border-[#C89B3C]/50 rounded-2xl p-8 space-y-5">
            <div className="text-xs font-semibold tracking-wider text-[#E2C06D] uppercase">
              {t.membershipPage.scheduleTitle}
            </div>
            <div className="grid grid-cols-2 gap-6 py-4 border-y border-white/10">
              <div>
                <div className="text-xs text-slate-400">{t.membershipCallout.feeLabel}</div>
                <div className="font-mono text-3xl font-bold text-[#E2C06D] tabular-nums mt-1">₹15,000</div>
              </div>
              <div>
                <div className="text-xs text-slate-400">{t.membershipCallout.validityLabel}</div>
                <div className="font-mono text-3xl font-bold text-white tabular-nums mt-1">
                  {t.membershipCallout.validityValue}
                </div>
              </div>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">{siteSettings.paymentChannelInfo}</p>
            <a
              href="#membership-form"
              className="block w-full text-center py-3 rounded-lg gold-gradient-bg text-[#050B16] font-semibold text-sm"
            >
              {t.membershipPage.applyBtn}
            </a>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-10">
        <div className="max-w-2xl space-y-2">
          <p className="text-xs font-semibold tracking-[0.16em] text-[#A67C22] uppercase">
            {t.membershipPage.benefitsEyebrow}
          </p>
          <h2 className="font-display text-3xl font-bold text-[#0A1628]">{t.membershipPage.benefitsTitle}</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {MEMBERSHIP_BENEFITS.map((b) => (
            <div key={b.title} className="bg-white border border-slate-200 rounded-xl p-6 space-y-2.5">
              <CheckCircle2 className="w-5 h-5 text-[#A67C22]" />
              <h3 className="font-display text-base font-bold text-[#0A1628]">{b.title}</h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{b.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 6-Step Registration Process */}
      <section className="bg-white border-y border-slate-200 py-16">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="max-w-2xl space-y-2">
            <p className="text-xs font-semibold tracking-[0.16em] text-[#A67C22] uppercase">
              {t.membershipPage.processEyebrow}
            </p>
            <h2 className="font-display text-3xl font-bold text-[#0A1628]">{t.membershipPage.processTitle}</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {MEMBERSHIP_PROCESS_STEPS.map((item) => (
              <div key={item.step} className="p-6 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                <span className="font-mono text-sm font-bold text-[#A67C22]">{item.step}.</span>
                <h3 className="font-display text-lg font-bold text-[#0A1628]">{item.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Membership Application Form */}
      <section id="membership-form" className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-6">
        <div className="space-y-2">
          <p className="text-xs font-semibold tracking-[0.16em] text-[#A67C22] uppercase">
            {t.membershipPage.formEyebrow}
          </p>
          <h2 className="font-display text-3xl font-bold text-[#0A1628]">{t.membershipPage.formTitle}</h2>
          <p className="text-sm text-slate-600">{t.membershipPage.formNote}</p>
        </div>

        {submittedRefId ? (
          <div className="bg-white border border-slate-200 rounded-xl p-8 space-y-6">
            <div className="flex items-start gap-4">
              <CheckCircle2 className="w-7 h-7 text-emerald-700 shrink-0" />
              <div className="space-y-2">
                <h3 className="font-display text-xl font-bold text-[#0A1628]">
                  {language === 'hi' ? 'ट्रेड पार्टनर आवेदन दर्ज हो गया' : 'Trade Partner Enquiry Registered'}
                </h3>
                <p className="text-sm text-slate-700 leading-relaxed">
                  {language === 'hi'
                    ? 'ग्लोबेंट्रा ट्रेड पार्टनर सदस्यता (₹15,000 · 3 वर्ष वैधता) में रुचि दिखाने के लिए धन्यवाद। हमारी टीम आधिकारिक नियम व भुगतान चैनल साझा करेगी।'
                    : 'Thank you for expressing interest in Globentra Trade Partner Membership (₹15,000 · 3 Years Validity). Our team will share official membership terms and the configured payment channel for verification.'}
                </p>
              </div>
            </div>

            <div className="bg-[#0A1628] text-white rounded-xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <div className="text-xs text-slate-400">
                  {language === 'hi' ? 'सदस्यता रेफरेंस ID' : 'Membership Enquiry Reference ID'}
                </div>
                <div className="font-mono text-xl font-bold text-[#E2C06D] tabular-nums">{submittedRefId}</div>
              </div>
              <button
                type="button"
                onClick={() => {
                  void navigator.clipboard?.writeText(submittedRefId);
                  setCopied(true);
                  setTimeout(() => setCopied(false), 2000);
                }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-semibold cursor-pointer"
              >
                <Copy className="w-3.5 h-3.5" />
                {copied ? t.form.copiedBtn : t.form.copyBtn}
              </button>
            </div>

            <div className="flex items-start gap-2.5 p-4 rounded-lg bg-amber-50 border border-amber-200 text-xs text-amber-900">
              <Info className="w-4 h-4 shrink-0 mt-0.5" />
              <span>
                {language === 'hi'
                  ? 'नोट: भुगतान और सदस्यता सक्रियण अभी पूरा नहीं हुआ है। आधिकारिक ग्लोबेंट्रा भुगतान चैनल से भुगतान और टीम सत्यापन के बाद ही सदस्यता सक्रिय होती है।'
                  : 'Note: Payment and membership activation are NOT complete yet. Activation takes place after payment is completed through the officially configured Globentra payment channel and verified by our team.'}
              </span>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-6">
            <input
              type="text"
              tabIndex={-1}
              autoComplete="off"
              className="hidden"
              value={honeypot}
              onChange={(e) => setHoneypot(e.target.value)}
            />

            {errorMsg && (
              <div className="flex items-start gap-2.5 p-3.5 rounded-lg bg-red-50 border border-red-200 text-red-800 text-xs sm:text-sm">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{errorMsg}</span>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="block text-xs font-semibold text-slate-700">{t.form.fullName}</label>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-[#0A1628]"
                />
              </div>
              <div className="space-y-1.5">
                <label className="block text-xs font-semibold text-slate-700">{t.form.companyName}</label>
                <input
                  type="text"
                  required
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-[#0A1628]"
                />
              </div>
              <div className="space-y-1.5">
                <label className="block text-xs font-semibold text-slate-700">{t.form.email}</label>
                <input
                  type="email"
                  required
                  value={businessEmail}
                  onChange={(e) => setBusinessEmail(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-[#0A1628]"
                />
              </div>
              <div className="space-y-1.5">
                <label className="block text-xs font-semibold text-slate-700">{t.form.mobile}</label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={countryCode}
                    onChange={(e) => setCountryCode(e.target.value)}
                    aria-label="Country code"
                    className="w-20 px-2.5 py-2.5 rounded-lg border border-slate-300 text-sm font-mono"
                  />
                  <input
                    type="tel"
                    required
                    value={mobileNumber}
                    onChange={(e) => setMobileNumber(e.target.value)}
                    className="flex-1 px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm font-mono focus:outline-none focus:border-[#0A1628]"
                  />
                </div>
              </div>
              <div className="space-y-1.5">
                <label className="block text-xs font-semibold text-slate-700">
                  {language === 'hi' ? 'देश *' : 'Country *'}
                </label>
                <input
                  type="text"
                  required
                  value={country}
                  onChange={(e) => setCountry(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-[#0A1628]"
                />
              </div>
              <div className="space-y-1.5">
                <label className="block text-xs font-semibold text-slate-700">
                  {language === 'hi' ? 'शहर *' : 'City *'}
                </label>
                <input
                  type="text"
                  required
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-[#0A1628]"
                />
              </div>
              <div className="sm:col-span-2 space-y-1.5">
                <label className="block text-xs font-semibold text-slate-700">
                  {language === 'hi' ? 'व्यापार का प्रकार *' : 'Business Type *'}
                </label>
                <input
                  type="text"
                  required
                  value={businessType}
                  onChange={(e) => setBusinessType(e.target.value)}
                  placeholder="Manufacturer, Importer/Exporter, Supplier, Contractor, Service Provider"
                  className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-[#0A1628]"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="block text-xs font-semibold text-slate-700">
                {language === 'hi'
                  ? 'प्रमुख व्यापार क्षेत्र चुनें * (एक या अधिक)'
                  : 'Primary Sectors of Interest * (Select one or more)'}
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
                {sectors.map((s) => {
                  const active = selectedSectors.includes(s.name);
                  return (
                    <button
                      key={s.slug}
                      type="button"
                      onClick={() => toggleSector(s.name)}
                      className={`px-3 py-2 rounded-lg border text-left text-xs font-medium cursor-pointer transition-colors ${
                        active
                          ? 'bg-[#0A1628] text-[#E2C06D] border-[#0A1628]'
                          : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-slate-400'
                      }`}
                    >
                      {s.name}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-semibold text-slate-700">
                {language === 'hi'
                  ? 'व्यापार उद्देश्य / उत्पाद या सेवाएं (वैकल्पिक)'
                  : 'Trade Objectives / Products & Services Offered (Optional)'}
              </label>
              <textarea
                rows={3}
                maxLength={FIELD_LIMITS.membershipNotes.max}
                value={membershipNotes}
                onChange={(e) => setMembershipNotes(e.target.value)}
                placeholder={
                  language === 'hi'
                    ? 'अपने मुख्य उत्पाद, लक्षित बाजार या सदस्यता से जुड़े प्रश्न साझा करें...'
                    : 'Share your core business products, target markets, or questions about the membership...'
                }
                className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-[#0A1628]"
              />
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-4 border-t border-slate-200">
              <div className="flex items-center gap-2 text-xs text-slate-600">
                <ShieldCheck className="w-4 h-4 text-[#A67C22] shrink-0" />
                <span>
                  {language === 'hi'
                    ? 'शुल्क: ₹15,000 · वैधता: 3 वर्ष · सत्यापित ऑनबोर्डिंग'
                    : 'Fee: ₹15,000 · Validity: 3 Years · Verified Onboarding'}
                </span>
              </div>
              <button
                type="submit"
                disabled={submitting}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg gold-gradient-bg text-[#050B16] font-semibold text-sm cursor-pointer disabled:opacity-60"
              >
                {submitting && <Loader2 className="w-4 h-4 animate-spin" />}
                {submitting
                  ? t.form.submittingBtn
                  : language === 'hi'
                  ? 'सदस्यता आवेदन सबमिट करें'
                  : 'Submit Membership Enquiry'}
              </button>
            </div>
          </form>
        )}
      </section>
    </div>
  );
};
