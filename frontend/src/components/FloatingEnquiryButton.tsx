import { MessageSquareText } from 'lucide-react';
import { useEnquiryModal } from '../context/EnquiryContext';

export function FloatingEnquiryButton() {
  const { openGeneralEnquiry } = useEnquiryModal();

  return (
    <button
      type="button"
      onClick={() => openGeneralEnquiry()}
      aria-label="Open Enquiry Now form"
      className="fixed bottom-4 sm:bottom-5 left-3 sm:left-5 z-40 inline-flex items-center gap-1.5 sm:gap-2 px-3.5 sm:px-5 h-11 sm:h-13 rounded-full border-2 border-gold bg-grad-navy-royal text-gold-light font-label text-[11px] sm:text-xs font-bold uppercase tracking-wider shadow-lg hover:scale-105 hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 transition-all btn-shimmer"
    >
      <MessageSquareText className="w-4 h-4 sm:w-5 sm:h-5 shrink-0" aria-hidden="true" />
      <span className="whitespace-nowrap">Enquiry Now</span>
    </button>
  );
}
