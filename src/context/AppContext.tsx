import React, { createContext, useContext, useEffect, useState } from 'react';
import { onAuthStateChanged, signInWithPopup, signOut, User } from 'firebase/auth';
import { collection, doc, getDoc, getDocs, limit, query, where } from 'firebase/firestore';
import { auth, BOOTSTRAPPED_ADMIN_EMAIL, db, googleProvider, handleFirestoreError, OperationType } from '../lib/firebase';
import { BUSINESS_SECTORS, DEFAULT_ILLUSTRATIVE_PROJECTS, DEFAULT_SITE_SETTINGS } from '../data/globentraData';
import { Language, TRANSLATIONS } from '../data/translations';
import {
  ApplicantType,
  BusinessSector,
  MetalRateRecord,
  ProjectOpportunityRecord,
  SectorConfigRecord,
  SiteSettingsRecord,
} from '../types/globentra';

interface ApplicationModalState {
  isOpen: boolean;
  sectorSlug?: string;
  applicantType?: ApplicantType;
  prefillService?: string;
  prefillTitle?: string;
}

interface AppContextValue {
  language: Language;
  setLanguage: (lang: Language) => void;
  toggleLanguage: () => void;
  t: (typeof TRANSLATIONS)[Language];
  user: User | null;
  authReady: boolean;
  isAdmin: boolean;
  adminChecked: boolean;
  signInAdmin: () => Promise<void>;
  signOutAdmin: () => Promise<void>;
  siteSettings: SiteSettingsRecord;
  refreshSiteSettings: () => Promise<void>;
  sectors: BusinessSector[];
  refreshSectors: () => Promise<void>;
  metalRates: MetalRateRecord[];
  ratesLoading: boolean;
  refreshMetalRates: () => Promise<void>;
  projects: ProjectOpportunityRecord[];
  projectsLoading: boolean;
  refreshProjects: () => Promise<void>;
  modalState: ApplicationModalState;
  openRequirementModal: (options?: Omit<ApplicationModalState, 'isOpen'>) => void;
  closeRequirementModal: () => void;
}

const AppContext = createContext<AppContextValue | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>(() => {
    try {
      const saved = localStorage.getItem('globentra_lang');
      return saved === 'hi' ? 'hi' : 'en';
    } catch {
      return 'en';
    }
  });

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    try {
      localStorage.setItem('globentra_lang', lang);
    } catch {
      // ignore storage errors
    }
  };

  const toggleLanguage = () => setLanguage(language === 'en' ? 'hi' : 'en');

  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [adminChecked, setAdminChecked] = useState(false);

  const [siteSettings, setSiteSettings] = useState<SiteSettingsRecord>(DEFAULT_SITE_SETTINGS);
  const [sectors, setSectors] = useState<BusinessSector[]>(BUSINESS_SECTORS);
  const [metalRates, setMetalRates] = useState<MetalRateRecord[]>([]);
  const [ratesLoading, setRatesLoading] = useState(true);
  const [projects, setProjects] = useState<ProjectOpportunityRecord[]>(DEFAULT_ILLUSTRATIVE_PROJECTS);
  const [projectsLoading, setProjectsLoading] = useState(true);

  const [modalState, setModalState] = useState<ApplicationModalState>({ isOpen: false });

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      setUser(firebaseUser);
      setAuthReady(true);

      if (!firebaseUser) {
        setIsAdmin(false);
        setAdminChecked(true);
        return;
      }

      if (firebaseUser.emailVerified && firebaseUser.email === BOOTSTRAPPED_ADMIN_EMAIL) {
        setIsAdmin(true);
        setAdminChecked(true);
        return;
      }

      try {
        const adminDoc = await getDoc(doc(db, 'admins', firebaseUser.uid));
        setIsAdmin(firebaseUser.emailVerified && adminDoc.exists());
      } catch {
        setIsAdmin(false);
      } finally {
        setAdminChecked(true);
      }
    });

    return () => unsubscribe();
  }, []);

  const refreshSiteSettings = async () => {
    try {
      const snap = await getDoc(doc(db, 'siteSettings', 'public'));
      if (snap.exists()) {
        setSiteSettings(snap.data() as SiteSettingsRecord);
      }
    } catch (error) {
      console.warn('Site settings using default placeholders:', error);
    }
  };

  const refreshSectors = async () => {
    try {
      const q = query(collection(db, 'sectors'), limit(30));
      const snap = await getDocs(q);
      if (!snap.empty) {
        const overrides = new Map<string, SectorConfigRecord>();
        snap.docs.forEach((d) => {
          const data = d.data() as SectorConfigRecord;
          overrides.set(data.slug, { ...data, id: d.id });
        });
        setSectors(
          BUSINESS_SECTORS.map((base) => {
            const ov = overrides.get(base.slug);
            return ov ? { ...base, name: ov.name, summary: ov.summary, isActive: ov.isActive } : { ...base, isActive: true };
          })
        );
      }
    } catch (error) {
      console.warn('Using default sector definitions:', error);
    }
  };

  const refreshMetalRates = async () => {
    setRatesLoading(true);
    try {
      const q = query(collection(db, 'metalRates'), limit(20));
      const snap = await getDocs(q);
      const list = snap.docs.map((d) => ({ ...(d.data() as Omit<MetalRateRecord, 'id'>), id: d.id }));
      setMetalRates(list);
    } catch (error) {
      handleFirestoreError(error, OperationType.LIST, 'metalRates');
    } finally {
      setRatesLoading(false);
    }
  };

  const refreshProjects = async () => {
    setProjectsLoading(true);
    try {
      const q = query(collection(db, 'projects'), where('isPublished', '==', true), limit(40));
      const snap = await getDocs(q);
      if (!snap.empty) {
        const dbProjects = snap.docs.map((d) => ({
          ...(d.data() as Omit<ProjectOpportunityRecord, 'id'>),
          id: d.id,
        }));
        setProjects(dbProjects);
      } else {
        setProjects(DEFAULT_ILLUSTRATIVE_PROJECTS);
      }
    } catch (error) {
      console.warn('Using illustrative project opportunities:', error);
      setProjects(DEFAULT_ILLUSTRATIVE_PROJECTS);
    } finally {
      setProjectsLoading(false);
    }
  };

  useEffect(() => {
    void refreshSiteSettings();
    void refreshSectors();
    void refreshMetalRates();
    void refreshProjects();
  }, []);

  const signInAdmin = async () => {
    await signInWithPopup(auth, googleProvider);
  };

  const signOutAdmin = async () => {
    await signOut(auth);
  };

  const openRequirementModal = (options?: Omit<ApplicationModalState, 'isOpen'>) => {
    setModalState({
      isOpen: true,
      ...options,
    });
  };

  const closeRequirementModal = () => {
    setModalState({ isOpen: false });
  };

  return (
    <AppContext.Provider
      value={{
        language,
        setLanguage,
        toggleLanguage,
        t: TRANSLATIONS[language],
        user,
        authReady,
        isAdmin,
        adminChecked,
        signInAdmin,
        signOutAdmin,
        siteSettings,
        refreshSiteSettings,
        sectors,
        refreshSectors,
        metalRates,
        ratesLoading,
        refreshMetalRates,
        projects,
        projectsLoading,
        refreshProjects,
        modalState,
        openRequirementModal,
        closeRequirementModal,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export function useAppContext(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error('useAppContext must be used inside AppProvider');
  }
  return ctx;
}
