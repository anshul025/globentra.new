export const FIELD_LIMITS = {
  fullName: { min: 2, max: 120 },
  companyName: { min: 2, max: 160 },
  email: { min: 5, max: 160 },
  countryCode: { min: 1, max: 10 },
  mobileNumber: { min: 6, max: 24 },
  country: { min: 2, max: 80 },
  state: { min: 2, max: 80 },
  city: { min: 2, max: 80 },
  website: { min: 0, max: 250 },
  businessType: { min: 2, max: 100 },
  requiredService: { min: 2, max: 160 },
  requirementDescription: { min: 10, max: 4000 },
  expectedQuantity: { min: 1, max: 160 },
  budgetRange: { min: 0, max: 120 },
  preferredLocation: { min: 2, max: 160 },
  timeline: { min: 2, max: 100 },
  attachmentName: { min: 0, max: 200 },
  attachmentUrlOrNote: { min: 0, max: 500 },
  subject: { min: 3, max: 200 },
  message: { min: 10, max: 4000 },
  primarySectors: { min: 2, max: 400 },
  membershipNotes: { min: 0, max: 2000 },
  internalNotes: { min: 0, max: 4000 },
} as const;

export const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function generateReferenceId(prefix: 'GLB-REQ' | 'GLB-MBR' | 'GLB-MSG'): string {
  const now = new Date();
  const yy = String(now.getFullYear()).slice(-2);
  const mm = String(now.getMonth() + 1).padStart(2, '0');
  const dd = String(now.getDate()).padStart(2, '0');
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let suffix = '';
  for (let i = 0; i < 4; i++) {
    suffix += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return `${prefix}-${yy}${mm}${dd}-${suffix}`;
}

export function generateDocId(prefix: string): string {
  const rand = Math.random().toString(36).slice(2, 10);
  return `${prefix}_${Date.now()}_${rand}`.replace(/[^a-zA-Z0-9_-]/g, '');
}

export function sanitizeString(value: string, maxLength: number): string {
  return value.trim().slice(0, maxLength);
}

export function isValidEmail(email: string): boolean {
  const trimmed = email.trim();
  return trimmed.length >= FIELD_LIMITS.email.min && trimmed.length <= FIELD_LIMITS.email.max && EMAIL_REGEX.test(trimmed);
}

export function isConfiguredValue(value: string | undefined): boolean {
  if (!value) return false;
  const lower = value.toLowerCase();
  return (
    value.trim().length > 0 &&
    !lower.includes('configure') &&
    !lower.includes('00000 00000') &&
    !lower.includes('.example')
  );
}

export function formatWhatsAppUrl(rawPhone: string, prefillText?: string): string | null {
  const digits = rawPhone.replace(/\D/g, '');
  if (!digits || digits.length < 7 || /^0+$/.test(digits)) return null;
  const query = prefillText ? `?text=${encodeURIComponent(prefillText)}` : '';
  return `https://wa.me/${digits}${query}`;
}
