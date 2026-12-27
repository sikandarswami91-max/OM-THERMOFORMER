import {
  Building2,
  Clock,
  FileCheck2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { EnquiriesAdminPanel } from '../components/EnquiriesAdminPanel';
import { EnquiryForm } from '../components/EnquiryForm';
import { RevealSection } from '../components/MotionPrimitives';
import { PageBanner } from '../components/PageBanner';
import { COMPANY_INFO } from '../data/siteData';
import type { EnquiryPrefill } from '../types';

interface ContactPageProps {
  prefill: EnquiryPrefill | null;
  onClearPrefill: () => void;
  onBack?: () => void;
  backLabel?: string;
}

export function ContactPage({
  prefill,
  onClearPrefill,
  onBack,
  backLabel,
}: ContactPageProps) {
  return (
    <div className="bg-surface overflow-x-clip">
      <PageBanner
        variant="contact"
        onBack={onBack}
        backLabel={backLabel}
        kicker="Get In Touch"
        title="Contact Us & Business Enquiry"
        description="Submit your machines or cutting dies enquiry below, or reach Om Thermoformer directly via phone, WhatsApp, or email."
      />

      <section id="enquiry-form" className="py-16 lg:py-24 bg-grad-blue-white">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Enquiry Form */}
          <RevealSection className="lg:col-span-7 bg-white hover:bg-[#f7fbff] border border-outline-variant hover:border-gold rounded-sm p-6 lg:p-9 shadow-sm hover:shadow-xl transition-all duration-300">
            <span className="font-mono text-xs font-medium text-royal uppercase tracking-[0.14em] block mb-1">
              01 · Quotation Request
            </span>
            <h2 className="font-headline text-2xl font-extrabold text-navy mb-1">
              Customer Enquiry Form
            </h2>
            <p className="text-[13px] leading-[20px] text-on-surface-variant mb-6">
              Complete the fields below to request pricing or details for machines and cutting dies.
            </p>

            <EnquiryForm prefill={prefill} onClearPrefill={onClearPrefill} />
          </RevealSection>

          {/* Contact Information & Location Map */}
          <RevealSection delay={0.12} className="lg:col-span-5 flex flex-col gap-6">
            <div className="bg-grad-navy-royal text-white rounded-sm overflow-hidden border border-gold shadow-lg hover:shadow-2xl hover:-translate-y-1 transition-all duration-300">
              <div className="h-[3px] w-full bg-grad-gold" aria-hidden="true" />
              <div className="p-6 flex flex-col gap-4">
                <div>
                  <span className="font-mono text-xs font-medium text-gold-light uppercase tracking-[0.14em] block mb-1">
                    02 · Direct Contact
                  </span>
                  <h2 className="font-headline text-xl font-bold text-white">
                    Contact Information
                  </h2>
                </div>
                <div className="flex flex-col gap-3.5 text-[15px] leading-[22px]">
                  <div className="flex items-start gap-3">
                    <Building2 className="w-5 h-5 text-gold-light mt-0.5 shrink-0" aria-hidden="true" />
                    <div>
                      <span className="block font-mono text-[11px] uppercase tracking-wider text-on-primary-container">
                        Business Name
                      </span>
                      <span className="font-semibold text-white">{COMPANY_INFO.name}</span>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <FileCheck2 className="w-5 h-5 text-gold-light mt-0.5 shrink-0" aria-hidden="true" />
                    <div>
                      <span className="block font-mono text-[11px] uppercase tracking-wider text-on-primary-container">
                        GSTIN
                      </span>
                      <span className="font-mono font-semibold text-gold-light">
                        {COMPANY_INFO.gstin}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Phone className="w-5 h-5 text-gold-light mt-0.5 shrink-0" aria-hidden="true" />
                    <div className="flex flex-col gap-1.5 min-w-0">
                      <span className="block font-mono text-[11px] uppercase tracking-wider text-on-primary-container">
                        Primary Call &amp; WhatsApp
                      </span>
                      <a
                        href={COMPANY_INFO.directCallHref}
                        className="inline-flex items-center gap-2 text-gold-light font-bold hover:underline tabular-nums w-fit"
                      >
                        <span>{COMPANY_INFO.directCallDisplay}</span>
                      </a>
                      <div className="flex flex-wrap gap-2 pt-0.5">
                        <a
                          href={COMPANY_INFO.directCallHref}
                          className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-sm bg-grad-gold text-navy font-label text-xs font-bold uppercase tracking-wider border border-gold-deep btn-shimmer"
                        >
                          <Phone className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>Call Now</span>
                        </a>
                        <a
                          href={COMPANY_INFO.whatsappHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-sm bg-success text-white font-label text-xs font-bold uppercase tracking-wider hover:bg-success-hover transition-colors"
                        >
                          <MessageCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>WhatsApp</span>
                        </a>
                      </div>
                      <span className="block font-mono text-[11px] uppercase tracking-wider text-on-primary-container pt-1">
                        Additional Contact Number
                      </span>
                      <a
                        href={COMPANY_INFO.secondaryPhoneHref}
                        className="text-gold-light font-medium hover:underline tabular-nums w-fit"
                      >
                        {COMPANY_INFO.secondaryPhoneDisplay}
                      </a>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Mail className="w-5 h-5 text-gold-light mt-0.5 shrink-0" aria-hidden="true" />
                    <div>
                      <span className="block font-mono text-[11px] uppercase tracking-wider text-on-primary-container">
                        Email
                      </span>
                      <a
                        href={COMPANY_INFO.emailHref}
                        className="text-gold-light font-medium hover:underline break-all"
                      >
                        {COMPANY_INFO.email}
                      </a>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Clock className="w-5 h-5 text-gold-light mt-0.5 shrink-0" aria-hidden="true" />
                    <div>
                      <span className="block font-mono text-[11px] uppercase tracking-wider text-on-primary-container">
                        Business Hours
                      </span>
                      <span className="font-semibold text-white">{COMPANY_INFO.businessHours}</span>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-gold-light mt-0.5 shrink-0" aria-hidden="true" />
                    <div>
                      <span className="block font-mono text-[11px] uppercase tracking-wider text-on-primary-container">
                        Business Address
                      </span>
                      <span className="text-white">{COMPANY_INFO.address}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Architectural Location Card */}
            <div className="gold-border-card relative bg-white rounded-sm overflow-hidden flex-1 min-h-[260px] flex flex-col items-center justify-center p-6 text-center gap-3">
              <svg
                aria-hidden="true"
                className="absolute inset-0 w-full h-full pointer-events-none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <defs>
                  <pattern id="map-grid" width="32" height="32" patternUnits="userSpaceOnUse">
                    <path
                      d="M 32 0 L 0 0 0 32"
                      fill="none"
                      stroke="#eaf2fa"
                      strokeWidth="1"
                    />
                  </pattern>
                </defs>
                <rect width="100%" height="100%" fill="url(#map-grid)" />
              </svg>

              <div className="relative flex flex-col items-center gap-2.5 bg-white border border-gold rounded-sm px-6 py-5 max-w-xs shadow-md">
                <div className="w-11 h-11 rounded-sm bg-grad-navy-royal text-gold-light flex items-center justify-center">
                  <MapPin className="w-5 h-5" aria-hidden="true" />
                </div>
                <h3 className="font-headline text-base font-bold text-navy">
                  Samaypur Colony, Faridabad - 121004
                </h3>
                <p className="text-[13px] leading-[20px] text-on-surface-variant">
                  {COMPANY_INFO.address}
                </p>
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                    COMPANY_INFO.address
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 inline-flex items-center gap-1.5 px-4 py-2 rounded-sm bg-grad-navy-royal text-white font-label text-xs font-semibold uppercase tracking-wider btn-shimmer"
                >
                  <span>Open in Google Maps</span>
                </a>
              </div>
            </div>
          </RevealSection>
        </div>
      </section>

      <EnquiriesAdminPanel />
    </div>
  );
}
