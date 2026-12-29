import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ZoomIn } from 'lucide-react';
import { ImagePreviewModal } from '../components/ImagePreviewModal';
import { PageBanner } from '../components/PageBanner';
import { SafeImage } from '../components/SafeImage';
import { GALLERY_ITEMS, VIDEO_ITEMS } from '../data/siteData';
import type { GalleryCategory } from '../types';

const GALLERY_TABS: { key: GalleryCategory; label: string }[] = [
  { key: 'all', label: `All Photos (${GALLERY_ITEMS.length})` },
  {
    key: 'machinery',
    label: `Workshop Floor (${GALLERY_ITEMS.filter((i) => i.category === 'machinery').length})`,
  },
  {
    key: 'reference',
    label: `Factory & Facility (${GALLERY_ITEMS.filter((i) => i.category === 'reference').length})`,
  },
];

const FACILITY_VIDEOS = VIDEO_ITEMS.filter((v) => Boolean(v.videoUrl));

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

  return (
    <div className="bg-surface overflow-x-clip">
      <PageBanner
        variant="gallery"
        onBack={onBack}
        backLabel={backLabel}
        kicker="Visual Archive"
        title="Factory & Workshop Gallery"
        description="Explore genuine factory bays, workshop setups, quality inspection stations, and original facility videos from Om Thermoformer."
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
      <section className="py-16 lg:py-20 bg-grad-blue-white border-b border-outline-variant">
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
                <div className="relative aspect-[4/3] overflow-hidden bg-navy border-b border-outline-variant">
                  <img
                    src={item.image}
                    alt=""
                    aria-hidden="true"
                    loading="lazy"
                    decoding="async"
                    className="absolute inset-0 w-full h-full object-cover scale-110 blur-md opacity-70 pointer-events-none select-none"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-navy/15 pointer-events-none"
                  />
                  <div className="relative z-10 w-full h-full flex items-center justify-center p-2">
                    <SafeImage
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-contain drop-shadow-md group-hover:scale-105 transition-transform duration-700"
                    />
                  </div>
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

      {/* Genuine Facility & Operation Videos */}
      {FACILITY_VIDEOS.length > 0 && (
        <section className="py-16 lg:py-20 bg-white">
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6">
            <div className="mb-8 flex flex-col gap-1.5">
              <span className="font-mono text-xs font-medium text-royal uppercase tracking-[0.14em]">
                Original Videos
              </span>
              <h2 className="font-headline text-2xl sm:text-3xl font-extrabold text-navy">
                Facility &amp; Machine Videos
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {FACILITY_VIDEOS.map((vid) => (
                <article
                  key={vid.id}
                  className="gold-border-card rounded-sm overflow-hidden bg-white flex flex-col"
                >
                  <div className="aspect-[16/9] bg-navy">
                    <video
                      src={encodeURI(vid.videoUrl || '')}
                      poster={encodeURI(vid.poster)}
                      controls
                      playsInline
                      preload="metadata"
                      aria-label={vid.title}
                      className="w-full h-full object-contain"
                    >
                      Your browser does not support HTML5 video playback.
                    </video>
                  </div>
                  <div className="p-4 flex flex-col gap-1">
                    <span className="font-mono text-[11px] font-medium text-royal uppercase tracking-wider">
                      {vid.categoryLabel}
                    </span>
                    <h3 className="font-headline text-base font-bold text-navy">{vid.title}</h3>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Gallery Lightbox Modal with Zoom */}
      <ImagePreviewModal
        isOpen={Boolean(activeItem)}
        onClose={() => setLightboxIndex(null)}
        title={activeItem?.title || ''}
        subtitle={activeItem?.categoryLabel}
        images={visibleItems.map((i) => i.image)}
        initialIndex={lightboxIndex ?? 0}
      />
    </div>
  );
}
