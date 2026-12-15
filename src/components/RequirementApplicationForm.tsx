import React, { useEffect, useMemo, useRef, useState } from 'react';
import { doc, serverTimestamp, setDoc } from 'firebase/firestore';
import { AlertCircle, CheckCircle2, ChevronLeft, ChevronRight, Copy, FileText, Loader2, Shield } from 'lucide-react';
import { APPLICANT_TYPES } from '../data/globentraData';
import { useAppContext } from '../context/AppContext';
import { db, handleFirestoreError, OperationType } from '../lib/firebase';
import { FIELD_LIMITS, generateDocId, generateReferenceId, isValidEmail, sanitizeString } from '../lib/validation';
import { ApplicantType } from '../types/globentra';

interface RequirementApplicationFormProps {
  initialSectorSlug?: string;
  initialApplicantType?: ApplicantType;
  initialService?: string;
  compact?: boolean;
  onSuccess?: (referenceId: string) => void;
}

const COUNTRY_CODES = ['+91', '+971', '+1', '+44', '+65', '+49', '+86', '+81', '+61', '+33'];

export const RequirementApplicationForm: React.FC<RequirementApplicationFormProps> = ({
  initialSectorSlug,
  initialApplicantType,
  initialService,
  compact = false,
  onSuccess,
}) => {
  const { sectors, t } = useAppContext();
  const mountedAtRef = useRef<number>(Date.now());

  const [step, setStep] = useState<1 | 2>(1);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submittedRefId, setSubmittedRefId] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const [honeypot, setHoneypot] = useState('');
  const [humanVerified, setHumanVerified] = useState(false);

  // Step 1 — Only Essential Contact & Role Details
  const [fullName, setFullName] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [countryCode, setCountryCode] = useState('+91');
  const [mobileNumber, setMobileNumber] = useState('');
  const [businessEmail, setBusinessEmail] = useState('');
  const [cityCountry, setCityCountry] = useState('India');
  const [applicantType, setApplicantType] = useState<ApplicantType>(initialApplicantType || 'Buyer');

  // Step 2 — Sector-Tailored Fields + Brief Summary
  const [sectorSlug, setSectorSlug] = useState(initialSectorSlug || sectors[0]?.slug || 'metals-scrap');
  const [requiredService, setRequiredService] = useState(initialService || '');
  const [sectorDetails, setSectorDetails] = useState<Record<string, string>>({});
  const [requirementDescription, setRequirementDescription] = useState('');
  const [attachmentName, setAttachmentName] = useState('');
  const [attachmentUrlOrNote, setAttachmentUrlOrNote] = useState('');

  useEffect(() => {
    if (initialSectorSlug) setSectorSlug(initialSectorSlug);
  }, [initialSectorSlug]);

  useEffect(() => {
    if (initialApplicantType) setApplicantType(initialApplicantType);
  }, [initialApplicantType]);

  useEffect(() => {
    if (initialService) setRequiredService(initialService);
  }, [initialService]);

  const activeSector = useMemo(
    () => sectors.find((s) => s.slug === sectorSlug) || sectors[0],
    [sectors, sectorSlug]
  );

  useEffect(() => {
    if (activeSector && !initialService) {
      setRequiredService((prev) =>
        activeSector.categories.includes(prev) ? prev : activeSector.categories[0] || ''
      );
    }
  }, [activeSector, initialService]);

  const handleSectorChange = (newSlug: string) => {
    setSectorSlug(newSlug);
    setSectorDetails({});
    const target = sectors.find((s) => s.slug === newSlug);
    if (target) {
      setRequiredService(target.categories[0] || '');
    }
  };

  const handleFilePick = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) {
      setAttachmentName('');
      return;
    }
    const sizeKb = Math.max(1, Math.round(file.size / 1024));
    setAttachmentName(sanitizeString(`${file.name} (${sizeKb} KB)`, FIELD_LIMITS.attachmentName.max));
  };

  const validateStep1 = (): string | null => {
    if (fullName.trim().length < FIELD_LIMITS.fullName.min) return 'Please enter your full name.';
    if (companyName.trim().length < FIELD_LIMITS.companyName.min) return 'Please enter your company or business name.';
    if (mobileNumber.trim().length < FIELD_LIMITS.mobileNumber.min) return 'Please enter a valid mobile number.';
    if (!isValidEmail(businessEmail)) return 'Please enter a valid business email address.';
    if (cityCountry.trim().length < 2) return 'Please enter your city and country.';
    return null;
  };

  const validateStep2 = (): string | null => {
    if (!requiredService.trim()) return 'Please select a product or service category.';
    if (activeSector) {
      for (const field of activeSector.dynamicFields) {
        if (field.required && !(sectorDetails[field.key] || '').trim()) {
          return `Please fill in: ${field.label}.`;
        }
      }
    }
    if (requirementDescription.trim().length < FIELD_LIMITS.requirementDescription.min) {
      return 'Please write a short requirement summary (at least 10 characters).';
    }
    if (!humanVerified) {
      return 'Please confirm the business verification checkbox before submitting.';
    }
    return null;
  };

  const handleNext = () => {
    setErrorMsg(null);
    const err = validateStep1();
    if (err) {
      setErrorMsg(err);
      return;
    }
    setStep(2);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (honeypot.trim() !== '' || Date.now() - mountedAtRef.current < 1000) {
      setErrorMsg('Please review your application details before submitting.');
      return;
    }

    const s1 = validateStep1();
    if (s1) {
      setStep(1);
      setErrorMsg(s1);
      return;
    }
    const s2 = validateStep2();
    if (s2) {
      setErrorMsg(s2);
      return;
    }

    setSubmitting(true);
    try {
      const refId = generateReferenceId('GLB-REQ');
      const docId = generateDocId('app');

      const sanitizedSectorDetails: Record<string, string> = {};
      Object.entries(sectorDetails).forEach(([k, v]) => {
        if (v && v.trim()) {
          sanitizedSectorDetails[k.slice(0, 40)] = v.trim().slice(0, 500);
        }
      });

      const locationParts = cityCountry
        .split(',')
        .map((p) => p.trim())
        .filter(Boolean);
      const parsedCity = locationParts[0] || 'India';
      const parsedCountry = locationParts.length > 1 ? locationParts[locationParts.length - 1] : parsedCity;
      const parsedState = locationParts.length > 2 ? locationParts[1] : parsedCity;

      // Extract optional quantity/location/timeline cleanly from sector fields if present
      const derivedQuantity =
        sectorDetails.quantityMtKg ||
        sectorDetails.quantity ||
        sectorDetails.fundingAmount ||
        sectorDetails.capacityScale ||
        sectorDetails.projectType ||
        'As Specified';

      const derivedLocation =
        sectorDetails.deliveryLocation ||
        sectorDetails.projectLocation ||
        sectorDetails.siteLocation ||
        sectorDetails.routeAndCargo ||
        sectorDetails.geographicFocus ||
        cityCountry;

      const derivedTimeline =
        sectorDetails.packagingTimeline ||
        sectorDetails.projectStage ||
        sectorDetails.estimatedBudget ||
        'Standard Commercial Timeline';

      const payload: Record<string, unknown> = {
        referenceId: refId,
        fullName: sanitizeString(fullName, FIELD_LIMITS.fullName.max),
        companyName: sanitizeString(companyName, FIELD_LIMITS.companyName.max),
        businessEmail: sanitizeString(businessEmail.toLowerCase(), FIELD_LIMITS.email.max),
        countryCode: sanitizeString(countryCode, FIELD_LIMITS.countryCode.max),
        mobileNumber: sanitizeString(mobileNumber, FIELD_LIMITS.mobileNumber.max),
        country: sanitizeString(parsedCountry.length >= 2 ? parsedCountry : 'India', FIELD_LIMITS.country.max),
        state: sanitizeString(parsedState.length >= 2 ? parsedState : 'India', FIELD_LIMITS.state.max),
        city: sanitizeString(parsedCity.length >= 2 ? parsedCity : 'India', FIELD_LIMITS.city.max),
        businessType: sanitizeString(applicantType, FIELD_LIMITS.businessType.max),
        applicantType,
        sectorSlug: sanitizeString(activeSector.slug, 80),
        sectorName: sanitizeString(activeSector.name, 120),
        requiredService: sanitizeString(requiredService, FIELD_LIMITS.requiredService.max),
        requirementDescription: sanitizeString(requirementDescription, FIELD_LIMITS.requirementDescription.max),
        expectedQuantity: sanitizeString(derivedQuantity, FIELD_LIMITS.expectedQuantity.max),
        preferredLocation: sanitizeString(derivedLocation.length >= 2 ? derivedLocation : 'India', FIELD_LIMITS.preferredLocation.max),
        timeline: sanitizeString(derivedTimeline.length >= 2 ? derivedTimeline : 'Flexible', FIELD_LIMITS.timeline.max),
        sectorSpecificDetails: sanitizedSectorDetails,
        status: 'New',
        internalNotes: '',
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      };

      if (attachmentName.trim()) {
        payload.attachmentName = sanitizeString(attachmentName, FIELD_LIMITS.attachmentName.max);
      }
      if (attachmentUrlOrNote.trim()) {
        payload.attachmentUrlOrNote = sanitizeString(attachmentUrlOrNote, FIELD_LIMITS.attachmentUrlOrNote.max);
      }

      try {
        await setDoc(doc(db, 'applications', docId), payload);
      } catch (err) {
        handleFirestoreError(err, OperationType.CREATE, `applications/${docId}`);
      }

      setSubmittedRefId(refId);
      onSuccess?.(refId);
    } catch (err) {
      console.error(err);
      setErrorMsg('Unable to submit your application right now. Please verify your entries and try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const copyReferenceId = () => {
    if (!submittedRefId) return;
    void navigator.clipboard?.writeText(submittedRefId);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const resetForm = () => {
    setSubmittedRefId(null);
    setStep(1);
    setRequirementDescription('');
    setSectorDetails({});
    setAttachmentName('');
    setAttachmentUrlOrNote('');
    setHumanVerified(false);
  };

  if (submittedRefId) {
    return (
      <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-6">
        <div className="flex items-start gap-4">
          <div className="w-11 h-11 rounded-full bg-emerald-50 border border-emerald-200 flex items-center justify-center shrink-0">
            <CheckCircle2 className="w-6 h-6 text-emerald-700" />
          </div>
          <div className="space-y-2">
            <h3 className="font-display text-xl font-bold text-[#0A1628]">{t.form.successTitle}</h3>
            <p className="text-sm text-slate-700 leading-relaxed">{t.form.successMsg}</p>
          </div>
        </div>

        <div className="bg-[#0A1628] text-white rounded-xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="text-xs text-slate-400">{t.form.refIdLabel}</div>
            <div className="font-mono text-xl font-bold text-[#E2C06D] tabular-nums">{submittedRefId}</div>
          </div>
          <button
            type="button"
            onClick={copyReferenceId}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-semibold text-white cursor-pointer transition-colors self-start sm:self-auto"
          >
            <Copy className="w-3.5 h-3.5" />
            {copied ? t.form.copiedBtn : t.form.copyBtn}
          </button>
        </div>

        <div className="text-xs text-slate-500 border-t border-slate-100 pt-4">
          {activeSector.name} · {applicantType}
        </div>

        <button
          type="button"
          onClick={resetForm}
          className="px-5 py-2.5 rounded-lg border border-slate-300 hover:border-[#0A1628] text-xs font-semibold text-[#0A1628] cursor-pointer"
        >
          {t.form.anotherBtn}
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className={`bg-white ${compact ? 'p-5 sm:p-6' : 'p-6 sm:p-8'} rounded-xl border border-slate-200 space-y-6`}>
      {/* Compact 2-Step Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-200">
        <div>
          <div className="text-xs font-mono text-[#A67C22] font-semibold">
            {step === 1 ? t.form.step1Label : t.form.step2Label}
          </div>
          <h3 className="font-display text-lg sm:text-xl font-bold text-[#0A1628] mt-0.5">
            {step === 1 ? activeSector.name : `${activeSector.shortTitle} · ${requiredService}`}
          </h3>
        </div>
        <div className="flex items-center gap-1.5">
          {[1, 2].map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => {
                if (s < step) setStep(1);
              }}
              className={`px-3 py-1.5 rounded-md text-xs font-mono font-semibold transition-colors ${
                step === s
                  ? 'bg-[#0A1628] text-[#E2C06D]'
                  : s < step
                  ? 'bg-emerald-50 text-emerald-800 cursor-pointer'
                  : 'bg-slate-100 text-slate-400'
              }`}
            >
              0{s}
            </button>
          ))}
        </div>
      </div>

      <div className="hidden" aria-hidden="true">
        <input
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
        />
      </div>

      {errorMsg && (
        <div className="flex items-start gap-2.5 p-3.5 rounded-lg bg-red-50 border border-red-200 text-red-800 text-xs sm:text-sm">
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
          <span>{errorMsg}</span>
        </div>
      )}

      {/* STEP 1: Only Main Contact & Role Fields */}
      {step === 1 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label className="block text-xs font-semibold text-slate-700">{t.form.fullName}</label>
            <input
              type="text"
              required
              maxLength={FIELD_LIMITS.fullName.max}
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="Your name"
              className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-[#0A1628]"
            />
          </div>

          <div className="space-y-1.5">
            <label className="block text-xs font-semibold text-slate-700">{t.form.companyName}</label>
            <input
              type="text"
              required
              maxLength={FIELD_LIMITS.companyName.max}
              value={companyName}
              onChange={(e) => setCompanyName(e.target.value)}
              placeholder="Company / Firm name"
              className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-[#0A1628]"
            />
          </div>

          <div className="space-y-1.5">
            <label className="block text-xs font-semibold text-slate-700">{t.form.mobile}</label>
            <div className="flex gap-2">
              <select
                value={countryCode}
                onChange={(e) => setCountryCode(e.target.value)}
                aria-label="Country code"
                className="w-24 px-2.5 py-2.5 rounded-lg border border-slate-300 text-sm bg-white font-mono"
              >
                {COUNTRY_CODES.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
              <input
                type="tel"
                required
                maxLength={FIELD_LIMITS.mobileNumber.max}
                value={mobileNumber}
                onChange={(e) => setMobileNumber(e.target.value)}
                placeholder="98XXXXXXXX"
                className="flex-1 px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm font-mono focus:outline-none focus:border-[#0A1628]"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="block text-xs font-semibold text-slate-700">{t.form.email}</label>
            <input
              type="email"
              required
              maxLength={FIELD_LIMITS.email.max}
              value={businessEmail}
              onChange={(e) => setBusinessEmail(e.target.value)}
              placeholder="name@company.com"
              className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-[#0A1628]"
            />
          </div>

          <div className="space-y-1.5">
            <label className="block text-xs font-semibold text-slate-700">{t.form.cityCountry}</label>
            <input
              type="text"
              required
              maxLength={120}
              value={cityCountry}
              onChange={(e) => setCityCountry(e.target.value)}
              placeholder="e.g., Indore, MP, India"
              className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-[#0A1628]"
            />
          </div>

          <div className="space-y-1.5">
            <label className="block text-xs font-semibold text-slate-700">{t.form.role}</label>
            <select
              value={applicantType}
              onChange={(e) => setApplicantType(e.target.value as ApplicantType)}
              className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm bg-white focus:outline-none focus:border-[#0A1628]"
            >
              {APPLICANT_TYPES.map((type) => (
                <option key={type} value={type}>{type}</option>
              ))}
            </select>
          </div>
        </div>
      )}

      {/* STEP 2: Tailored Directly to Selected Sector */}
      {step === 2 && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="block text-xs font-semibold text-slate-700">{t.form.sector}</label>
              <select
                value={sectorSlug}
                onChange={(e) => handleSectorChange(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm bg-white focus:outline-none focus:border-[#0A1628]"
              >
                {sectors.map((s) => (
                  <option key={s.slug} value={s.slug}>{s.name}</option>
                ))}
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-semibold text-slate-700">{t.form.category}</label>
              <select
                value={requiredService}
                onChange={(e) => setRequiredService(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm bg-white focus:outline-none focus:border-[#0A1628]"
              >
                {activeSector.categories.map((cat) => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
                <option value="Custom / Other Requirement">Custom / Other Requirement</option>
              </select>
            </div>
          </div>

          {/* Sector-Specific Concise Questions */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-slate-100">
            {activeSector.dynamicFields.map((field) => (
              <div key={field.key} className="space-y-1.5">
                <label className="block text-xs font-semibold text-slate-700">
                  {field.label} {field.required ? '*' : ''}
                </label>
                {field.type === 'select' ? (
                  <select
                    value={sectorDetails[field.key] || ''}
                    onChange={(e) =>
                      setSectorDetails((prev) => ({ ...prev, [field.key]: e.target.value }))
                    }
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm bg-white focus:outline-none focus:border-[#0A1628]"
                  >
                    <option value="">{field.placeholder}</option>
                    {field.options?.map((opt) => (
                      <option key={opt} value={opt}>{opt}</option>
                    ))}
                  </select>
                ) : (
                  <input
                    type="text"
                    maxLength={300}
                    value={sectorDetails[field.key] || ''}
                    onChange={(e) =>
                      setSectorDetails((prev) => ({ ...prev, [field.key]: e.target.value }))
                    }
                    placeholder={field.placeholder}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-[#0A1628]"
                  />
                )}
              </div>
            ))}
          </div>

          <div className="space-y-1.5">
            <label className="block text-xs font-semibold text-slate-700">{t.form.briefNote}</label>
            <textarea
              rows={3}
              required
              maxLength={FIELD_LIMITS.requirementDescription.max}
              value={requirementDescription}
              onChange={(e) => setRequirementDescription(e.target.value)}
              placeholder={t.form.briefPlaceholder}
              className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-[#0A1628]"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
            <label className="flex items-center gap-2 px-3 py-2 rounded-lg border border-dashed border-slate-300 hover:border-[#0A1628] text-xs text-slate-600 cursor-pointer bg-slate-50">
              <FileText className="w-4 h-4 text-[#A67C22] shrink-0" />
              <span className="truncate">{attachmentName || t.form.attachmentLink}</span>
              <input
                type="file"
                accept=".pdf,.doc,.docx,.xls,.xlsx,.png,.jpg"
                onChange={handleFilePick}
                className="hidden"
              />
            </label>
            <input
              type="text"
              maxLength={FIELD_LIMITS.attachmentUrlOrNote.max}
              value={attachmentUrlOrNote}
              onChange={(e) => setAttachmentUrlOrNote(e.target.value)}
              placeholder="Optional document URL or note"
              className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs focus:outline-none focus:border-[#0A1628]"
            />
          </div>

          <label className="flex items-start gap-2.5 p-3 rounded-lg bg-slate-50 border border-slate-200 cursor-pointer">
            <input
              type="checkbox"
              checked={humanVerified}
              onChange={(e) => setHumanVerified(e.target.checked)}
              className="mt-0.5 rounded border-slate-400 text-[#0A1628]"
            />
            <span className="text-xs text-slate-700 leading-relaxed flex items-start gap-1.5">
              <Shield className="w-4 h-4 text-[#A67C22] shrink-0 mt-0.5" />
              <span>{t.form.verifyCheck}</span>
            </span>
          </label>
        </div>
      )}

      {/* Footer Actions */}
      <div className="pt-4 border-t border-slate-200 flex items-center justify-between gap-3">
        {step === 2 ? (
          <button
            type="button"
            onClick={() => {
              setErrorMsg(null);
              setStep(1);
            }}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg border border-slate-300 hover:border-[#0A1628] text-xs font-semibold text-slate-700 cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
            {t.form.backBtn}
          </button>
        ) : (
          <span className="text-xs text-slate-500">2 quick steps</span>
        )}

        {step === 1 ? (
          <button
            type="button"
            onClick={handleNext}
            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-lg bg-[#0A1628] hover:bg-[#14294A] text-white text-xs font-semibold cursor-pointer"
          >
            {t.form.continueBtn}
            <ChevronRight className="w-4 h-4" />
          </button>
        ) : (
          <button
            type="submit"
            disabled={submitting}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg gold-gradient-bg text-[#050B16] font-semibold text-sm cursor-pointer disabled:opacity-60"
          >
            {submitting && <Loader2 className="w-4 h-4 animate-spin" />}
            {submitting ? t.form.submittingBtn : t.form.submitBtn}
          </button>
        )}
      </div>
    </form>
  );
};
