import { Clock, MessageCircle, Phone } from 'lucide-react';
import { COMPANY_INFO } from '../data/siteData';
import { PageRoute } from '../types';

interface FooterProps {
  onNavigate: (route: PageRoute, scrollToEnquiry?: boolean) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="w-full max-w-full bg-grad-navy-royal text-white overflow-x-clip">
      <div className="h-1 w-full bg-grad-gold" aria-hidden="true" />
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-4 flex flex-col gap-4">
          <button
            type="button"
            onClick={() => onNavigate(PageRoute.HOME)}
            className="flex items-center gap-2.5 sm:gap-3 self-start max-w-full text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
          >
            <span className="w-11 h-11 sm:w-12 sm:h-12 bg-[#F5D800] p-1 rounded-sm border border-[#D4A700] flex items-center justify-center shrink-0">
              <img
                src="/assets/om-logo.png"
                alt="Om Thermoformer emblem"
                className="w-full h-full object-contain"
              />
            </span>
            <div className="flex flex-col leading-none min-w-0">
              <span className="flex items-baseline gap-1.5 whitespace-nowrap">
                <span className="font-[family-name:var(--font-brand)] text-[17px] sm:text-[20px] font-extrabold tracking-[0.05em] sm:tracking-[0.06em] text-grad-gold">
                  OM
                </span>
                <span className="font-[family-name:var(--font-brand)] text-[13.5px] sm:text-[15.5px] font-bold tracking-[0.04em] sm:tracking-[0.05em] text-white">
                  THERMOFORMER
                </span>
              </span>
              <span className="h-[1.5px] w-full bg-gradient-to-r from-gold via-gold-light to-transparent my-1" aria-hidden="true" />
              <span className="font-mono text-[9.5px] uppercase tracking-[0.2em] text-gold-light">
                {COMPANY_INFO.tagline}
              </span>
            </div>
          </button>
          <p className="text-[13px] leading-[22px] text-on-primary-container max-w-sm">
            {COMPANY_INFO.footerSummary}
          </p>
          <p className="text-[12px] font-mono text-gold-light">
            GSTIN: <span className="font-semibold text-white">{COMPANY_INFO.gstin}</span>
          </p>
        </div>

        <div className="lg:col-span-2 flex flex-col gap-2.5">
          <h3 className="font-mono text-xs font-medium text-gold-light uppercase tracking-wider mb-1">
            Quick Links
          </h3>
          {[
            { label: 'Home', route: PageRoute.HOME },
            { label: 'About Us', route: PageRoute.ABOUT },
            { label: 'Gallery', route: PageRoute.GALLERY },
            { label: 'Contact Us', route: PageRoute.CONTACT },
          ].map((item) => (
            <button
              key={item.route}
              type="button"
              onClick={() => onNavigate(item.route)}
              className="text-left text-[13px] leading-[20px] text-on-primary-container hover:text-gold-light hover:translate-x-1 transition-all w-fit"
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="lg:col-span-3 flex flex-col gap-2.5">
          <h3 className="font-mono text-xs font-medium text-gold-light uppercase tracking-wider mb-1">
            Products &amp; Dies
          </h3>
          {[
            { label: 'Products & Machines', route: PageRoute.PRODUCTS },
            { label: 'Die Manufacturing', route: PageRoute.DIE_MANUFACTURING },
            { label: 'Packaging Solutions', route: PageRoute.PACKAGING_SOLUTIONS },
          ].map((item) => (
            <button
              key={item.route}
              type="button"
              onClick={() => onNavigate(item.route)}
              className="text-left text-[13px] leading-[20px] text-on-primary-container hover:text-gold-light hover:translate-x-1 transition-all w-fit"
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="lg:col-span-3 flex flex-col gap-2.5">
          <h3 className="font-mono text-xs font-medium text-gold-light uppercase tracking-wider mb-1">
            Contact Us
          </h3>
          <p className="text-[13px] leading-[20px] text-white font-semibold">
            {COMPANY_INFO.name}
          </p>
          <a
            href={COMPANY_INFO.directCallHref}
            className="inline-flex items-center gap-2 text-[13px] leading-[20px] text-gold-light hover:text-gold transition-colors font-mono font-semibold tabular-nums w-fit"
          >
            <Phone className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>{COMPANY_INFO.directCallDisplay} (Call / WhatsApp)</span>
          </a>
          <a
            href={COMPANY_INFO.secondaryPhoneHref}
            className="inline-flex items-center gap-2 text-[13px] leading-[20px] text-on-primary-container hover:text-gold-light transition-colors font-mono tabular-nums w-fit"
          >
            <Phone className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>{COMPANY_INFO.secondaryPhoneDisplay}</span>
          </a>
          <a
            href={COMPANY_INFO.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-[13px] leading-[20px] text-[#86efac] hover:text-white transition-colors font-semibold w-fit"
          >
            <MessageCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>Chat on WhatsApp</span>
          </a>
          <a
            href={COMPANY_INFO.emailHref}
            className="text-[13px] leading-[20px] text-on-primary-container hover:text-gold-light transition-colors w-fit break-all"
          >
            {COMPANY_INFO.email}
          </a>
          <p className="inline-flex items-center gap-1.5 text-[12px] text-gold-light">
            <Clock className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>{COMPANY_INFO.businessHours}</span>
          </p>
          <p className="text-[13px] leading-[20px] text-on-primary-container">
            {COMPANY_INFO.address}
          </p>
        </div>
      </div>

      <div className="border-t border-primary-border">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 py-4 flex flex-wrap items-center justify-between gap-2 text-[13px] text-on-primary-container">
          <span>{COMPANY_INFO.copyright}</span>
          <button
            type="button"
            onClick={() => onNavigate(PageRoute.CONTACT, true)}
            className="font-label text-xs font-bold text-gold-light hover:text-gold uppercase tracking-wide transition-colors"
          >
            Send Business Enquiry
          </button>
        </div>
      </div>
    </footer>
  );
}
