import { EnquiryForm } from './EnquiryForm';
import { Modal } from './Modal';
import type { EnquiryPrefill } from '../types';

interface EnquiryModalProps {
  isOpen: boolean;
  prefill: EnquiryPrefill | null;
  onClose: () => void;
}

const MODAL_SUBTITLES = {
  'Product Enquiry': 'Packaging Products · Instant Quote',
  'Machinery Enquiry': 'Thermoforming Machinery · Technical Quote',
  'General Enquiry': 'OM THERMOFORMER · Quick Enquiry',
} as const;

export function EnquiryModal({ isOpen, prefill, onClose }: EnquiryModalProps) {
  const activeType = prefill?.enquiryType ?? 'General Enquiry';
  const subtitle = MODAL_SUBTITLES[activeType];

  const title =
    activeType === 'Product Enquiry' && (prefill?.selectedProduct || prefill?.product)
      ? `Enquire: ${prefill.selectedProduct || prefill.product}`
      : activeType === 'Machinery Enquiry' && (prefill?.selectedMachinery || prefill?.product)
      ? `Enquire: ${prefill.selectedMachinery || prefill.product}`
      : 'Submit Your Enquiry';

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={title}
      subtitle={subtitle}
      maxWidthClass="max-w-2xl"
    >
      <div className="p-5 sm:p-6 bg-white">
        <p className="text-[13px] leading-[20px] text-on-surface-variant mb-4">
          Share your requirements below and our Ballabgarh, Faridabad team will respond promptly.
        </p>
        <EnquiryForm prefill={prefill} compact />
      </div>
    </Modal>
  );
}
