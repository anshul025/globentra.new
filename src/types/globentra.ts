export type ApplicantType =
  | 'Buyer'
  | 'Seller'
  | 'Manufacturer'
  | 'Supplier'
  | 'Trader'
  | 'Service Provider'
  | 'Project Owner'
  | 'Investor'
  | 'Business Partner'
  | 'Other';

export type ApplicationStatus =
  | 'New'
  | 'Under Review'
  | 'Contacted'
  | 'Matching in Progress'
  | 'Connected'
  | 'Closed';

export type MembershipStatus =
  | 'Pending Review'
  | 'Details Sent'
  | 'Payment Verification'
  | 'Active Partner'
  | 'Closed';

export type ContactStatus = 'New' | 'Reviewed' | 'Responded' | 'Closed';

export type MetalName = 'Copper' | 'Aluminium' | 'Iron' | 'Brass';
export type RateMovement = 'Up' | 'Down' | 'Unchanged' | 'Unavailable';

export interface SectorDynamicField {
  key: string;
  label: string;
  placeholder: string;
  type: 'text' | 'select' | 'textarea';
  options?: string[];
  required?: boolean;
}

export interface BusinessSector {
  slug: string;
  indexNumber: string;
  name: string;
  shortTitle: string;
  tagline: string;
  summary: string;
  extendedOverview: string;
  categories: string[];
  capabilities: string[];
  targetParticipants: string[];
  dynamicFields: SectorDynamicField[];
  isActive?: boolean;
}

export interface ApplicationRecord {
  id: string;
  referenceId: string;
  fullName: string;
  companyName: string;
  businessEmail: string;
  countryCode: string;
  mobileNumber: string;
  country: string;
  state: string;
  city: string;
  website?: string;
  businessType: string;
  applicantType: ApplicantType;
  sectorSlug: string;
  sectorName: string;
  requiredService: string;
  requirementDescription: string;
  expectedQuantity: string;
  budgetRange?: string;
  preferredLocation: string;
  timeline: string;
  sectorSpecificDetails: Record<string, string>;
  attachmentName?: string;
  attachmentUrlOrNote?: string;
  status: ApplicationStatus;
  internalNotes: string;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface MembershipEnquiryRecord {
  id: string;
  referenceId: string;
  fullName: string;
  companyName: string;
  businessEmail: string;
  countryCode: string;
  mobileNumber: string;
  country: string;
  city: string;
  businessType: string;
  primarySectors: string;
  membershipNotes: string;
  feeQuoted: number;
  validityYears: number;
  status: MembershipStatus;
  internalNotes: string;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface ContactMessageRecord {
  id: string;
  referenceId: string;
  name: string;
  company: string;
  email: string;
  phone: string;
  businessSector: string;
  subject: string;
  message: string;
  status: ContactStatus;
  createdAt?: unknown;
}

export interface MetalRateRecord {
  id: string;
  metalName: MetalName;
  gradeOrBenchmark: string;
  latestPrice: number;
  isAvailable: boolean;
  unit: string;
  movement: RateMovement;
  movementDelta: string;
  sourceLabel: string;
  marketInsights: string;
  memberOnlyNote: string;
  updatedAt?: unknown;
  updatedBy: string;
}

export type ProjectStatus =
  | 'Illustrative Example'
  | 'Open for Enquiries'
  | 'Verification in Progress'
  | 'Partner Matching'
  | 'Closed';

export interface ProjectOpportunityRecord {
  id: string;
  title: string;
  category: string;
  shortDescription: string;
  location: string;
  projectStatus: ProjectStatus;
  isIllustrative: boolean;
  isPublished: boolean;
  estimatedScale: string;
  updatedAt?: unknown;
}

export interface SectorConfigRecord {
  id: string;
  slug: string;
  name: string;
  summary: string;
  isActive: boolean;
  updatedAt?: unknown;
}

export interface SiteSettingsRecord {
  officialEmail: string;
  contactNumber: string;
  whatsappNumber: string;
  officeAddress: string;
  socialLinkedIn: string;
  socialTwitter: string;
  paymentChannelInfo: string;
  updatedAt?: unknown;
}
