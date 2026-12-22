import { useEffect, useId, useRef } from 'react';
import type { ReactNode } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  maxWidthClass?: string;
  children: ReactNode;
  footer?: ReactNode;
}

export function Modal({
  isOpen,
  onClose,
  title,
  subtitle,
  maxWidthClass = 'max-w-xl',
  children,
  footer,
}: ModalProps) {
  const headingId = useId();
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;

    previousFocusRef.current = document.activeElement as HTMLElement | null;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    const focusTimer = window.setTimeout(() => {
      const target = dialogRef.current?.querySelector<HTMLElement>(
        'input:not([disabled]), select:not([disabled]), textarea:not([disabled]), button:not([disabled])'
      );
      if (target) {
        target.focus();
      } else {
        dialogRef.current?.focus();
      }
    }, 60);

    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      previousFocusRef.current?.focus?.();
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-navy"
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              onClose();
            }
          }}
        >
          <motion.div
            ref={dialogRef}
            tabIndex={-1}
            role="dialog"
            aria-modal="true"
            aria-labelledby={headingId}
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.97 }}
            transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
            className={`w-full ${maxWidthClass} max-h-[92vh] flex flex-col rounded-sm border-2 border-gold bg-white overflow-hidden shadow-2xl focus:outline-none`}
          >
            <div className="h-[3px] w-full bg-grad-gold shrink-0" aria-hidden="true" />
            <div className="flex items-start justify-between gap-4 px-5 sm:px-6 py-4 bg-grad-white-blue border-b border-outline-variant shrink-0">
              <div className="min-w-0">
                {subtitle && (
                  <span className="block font-mono text-[11px] font-medium text-royal uppercase tracking-wider mb-1">
                    {subtitle}
                  </span>
                )}
                <h2
                  id={headingId}
                  className="font-headline text-lg sm:text-xl font-bold text-navy leading-snug"
                >
                  {title}
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close dialog"
                className="inline-flex items-center justify-center w-9 h-9 rounded-sm border border-outline-variant bg-white text-navy hover:bg-navy hover:text-gold-light hover:border-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold shrink-0 transition-colors"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
            <div className="overflow-y-auto flex-1 bg-white">{children}</div>
            {footer && (
              <div className="flex items-center justify-end gap-2 px-5 sm:px-6 py-4 bg-mist border-t border-outline-variant shrink-0">
                {footer}
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
