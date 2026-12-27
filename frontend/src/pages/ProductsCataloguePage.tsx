import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ImagePlus, MessageCircle, Search } from 'lucide-react';
import { Modal } from '../components/Modal';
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

type FilterKey = 'all' | 'machinery' | 'dies' | 'packaging';

const MACHINES_COUNT = CATALOGUE_ITEMS.filter((item) => item.category === 'machinery').length;
const DIES_COUNT = CATALOGUE_ITEMS.filter((item) => item.category === 'dies').length;
const PACKAGING_COUNT = CATALOGUE_ITEMS.filter((item) => item.category === 'packaging').length;

const FILTER_TABS: { key: FilterKey; label: string }[] = [
  { key: 'all', label: `All (${CATALOGUE_ITEMS.length})` },
  { key: 'machinery', label: `A. Machines (${MACHINES_COUNT})` },
  { key: 'dies', label: `B. Cutting Dies (${DIES_COUNT})` },
  { key: 'packaging', label: `Packaging (${PACKAGING_COUNT})` },
];

export function ProductsCataloguePage({
  onBack,
  backLabel,
}: ProductsCataloguePageProps) {
  const { openProductEnquiry, openMachineryEnquiry } = useEnquiryModal();
  const [activeFilter, setActiveFilter] = useState<FilterKey>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedItem, setSelectedItem] = useState<CatalogueItem | null>(null);

  const openItemEnquiry = (item: CatalogueItem) => {
    if (item.category === 'machinery' || item.category === 'dies') {
      openMachineryEnquiry(item.name);
    } else {
      openProductEnquiry(item.name);
    }
  };

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return CATALOGUE_ITEMS.filter((item) => {
      const matchCat = activeFilter === 'all' || item.category === activeFilter;
      const matchQuery =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.shortDesc.toLowerCase().includes(q) ||
        item.categoryLabel.toLowerCase().includes(q);
      return matchCat && matchQuery;
    });
  }, [activeFilter, searchQuery]);

  const machineItems = filteredItems.filter((item) => item.category === 'machinery');
  const dieItems = filteredItems.filter((item) => item.category === 'dies');
  const packagingItems = filteredItems.filter((item) => item.category === 'packaging');

  const renderCard = (item: CatalogueItem, idx: number) => (
    <motion.article
      key={item.id}
      layout
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ delay: Math.min(idx * 0.04, 0.2), duration: 0.32 }}
      className="gold-border-card group bg-white rounded-sm overflow-hidden flex flex-col justify-between"
    >
      <div>
        <div className="aspect-[4/3] overflow-hidden bg-light-blue border-b border-outline-variant flex items-center justify-center">
          {item.image ? (
            <SafeImage
              src={item.image}
              alt={item.name}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            />
          ) : (
            <div className="flex flex-col items-center justify-center gap-2 p-6 text-center text-on-surface-variant">
              <ImagePlus className="w-10 h-10 text-royal/60" aria-hidden="true" />
              <span className="font-headline text-sm font-bold text-navy">{item.name}</span>
              <span className="text-xs text-outline">Photo coming soon</span>
            </div>
          )}
        </div>
        <div className="p-6 flex flex-col gap-1.5">
          <span className="font-mono text-[11px] font-medium text-royal uppercase tracking-wider">
            {item.categoryLabel}
          </span>
          <h3 className="font-headline text-lg font-bold text-navy group-hover:text-royal transition-colors">
            {item.name}
          </h3>
          <p className="text-[14px] leading-[22px] text-on-surface-variant">{item.shortDesc}</p>
        </div>
      </div>
      <div className="px-6 pb-6 pt-3 flex items-center gap-2 border-t border-outline-variant bg-mist">
        <button
          type="button"
          onClick={() => setSelectedItem(item)}
          className="flex-1 py-2.5 rounded-sm border border-outline-variant bg-white text-navy font-label text-xs font-semibold uppercase tracking-wider hover:border-royal hover:text-royal transition-colors whitespace-nowrap"
        >
          View Details
        </button>
        <button
          type="button"
          onClick={() => openItemEnquiry(item)}
          className="flex-1 text-center py-2.5 rounded-sm bg-grad-gold text-navy font-label text-xs font-bold uppercase tracking-wider btn-shimmer whitespace-nowrap"
        >
          Enquiry Now
        </button>
      </div>
    </motion.article>
  );

  return (
    <div className="bg-surface overflow-x-clip">
      <PageBanner
        variant="products"
        onBack={onBack}
        backLabel={backLabel}
        kicker="Industrial Catalogue"
        title="Products & Machines"
        description="Explore machines and cutting dies manufactured by Om Thermoformer, along with thermoformed packaging options."
      />

      {/* Filter & Search Controls */}
      <section className="bg-grad-white-blue border-b border-outline-variant py-6">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div role="tablist" aria-label="Catalogue categories" className="flex flex-wrap gap-2">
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
              <span className="sr-only">Search machines, dies, or products</span>
              <Search
                className="w-4 h-4 absolute left-3.5 text-outline pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                placeholder="Search machines, dies, or products..."
                className="w-full rounded-sm border border-outline-variant bg-white pl-10 pr-4 py-2.5 text-[14px] text-navy placeholder:text-outline focus:border-royal focus:outline-none focus:ring-2 focus:ring-royal"
              />
            </label>
          </div>
        </div>
      </section>

      {/* Categorized Sections */}
      <section className="py-14 lg:py-20 bg-grad-blue-white">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 flex flex-col gap-14">
          {filteredItems.length === 0 ? (
            <div className="border border-outline-variant rounded-sm bg-white p-10 text-center flex flex-col items-center gap-3 shadow-sm">
              <p className="font-headline text-lg font-bold text-navy">
                No matching items found
              </p>
              <p className="text-[14px] text-on-surface-variant max-w-md">
                Try clearing your search term or switching to another category.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setActiveFilter('all');
                }}
                className="mt-1 px-5 py-2.5 rounded-sm bg-grad-gold text-navy font-label text-xs font-bold uppercase tracking-wider btn-shimmer"
              >
                Show All Items
              </button>
            </div>
          ) : (
            <AnimatePresence mode="popLayout">
              {machineItems.length > 0 && (
                <div key="cat-machines" className="flex flex-col gap-5">
                  <div className="border-b-2 border-gold pb-2">
                    <span className="font-mono text-xs font-medium text-royal uppercase tracking-[0.14em]">
                      Category A
                    </span>
                    <h2 className="font-headline text-2xl sm:text-3xl font-extrabold text-navy">
                      Machines
                    </h2>
                  </div>
                  <motion.div
                    layout
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch"
                  >
                    {machineItems.map((item, idx) => renderCard(item, idx))}
                  </motion.div>
                </div>
              )}

              {dieItems.length > 0 && (
                <div key="cat-dies" className="flex flex-col gap-5">
                  <div className="border-b-2 border-gold pb-2">
                    <span className="font-mono text-xs font-medium text-royal uppercase tracking-[0.14em]">
                      Category B
                    </span>
                    <h2 className="font-headline text-2xl sm:text-3xl font-extrabold text-navy">
                      Cutting Dies
                    </h2>
                  </div>
                  <motion.div
                    layout
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch"
                  >
                    {dieItems.map((item, idx) => renderCard(item, idx))}
                  </motion.div>
                </div>
              )}

              {packagingItems.length > 0 && (
                <div key="cat-packaging" className="flex flex-col gap-5">
                  <div className="border-b-2 border-outline-variant pb-2">
                    <span className="font-mono text-xs font-medium text-royal uppercase tracking-[0.14em]">
                      Packaging Range
                    </span>
                    <h2 className="font-headline text-2xl sm:text-3xl font-extrabold text-navy">
                      Packaging Products
                    </h2>
                  </div>
                  <motion.div
                    layout
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch"
                  >
                    {packagingItems.map((item, idx) => renderCard(item, idx))}
                  </motion.div>
                </div>
              )}
            </AnimatePresence>
          )}
        </div>
      </section>

      {/* Detail Modal */}
      <Modal
        isOpen={Boolean(selectedItem)}
        onClose={() => setSelectedItem(null)}
        title={selectedItem?.name || ''}
        subtitle={selectedItem?.categoryLabel}
        footer={
          selectedItem && (
            <>
              <button
                type="button"
                onClick={() => setSelectedItem(null)}
                className="px-4 py-2 rounded-sm border border-outline-variant bg-white text-navy font-label text-xs font-semibold uppercase tracking-wider hover:border-royal transition-colors"
              >
                Close
              </button>
              <button
                type="button"
                onClick={() => {
                  const target = selectedItem;
                  setSelectedItem(null);
                  openItemEnquiry(target);
                }}
                className="px-5 py-2 rounded-sm bg-grad-gold text-navy font-label text-xs font-bold uppercase tracking-wider btn-shimmer"
              >
                Enquiry Now
              </button>
            </>
          )
        }
      >
        {selectedItem && (
          <div className="p-6 flex flex-col gap-4 bg-white">
            {selectedItem.image ? (
              <SafeImage
                src={selectedItem.image}
                alt={selectedItem.name}
                className="w-full aspect-[16/10] object-cover rounded-sm border border-outline-variant"
              />
            ) : (
              <div className="w-full aspect-[16/10] rounded-sm border border-outline-variant bg-light-blue flex flex-col items-center justify-center gap-2 text-on-surface-variant">
                <ImagePlus className="w-10 h-10 text-royal/60" aria-hidden="true" />
                <span className="font-headline text-sm font-bold text-navy">{selectedItem.name}</span>
                <span className="text-xs text-outline">Actual product photo coming soon</span>
              </div>
            )}
            <p className="text-[15px] leading-[24px] text-on-surface-variant">
              {selectedItem.fullDesc}
            </p>
            <div className="rounded-sm border border-outline-variant bg-mist px-4 py-3 text-[13px] text-navy">
              <span className="font-label font-bold uppercase tracking-wider text-royal mr-2">
                Specifications:
              </span>
              Technical Specifications Available on Request
            </div>
            <div>
              <a
                href={buildWhatsAppUrl(
                  `Hello ${COMPANY_INFO.name}, I would like to enquire about ${selectedItem.name} (${selectedItem.categoryLabel}).`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-sm bg-success text-white font-label text-xs font-bold uppercase tracking-wider hover:bg-success-hover transition-colors"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>WhatsApp About This Item</span>
              </a>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
