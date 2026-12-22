import { ArrowLeft, Home, Mail } from 'lucide-react';
import { PageRoute } from '../types';

interface NotFoundPageProps {
  onNavigate: (route: PageRoute, scrollToEnquiry?: boolean) => void;
  onBack?: () => void;
}

export function NotFoundPage({ onNavigate, onBack }: NotFoundPageProps) {
  return (
    <section className="py-20 lg:py-28 bg-grad-hero min-h-[60vh] flex items-center">
      <div className="max-w-[720px] mx-auto px-4 sm:px-6 text-center flex flex-col items-center gap-5">
        <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-royal bg-white border border-gold px-4 py-1.5 rounded-sm shadow-sm">
          Error 404 · Page Not Found
        </span>
        <h1 className="font-headline text-[34px] leading-[40px] lg:text-[48px] lg:leading-[54px] font-extrabold text-navy tracking-[-0.025em]">
          This page could not be found
        </h1>
        <p className="text-[15px] leading-[24px] text-on-surface-variant max-w-lg">
          The address you entered may have moved or does not exist. Use the options below to
          continue browsing OM THERMOFORMER products, machinery, or contact details.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          {onBack && (
            <button
              type="button"
              onClick={onBack}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-sm border border-royal bg-white text-navy font-label text-xs font-bold uppercase tracking-wider hover:bg-light-blue transition-colors"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Go Back</span>
            </button>
          )}
          <button
            type="button"
            onClick={() => onNavigate(PageRoute.HOME)}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-sm bg-grad-gold text-navy font-label text-xs font-bold uppercase tracking-wider border border-gold-deep btn-shimmer"
          >
            <Home className="w-4 h-4" aria-hidden="true" />
            <span>Back to Home</span>
          </button>
          <button
            type="button"
            onClick={() => onNavigate(PageRoute.CONTACT, true)}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-sm bg-grad-navy-royal text-white font-label text-xs font-semibold uppercase tracking-wider btn-shimmer"
          >
            <Mail className="w-4 h-4" aria-hidden="true" />
            <span>Contact Us</span>
          </button>
        </div>
      </div>
    </section>
  );
}
