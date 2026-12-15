import React, { useEffect, useMemo, useState } from 'react';
import {
  collection,
  deleteDoc,
  doc,
  getDocs,
  limit,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
} from 'firebase/firestore';
import {
  Download,
  FileSpreadsheet,
  FolderKanban,
  Layers,
  Loader2,
  LogOut,
  Mail,
  Search,
  Settings,
  ShieldAlert,
  ShieldCheck,
  TrendingUp,
  Users,
  X,
} from 'lucide-react';
import { APPLICANT_TYPES, APPLICATION_STATUSES, DEFAULT_SITE_SETTINGS } from '../data/globentraData';
import { useAppContext } from '../context/AppContext';
import { db, handleFirestoreError, OperationType } from '../lib/firebase';
import { generateDocId, sanitizeString } from '../lib/validation';
import {
  ApplicationRecord,
  ApplicationStatus,
  ContactMessageRecord,
  ContactStatus,
  MembershipEnquiryRecord,
  MembershipStatus,
  MetalName,
  MetalRateRecord,
  ProjectOpportunityRecord,
  ProjectStatus,
  RateMovement,
} from '../types/globentra';
import { usePageMetadata } from '../components/SeoTitle';

type AdminTab = 'applications' | 'membership' | 'rates' | 'projects' | 'sectors' | 'messages' | 'settings';

const METALS: MetalName[] = ['Copper', 'Aluminium', 'Iron', 'Brass'];
const PROJECT_CATEGORIES = [
  'Infrastructure Projects',
  'Industrial Projects',
  'Government Projects',
  'Renewable Energy Projects',
  'Agricultural Projects',
  'Food Processing Projects',
  'Healthcare Infrastructure',
  'IT and Digital Transformation',
  'PPP and Institutional Projects',
  'Business Expansion and Investment Opportunities',
];

function escapeCsvCell(value: unknown): string {
  const str = String(value ?? '').replace(/"/g, '""');
  return `"${str}"`;
}

export const AdminDashboardPage: React.FC = () => {
  const {
    user,
    authReady,
    isAdmin,
    adminChecked,
    signInAdmin,
    signOutAdmin,
    sectors,
    refreshSectors,
    metalRates,
    refreshMetalRates,
    refreshProjects,
    siteSettings,
    refreshSiteSettings,
  } = useAppContext();

  usePageMetadata({
    title: 'Administrator Dashboard',
    description: 'Secure role-protected Globentra admin console.',
  });

  const [activeTab, setActiveTab] = useState<AdminTab>('applications');
  const [loadingData, setLoadingData] = useState(false);
  const [statusNotice, setStatusNotice] = useState<string | null>(null);

  const [applications, setApplications] = useState<ApplicationRecord[]>([]);
  const [viewMode, setViewMode] = useState<'all' | 'buyers' | 'sellers'>('all');
  const [sectorFilter, setSectorFilter] = useState('all');
  const [applicantFilter, setApplicantFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedApp, setSelectedApp] = useState<ApplicationRecord | null>(null);
  const [editAppStatus, setEditAppStatus] = useState<ApplicationStatus>('New');
  const [editAppNotes, setEditAppNotes] = useState('');
  const [savingApp, setSavingApp] = useState(false);

  const [enquiries, setEnquiries] = useState<MembershipEnquiryRecord[]>([]);
  const [selectedEnquiry, setSelectedEnquiry] = useState<MembershipEnquiryRecord | null>(null);
  const [editEnqStatus, setEditEnqStatus] = useState<MembershipStatus>('Pending Review');
  const [editEnqNotes, setEditEnqNotes] = useState('');

  const [messages, setMessages] = useState<ContactMessageRecord[]>([]);

  const [rateDrafts, setRateDrafts] = useState<Record<MetalName, Omit<MetalRateRecord, 'id'>>>({
    Copper: {
      metalName: 'Copper',
      gradeOrBenchmark: 'Copper Cathode / Wire Rod',
      latestPrice: 0,
      isAvailable: false,
      unit: 'INR / KG',
      movement: 'Unavailable',
      movementDelta: '',
      sourceLabel: 'Manually Updated by Globentra Admin',
      marketInsights: '',
      memberOnlyNote: '',
      updatedBy: 'Admin',
    },
    Aluminium: {
      metalName: 'Aluminium',
      gradeOrBenchmark: 'EC Grade / Ingot',
      latestPrice: 0,
      isAvailable: false,
      unit: 'INR / KG',
      movement: 'Unavailable',
      movementDelta: '',
      sourceLabel: 'Manually Updated by Globentra Admin',
      marketInsights: '',
      memberOnlyNote: '',
      updatedBy: 'Admin',
    },
    Iron: {
      metalName: 'Iron',
      gradeOrBenchmark: 'Billet / HMS 1&2 Benchmark',
      latestPrice: 0,
      isAvailable: false,
      unit: 'INR / MT',
      movement: 'Unavailable',
      movementDelta: '',
      sourceLabel: 'Manually Updated by Globentra Admin',
      marketInsights: '',
      memberOnlyNote: '',
      updatedBy: 'Admin',
    },
    Brass: {
      metalName: 'Brass',
      gradeOrBenchmark: 'Brass Honey / Rod Grade',
      latestPrice: 0,
      isAvailable: false,
      unit: 'INR / KG',
      movement: 'Unavailable',
      movementDelta: '',
      sourceLabel: 'Manually Updated by Globentra Admin',
      marketInsights: '',
      memberOnlyNote: '',
      updatedBy: 'Admin',
    },
  });

  const [dbProjects, setDbProjects] = useState<ProjectOpportunityRecord[]>([]);
  const [newProjTitle, setNewProjTitle] = useState('');
  const [newProjCat, setNewProjCat] = useState(PROJECT_CATEGORIES[0]);
  const [newProjDesc, setNewProjDesc] = useState('');
  const [newProjLoc, setNewProjLoc] = useState('');
  const [newProjScale, setNewProjScale] = useState('');
  const [newProjStatus, setNewProjStatus] = useState<ProjectStatus>('Open for Enquiries');
  const [newProjIllustrative, setNewProjIllustrative] = useState(false);

  const [selectedSectorSlug, setSelectedSectorSlug] = useState(sectors[0]?.slug || 'metals-scrap');
  const [sectorSummaryDraft, setSectorSummaryDraft] = useState(sectors[0]?.summary || '');
  const [sectorActiveDraft, setSectorActiveDraft] = useState(true);

  const [settingsDraft, setSettingsDraft] = useState(DEFAULT_SITE_SETTINGS);

  useEffect(() => {
    setSettingsDraft(siteSettings);
  }, [siteSettings]);

  useEffect(() => {
    setRateDrafts((prev) => {
      const next = { ...prev };
      metalRates.forEach((r) => {
        next[r.metalName] = {
          metalName: r.metalName,
          gradeOrBenchmark: r.gradeOrBenchmark,
          latestPrice: r.latestPrice,
          isAvailable: r.isAvailable,
          unit: r.unit,
          movement: r.movement,
          movementDelta: r.movementDelta,
          sourceLabel: r.sourceLabel,
          marketInsights: r.marketInsights,
          memberOnlyNote: r.memberOnlyNote,
          updatedBy: r.updatedBy,
        };
      });
      return next;
    });
  }, [metalRates]);

  useEffect(() => {
    const sec = sectors.find((s) => s.slug === selectedSectorSlug);
    if (sec) {
      setSectorSummaryDraft(sec.summary);
      setSectorActiveDraft(sec.isActive ?? true);
    }
  }, [selectedSectorSlug, sectors]);

  const loadAdminRecords = async () => {
    if (!authReady || !isAdmin) return;
    setLoadingData(true);
    try {
      const [appsSnap, mbrSnap, msgSnap, projSnap] = await Promise.all([
        getDocs(query(collection(db, 'applications'), orderBy('createdAt', 'desc'), limit(100))),
        getDocs(query(collection(db, 'membershipEnquiries'), orderBy('createdAt', 'desc'), limit(100))),
        getDocs(query(collection(db, 'contactMessages'), orderBy('createdAt', 'desc'), limit(100))),
        getDocs(query(collection(db, 'projects'), limit(50))),
      ]);

      setApplications(
        appsSnap.docs.map((d) => ({ ...(d.data() as Omit<ApplicationRecord, 'id'>), id: d.id }))
      );
      setEnquiries(
        mbrSnap.docs.map((d) => ({ ...(d.data() as Omit<MembershipEnquiryRecord, 'id'>), id: d.id }))
      );
      setMessages(
        msgSnap.docs.map((d) => ({ ...(d.data() as Omit<ContactMessageRecord, 'id'>), id: d.id }))
      );
      setDbProjects(
        projSnap.docs.map((d) => ({ ...(d.data() as Omit<ProjectOpportunityRecord, 'id'>), id: d.id }))
      );
    } catch (err) {
      handleFirestoreError(err, OperationType.LIST, 'admin-collections');
    } finally {
      setLoadingData(false);
    }
  };

  useEffect(() => {
    if (authReady && isAdmin) {
      void loadAdminRecords();
    }
  }, [authReady, isAdmin]);

  const filteredApplications = useMemo(() => {
    return applications.filter((app) => {
      if (viewMode === 'buyers' && app.applicantType !== 'Buyer') return false;
      if (
        viewMode === 'sellers' &&
        !['Seller', 'Manufacturer', 'Supplier', 'Trader', 'Service Provider'].includes(app.applicantType)
      ) {
        return false;
      }
      if (sectorFilter !== 'all' && app.sectorSlug !== sectorFilter) return false;
      if (applicantFilter !== 'all' && app.applicantType !== applicantFilter) return false;
      const q = searchTerm.trim().toLowerCase();
      if (q) {
        const hit =
          app.fullName.toLowerCase().includes(q) ||
          app.companyName.toLowerCase().includes(q) ||
          app.referenceId.toLowerCase().includes(q);
        if (!hit) return false;
      }
      return true;
    });
  }, [applications, viewMode, sectorFilter, applicantFilter, searchTerm]);

  const handleSaveApplicationUpdate = async () => {
    if (!selectedApp) return;
    setSavingApp(true);
    try {
      await updateDoc(doc(db, 'applications', selectedApp.id), {
        status: editAppStatus,
        internalNotes: sanitizeString(editAppNotes, 4000),
        updatedAt: serverTimestamp(),
      });
      setApplications((prev) =>
        prev.map((a) =>
          a.id === selectedApp.id ? { ...a, status: editAppStatus, internalNotes: editAppNotes } : a
        )
      );
      setSelectedApp({ ...selectedApp, status: editAppStatus, internalNotes: editAppNotes });
      setStatusNotice(`Application ${selectedApp.referenceId} updated.`);
    } catch (err) {
      handleFirestoreError(err, OperationType.UPDATE, `applications/${selectedApp.id}`);
    } finally {
      setSavingApp(false);
    }
  };

  const handleExportCsv = () => {
    const headers = [
      'Reference ID',
      'Status',
      'Applicant Type',
      'Business Sector',
      'Required Service',
      'Full Name',
      'Company Name',
      'Business Email',
      'Phone',
      'City',
      'State',
      'Country',
      'Expected Quantity',
      'Preferred Location',
      'Timeline',
      'Description',
    ];
    const rows = filteredApplications.map((a) => [
      a.referenceId,
      a.status,
      a.applicantType,
      a.sectorName,
      a.requiredService,
      a.fullName,
      a.companyName,
      a.businessEmail,
      `${a.countryCode} ${a.mobileNumber}`,
      a.city,
      a.state,
      a.country,
      a.expectedQuantity,
      a.preferredLocation,
      a.timeline,
      a.requirementDescription,
    ]);
    const csv = [headers.map(escapeCsvCell).join(','), ...rows.map((r) => r.map(escapeCsvCell).join(','))].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `globentra-applications-${new Date().toISOString().slice(0, 10)}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const handleSaveMembershipUpdate = async () => {
    if (!selectedEnquiry) return;
    try {
      await updateDoc(doc(db, 'membershipEnquiries', selectedEnquiry.id), {
        status: editEnqStatus,
        internalNotes: sanitizeString(editEnqNotes, 2000),
        updatedAt: serverTimestamp(),
      });
      setEnquiries((prev) =>
        prev.map((e) =>
          e.id === selectedEnquiry.id ? { ...e, status: editEnqStatus, internalNotes: editEnqNotes } : e
        )
      );
      setSelectedEnquiry({ ...selectedEnquiry, status: editEnqStatus, internalNotes: editEnqNotes });
      setStatusNotice(`Membership enquiry ${selectedEnquiry.referenceId} updated.`);
    } catch (err) {
      handleFirestoreError(err, OperationType.UPDATE, `membershipEnquiries/${selectedEnquiry.id}`);
    }
  };

  const handleSaveMetalRate = async (metal: MetalName) => {
    const draft = rateDrafts[metal];
    const docId = metal.toLowerCase();
    try {
      await setDoc(doc(db, 'metalRates', docId), {
        metalName: metal,
        gradeOrBenchmark: sanitizeString(draft.gradeOrBenchmark || 'Standard Grade', 120),
        latestPrice: Number(draft.latestPrice) || 0,
        isAvailable: Boolean(draft.isAvailable),
        unit: sanitizeString(draft.unit || 'INR / KG', 40),
        movement: draft.movement,
        movementDelta: sanitizeString(draft.movementDelta || '', 40),
        sourceLabel: sanitizeString(draft.sourceLabel || 'Manually Updated by Globentra Admin', 120),
        marketInsights: sanitizeString(draft.marketInsights || '', 1200),
        memberOnlyNote: sanitizeString(draft.memberOnlyNote || '', 600),
        updatedBy: sanitizeString(user?.email || 'Admin', 120),
        updatedAt: serverTimestamp(),
      });
      await refreshMetalRates();
      setStatusNotice(`${metal} rate updated successfully.`);
    } catch (err) {
      handleFirestoreError(err, OperationType.WRITE, `metalRates/${docId}`);
    }
  };

  const handleCreateProject = async (e: React.FormEvent) => {
    e.preventDefault();
    if (newProjTitle.trim().length < 3 || newProjDesc.trim().length < 10) return;
    const id = generateDocId('proj');
    try {
      await setDoc(doc(db, 'projects', id), {
        title: sanitizeString(newProjTitle, 160),
        category: newProjCat,
        shortDescription: sanitizeString(newProjDesc, 1200),
        location: sanitizeString(newProjLoc, 120),
        projectStatus: newProjStatus,
        isIllustrative: newProjIllustrative,
        isPublished: true,
        estimatedScale: sanitizeString(newProjScale, 120),
        updatedAt: serverTimestamp(),
      });
      setNewProjTitle('');
      setNewProjDesc('');
      setNewProjLoc('');
      setNewProjScale('');
      await Promise.all([loadAdminRecords(), refreshProjects()]);
      setStatusNotice('Project opportunity published.');
    } catch (err) {
      handleFirestoreError(err, OperationType.CREATE, `projects/${id}`);
    }
  };

  const handleDeleteProject = async (id: string) => {
    try {
      await deleteDoc(doc(db, 'projects', id));
      await Promise.all([loadAdminRecords(), refreshProjects()]);
      setStatusNotice('Project opportunity removed.');
    } catch (err) {
      handleFirestoreError(err, OperationType.DELETE, `projects/${id}`);
    }
  };

  const handleSaveSectorConfig = async () => {
    const sec = sectors.find((s) => s.slug === selectedSectorSlug);
    if (!sec) return;
    try {
      await setDoc(doc(db, 'sectors', selectedSectorSlug), {
        slug: selectedSectorSlug,
        name: sec.name,
        summary: sanitizeString(sectorSummaryDraft, 1000),
        isActive: sectorActiveDraft,
        updatedAt: serverTimestamp(),
      });
      await refreshSectors();
      setStatusNotice(`Sector "${sec.name}" configuration saved.`);
    } catch (err) {
      handleFirestoreError(err, OperationType.WRITE, `sectors/${selectedSectorSlug}`);
    }
  };

  const handleUpdateContactStatus = async (id: string, status: ContactStatus) => {
    try {
      await updateDoc(doc(db, 'contactMessages', id), { status });
      setMessages((prev) => prev.map((m) => (m.id === id ? { ...m, status } : m)));
    } catch (err) {
      handleFirestoreError(err, OperationType.UPDATE, `contactMessages/${id}`);
    }
  };

  const handleSaveSiteSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await setDoc(doc(db, 'siteSettings', 'public'), {
        officialEmail: sanitizeString(settingsDraft.officialEmail, 160),
        contactNumber: sanitizeString(settingsDraft.contactNumber, 40),
        whatsappNumber: sanitizeString(settingsDraft.whatsappNumber, 30),
        officeAddress: sanitizeString(settingsDraft.officeAddress, 300),
        socialLinkedIn: sanitizeString(settingsDraft.socialLinkedIn, 250),
        socialTwitter: sanitizeString(settingsDraft.socialTwitter, 250),
        paymentChannelInfo: sanitizeString(settingsDraft.paymentChannelInfo, 600),
        updatedAt: serverTimestamp(),
      });
      await refreshSiteSettings();
      setStatusNotice('Site contact & payment settings saved.');
    } catch (err) {
      handleFirestoreError(err, OperationType.WRITE, 'siteSettings/public');
    }
  };

  if (!authReady || !adminChecked) {
    return (
      <div className="min-h-[70vh] bg-slate-50 flex items-center justify-center">
        <Loader2 className="w-7 h-7 animate-spin text-[#0A1628]" />
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-[75vh] bg-slate-50 flex items-center justify-center px-6 py-16">
        <div className="max-w-md w-full bg-white border border-slate-200 rounded-2xl p-8 space-y-6 text-center">
          <div className="w-12 h-12 rounded-xl bg-[#0A1628] text-[#E2C06D] flex items-center justify-center mx-auto">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <div className="space-y-2">
            <h1 className="font-display text-2xl font-bold text-[#0A1628]">Globentra Admin Dashboard</h1>
            <p className="text-sm text-slate-600">
              Sign in with an authorized Globentra administrator Google account to manage applications, metal market
              rates, projects, and memberships.
            </p>
          </div>
          <button
            type="button"
            onClick={() => void signInAdmin()}
            className="w-full py-3 px-5 rounded-lg gold-gradient-bg text-[#050B16] font-semibold text-sm cursor-pointer"
          >
            Sign In with Google
          </button>
        </div>
      </div>
    );
  }

  if (!isAdmin) {
    return (
      <div className="min-h-[75vh] bg-slate-50 flex items-center justify-center px-6 py-16">
        <div className="max-w-md w-full bg-white border border-red-200 rounded-2xl p-8 space-y-5 text-center">
          <ShieldAlert className="w-10 h-10 text-red-600 mx-auto" />
          <div className="space-y-2">
            <h1 className="font-display text-xl font-bold text-[#0A1628]">Administrator Access Required</h1>
            <p className="text-sm text-slate-600">
              Signed in as <span className="font-mono text-slate-800">{user.email}</span>. This account is not
              authorized for Globentra admin access.
            </p>
          </div>
          <button
            type="button"
            onClick={() => void signOutAdmin()}
            className="px-5 py-2.5 rounded-lg bg-[#0A1628] text-white text-xs font-semibold cursor-pointer"
          >
            Sign Out
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="bg-[#050B16] text-white border-b border-white/10">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="text-xs font-mono text-[#E2C06D]">GLOBENTRA · ADMIN CONSOLE</div>
            <h1 className="font-display text-xl sm:text-2xl font-bold">Operations &amp; Facilitation Desk</h1>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-xs text-slate-300 font-mono hidden sm:inline">{user.email}</span>
            <button
              type="button"
              onClick={() => void signOutAdmin()}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-white/20 hover:bg-white/10 text-xs font-semibold cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              Sign Out
            </button>
          </div>
        </div>
      </div>

      <div className="bg-white border-b border-slate-200">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 flex items-center gap-2 overflow-x-auto py-3">
          {[
            { id: 'applications', label: 'Applications', icon: FileSpreadsheet, count: applications.length },
            { id: 'membership', label: 'Memberships', icon: Users, count: enquiries.length },
            { id: 'rates', label: 'Metal Rates', icon: TrendingUp },
            { id: 'projects', label: 'Projects', icon: FolderKanban },
            { id: 'sectors', label: 'Sectors', icon: Layers },
            { id: 'messages', label: 'Contact Inbox', icon: Mail, count: messages.length },
            { id: 'settings', label: 'Site Settings', icon: Settings },
          ].map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  setActiveTab(tab.id as AdminTab);
                  setStatusNotice(null);
                }}
                className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                  active ? 'bg-[#0A1628] text-[#E2C06D]' : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{tab.label}</span>
                {typeof tab.count === 'number' && (
                  <span className="font-mono tabular-nums opacity-80">({tab.count})</span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        {statusNotice && (
          <div className="p-3.5 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs sm:text-sm flex items-center justify-between">
            <span>{statusNotice}</span>
            <button type="button" onClick={() => setStatusNotice(null)} className="text-xs font-semibold cursor-pointer">
              Dismiss
            </button>
          </div>
        )}

        {activeTab === 'applications' && (
          <div className="space-y-5">
            <div className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-1.5 bg-slate-100 p-1 rounded-lg">
                {[
                  { key: 'all', label: 'All Applications' },
                  { key: 'buyers', label: 'Buyer Requirements' },
                  { key: 'sellers', label: 'Seller & Supplier' },
                ].map((m) => (
                  <button
                    key={m.key}
                    type="button"
                    onClick={() => setViewMode(m.key as 'all' | 'buyers' | 'sellers')}
                    className={`px-3 py-1.5 rounded-md text-xs font-semibold cursor-pointer ${
                      viewMode === m.key ? 'bg-white text-[#0A1628]' : 'text-slate-600'
                    }`}
                  >
                    {m.label}
                  </button>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <div className="relative">
                  <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="Search name, company, Ref ID..."
                    className="pl-8 pr-3 py-2 rounded-lg border border-slate-300 text-xs w-56 focus:outline-none focus:border-[#0A1628]"
                  />
                </div>
                <select
                  value={sectorFilter}
                  onChange={(e) => setSectorFilter(e.target.value)}
                  aria-label="Filter by sector"
                  className="px-3 py-2 rounded-lg border border-slate-300 text-xs bg-white"
                >
                  <option value="all">All Sectors</option>
                  {sectors.map((s) => (
                    <option key={s.slug} value={s.slug}>{s.name}</option>
                  ))}
                </select>
                <select
                  value={applicantFilter}
                  onChange={(e) => setApplicantFilter(e.target.value)}
                  aria-label="Filter by applicant type"
                  className="px-3 py-2 rounded-lg border border-slate-300 text-xs bg-white"
                >
                  <option value="all">All Applicant Types</option>
                  {APPLICANT_TYPES.map((t) => (
                    <option key={t} value={t}>{t}</option>
                  ))}
                </select>
                <button
                  type="button"
                  onClick={handleExportCsv}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#0A1628] text-white text-xs font-semibold cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  Export CSV
                </button>
              </div>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
              {loadingData ? (
                <div className="p-8 text-center text-sm text-slate-500">Loading submitted applications...</div>
              ) : filteredApplications.length === 0 ? (
                <div className="p-10 text-center text-sm text-slate-500">
                  No applications match your current filter criteria.
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-slate-50 border-b border-slate-200 text-[11px] font-semibold text-slate-500 uppercase">
                        <th className="py-3 px-4">Reference ID</th>
                        <th className="py-3 px-4">Company &amp; Applicant</th>
                        <th className="py-3 px-4">Role</th>
                        <th className="py-3 px-4">Sector</th>
                        <th className="py-3 px-4">Status</th>
                        <th className="py-3 px-4 text-right">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-xs">
                      {filteredApplications.map((app) => (
                        <tr key={app.id} className="hover:bg-slate-50">
                          <td className="py-3 px-4 font-mono font-semibold text-[#0A1628] tabular-nums whitespace-nowrap">
                            {app.referenceId}
                          </td>
                          <td className="py-3 px-4">
                            <div className="font-semibold text-slate-900">{app.companyName}</div>
                            <div className="text-slate-500">{app.fullName} · {app.city}, {app.country}</div>
                          </td>
                          <td className="py-3 px-4 text-slate-700 whitespace-nowrap">{app.applicantType}</td>
                          <td className="py-3 px-4 text-slate-700">{app.sectorName}</td>
                          <td className="py-3 px-4 font-semibold text-[#A67C22] whitespace-nowrap">{app.status}</td>
                          <td className="py-3 px-4 text-right">
                            <button
                              type="button"
                              onClick={() => {
                                setSelectedApp(app);
                                setEditAppStatus(app.status);
                                setEditAppNotes(app.internalNotes || '');
                              }}
                              className="px-3 py-1.5 rounded-md border border-slate-300 hover:border-[#0A1628] text-xs font-semibold text-[#0A1628] cursor-pointer"
                            >
                              Inspect
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        )}

        {activeTab === 'membership' && (
          <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
            {enquiries.length === 0 ? (
              <div className="p-10 text-center text-sm text-slate-500">No Trade Partner Membership enquiries yet.</div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-200 text-[11px] font-semibold text-slate-500 uppercase">
                      <th className="py-3 px-4">Ref ID</th>
                      <th className="py-3 px-4">Company &amp; Contact</th>
                      <th className="py-3 px-4">Sectors</th>
                      <th className="py-3 px-4">Status</th>
                      <th className="py-3 px-4 text-right">Manage</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-xs">
                    {enquiries.map((enq) => (
                      <tr key={enq.id} className="hover:bg-slate-50">
                        <td className="py-3 px-4 font-mono font-semibold text-[#0A1628] tabular-nums">{enq.referenceId}</td>
                        <td className="py-3 px-4">
                          <div className="font-semibold text-slate-900">{enq.companyName}</div>
                          <div className="text-slate-500">{enq.fullName} · {enq.businessEmail}</div>
                        </td>
                        <td className="py-3 px-4 text-slate-600 max-w-xs truncate">{enq.primarySectors}</td>
                        <td className="py-3 px-4 font-semibold text-[#A67C22]">{enq.status}</td>
                        <td className="py-3 px-4 text-right">
                          <button
                            type="button"
                            onClick={() => {
                              setSelectedEnquiry(enq);
                              setEditEnqStatus(enq.status);
                              setEditEnqNotes(enq.internalNotes || '');
                            }}
                            className="px-3 py-1.5 rounded-md border border-slate-300 text-xs font-semibold cursor-pointer"
                          >
                            Update
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {activeTab === 'rates' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {METALS.map((metal) => {
              const d = rateDrafts[metal];
              return (
                <div key={metal} className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
                  <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                    <h2 className="font-display text-lg font-bold text-[#0A1628]">{metal} Market Rate</h2>
                    <label className="flex items-center gap-2 text-xs font-semibold text-slate-700 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={d.isAvailable}
                        onChange={(e) =>
                          setRateDrafts((prev) => ({
                            ...prev,
                            [metal]: {
                              ...prev[metal],
                              isAvailable: e.target.checked,
                              movement:
                                e.target.checked && prev[metal].movement === 'Unavailable'
                                  ? 'Unchanged'
                                  : prev[metal].movement,
                            },
                          }))
                        }
                      />
                      Publish Rate Live
                    </label>
                  </div>

                  <div className="grid grid-cols-2 gap-3 text-xs">
                    <div className="space-y-1">
                      <label className="font-semibold text-slate-600">Grade / Benchmark</label>
                      <input
                        type="text"
                        value={d.gradeOrBenchmark}
                        onChange={(e) =>
                          setRateDrafts((prev) => ({
                            ...prev,
                            [metal]: { ...prev[metal], gradeOrBenchmark: e.target.value },
                          }))
                        }
                        className="w-full px-3 py-2 rounded-lg border border-slate-300"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="font-semibold text-slate-600">Latest Price (Numeric)</label>
                      <input
                        type="number"
                        min={0}
                        step="0.01"
                        value={d.latestPrice}
                        onChange={(e) =>
                          setRateDrafts((prev) => ({
                            ...prev,
                            [metal]: { ...prev[metal], latestPrice: Number(e.target.value) },
                          }))
                        }
                        className="w-full px-3 py-2 rounded-lg border border-slate-300 font-mono"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="font-semibold text-slate-600">Unit</label>
                      <input
                        type="text"
                        value={d.unit}
                        onChange={(e) =>
                          setRateDrafts((prev) => ({
                            ...prev,
                            [metal]: { ...prev[metal], unit: e.target.value },
                          }))
                        }
                        className="w-full px-3 py-2 rounded-lg border border-slate-300 font-mono"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="font-semibold text-slate-600">Movement</label>
                      <select
                        value={d.movement}
                        onChange={(e) =>
                          setRateDrafts((prev) => ({
                            ...prev,
                            [metal]: { ...prev[metal], movement: e.target.value as RateMovement },
                          }))
                        }
                        className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white"
                      >
                        <option value="Up">Up</option>
                        <option value="Down">Down</option>
                        <option value="Unchanged">Unchanged</option>
                        <option value="Unavailable">Unavailable</option>
                      </select>
                    </div>
                  </div>

                  <div className="space-y-1 text-xs">
                    <label className="font-semibold text-slate-600">Movement Delta (e.g., +₹4.50 / +0.6%)</label>
                    <input
                      type="text"
                      value={d.movementDelta}
                      onChange={(e) =>
                        setRateDrafts((prev) => ({
                          ...prev,
                          [metal]: { ...prev[metal], movementDelta: e.target.value },
                        }))
                      }
                      className="w-full px-3 py-2 rounded-lg border border-slate-300 font-mono"
                    />
                  </div>

                  <div className="space-y-1 text-xs">
                    <label className="font-semibold text-slate-600">Public Market Insights</label>
                    <textarea
                      rows={2}
                      value={d.marketInsights}
                      onChange={(e) =>
                        setRateDrafts((prev) => ({
                          ...prev,
                          [metal]: { ...prev[metal], marketInsights: e.target.value },
                        }))
                      }
                      className="w-full px-3 py-2 rounded-lg border border-slate-300"
                    />
                  </div>

                  <div className="space-y-1 text-xs">
                    <label className="font-semibold text-slate-600">Member-Only Advisory Note</label>
                    <input
                      type="text"
                      value={d.memberOnlyNote}
                      onChange={(e) =>
                        setRateDrafts((prev) => ({
                          ...prev,
                          [metal]: { ...prev[metal], memberOnlyNote: e.target.value },
                        }))
                      }
                      className="w-full px-3 py-2 rounded-lg border border-slate-300"
                    />
                  </div>

                  <button
                    type="button"
                    onClick={() => void handleSaveMetalRate(metal)}
                    className="w-full py-2.5 rounded-lg bg-[#0A1628] hover:bg-[#14294A] text-white text-xs font-semibold cursor-pointer"
                  >
                    Save {metal} Rate
                  </button>
                </div>
              );
            })}
          </div>
        )}

        {activeTab === 'projects' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <form onSubmit={handleCreateProject} className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-6 space-y-4">
              <h2 className="font-display text-lg font-bold text-[#0A1628]">Publish Project Opportunity</h2>
              <div className="space-y-1 text-xs">
                <label className="font-semibold text-slate-600">Opportunity Title *</label>
                <input
                  type="text"
                  required
                  value={newProjTitle}
                  onChange={(e) => setNewProjTitle(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300"
                />
              </div>
              <div className="space-y-1 text-xs">
                <label className="font-semibold text-slate-600">Project Category *</label>
                <select
                  value={newProjCat}
                  onChange={(e) => setNewProjCat(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white"
                >
                  {PROJECT_CATEGORIES.map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </div>
              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="space-y-1">
                  <label className="font-semibold text-slate-600">Location</label>
                  <input
                    type="text"
                    value={newProjLoc}
                    onChange={(e) => setNewProjLoc(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border border-slate-300"
                  />
                </div>
                <div className="space-y-1">
                  <label className="font-semibold text-slate-600">Scale / Size</label>
                  <input
                    type="text"
                    value={newProjScale}
                    onChange={(e) => setNewProjScale(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border border-slate-300"
                  />
                </div>
              </div>
              <div className="space-y-1 text-xs">
                <label className="font-semibold text-slate-600">Status</label>
                <select
                  value={newProjStatus}
                  onChange={(e) => setNewProjStatus(e.target.value as ProjectStatus)}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white"
                >
                  <option value="Open for Enquiries">Open for Enquiries</option>
                  <option value="Verification in Progress">Verification in Progress</option>
                  <option value="Partner Matching">Partner Matching</option>
                  <option value="Illustrative Example">Illustrative Example</option>
                  <option value="Closed">Closed</option>
                </select>
              </div>
              <div className="space-y-1 text-xs">
                <label className="font-semibold text-slate-600">Description *</label>
                <textarea
                  rows={3}
                  required
                  value={newProjDesc}
                  onChange={(e) => setNewProjDesc(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300"
                />
              </div>
              <label className="flex items-center gap-2 text-xs text-slate-700 cursor-pointer">
                <input
                  type="checkbox"
                  checked={newProjIllustrative}
                  onChange={(e) => setNewProjIllustrative(e.target.checked)}
                />
                Mark as Illustrative Example
              </label>
              <button
                type="submit"
                className="w-full py-2.5 rounded-lg gold-gradient-bg text-[#050B16] font-semibold text-xs cursor-pointer"
              >
                Publish Opportunity
              </button>
            </form>

            <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6 space-y-4">
              <h2 className="font-display text-lg font-bold text-[#0A1628]">
                Database-Published Opportunities ({dbProjects.length})
              </h2>
              {dbProjects.length === 0 ? (
                <p className="text-xs text-slate-500">
                  No custom database projects published yet. The public page currently displays clearly labelled
                  illustrative templates.
                </p>
              ) : (
                <div className="divide-y divide-slate-100">
                  {dbProjects.map((p) => (
                    <div key={p.id} className="py-3.5 flex items-start justify-between gap-4">
                      <div className="space-y-1">
                        <div className="text-xs text-slate-500">{p.category} · {p.projectStatus}</div>
                        <div className="font-semibold text-sm text-[#0A1628]">{p.title}</div>
                        <div className="text-xs text-slate-600">{p.shortDescription}</div>
                      </div>
                      <button
                        type="button"
                        onClick={() => void handleDeleteProject(p.id)}
                        className="px-3 py-1.5 rounded-md border border-red-200 text-red-700 text-xs font-semibold cursor-pointer shrink-0"
                      >
                        Delete
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {activeTab === 'sectors' && (
          <div className="max-w-2xl bg-white border border-slate-200 rounded-xl p-6 space-y-5">
            <h2 className="font-display text-lg font-bold text-[#0A1628]">Manage Sector Summary &amp; Visibility</h2>
            <div className="space-y-1.5 text-xs">
              <label className="font-semibold text-slate-700">Select Sector</label>
              <select
                value={selectedSectorSlug}
                onChange={(e) => setSelectedSectorSlug(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 bg-white text-sm"
              >
                {sectors.map((s) => (
                  <option key={s.slug} value={s.slug}>{s.name}</option>
                ))}
              </select>
            </div>
            <div className="space-y-1.5 text-xs">
              <label className="font-semibold text-slate-700">Sector Summary Copy</label>
              <textarea
                rows={4}
                value={sectorSummaryDraft}
                onChange={(e) => setSectorSummaryDraft(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm"
              />
            </div>
            <label className="flex items-center gap-2 text-xs font-semibold text-slate-700 cursor-pointer">
              <input
                type="checkbox"
                checked={sectorActiveDraft}
                onChange={(e) => setSectorActiveDraft(e.target.checked)}
              />
              Sector Active on Platform
            </label>
            <button
              type="button"
              onClick={() => void handleSaveSectorConfig()}
              className="px-5 py-2.5 rounded-lg bg-[#0A1628] text-white text-xs font-semibold cursor-pointer"
            >
              Save Sector Configuration
            </button>
          </div>
        )}

        {activeTab === 'messages' && (
          <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
            {messages.length === 0 ? (
              <div className="p-10 text-center text-sm text-slate-500">No Contact Us enquiries received yet.</div>
            ) : (
              <div className="divide-y divide-slate-100">
                {messages.map((msg) => (
                  <div key={msg.id} className="p-5 flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                    <div className="space-y-1.5">
                      <div className="text-xs text-slate-500 font-mono">
                        {msg.referenceId} · {msg.businessSector}
                      </div>
                      <h3 className="font-semibold text-sm text-[#0A1628]">{msg.subject}</h3>
                      <p className="text-xs text-slate-600 leading-relaxed">{msg.message}</p>
                      <div className="text-xs text-slate-500">
                        From: {msg.name} ({msg.company || 'Independent'}) · {msg.email} · {msg.phone}
                      </div>
                    </div>
                    <select
                      value={msg.status}
                      onChange={(e) => void handleUpdateContactStatus(msg.id, e.target.value as ContactStatus)}
                      className="px-3 py-1.5 rounded-lg border border-slate-300 text-xs bg-white self-start"
                    >
                      <option value="New">New</option>
                      <option value="Reviewed">Reviewed</option>
                      <option value="Responded">Responded</option>
                      <option value="Closed">Closed</option>
                    </select>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === 'settings' && (
          <form onSubmit={handleSaveSiteSettings} className="max-w-2xl bg-white border border-slate-200 rounded-xl p-6 space-y-4">
            <h2 className="font-display text-lg font-bold text-[#0A1628]">
              Configurable Corporate Contact &amp; Payment Settings
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div className="space-y-1">
                <label className="font-semibold text-slate-700">Official Email</label>
                <input
                  type="text"
                  value={settingsDraft.officialEmail}
                  onChange={(e) => setSettingsDraft({ ...settingsDraft, officialEmail: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
                />
              </div>
              <div className="space-y-1">
                <label className="font-semibold text-slate-700">Contact Number</label>
                <input
                  type="text"
                  value={settingsDraft.contactNumber}
                  onChange={(e) => setSettingsDraft({ ...settingsDraft, contactNumber: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm font-mono"
                />
              </div>
              <div className="space-y-1">
                <label className="font-semibold text-slate-700">WhatsApp Number (Country Code + Digits)</label>
                <input
                  type="text"
                  placeholder="e.g., 9198XXXXXXXX"
                  value={settingsDraft.whatsappNumber}
                  onChange={(e) => setSettingsDraft({ ...settingsDraft, whatsappNumber: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm font-mono"
                />
              </div>
              <div className="space-y-1">
                <label className="font-semibold text-slate-700">LinkedIn URL</label>
                <input
                  type="text"
                  value={settingsDraft.socialLinkedIn}
                  onChange={(e) => setSettingsDraft({ ...settingsDraft, socialLinkedIn: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
                />
              </div>
            </div>
            <div className="space-y-1 text-xs">
              <label className="font-semibold text-slate-700">X / Twitter Handle or URL</label>
              <input
                type="text"
                value={settingsDraft.socialTwitter}
                onChange={(e) => setSettingsDraft({ ...settingsDraft, socialTwitter: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
              />
            </div>
            <div className="space-y-1 text-xs">
              <label className="font-semibold text-slate-700">Office Address</label>
              <textarea
                rows={2}
                value={settingsDraft.officeAddress}
                onChange={(e) => setSettingsDraft({ ...settingsDraft, officeAddress: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
              />
            </div>
            <div className="space-y-1 text-xs">
              <label className="font-semibold text-slate-700">Official Membership Payment Channel Notice</label>
              <textarea
                rows={3}
                value={settingsDraft.paymentChannelInfo}
                onChange={(e) => setSettingsDraft({ ...settingsDraft, paymentChannelInfo: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
              />
            </div>
            <button
              type="submit"
              className="px-6 py-2.5 rounded-lg gold-gradient-bg text-[#050B16] font-semibold text-xs cursor-pointer"
            >
              Save Settings
            </button>
          </form>
        )}
      </div>

      {selectedApp && (
        <div className="fixed inset-0 z-50 bg-[#050B16]/75 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div className="max-w-2xl w-full bg-white rounded-2xl border border-slate-200 overflow-hidden my-6">
            <div className="bg-[#0A1628] text-white px-6 py-4 flex items-center justify-between">
              <div>
                <div className="font-mono text-xs text-[#E2C06D]">{selectedApp.referenceId}</div>
                <h3 className="font-display text-lg font-bold">{selectedApp.companyName}</h3>
              </div>
              <button type="button" onClick={() => setSelectedApp(null)} className="p-1.5 rounded hover:bg-white/10 cursor-pointer">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 max-h-[75vh] overflow-y-auto space-y-5 text-xs">
              <div className="grid grid-cols-2 gap-4">
                <div><span className="text-slate-500 block">Applicant</span><strong>{selectedApp.fullName} ({selectedApp.applicantType})</strong></div>
                <div><span className="text-slate-500 block">Email / Phone</span><strong>{selectedApp.businessEmail} · {selectedApp.countryCode} {selectedApp.mobileNumber}</strong></div>
                <div><span className="text-slate-500 block">Location</span><strong>{selectedApp.city}, {selectedApp.state}, {selectedApp.country}</strong></div>
                <div><span className="text-slate-500 block">Sector &amp; Service</span><strong>{selectedApp.sectorName} · {selectedApp.requiredService}</strong></div>
                <div><span className="text-slate-500 block">Quantity / Size</span><strong>{selectedApp.expectedQuantity}</strong></div>
                <div><span className="text-slate-500 block">Timeline &amp; Delivery</span><strong>{selectedApp.timeline} · {selectedApp.preferredLocation}</strong></div>
              </div>

              <div className="p-3.5 rounded-lg bg-slate-50 border border-slate-200 space-y-1">
                <span className="text-slate-500 font-semibold block">Requirement Description</span>
                <p className="text-slate-800 leading-relaxed">{selectedApp.requirementDescription}</p>
              </div>

              {selectedApp.sectorSpecificDetails && Object.keys(selectedApp.sectorSpecificDetails).length > 0 && (
                <div className="p-3.5 rounded-lg bg-slate-50 border border-slate-200 space-y-2">
                  <span className="text-slate-500 font-semibold block">Sector-Specific Details</span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {Object.entries(selectedApp.sectorSpecificDetails).map(([k, v]) => (
                      <div key={k}>
                        <span className="text-slate-500">{k}: </span>
                        <span className="font-medium text-slate-900">{v}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {(selectedApp.attachmentName || selectedApp.attachmentUrlOrNote) && (
                <div className="text-slate-600">
                  Attachment: {selectedApp.attachmentName || 'N/A'} · {selectedApp.attachmentUrlOrNote || ''}
                </div>
              )}

              <div className="pt-4 border-t border-slate-200 space-y-3">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">Update Status</label>
                    <select
                      value={editAppStatus}
                      onChange={(e) => setEditAppStatus(e.target.value as ApplicationStatus)}
                      className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white"
                    >
                      {APPLICATION_STATUSES.map((st) => (
                        <option key={st} value={st}>{st}</option>
                      ))}
                    </select>
                  </div>
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Internal Admin Notes</label>
                  <textarea
                    rows={3}
                    value={editAppNotes}
                    onChange={(e) => setEditAppNotes(e.target.value)}
                    placeholder="Record partner shortlist, verification notes, or follow-up actions..."
                    className="w-full px-3 py-2 rounded-lg border border-slate-300"
                  />
                </div>
                <div className="flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setSelectedApp(null)}
                    className="px-4 py-2 rounded-lg border border-slate-300 font-semibold cursor-pointer"
                  >
                    Close
                  </button>
                  <button
                    type="button"
                    disabled={savingApp}
                    onClick={() => void handleSaveApplicationUpdate()}
                    className="px-5 py-2 rounded-lg gold-gradient-bg text-[#050B16] font-semibold cursor-pointer"
                  >
                    {savingApp ? 'Saving...' : 'Save Changes'}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {selectedEnquiry && (
        <div className="fixed inset-0 z-50 bg-[#050B16]/75 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="max-w-lg w-full bg-white rounded-2xl border border-slate-200 p-6 space-y-4 text-xs">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <div className="font-mono text-[#A67C22]">{selectedEnquiry.referenceId}</div>
                <h3 className="font-display text-lg font-bold text-[#0A1628]">{selectedEnquiry.companyName}</h3>
              </div>
              <button type="button" onClick={() => setSelectedEnquiry(null)} className="p-1 cursor-pointer">
                <X className="w-5 h-5" />
              </button>
            </div>
            <p className="text-slate-600">
              {selectedEnquiry.fullName} · {selectedEnquiry.businessEmail} · {selectedEnquiry.countryCode}{' '}
              {selectedEnquiry.mobileNumber}
            </p>
            <p className="text-slate-700">
              <strong>Sectors:</strong> {selectedEnquiry.primarySectors}
            </p>
            {selectedEnquiry.membershipNotes && (
              <p className="p-3 rounded-lg bg-slate-50 border border-slate-200">{selectedEnquiry.membershipNotes}</p>
            )}
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Membership Status</label>
              <select
                value={editEnqStatus}
                onChange={(e) => setEditEnqStatus(e.target.value as MembershipStatus)}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white"
              >
                <option value="Pending Review">Pending Review</option>
                <option value="Details Sent">Details Sent</option>
                <option value="Payment Verification">Payment Verification</option>
                <option value="Active Partner">Active Partner</option>
                <option value="Closed">Closed</option>
              </select>
            </div>
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Internal Notes / Assigned Trade Partner ID</label>
              <textarea
                rows={3}
                value={editEnqNotes}
                onChange={(e) => setEditEnqNotes(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-slate-300"
              />
            </div>
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setSelectedEnquiry(null)}
                className="px-4 py-2 rounded-lg border border-slate-300 font-semibold cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => void handleSaveMembershipUpdate()}
                className="px-5 py-2 rounded-lg gold-gradient-bg text-[#050B16] font-semibold cursor-pointer"
              >
                Save Update
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
