import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  ImageOff,
  MessageCircle,
  RotateCcw,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';

export interface ImagePreviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  images: string[];
  initialIndex?: number;
  description?: string;
  specifications?: string;
  whatsappHref?: string;
  whatsappLabel?: string;
  enquiryLabel?: string;
  onEnquire?: () => void;
}

const MIN_ZOOM = 1;
const MAX_ZOOM = 2.5;
const ZOOM_STEP = 0.5;

export function ImagePreviewModal({
  isOpen,
  onClose,
  title,
  subtitle,
  images,
  initialIndex = 0,
  description,
  specifications,
  whatsappHref,
  whatsappLabel = 'WhatsApp',
  enquiryLabel = 'Enquiry Now',
  onEnquire,
}: ImagePreviewModalProps) {
  const validImages = images.filter(Boolean);
  const [activeIdx, setActiveIdx] = useState(initialIndex);
  const [zoom, setZoom] = useState(1);

  useEffect(() => {
    if (isOpen) {
      setActiveIdx(initialIndex);
      setZoom(1);
    }
  }, [isOpen, title, initialIndex]);

  const handlePrev = useCallback(() => {
    if (validImages.length <= 1) return;
    setActiveIdx((prev) => (prev - 1 + validImages.length) % validImages.length);
    setZoom(1);
  }, [validImages.length]);

  const handleNext = useCallback(() => {
    if (validImages.length <= 1) return;
    setActiveIdx((prev) => (prev + 1) % validImages.length);
    setZoom(1);
  }, [validImages.length]);

  useEffect(() => {
    if (!isOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
      else if (event.key === 'ArrowLeft') handlePrev();
      else if (event.key === 'ArrowRight') handleNext();
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose, handlePrev, handleNext]);

  const activeSrc = validImages[activeIdx] || '';

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="zoom-preview-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 lg:p-6 bg-navy/90"
          onClick={(event) => {
            if (event.target === event.currentTarget) onClose();
          }}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={title}
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="w-full max-w-5xl max-h-[94vh] flex flex-col rounded-sm border-2 border-gold bg-white overflow-hidden shadow-2xl"
          >
            <div className="h-[3px] w-full bg-grad-gold shrink-0" aria-hidden="true" />

            {/* Header */}
            <div className="flex flex-wrap items-center justify-between gap-3 px-4 sm:px-6 py-3.5 bg-grad-white-blue border-b border-outline-variant shrink-0">
              <div className="min-w-0 flex-1">
                {subtitle && (
                  <span className="block font-mono text-[11px] font-medium text-royal uppercase tracking-wider truncate">
                    {subtitle}
                    {validImages.length > 1
                      ? ` · Photo ${activeIdx + 1} of ${validImages.length}`
                      : ''}
                  </span>
                )}
                <h2 className="font-headline text-base sm:text-xl font-bold text-navy leading-snug truncate">
                  {title}
                </h2>
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                {activeSrc && (
                  <>
                    <button
                      type="button"
                      onClick={() =>
                        setZoom((z) => Math.max(MIN_ZOOM, Number((z - ZOOM_STEP).toFixed(2))))
                      }
                      disabled={zoom <= MIN_ZOOM}
                      aria-label="Zoom out"
                      title="Zoom Out"
                      className="inline-flex items-center justify-center w-9 h-9 rounded-sm border border-outline-variant bg-white text-navy hover:border-royal hover:text-royal disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                    >
                      <ZoomOut className="w-4 h-4" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setZoom(1)}
                      aria-label="Reset zoom"
                      title="Reset Zoom"
                      className="inline-flex items-center justify-center gap-1 h-9 px-2.5 rounded-sm border border-outline-variant bg-white text-navy font-mono text-xs font-semibold hover:border-royal hover:text-royal transition-colors tabular-nums"
                    >
                      <span>{Math.round(zoom * 100)}%</span>
                      {zoom > 1 && <RotateCcw className="w-3 h-3" aria-hidden="true" />}
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setZoom((z) => Math.min(MAX_ZOOM, Number((z + ZOOM_STEP).toFixed(2))))
                      }
                      disabled={zoom >= MAX_ZOOM}
                      aria-label="Zoom in"
                      title="Zoom In"
                      className="inline-flex items-center justify-center w-9 h-9 rounded-sm border border-outline-variant bg-white text-navy hover:border-royal hover:text-royal disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                    >
                      <ZoomIn className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </>
                )}
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close preview"
                  title="Close"
                  className="ml-1 inline-flex items-center justify-center w-9 h-9 rounded-sm border border-navy bg-navy text-gold-light hover:bg-royal transition-colors"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Body */}
            <div className="overflow-y-auto flex-1 bg-white">
              <div className="relative w-full h-[44vh] sm:h-[56vh] min-h-[240px] max-h-[600px] bg-navy overflow-hidden">
                {activeSrc ? (
                  <>
                    <img
                      src={activeSrc}
                      alt=""
                      aria-hidden="true"
                      className="absolute inset-0 w-full h-full object-cover scale-110 blur-lg opacity-55 pointer-events-none select-none"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-navy/30 pointer-events-none"
                    />
                    <div
                      onDoubleClick={() => setZoom((z) => (z > 1 ? 1 : 2))}
                      className={`relative z-10 w-full h-full flex items-center justify-center p-3 sm:p-5 ${
                        zoom > 1 ? 'overflow-auto cursor-zoom-out' : 'overflow-hidden cursor-zoom-in'
                      }`}
                    >
                      <img
                        src={activeSrc}
                        alt={title}
                        style={{
                          transform: `scale(${zoom})`,
                          transformOrigin: 'center center',
                        }}
                        className="max-w-full max-h-full w-auto h-auto object-contain transition-transform duration-200 drop-shadow-xl select-none"
                      />
                    </div>
                  </>
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center gap-2 text-gold-light p-6 text-center">
                    <ImageOff className="w-10 h-10 opacity-80" aria-hidden="true" />
                    <span className="font-headline text-base font-bold text-white">{title}</span>
                    <span className="text-xs text-on-primary-container">
                      Original photograph not yet uploaded. Contact us for details.
                    </span>
                  </div>
                )}

                {validImages.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={handlePrev}
                      aria-label="Previous photo"
                      className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-navy/85 text-gold-light border border-gold hover:bg-gold hover:text-navy flex items-center justify-center shadow-lg transition-colors"
                    >
                      <ChevronLeft className="w-5 h-5" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={handleNext}
                      aria-label="Next photo"
                      className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-navy/85 text-gold-light border border-gold hover:bg-gold hover:text-navy flex items-center justify-center shadow-lg transition-colors"
                    >
                      <ChevronRight className="w-5 h-5" aria-hidden="true" />
                    </button>
                  </>
                )}
              </div>

              {validImages.length > 1 && (
                <div className="px-4 sm:px-6 py-2.5 bg-mist border-b border-outline-variant flex items-center gap-2 overflow-x-auto">
                  {validImages.map((imgUrl, idx) => (
                    <button
                      key={`${title}-thumb-${idx}`}
                      type="button"
                      onClick={() => {
                        setActiveIdx(idx);
                        setZoom(1);
                      }}
                      aria-label={`View photo ${idx + 1} of ${title}`}
                      className={`relative w-16 h-12 rounded-sm overflow-hidden shrink-0 border-2 bg-navy transition-all ${
                        idx === activeIdx
                          ? 'border-gold ring-1 ring-gold'
                          : 'border-outline-variant opacity-75 hover:opacity-100'
                      }`}
                    >
                      <img src={imgUrl} alt="" className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}

              {(description || specifications) && (
                <div className="p-4 sm:p-6 flex flex-col gap-3">
                  {description && (
                    <p className="text-[14px] sm:text-[15px] leading-[24px] text-on-surface-variant">
                      {description}
                    </p>
                  )}
                  {specifications && (
                    <div className="rounded-sm border border-outline-variant bg-mist px-4 py-3 text-[13px] text-navy">
                      <span className="font-label font-bold uppercase tracking-wider text-royal mr-2">
                        Specifications:
                      </span>
                      {specifications}
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Footer */}
            <div className="flex flex-wrap items-center justify-between gap-2 px-4 sm:px-6 py-3.5 bg-mist border-t border-outline-variant shrink-0">
              {whatsappHref ? (
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-sm bg-success text-white font-label text-xs font-bold uppercase tracking-wider hover:bg-success-hover transition-colors"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{whatsappLabel}</span>
                </a>
              ) : (
                <span />
              )}

              <div className="flex items-center gap-2 ml-auto">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2.5 rounded-sm border border-outline-variant bg-white text-navy font-label text-xs font-semibold uppercase tracking-wider hover:border-royal transition-colors"
                >
                  Close
                </button>
                {onEnquire && (
                  <button
                    type="button"
                    onClick={onEnquire}
                    className="px-5 py-2.5 rounded-sm bg-grad-gold text-navy font-label text-xs font-bold uppercase tracking-wider btn-shimmer"
                  >
                    {enquiryLabel}
                  </button>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
