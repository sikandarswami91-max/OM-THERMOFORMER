import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Maximize2, Search } from 'lucide-react';
import { ImagePreviewModal } from '../components/ImagePreviewModal';
import { PageBanner } from '../components/PageBanner';
import { SafeImage } from '../components/SafeImage';
import { useEnquiryModal } from '../context/EnquiryContext';
import { CATALOGUE_ITEMS, COMPANY_INFO } from '../data/siteData';
import { buildWhatsAppUrl } from '../lib/api';
import type { CatalogueItem, EnquiryPrefill } from '../types';
import { PageRoute } from '../types';

interface ProductsCataloguePageProps {
  onNavigate: (route: PageRoute, scrollToEnquiry?: boolean, prefill?: EnquiryPrefill) => void;
  onBack?: () => void;
  backLabel?: string;
}

type FilterKey = 'all' | 'packaging' | 'dies';

// Product page strictly shows ONLY actual products (Packaging Products + Cutting Dies & Molds).
// Deduplicated and guarded against blank entries.
const VALID_PRODUCT_ITEMS: CatalogueItem[] = (() => {
  const seen = new Set<string>();
  return CATALOGUE_ITEMS.filter((item) => {
    if (item.category !== 'packaging' && item.category !== 'dies') return false;
    const name = item.name?.trim();
    const desc = item.shortDesc?.trim();
    if (!name || !desc || !item.image?.trim()) return false;
    const key = `${item.id}:${name.toLowerCase()}`;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
})();

const PACKAGING_COUNT = VALID_PRODUCT_ITEMS.filter((item) => item.category === 'packaging').length;
const DIES_COUNT = VALID_PRODUCT_ITEMS.filter((item) => item.category === 'dies').length;

const FILTER_TABS: { key: FilterKey; label: string }[] = [
  { key: 'all', label: `All Products (${VALID_PRODUCT_ITEMS.length})` },
  { key: 'packaging', label: `Packaging Products (${PACKAGING_COUNT})` },
  { key: 'dies', label: `Cutting Dies & Molds (${DIES_COUNT})` },
];

export function ProductsCataloguePage({
  onBack,
  backLabel,
}: ProductsCataloguePageProps) {
  const { openProductEnquiry } = useEnquiryModal();
  const [activeFilter, setActiveFilter] = useState<FilterKey>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedItem, setSelectedItem] = useState<CatalogueItem | null>(null);

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return VALID_PRODUCT_ITEMS.filter((item) => {
      const matchCat = activeFilter === 'all' || item.category === activeFilter;
      const matchQuery =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.shortDesc.toLowerCase().includes(q) ||
        item.categoryLabel.toLowerCase().includes(q);
      return matchCat && matchQuery;
    });
  }, [activeFilter, searchQuery]);

  return (
    <div className="bg-surface overflow-x-clip">
      <PageBanner
        variant="products"
        onBack={onBack}
        backLabel={backLabel}
        kicker="Products Catalogue"
        title="Packaging Products & Cutting Dies"
        description="Browse our genuine thermoformed packaging trays, blister packs, and precision cutting dies & molds."
      />

      {/* Filter & Search Controls */}
      <section className="bg-grad-white-blue border-b border-outline-variant py-6">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div role="tablist" aria-label="Product categories" className="flex flex-wrap gap-2">
            {FILTER_TABS.map((tab) => {
              const isActive = activeFilter === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(tab.key)}
                  className={`px-4 py-2.5 rounded-sm font-label text-xs font-bold uppercase tracking-wider transition-all whitespace-nowrap tabular-nums ${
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

          <div className="w-full md:w-80">
            <label className="relative flex items-center">
              <span className="sr-only">Search products or cutting dies</span>
              <Search
                className="w-4 h-4 absolute left-3.5 text-outline pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                placeholder="Search products or cutting dies..."
                className="w-full rounded-sm border border-outline-variant bg-white pl-10 pr-4 py-2.5 text-[14px] text-navy placeholder:text-outline focus:border-royal focus:outline-none focus:ring-2 focus:ring-royal"
              />
            </label>
          </div>
        </div>
      </section>

      {/* Product Grid */}
      <section className="py-16 lg:py-20 bg-grad-blue-white">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6">
          {filteredItems.length === 0 ? (
            <div className="border border-outline-variant rounded-sm bg-white p-10 text-center flex flex-col items-center gap-3 shadow-sm">
              <p className="font-headline text-lg font-bold text-navy">
                No matching products found
              </p>
              <p className="text-[14px] text-on-surface-variant max-w-md">
                Try clearing your search term or switching to another product category.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setActiveFilter('all');
                }}
                className="mt-1 px-5 py-2.5 rounded-sm bg-grad-gold text-navy font-label text-xs font-bold uppercase tracking-wider btn-shimmer"
              >
                Show All Products
              </button>
            </div>
          ) : (
            <motion.div
              layout
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch"
            >
              <AnimatePresence mode="popLayout">
                {filteredItems.map((item, idx) => (
                  <motion.article
                    key={item.id}
                    layout
                    initial={{ opacity: 0, y: 20, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ delay: Math.min(idx * 0.04, 0.24), duration: 0.35 }}
                    className="gold-border-card group bg-white rounded-sm overflow-hidden flex flex-col justify-between"
                  >
                    <div>
                      <button
                        type="button"
                        onClick={() => setSelectedItem(item)}
                        aria-label={`Preview ${item.name}`}
                        className="relative w-full aspect-[4/3] overflow-hidden bg-navy border-b border-outline-variant block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                      >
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
                            alt={item.name}
                            className="w-full h-full object-contain drop-shadow-md group-hover:scale-105 transition-transform duration-700"
                          />
                        </div>
                        <span className="absolute bottom-2.5 right-2.5 z-20 inline-flex items-center gap-1 px-2 py-1 rounded-sm bg-navy/85 text-gold-light border border-gold/60 font-mono text-[10px] font-semibold uppercase tracking-wider opacity-90 group-hover:opacity-100 transition-opacity">
                          <Maximize2 className="w-3 h-3" aria-hidden="true" />
                          <span>Preview</span>
                        </span>
                      </button>
                      <div className="p-6 flex flex-col gap-1.5">
                        <span className="font-mono text-[11px] font-medium text-royal uppercase tracking-wider">
                          {item.categoryLabel}
                        </span>
                        <h2 className="font-headline text-lg font-bold text-navy group-hover:text-royal transition-colors">
                          {item.name}
                        </h2>
                        <p className="text-[14px] leading-[22px] text-on-surface-variant">
                          {item.shortDesc}
                        </p>
                      </div>
                    </div>
                    <div className="px-6 pb-6 pt-3 flex items-center gap-2 border-t border-outline-variant bg-mist">
                      <button
                        type="button"
                        onClick={() => setSelectedItem(item)}
                        className="flex-1 py-2.5 rounded-sm border border-outline-variant bg-white text-navy font-label text-xs font-semibold uppercase tracking-wider hover:border-royal hover:text-royal transition-colors whitespace-nowrap"
                      >
                        Details
                      </button>
                      <button
                        type="button"
                        onClick={() => openProductEnquiry(item.name)}
                        className="flex-1 text-center py-2.5 rounded-sm bg-grad-gold text-navy font-label text-xs font-bold uppercase tracking-wider btn-shimmer whitespace-nowrap"
                      >
                        Enquiry Now
                      </button>
                    </div>
                  </motion.article>
                ))}
              </AnimatePresence>
            </motion.div>
          )}
        </div>
      </section>

      <ImagePreviewModal
        isOpen={Boolean(selectedItem)}
        onClose={() => setSelectedItem(null)}
        title={selectedItem?.name || ''}
        subtitle={selectedItem?.categoryLabel}
        images={selectedItem ? [selectedItem.image] : []}
        description={selectedItem?.fullDesc}
        specifications="Technical Specifications Available on Request"
        whatsappHref={
          selectedItem
            ? buildWhatsAppUrl(
                `Hello ${COMPANY_INFO.name}, I would like to enquire about ${selectedItem.name} (${selectedItem.categoryLabel}).`
              )
            : undefined
        }
        whatsappLabel="WhatsApp"
        onEnquire={() => {
          if (!selectedItem) return;
          const name = selectedItem.name;
          setSelectedItem(null);
          openProductEnquiry(name);
        }}
      />
    </div>
  );
}
