import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertCircle,
  CheckCircle2,
  MessageCircle,
  RefreshCw,
  WifiOff,
  X,
} from 'lucide-react';
import type { SubmissionErrorType } from '../lib/api';

export interface FormSuccessState {
  referenceId: string;
  headline: string;
  emailNotificationSent?: boolean;
  emailStatus?: 'queued' | 'accepted' | 'sent' | 'not_configured' | 'failed';
  whatsappHref?: string;
}

export interface FormErrorState {
  headline: string;
  detail: string;
  errorType: SubmissionErrorType;
}

interface FormStatusNoticeProps {
  success: FormSuccessState | null;
  error: FormErrorState | null;
  onDismissSuccess: () => void;
  onDismissError: () => void;
  onRetry?: () => void;
  autoHideMs?: number;
}

const ERROR_TYPE_LABELS: Record<SubmissionErrorType, string> = {
  network: 'Connection Issue',
  timeout: 'Request Timed Out',
  validation: 'Check Form Details',
  rate_limit: 'Please Wait',
  database: 'Temporary Save Error',
  server: 'Server Error',
};

/**
 * Reusable solid-opaque Framer Motion status banner for customer enquiry/contact forms.
 * - Success auto-hides after autoHideMs (default 7000ms).
 * - Error stays visible until dismissed or retried so customers can read and fix issues.
 */
export function FormStatusNotice({
  success,
  error,
  onDismissSuccess,
  onDismissError,
  onRetry,
  autoHideMs = 7000,
}: FormStatusNoticeProps) {
  useEffect(() => {
    if (!success || autoHideMs <= 0) return;
    const timer = window.setTimeout(() => {
      onDismissSuccess();
    }, autoHideMs);
    return () => window.clearTimeout(timer);
  }, [success, autoHideMs, onDismissSuccess]);

  const isConnectionError = error?.errorType === 'network' || error?.errorType === 'timeout';

  return (
    <AnimatePresence mode="wait">
      {success && (
        <motion.div
          key={`form-success-${success.referenceId}`}
          role="status"
          aria-live="polite"
          initial={{ opacity: 0, y: -10, scale: 0.99 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -8, scale: 0.99 }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          className="mb-6 rounded-sm border-2 border-[#15803d] bg-[#eefaf1] overflow-hidden shadow-sm"
        >
          <div className="p-4 flex items-start gap-3">
            <CheckCircle2
              className="w-5 h-5 text-[#15803d] shrink-0 mt-0.5"
              aria-hidden="true"
            />
            <div className="flex-1 min-w-0">
              <p className="font-headline text-sm sm:text-[15px] font-bold text-[#14532d] leading-snug">
                {success.headline}
              </p>
              <p className="mt-1 text-[13px] leading-[19px] text-[#166534]">
                Reference ID:{' '}
                <span className="font-mono font-semibold text-[#14532d]">
                  {success.referenceId}
                </span>
                {success.emailStatus === 'queued'
                  ? ' — Your enquiry details have been saved safely. Email notifications are being sent shortly.'
                  : success.emailStatus === 'not_configured' || success.emailNotificationSent === false
                  ? ' — Your enquiry has been safely received by our team. Our team can review your request directly.'
                  : ' — Your enquiry details have been saved safely.'}
              </p>
              {success.whatsappHref && (
                <div className="mt-3 flex flex-wrap items-center gap-2">
                  <a
                    href={success.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-sm bg-[#15803d] text-white font-label text-xs font-semibold hover:bg-[#166534] transition-colors"
                  >
                    <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Also Send on WhatsApp</span>
                  </a>
                </div>
              )}
            </div>
            <button
              type="button"
              onClick={onDismissSuccess}
              aria-label="Dismiss success notification"
              className="inline-flex items-center justify-center w-7 h-7 rounded-sm text-[#166534] hover:bg-[#dcfce7] hover:text-[#14532d] shrink-0 transition-colors"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
          <motion.div
            initial={{ scaleX: 1 }}
            animate={{ scaleX: 0 }}
            transition={{ duration: autoHideMs / 1000, ease: 'linear' }}
            className="h-1 w-full bg-[#15803d] origin-left"
            aria-hidden="true"
          />
        </motion.div>
      )}

      {!success && error && (
        <motion.div
          key={`form-error-${error.errorType}-${error.detail.slice(0, 16)}`}
          role="alert"
          aria-live="assertive"
          initial={{ opacity: 0, y: -10, scale: 0.99 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -8, scale: 0.99 }}
          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="mb-6 rounded-sm border-2 border-[#b91c1c] bg-[#fef2f2] p-4 shadow-sm"
        >
          <div className="flex items-start gap-3">
            {isConnectionError ? (
              <WifiOff
                className="w-5 h-5 text-[#b91c1c] shrink-0 mt-0.5"
                aria-hidden="true"
              />
            ) : (
              <AlertCircle
                className="w-5 h-5 text-[#b91c1c] shrink-0 mt-0.5"
                aria-hidden="true"
              />
            )}
            <div className="flex-1 min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <p className="font-headline text-sm sm:text-[15px] font-bold text-[#7f1d1d] leading-snug">
                  {error.headline}
                </p>
                <span className="inline-block px-2 py-0.5 rounded-sm bg-[#fee2e2] border border-[#fca5a5] font-mono text-[10px] font-semibold uppercase tracking-wider text-[#991b1b]">
                  {ERROR_TYPE_LABELS[error.errorType]}
                </span>
              </div>
              <p className="mt-1 text-[13px] leading-[19px] text-[#991b1b]">
                {error.detail}
              </p>
              <p className="mt-1 text-xs text-[#7f1d1d]">
                Your entered details have been kept so you can retry without retyping.
              </p>
              {onRetry && (
                <div className="mt-3">
                  <button
                    type="button"
                    onClick={onRetry}
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-sm bg-[#b91c1c] text-white font-label text-xs font-semibold hover:bg-[#991b1b] transition-colors"
                  >
                    <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Retry Submission</span>
                  </button>
                </div>
              )}
            </div>
            <button
              type="button"
              onClick={onDismissError}
              aria-label="Dismiss error notification"
              className="inline-flex items-center justify-center w-7 h-7 rounded-sm text-[#991b1b] hover:bg-[#fee2e2] hover:text-[#7f1d1d] shrink-0 transition-colors"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
