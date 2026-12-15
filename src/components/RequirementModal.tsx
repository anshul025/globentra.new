import React, { useEffect } from 'react';
import { X } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import { RequirementApplicationForm } from './RequirementApplicationForm';

export const RequirementModal: React.FC = () => {
  const { modalState, closeRequirementModal, sectors, t } = useAppContext();

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && modalState.isOpen) {
        closeRequirementModal();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [modalState.isOpen, closeRequirementModal]);

  if (!modalState.isOpen) return null;

  const selectedSector = sectors.find((s) => s.slug === modalState.sectorSlug);

  return (
    <div
      className="fixed inset-0 z-50 bg-[#050B16]/80 backdrop-blur-sm flex items-start sm:items-center justify-center p-3 sm:p-6 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="requirement-modal-title"
    >
      <div className="relative w-full max-w-3xl bg-slate-50 rounded-2xl shadow-2xl border border-white/15 overflow-hidden my-4">
        <div className="bg-[#0A1628] text-white px-6 py-5 flex items-start justify-between gap-4 border-b border-white/10">
          <div>
            <div className="text-xs font-semibold tracking-wider text-[#E2C06D] uppercase">
              GLOBENTRA · Business Facilitation Desk
            </div>
            <h2 id="requirement-modal-title" className="font-display text-xl font-bold mt-1">
              {modalState.prefillTitle ||
                (selectedSector
                  ? `${t.sectorsSection.applyNow} — ${selectedSector.name}`
                  : t.nav.submitReq)}
            </h2>
          </div>
          <button
            type="button"
            onClick={closeRequirementModal}
            aria-label="Close application modal"
            className="p-2 rounded-lg text-slate-300 hover:bg-white/10 hover:text-white cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-4 sm:p-6 max-h-[80vh] overflow-y-auto">
          <RequirementApplicationForm
            initialSectorSlug={modalState.sectorSlug}
            initialApplicantType={modalState.applicantType}
            initialService={modalState.prefillService}
            compact
          />
        </div>
      </div>
    </div>
  );
};
