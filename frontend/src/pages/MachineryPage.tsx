import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  Maximize2,
  MessageCircle,
  RotateCcw,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { PageBanner } from '../components/PageBanner';
import { SafeImage } from '../components/SafeImage';
import { useEnquiryModal } from '../context/EnquiryContext';
import { COMPANY_INFO, IMAGES, MACHINERY_ITEMS } from '../data/siteData';
import { buildWhatsAppUrl } from '../lib/api';
import type { EnquiryPrefill, MachineryItem } from '../types';
import { PageRoute } from '../types';

interface MachineryPageProps {
  onNavigate: (route: PageRoute, scrollToEnquiry?: boolean, prefill?: EnquiryPrefill) => void;
  onBack?: () => void;
  backLabel?: string;
}

const VALID_MACHINERY_ITEMS = MACHINERY_ITEMS.filter((item) =>
  Boolean(item.title && item.description && item.image)
);

// Additional verified original photos per machine (zero fake/stock/AI images)
const MACHINE_GALLERY_MAP: Record<string, string[]> = {
  'vacuum-forming-machine': [IMAGES.machVacuumForming, IMAGES.origVacuumAngle],
  'hydraulic-cutting-machine': [IMAGES.machHydraulicCutting, IMAGES.origHydraulicSide],
  'blister-heat-sealing-machine': [IMAGES.machBlisterSealing, IMAGES.origSealingSide],
  'cutting-dies': [
    IMAGES.machCuttingDies,
    IMAGES.origDiesSet2,
    IMAGES.origDieFourSet,
    IMAGES.origDieTwin,
    IMAGES.origDieSixCavity,
    IMAGES.origDieTwelveCavity,
  ],
};

function getMachineGallery(machine: MachineryItem | null): string[] {
  if (!machine) return [];
  const mapped = MACHINE_GALLERY_MAP[machine.id];
  if (mapped && mapped.length > 0) return mapped.filter(Boolean);
  return machine.image ? [machine.image] : [];
}

const MIN_ZOOM = 1;
const MAX_ZOOM = 2.5;
const ZOOM_STEP = 0.5;

export function MachineryPage({ onBack, backLabel }: MachineryPageProps) {
  const { openMachineryEnquiry } = useEnquiryModal();
  const [selectedMachine, setSelectedMachine] = useState<MachineryItem | null>(null);
  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [zoom, setZoom] = useState(1);

  const galleryImages = getMachineGallery(selectedMachine);
  const activeImageSrc = galleryImages[activeImageIdx] || selectedMachine?.image || '';

  const openPreview = useCallback((machine: MachineryItem) => {
    setSelectedMachine(machine);
    setActiveImageIdx(0);
    setZoom(1);
  }, []);

  const closePreview = useCallback(() => {
    setSelectedMachine(null);
    setActiveImageIdx(0);
    setZoom(1);
  }, []);

  const handlePrevImage = useCallback(() => {
    if (galleryImages.length <= 1) return;
    setActiveImageIdx((prev) => (prev - 1 + galleryImages.length) % galleryImages.length);
    setZoom(1);
  }, [galleryImages.length]);

  const handleNextImage = useCallback(() => {
    if (galleryImages.length <= 1) return;
    setActiveImageIdx((prev) => (prev + 1) % galleryImages.length);
    setZoom(1);
  }, [galleryImages.length]);

  const handleZoomIn = () => setZoom((z) => Math.min(MAX_ZOOM, Number((z + ZOOM_STEP).toFixed(2))));
  const handleZoomOut = () => setZoom((z) => Math.max(MIN_ZOOM, Number((z - ZOOM_STEP).toFixed(2))));
  const handleResetZoom = () => setZoom(1);

  useEffect(() => {
    if (!selectedMachine) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closePreview();
      } else if (event.key === 'ArrowLeft') {
        handlePrevImage();
      } else if (event.key === 'ArrowRight') {
        handleNextImage();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedMachine, closePreview, handlePrevImage, handleNextImage]);

  return (
    <div className="bg-surface">
      <PageBanner
        variant="machinery"
        onBack={onBack}
        backLabel={backLabel}
        kicker="Industrial Equipment"
        title="Thermoforming & Cutting Machinery"
        description="Core machinery and tooling categories built to produce multi-cavity PVC/PET trays, white HIPS component trays, pharma blisters, ESD trays, clamshells, rod inserts, and strip sleeves."
      />

      <section className="py-16 lg:py-20 bg-gradient-to-b from-[#e6eef6] via-[#f4f7fb] to-white">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
            {VALID_MACHINERY_ITEMS.map((machine, idx) => (
              <motion.article
                key={machine.id}
                initial={{ opacity: 0, y: 20, scale: 0.98 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.05 }}
                transition={{ delay: Math.min(idx * 0.04, 0.24), duration: 0.35 }}
                className="gold-border-card group bg-white rounded-sm overflow-hidden flex flex-col justify-between"
              >
                <div>
                  {/* Full Card Image Display: blurred cover fills frame, contain foreground keeps complete machine visible */}
                  <button
                    type="button"
                    onClick={() => openPreview(machine)}
                    aria-label={`View large preview of ${machine.title}`}
                    className="relative w-full aspect-[4/3] overflow-hidden bg-navy border-b border-outline-variant block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                  >
                    <img
                      src={machine.image}
                      alt=""
                      aria-hidden="true"
                      loading="lazy"
                      decoding="async"
                      className="absolute inset-0 w-full h-full object-cover scale-110 blur-md opacity-70 pointer-events-none select-none"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-navy/20 pointer-events-none"
                    />
                    <div className="relative z-10 w-full h-full flex items-center justify-center p-2">
                      <SafeImage
                        src={machine.image}
                        alt={machine.title}
                        className="w-full h-full object-contain drop-shadow-md group-hover:scale-105 transition-transform duration-700"
                      />
                    </div>
                    <span className="absolute bottom-2.5 right-2.5 z-20 inline-flex items-center gap-1 px-2 py-1 rounded-sm bg-navy/85 text-gold-light border border-gold/60 font-mono text-[10px] font-semibold uppercase tracking-wider opacity-90 group-hover:opacity-100 transition-opacity">
                      <Maximize2 className="w-3 h-3" aria-hidden="true" />
                      <span>Preview</span>
                    </span>
                  </button>

                  <div className="p-6 flex flex-col gap-1.5">
                    <span className="font-mono text-[11px] font-medium text-royal uppercase tracking-wider tabular-nums">
                      {machine.badge}
                    </span>
                    <h2 className="font-headline text-lg font-bold text-navy group-hover:text-royal transition-colors">
                      {machine.title}
                    </h2>
                    <p className="text-[14px] leading-[22px] text-on-surface-variant">
                      {machine.description}
                    </p>
                  </div>
                </div>
                <div className="px-6 pb-6 pt-3 flex items-center gap-2 border-t border-outline-variant bg-mist">
                  <button
                    type="button"
                    onClick={() => openPreview(machine)}
                    className="flex-1 py-2.5 rounded-sm border border-outline-variant bg-white text-navy font-label text-xs font-semibold uppercase tracking-wider hover:border-royal hover:text-royal transition-colors whitespace-nowrap"
                  >
                    Details
                  </button>
                  <button
                    type="button"
                    onClick={() => openMachineryEnquiry(machine.title)}
                    className="flex-1 text-center py-2.5 rounded-sm bg-grad-gold text-navy font-label text-xs font-bold uppercase tracking-wider btn-shimmer whitespace-nowrap"
                  >
                    Enquiry Now
                  </button>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Large Machine Preview Modal with Zoom & Gallery Navigation */}
      <AnimatePresence>
        {selectedMachine && (
          <motion.div
            key="machine-large-preview"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 lg:p-6 bg-navy/90"
            onClick={(event) => {
              if (event.target === event.currentTarget) {
                closePreview();
              }
            }}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="machine-preview-title"
              initial={{ opacity: 0, y: 18, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="w-full max-w-5xl max-h-[94vh] flex flex-col rounded-sm border-2 border-gold bg-white overflow-hidden shadow-2xl"
            >
              <div className="h-[3px] w-full bg-grad-gold shrink-0" aria-hidden="true" />

              {/* Modal Header + Zoom Controls + Close */}
              <div className="flex flex-wrap items-center justify-between gap-3 px-4 sm:px-6 py-3.5 bg-grad-white-blue border-b border-outline-variant shrink-0">
                <div className="min-w-0 flex-1">
                  <span className="block font-mono text-[11px] font-medium text-royal uppercase tracking-wider">
                    {selectedMachine.badge}
                    {galleryImages.length > 1
                      ? ` · Photo ${activeImageIdx + 1} of ${galleryImages.length}`
                      : ''}
                  </span>
                  <h2
                    id="machine-preview-title"
                    className="font-headline text-base sm:text-xl font-bold text-navy leading-snug truncate"
                  >
                    {selectedMachine.title}
                  </h2>
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={handleZoomOut}
                    disabled={zoom <= MIN_ZOOM}
                    aria-label="Zoom out"
                    title="Zoom Out"
                    className="inline-flex items-center justify-center w-9 h-9 rounded-sm border border-outline-variant bg-white text-navy hover:border-royal hover:text-royal disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                  >
                    <ZoomOut className="w-4 h-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={handleResetZoom}
                    aria-label="Reset zoom"
                    title="Reset Zoom"
                    className="inline-flex items-center justify-center gap-1 h-9 px-2.5 rounded-sm border border-outline-variant bg-white text-navy font-mono text-xs font-semibold hover:border-royal hover:text-royal transition-colors tabular-nums"
                  >
                    <span>{Math.round(zoom * 100)}%</span>
                    {zoom > 1 && <RotateCcw className="w-3 h-3" aria-hidden="true" />}
                  </button>
                  <button
                    type="button"
                    onClick={handleZoomIn}
                    disabled={zoom >= MAX_ZOOM}
                    aria-label="Zoom in"
                    title="Zoom In"
                    className="inline-flex items-center justify-center w-9 h-9 rounded-sm border border-outline-variant bg-white text-navy hover:border-royal hover:text-royal disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                  >
                    <ZoomIn className="w-4 h-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={closePreview}
                    aria-label="Close machine preview"
                    title="Close"
                    className="ml-1 inline-flex items-center justify-center w-9 h-9 rounded-sm border border-navy bg-navy text-gold-light hover:bg-royal transition-colors"
                  >
                    <X className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>

              {/* Scrollable Content */}
              <div className="overflow-y-auto flex-1 bg-white">
                {/* Large Image Preview Stage */}
                <div className="relative w-full h-[46vh] sm:h-[58vh] min-h-[260px] max-h-[620px] bg-navy overflow-hidden">
                  {/* Subtle blurred backdrop */}
                  <img
                    src={activeImageSrc}
                    alt=""
                    aria-hidden="true"
                    className="absolute inset-0 w-full h-full object-cover scale-110 blur-lg opacity-55 pointer-events-none select-none"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-navy/30 pointer-events-none"
                  />

                  {/* Scroll/Pan Stage for Zoom */}
                  <div
                    onDoubleClick={() => setZoom((z) => (z > 1 ? 1 : 2))}
                    className={`relative z-10 w-full h-full flex items-center justify-center p-3 sm:p-5 ${
                      zoom > 1 ? 'overflow-auto cursor-zoom-out' : 'overflow-hidden cursor-zoom-in'
                    }`}
                  >
                    <img
                      src={activeImageSrc}
                      alt={selectedMachine.title}
                      style={{
                        transform: `scale(${zoom})`,
                        transformOrigin: 'center center',
                      }}
                      className="max-w-full max-h-full w-auto h-auto object-contain transition-transform duration-200 drop-shadow-xl select-none"
                    />
                  </div>

                  {/* Next / Previous Controls when multiple images exist */}
                  {galleryImages.length > 1 && (
                    <>
                      <button
                        type="button"
                        onClick={handlePrevImage}
                        aria-label="Previous machine photo"
                        className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-navy/85 text-gold-light border border-gold hover:bg-gold hover:text-navy flex items-center justify-center shadow-lg transition-colors"
                      >
                        <ChevronLeft className="w-5 h-5" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={handleNextImage}
                        aria-label="Next machine photo"
                        className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-navy/85 text-gold-light border border-gold hover:bg-gold hover:text-navy flex items-center justify-center shadow-lg transition-colors"
                      >
                        <ChevronRight className="w-5 h-5" aria-hidden="true" />
                      </button>
                    </>
                  )}
                </div>

                {/* Thumbnail Strip when multiple images exist */}
                {galleryImages.length > 1 && (
                  <div className="px-4 sm:px-6 py-2.5 bg-mist border-b border-outline-variant flex items-center gap-2 overflow-x-auto">
                    {galleryImages.map((imgUrl, idx) => {
                      const isCurrent = idx === activeImageIdx;
                      return (
                        <button
                          key={`${selectedMachine.id}-thumb-${idx}`}
                          type="button"
                          onClick={() => {
                            setActiveImageIdx(idx);
                            setZoom(1);
                          }}
                          aria-label={`View photo ${idx + 1} of ${selectedMachine.title}`}
                          className={`relative w-16 h-12 rounded-sm overflow-hidden shrink-0 border-2 bg-navy transition-all ${
                            isCurrent
                              ? 'border-gold ring-1 ring-gold'
                              : 'border-outline-variant opacity-75 hover:opacity-100'
                          }`}
                        >
                          <img
                            src={imgUrl}
                            alt=""
                            className="w-full h-full object-cover"
                          />
                        </button>
                      );
                    })}
                  </div>
                )}

                {/* Machine Details */}
                <div className="p-4 sm:p-6 flex flex-col gap-3">
                  <p className="text-[14px] sm:text-[15px] leading-[24px] text-on-surface-variant">
                    {selectedMachine.description}
                  </p>
                  <div className="rounded-sm border border-outline-variant bg-mist px-4 py-3 text-[13px] text-navy">
                    <span className="font-label font-bold uppercase tracking-wider text-royal mr-2">
                      Specifications:
                    </span>
                    Technical Specifications Available on Request
                  </div>
                </div>
              </div>

              {/* Modal Footer */}
              <div className="flex flex-wrap items-center justify-between gap-2 px-4 sm:px-6 py-3.5 bg-mist border-t border-outline-variant shrink-0">
                <a
                  href={buildWhatsAppUrl(
                    `Hello ${COMPANY_INFO.name}, I would like technical specifications and pricing for ${selectedMachine.title}.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-sm bg-success text-white font-label text-xs font-bold uppercase tracking-wider hover:bg-success-hover transition-colors"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>WhatsApp</span>
                </a>

                <div className="flex items-center gap-2 ml-auto">
                  <button
                    type="button"
                    onClick={closePreview}
                    className="px-4 py-2.5 rounded-sm border border-outline-variant bg-white text-navy font-label text-xs font-semibold uppercase tracking-wider hover:border-royal transition-colors"
                  >
                    Close
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      const target = selectedMachine;
                      closePreview();
                      openMachineryEnquiry(target.title);
                    }}
                    className="px-5 py-2.5 rounded-sm bg-grad-gold text-navy font-label text-xs font-bold uppercase tracking-wider btn-shimmer"
                  >
                    Enquiry Now
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
