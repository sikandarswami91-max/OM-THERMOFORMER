import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { AlertCircle, CheckCircle2, RefreshCw, WifiOff, X } from 'lucide-react';
import type { SubmissionErrorType } from '../lib/api';

export interface FormSuccessState {
  referenceId: string;
  headline: string;
  emailNotificationSent?: boolean;
  emailStatus?: 'queued' | 'sent' | 'not_configured' | 'failed';
  whatsappHref?: string;
}

export interface FormErrorState {
  headline: string;
  detail?: string;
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

/**
 * Clean, concise status banner for enquiry/contact forms.
 * - Success shows a single clear line: "Enquiry successfully sent!"
 * - Error shows a short, non-technical message with an optional Retry button.
 */
export function FormStatusNotice({
  success,
  error,
  onDismissSuccess,
  onDismissError,
  onRetry,
  autoHideMs = 6000,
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
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
          className="mb-5 rounded-sm border-2 border-[#15803d] bg-[#eefaf1] overflow-hidden shadow-sm"
        >
          <div className="px-4 py-3 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 min-w-0">
              <CheckCircle2
                className="w-5 h-5 text-[#15803d] shrink-0"
                aria-hidden="true"
              />
              <p className="font-headline text-sm sm:text-[15px] font-bold text-[#14532d] leading-snug">
                {success.headline}
              </p>
            </div>
            <button
              type="button"
              onClick={onDismissSuccess}
              aria-label="Dismiss success message"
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
          key={`form-error-${error.errorType}`}
          role="alert"
          aria-live="assertive"
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          className="mb-5 rounded-sm border-2 border-[#b91c1c] bg-[#fef2f2] px-4 py-3 shadow-sm"
        >
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 min-w-0">
              {isConnectionError ? (
                <WifiOff
                  className="w-5 h-5 text-[#b91c1c] shrink-0"
                  aria-hidden="true"
                />
              ) : (
                <AlertCircle
                  className="w-5 h-5 text-[#b91c1c] shrink-0"
                  aria-hidden="true"
                />
              )}
              <p className="font-headline text-sm font-semibold text-[#7f1d1d] leading-snug">
                {error.headline}
              </p>
            </div>
            <div className="flex items-center gap-1.5 shrink-0">
              {onRetry && (
                <button
                  type="button"
                  onClick={onRetry}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-sm bg-[#b91c1c] text-white font-label text-xs font-semibold hover:bg-[#991b1b] transition-colors"
                >
                  <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Retry</span>
                </button>
              )}
              <button
                type="button"
                onClick={onDismissError}
                aria-label="Dismiss error message"
                className="inline-flex items-center justify-center w-7 h-7 rounded-sm text-[#991b1b] hover:bg-[#fee2e2] hover:text-[#7f1d1d] transition-colors"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
