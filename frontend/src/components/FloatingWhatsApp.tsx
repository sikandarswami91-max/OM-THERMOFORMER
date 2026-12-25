import { Phone } from 'lucide-react';
import { COMPANY_INFO } from '../data/siteData';
import { buildWhatsAppUrl } from '../lib/api';

export function FloatingWhatsApp() {
  const href = buildWhatsAppUrl(
    'Hello OM THERMOFORMER, I would like to enquire about your packaging products or thermoforming machinery.'
  );

  return (
    <div className="fixed bottom-4 sm:bottom-5 right-3 sm:right-5 z-40 flex flex-col items-center gap-2.5">
      <a
        href={COMPANY_INFO.directCallHref}
        aria-label={`Call OM THERMOFORMER on ${COMPANY_INFO.directCallDisplay}`}
        title={`Call ${COMPANY_INFO.directCallDisplay}`}
        className="inline-flex h-12 w-12 sm:h-13 sm:w-13 items-center justify-center rounded-full border-2 border-gold bg-grad-navy-royal text-gold-light shadow-lg hover:scale-105 hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 transition-all"
      >
        <Phone className="h-5 w-5 sm:h-6 sm:w-6" aria-hidden="true" />
      </a>

      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with OM THERMOFORMER on WhatsApp"
        title="Chat on WhatsApp"
        className="inline-flex h-12 w-12 sm:h-14 sm:w-14 items-center justify-center rounded-full border-2 border-white bg-[#25D366] text-white shadow-lg hover:bg-[#1EBE5D] hover:scale-105 transition-all"
      >
        <svg
          viewBox="0 0 32 32"
          className="h-7 w-7 sm:h-8 sm:w-8 fill-current"
          aria-hidden="true"
        >
          <path d="M16.004 3C8.832 3 3 8.831 3 16.003c0 2.293.6 4.53 1.74 6.501L3 29l6.683-1.752a12.94 12.94 0 0 0 6.32 1.61h.006C23.173 28.858 29 23.027 29 15.855 29 8.831 23.176 3 16.004 3zm0 23.68h-.005a10.74 10.74 0 0 1-5.48-1.5l-.393-.233-3.966 1.04 1.058-3.868-.256-.407a10.73 10.73 0 0 1-1.646-5.71c0-5.94 4.834-10.773 10.788-10.773 2.88 0 5.588 1.123 7.624 3.162a10.71 10.71 0 0 1 3.153 7.614c0 5.941-4.837 10.675-10.881 10.675zm5.915-8.06c-.324-.163-1.918-.947-2.215-1.055-.297-.108-.513-.162-.73.162-.216.324-.838 1.055-1.027 1.271-.189.216-.378.243-.702.081-.324-.162-1.368-.504-2.606-1.608-.963-.86-1.613-1.922-1.802-2.246-.189-.324-.02-.499.142-.66.146-.145.324-.378.486-.567.162-.189.216-.324.324-.54.108-.216.054-.405-.027-.567-.081-.162-.73-1.758-1-2.407-.263-.632-.53-.547-.73-.557l-.622-.011c-.216 0-.567.081-.864.405-.297.324-1.135 1.109-1.135 2.705s1.162 3.137 1.324 3.353c.162.216 2.286 3.49 5.537 4.894.773.334 1.377.533 1.848.682.776.247 1.482.212 2.04.129.622-.093 1.918-.784 2.188-1.542.27-.757.27-1.406.189-1.541-.081-.135-.297-.216-.621-.378z" />
        </svg>
      </a>
    </div>
  );
}
