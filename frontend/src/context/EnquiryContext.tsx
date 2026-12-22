import { createContext, useCallback, useContext, useMemo, useState } from 'react';
import type { ReactNode } from 'react';
import { EnquiryModal } from '../components/EnquiryModal';
import type { EnquiryPrefill } from '../types';

interface EnquiryContextValue {
  isOpen: boolean;
  openGeneralEnquiry: (note?: string) => void;
  openProductEnquiry: (productNameOrId?: string) => void;
  openMachineryEnquiry: (machineryNameOrId?: string) => void;
  openEnquiryModal: (prefill?: EnquiryPrefill) => void;
  closeEnquiryModal: () => void;
}

const EnquiryContext = createContext<EnquiryContextValue | null>(null);

export function EnquiryProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [prefill, setPrefill] = useState<EnquiryPrefill | null>(null);

  const openEnquiryModal = useCallback((nextPrefill?: EnquiryPrefill) => {
    setPrefill(
      nextPrefill ?? {
        enquiryType: 'General Enquiry',
        category: 'general',
      }
    );
    setIsOpen(true);
  }, []);

  const openGeneralEnquiry = useCallback((note?: string) => {
    setPrefill({
      enquiryType: 'General Enquiry',
      category: 'general',
      product: note,
    });
    setIsOpen(true);
  }, []);

  const openProductEnquiry = useCallback((productNameOrId?: string) => {
    setPrefill({
      enquiryType: 'Product Enquiry',
      category: 'packaging',
      selectedProduct: productNameOrId,
      product: productNameOrId,
    });
    setIsOpen(true);
  }, []);

  const openMachineryEnquiry = useCallback((machineryNameOrId?: string) => {
    setPrefill({
      enquiryType: 'Machinery Enquiry',
      category: 'machinery',
      selectedMachinery: machineryNameOrId,
      product: machineryNameOrId,
    });
    setIsOpen(true);
  }, []);

  const closeEnquiryModal = useCallback(() => {
    setIsOpen(false);
  }, []);

  const value = useMemo<EnquiryContextValue>(
    () => ({
      isOpen,
      openGeneralEnquiry,
      openProductEnquiry,
      openMachineryEnquiry,
      openEnquiryModal,
      closeEnquiryModal,
    }),
    [
      isOpen,
      openGeneralEnquiry,
      openProductEnquiry,
      openMachineryEnquiry,
      openEnquiryModal,
      closeEnquiryModal,
    ]
  );

  return (
    <EnquiryContext.Provider value={value}>
      {children}
      <EnquiryModal isOpen={isOpen} prefill={prefill} onClose={closeEnquiryModal} />
    </EnquiryContext.Provider>
  );
}

export function useEnquiryModal(): EnquiryContextValue {
  const ctx = useContext(EnquiryContext);
  if (!ctx) {
    throw new Error('useEnquiryModal must be used inside EnquiryProvider');
  }
  return ctx;
}
