import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, ZoomIn } from 'lucide-react';
import { Modal } from '../components/Modal';
import { PageBanner } from '../components/PageBanner';
import { SafeImage } from '../components/SafeImage';
import { GALLERY_ITEMS } from '../data/siteData';
import type { GalleryCategory } from '../types';

const GALLERY_TABS: { key: GalleryCategory; label: string }[] = [
  { key: 'all', label: 'All Images' },
  { key: 'machinery', label: 'Machinery Images' },
  { key: 'products', label: 'Products Images' },
  { key: 'packaging', label: 'Packaging Images' },
  { key: 'reference', label: 'Industrial Reference Images' },
];

interface GalleryPageProps {
  onBack?: () => void;
  backLabel?: string;
}

export function GalleryPage({ onBack, backLabel }: GalleryPageProps) {
  const [activeFilter, setActiveFilter] = useState<GalleryCategory>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const visibleItems = useMemo(() => {
    if (activeFilter === 'all') return GALLERY_ITEMS;
    return GALLERY_ITEMS.filter((item) => item.category === activeFilter);
  }, [activeFilter]);

  const activeItem =
    lightboxIndex !== null && visibleItems[lightboxIndex] ? visibleItems[lightboxIndex] : null;

  const handlePrev = () => {
    if (lightboxIndex === null || visibleItems.length < 2) return;
    setLightboxIndex((lightboxIndex - 1 + visibleItems.length) % visibleItems.length);
  };

  const handleNext = () => {
    if (lightboxIndex === null || visibleItems.length < 2) return;
    setLightboxIndex((lightboxIndex + 1) % visibleItems.length);
  };

  return (
    <div className="bg-surface">
      <PageBanner
        variant="gallery"
        onBack={onBack}
        backLabel={backLabel}
        kicker="Visual Archive"
        title="Industrial & Product Gallery"
        description="Filter by machinery, formed products, packaging applications, or industrial reference visuals. Click any image to inspect closely."
      />

      {/* Category Filter Tabs */}
      <section className="bg-[#f6f8fb] border-b border-outline-variant py-6">
        <div
          className="max-w-[1280px] mx-auto px-4 sm:px-6 flex flex-wrap gap-2"
          role="tablist"
          aria-label="Gallery categories"
        >
          {GALLERY_TABS.map((tab) => {
            const isActive = activeFilter === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => {
                  setActiveFilter(tab.key);
                  setLightboxIndex(null);
                }}
                className={`px-4 py-2.5 rounded-sm font-label text-xs font-bold uppercase tracking-wider transition-all whitespace-nowrap ${
                  isActive
                    ? 'bg-grad-navy-royal text-gold-light shadow-md border border-royal'
                    : 'bg-white text-navy border border-outline-variant hover:border-gold'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-16 lg:py-20 bg-grad-blue-white">
        <motion.div
          layout
          className="max-w-[1280px] mx-auto px-4 sm:px-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {visibleItems.map((item, idx) => (
              <motion.button
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.96, y: 16 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ delay: Math.min(idx * 0.04, 0.24), duration: 0.35 }}
                type="button"
                onClick={() => setLightboxIndex(idx)}
                className="gold-border-card group text-left rounded-sm overflow-hidden bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
              >
                <div className="aspect-[4/3] overflow-hidden bg-light-blue border-b border-outline-variant">
                  <SafeImage
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <div className="p-4 flex items-center justify-between gap-2 bg-white">
                  <div className="min-w-0">
                    <span className="block font-mono text-[11px] font-medium text-royal uppercase tracking-wider">
                      {item.shortLabel}
                    </span>
                    <span className="block font-headline text-base font-bold text-navy truncate">
                      {item.shortTitle}
                    </span>
                  </div>
                  <ZoomIn
                    className="w-4 h-4 text-outline group-hover:text-gold-deep shrink-0 transition-colors"
                    aria-hidden="true"
                  />
                </div>
              </motion.button>
            ))}
          </AnimatePresence>
        </motion.div>
      </section>

      {/* Lightbox Modal */}
      <Modal
        isOpen={Boolean(activeItem)}
        onClose={() => setLightboxIndex(null)}
        title={activeItem?.title || ''}
        subtitle={activeItem?.categoryLabel}
        maxWidthClass="max-w-3xl"
        footer={
          visibleItems.length > 1 && (
            <div className="w-full flex items-center justify-between gap-4">
              <span className="font-mono text-xs font-medium text-on-surface-variant tabular-nums">
                {(lightboxIndex ?? 0) + 1} / {visibleItems.length}
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handlePrev}
                  className="inline-flex items-center gap-1 px-3.5 py-2 rounded-sm border border-outline-variant bg-white text-navy font-label text-xs font-semibold uppercase tracking-wider hover:bg-grad-navy-royal hover:text-white hover:border-navy transition-all"
                >
                  <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                  <span>Previous</span>
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  className="inline-flex items-center gap-1 px-3.5 py-2 rounded-sm border border-outline-variant bg-white text-navy font-label text-xs font-semibold uppercase tracking-wider hover:bg-grad-navy-royal hover:text-white hover:border-navy transition-all"
                >
                  <span>Next</span>
                  <ChevronRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          )
        }
      >
        {activeItem && (
          <div className="p-4 bg-mist flex items-center justify-center">
            <SafeImage
              src={activeItem.image}
              alt={activeItem.title}
              className="w-full max-h-[65vh] object-contain rounded-sm border border-outline-variant bg-white"
            />
          </div>
        )}
      </Modal>
    </div>
  );
}
