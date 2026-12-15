import React, { useRef, useState } from 'react';
import { doc, serverTimestamp, setDoc } from 'firebase/firestore';
import { AlertCircle, CheckCircle2, Loader2, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import { db, handleFirestoreError, OperationType } from '../lib/firebase';
import {
  FIELD_LIMITS,
  formatWhatsAppUrl,
  generateDocId,
  generateReferenceId,
  isConfiguredValue,
  isValidEmail,
  sanitizeString,
} from '../lib/validation';
import { usePageMetadata } from '../components/SeoTitle';

export const ContactPage: React.FC = () => {
  const { sectors, siteSettings, t } = useAppContext();
  const mountedAtRef = useRef<number>(Date.now());

  usePageMetadata({
    title: 'Contact Us',
    description:
      'Connect with the Globentra Global Trade Network facilitation desk for sourcing, procurement, trade partnerships, and membership inquiries.',
  });

  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [businessSector, setBusinessSector] = useState(sectors[0]?.name || 'Metals & Scrap');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [honeypot, setHoneypot] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submittedRefId, setSubmittedRefId] = useState<string | null>(null);
  const [waNotice, setWaNotice] = useState<string | null>(null);

  const whatsappUrl = formatWhatsAppUrl(
    siteSettings.whatsappNumber,
    'Hello Globentra Team, I would like to connect regarding a business enquiry.'
  );

  const handleWhatsAppClick = () => {
    if (whatsappUrl) {
      window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    } else {
      setWaNotice(
        'Official WhatsApp number is not configured yet. An administrator can set it in the Admin Dashboard under Site Settings.'
      );
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (honeypot.trim() !== '' || Date.now() - mountedAtRef.current < 1000) {
      setErrorMsg('Please review your message and try again.');
      return;
    }
    if (name.trim().length < 2) {
      setErrorMsg('Please enter your name.');
      return;
    }
    if (!isValidEmail(email)) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }
    if (phone.trim().length < 6) {
      setErrorMsg('Please enter a valid phone number.');
      return;
    }
    if (subject.trim().length < 3 || message.trim().length < 10) {
      setErrorMsg('Please provide a subject and message (minimum 10 characters).');
      return;
    }

    setSubmitting(true);
    try {
      const refId = generateReferenceId('GLB-MSG');
      const docId = generateDocId('msg');

      const payload = {
        referenceId: refId,
        name: sanitizeString(name, FIELD_LIMITS.fullName.max),
        company: sanitizeString(company, FIELD_LIMITS.companyName.max),
        email: sanitizeString(email.toLowerCase(), FIELD_LIMITS.email.max),
        phone: sanitizeString(phone, 30),
        businessSector: sanitizeString(businessSector, 120),
        subject: sanitizeString(subject, FIELD_LIMITS.subject.max),
        message: sanitizeString(message, FIELD_LIMITS.message.max),
        status: 'New',
        createdAt: serverTimestamp(),
      };

      try {
        await setDoc(doc(db, 'contactMessages', docId), payload);
      } catch (err) {
        handleFirestoreError(err, OperationType.CREATE, `contactMessages/${docId}`);
      }

      setSubmittedRefId(refId);
      setSubject('');
      setMessage('');
    } catch (err) {
      console.error(err);
      setErrorMsg('Unable to send message right now. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-slate-50 min-h-screen">
      <section className="bg-[#050B16] text-white py-14 border-b border-white/10">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 space-y-3">
          <p className="text-xs font-semibold tracking-[0.16em] text-[#E2C06D] uppercase">
            {t.contactPage.eyebrow}
          </p>
          <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight">{t.contactPage.title}</h1>
          <p className="text-base text-slate-300 max-w-2xl">{t.contactPage.subtitle}</p>
        </div>
      </section>

      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-14 grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Left: Official Contact Channels */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-[#0A1628] text-white rounded-2xl p-8 space-y-6">
            <h2 className="font-display text-2xl font-bold">{t.contactPage.channelsTitle}</h2>
            <p className="text-xs text-slate-400 leading-relaxed">{t.contactPage.channelsNote}</p>

            <div className="space-y-5 text-sm">
              <div className="flex items-start gap-3.5">
                <Mail className="w-5 h-5 text-[#E2C06D] shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs text-slate-400">{t.contactPage.emailLabel}</div>
                  <a
                    href={`mailto:${siteSettings.officialEmail}`}
                    className="text-white hover:text-[#E2C06D] break-all mt-0.5 block transition-colors"
                  >
                    {siteSettings.officialEmail}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Phone className="w-5 h-5 text-[#E2C06D] shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs text-slate-400">{t.contactPage.phoneLabel}</div>
                  <a
                    href={`tel:${siteSettings.contactNumber.replace(/[^+\d]/g, '')}`}
                    className="text-white hover:text-[#E2C06D] font-mono tabular-nums mt-0.5 block transition-colors"
                  >
                    {siteSettings.contactNumber}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <MapPin className="w-5 h-5 text-[#E2C06D] shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs text-slate-400">{t.contactPage.addressLabel}</div>
                  <div className="text-slate-200 leading-relaxed mt-0.5">{siteSettings.officeAddress}</div>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-white/10 space-y-3">
              <button
                type="button"
                onClick={handleWhatsAppClick}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-sm cursor-pointer transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                {t.contactPage.whatsappBtn}
              </button>

              {waNotice && (
                <div className="p-3 rounded-lg bg-white/10 text-xs text-amber-200 leading-relaxed">{waNotice}</div>
              )}

              {(isConfiguredValue(siteSettings.socialLinkedIn) || isConfiguredValue(siteSettings.socialTwitter)) && (
                <div className="flex flex-wrap gap-3 pt-2 text-xs text-slate-400">
                  {isConfiguredValue(siteSettings.socialLinkedIn) && (
                    <span>LinkedIn: {siteSettings.socialLinkedIn}</span>
                  )}
                  {isConfiguredValue(siteSettings.socialTwitter) && (
                    <span>X / Twitter: {siteSettings.socialTwitter}</span>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Right: Contact Form */}
        <div className="lg:col-span-7">
          {submittedRefId ? (
            <div className="bg-white border border-slate-200 rounded-2xl p-8 space-y-5">
              <div className="flex items-start gap-3.5">
                <CheckCircle2 className="w-7 h-7 text-emerald-700 shrink-0" />
                <div className="space-y-1.5">
                  <h2 className="font-display text-xl font-bold text-[#0A1628]">Message Received</h2>
                  <p className="text-sm text-slate-600">
                    Thank you for contacting Globentra. Your enquiry has been recorded under Reference ID{' '}
                    <span className="font-mono font-bold text-[#0A1628]">{submittedRefId}</span>.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSubmittedRefId(null)}
                className="px-5 py-2.5 rounded-lg bg-[#0A1628] text-white text-xs font-semibold cursor-pointer"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-5">
              <h2 className="font-display text-2xl font-bold text-[#0A1628]">{t.contactPage.formTitle}</h2>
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
                  <label className="block text-xs font-semibold text-slate-700">Name *</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-[#0A1628]"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="block text-xs font-semibold text-slate-700">Company</label>
                  <input
                    type="text"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-[#0A1628]"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="block text-xs font-semibold text-slate-700">Email *</label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-[#0A1628]"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="block text-xs font-semibold text-slate-700">Phone *</label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm font-mono focus:outline-none focus:border-[#0A1628]"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="block text-xs font-semibold text-slate-700">Business Sector *</label>
                  <select
                    value={businessSector}
                    onChange={(e) => setBusinessSector(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm bg-white focus:outline-none focus:border-[#0A1628]"
                  >
                    {sectors.map((s) => (
                      <option key={s.slug} value={s.name}>{s.name}</option>
                    ))}
                    <option value="General / Multi-Sector">General / Multi-Sector</option>
                  </select>
                </div>
                <div className="space-y-1.5">
                  <label className="block text-xs font-semibold text-slate-700">Subject *</label>
                  <input
                    type="text"
                    required
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-[#0A1628]"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-semibold text-slate-700">Message *</label>
                <textarea
                  rows={5}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-[#0A1628]"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg gold-gradient-bg text-[#050B16] font-semibold text-sm cursor-pointer disabled:opacity-60"
              >
                {submitting && <Loader2 className="w-4 h-4 animate-spin" />}
                {submitting ? 'Sending...' : t.contactPage.submitBtn}
              </button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
};
