import {
  Building2,
  Mail,
  MapPin,
  Phone,
  User,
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
        description="Submit your machinery, packaging product, or raw material enquiry below, or reach out directly via phone or WhatsApp."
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
              Complete the fields below to request pricing, tooling consultation, or material
              availability.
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
                        Company
                      </span>
                      <span className="font-semibold text-white">{COMPANY_INFO.name}</span>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <User className="w-5 h-5 text-gold-light mt-0.5 shrink-0" aria-hidden="true" />
                    <div>
                      <span className="block font-mono text-[11px] uppercase tracking-wider text-on-primary-container">
                        Contact Person
                      </span>
                      <span className="text-white">{COMPANY_INFO.contactPerson}</span>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Phone className="w-5 h-5 text-gold-light mt-0.5 shrink-0" aria-hidden="true" />
                    <div className="flex flex-col gap-1.5 min-w-0">
                      <span className="block font-mono text-[11px] uppercase tracking-wider text-on-primary-container">
                        Direct Call
                      </span>
                      <a
                        href={COMPANY_INFO.directCallHref}
                        className="inline-flex items-center gap-2 text-gold-light font-bold hover:underline tabular-nums w-fit"
                      >
                        <span>{COMPANY_INFO.directCallDisplay}</span>
                      </a>
                      <a
                        href={COMPANY_INFO.directCallHref}
                        className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-sm bg-grad-gold text-navy font-label text-xs font-bold uppercase tracking-wider border border-gold-deep btn-shimmer w-fit"
                      >
                        <Phone className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>Call Now</span>
                      </a>
                      <span className="block font-mono text-[11px] uppercase tracking-wider text-on-primary-container pt-1">
                        Additional Contact
                      </span>
                      <a
                        href={COMPANY_INFO.secondaryPhoneHref}
                        className="text-gold-light font-medium hover:underline tabular-nums w-fit"
                      >
                        {COMPANY_INFO.secondaryPhoneDisplay}
                      </a>
                      <span className="block font-mono text-[11px] uppercase tracking-wider text-on-primary-container pt-1">
                        GSTIN
                      </span>
                      <span className="font-mono text-gold-light font-semibold">
                        {COMPANY_INFO.gstin}
                      </span>
                      <span className="block font-mono text-[11px] uppercase tracking-wider text-on-primary-container pt-1">
                        Business Hours
                      </span>
                      <span className="text-white font-medium">{COMPANY_INFO.businessHours}</span>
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

            {/* Google Maps Live Location Embed */}
            <div className="gold-border-card bg-white rounded-sm overflow-hidden flex-1 flex flex-col border border-gold shadow-md">
              <div className="w-full flex-1 min-h-[280px] sm:min-h-[320px] bg-light-blue">
                <iframe
                  title="Om Thermoformer Location Map"
                  src="https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d3512.1382010734733!2d77.28091787548942!3d28.324419075834896!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zMjjCsDE5JzI3LjkiTiA3N8KwMTcnMDAuNiJF!5e0!3m2!1sen!2sin!4v1798394639189!5m2!1sen!2sin"
                  className="w-full h-full min-h-[280px] sm:min-h-[320px] border-0 block"
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="strict-origin-when-cross-origin"
                />
              </div>
              <div className="px-4 py-3 bg-white border-t border-outline-variant flex flex-wrap items-center justify-between gap-2">
                <div className="min-w-0">
                  <p className="font-headline text-sm font-bold text-navy truncate">
                    Samaypur Colony, Faridabad - 121004
                  </p>
                </div>
                <a
                  href="https://www.google.com/maps/search/?api=1&query=28.324419,77.2835"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-sm bg-grad-navy-royal text-white font-label text-xs font-semibold uppercase tracking-wider btn-shimmer whitespace-nowrap shrink-0"
                >
                  <MapPin className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>Open in Maps</span>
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
