import { useState } from 'react';
import { motion } from 'framer-motion';
import { Maximize2 } from 'lucide-react';
import { ImagePreviewModal } from '../components/ImagePreviewModal';
import { PageBanner } from '../components/PageBanner';
import { SafeImage } from '../components/SafeImage';
import { useEnquiryModal } from '../context/EnquiryContext';
import { COMPANY_INFO, PACKAGING_SOLUTIONS } from '../data/siteData';
import { buildWhatsAppUrl } from '../lib/api';
import type { EnquiryPrefill, PackagingSolutionItem } from '../types';
import { PageRoute } from '../types';

const SOLUTION_TO_PRODUCT_ID: Record<string, string> = {
  'blister-packaging': 'blister-packaging',
  'industrial-packaging': 'industrial-packaging',
  'custom-packaging': 'custom-thermoformed-products',
  'food-packaging': 'food-packaging-trays',
  'pharma-packaging': 'pharma-blister-trays',
  'esd-electronics-packaging': 'esd-anti-static-trays',
  'retail-clamshells': 'retail-clamshell-packs',
};

interface PackagingSolutionsPageProps {
  onNavigate: (route: PageRoute, scrollToEnquiry?: boolean, prefill?: EnquiryPrefill) => void;
  onBack?: () => void;
  backLabel?: string;
}

const VALID_SOLUTIONS = PACKAGING_SOLUTIONS.filter((item) =>
  Boolean(item.title?.trim() && item.description?.trim() && item.image?.trim())
);

export function PackagingSolutionsPage({
  onBack,
  backLabel,
}: PackagingSolutionsPageProps) {
  const { openProductEnquiry } = useEnquiryModal();
  const [selectedSolution, setSelectedSolution] = useState<PackagingSolutionItem | null>(null);

  return (
    <div className="bg-surface overflow-x-clip">
      <PageBanner
        variant="solutions"
        onBack={onBack}
        backLabel={backLabel}
        kicker="Sector-Specific Engineering"
        title="Packaging Solutions"
        description="Application-focused thermoformed packaging designed for retail display, hygienic food contact, industrial transit, and bespoke tooling."
      />

      <section className="py-16 lg:py-20 bg-gradient-to-b from-[#e4f3f7] via-[#f2f9fb] to-white">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
            {VALID_SOLUTIONS.map((solution, idx) => (
              <motion.article
                key={solution.id}
                initial={{ opacity: 0, y: 20, scale: 0.98 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.05 }}
                transition={{ delay: Math.min(idx * 0.04, 0.24), duration: 0.35 }}
                className="gold-border-card group bg-white rounded-sm overflow-hidden flex flex-col justify-between"
              >
                <div>
                  <button
                    type="button"
                    onClick={() => setSelectedSolution(solution)}
                    aria-label={`Preview ${solution.title}`}
                    className="relative w-full aspect-[4/3] overflow-hidden bg-navy border-b border-outline-variant block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                  >
                    <img
                      src={solution.image}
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
                        src={solution.image}
                        alt={solution.title}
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
                      {solution.badge}
                    </span>
                    <h2 className="font-headline text-lg font-bold text-navy group-hover:text-royal transition-colors">
                      {solution.title}
                    </h2>
                    <p className="text-[14px] leading-[22px] text-on-surface-variant">
                      {solution.description}
                    </p>
                  </div>
                </div>
                <div className="px-6 pb-6 pt-3 flex items-center gap-2 border-t border-outline-variant bg-mist">
                  <button
                    type="button"
                    onClick={() => setSelectedSolution(solution)}
                    className="flex-1 py-2.5 rounded-sm border border-outline-variant bg-white text-navy font-label text-xs font-semibold uppercase tracking-wider hover:border-royal hover:text-royal transition-colors whitespace-nowrap"
                  >
                    Details
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      openProductEnquiry(SOLUTION_TO_PRODUCT_ID[solution.id] ?? solution.title)
                    }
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

      <ImagePreviewModal
        isOpen={Boolean(selectedSolution)}
        onClose={() => setSelectedSolution(null)}
        title={selectedSolution?.title || ''}
        subtitle={selectedSolution?.badge}
        images={selectedSolution ? [selectedSolution.image] : []}
        description={selectedSolution?.description}
        specifications="Technical Specifications Available on Request"
        whatsappHref={
          selectedSolution
            ? buildWhatsAppUrl(
                `Hello ${COMPANY_INFO.name}, I would like to enquire about ${selectedSolution.title}.`
              )
            : undefined
        }
        whatsappLabel="WhatsApp"
        onEnquire={() => {
          if (!selectedSolution) return;
          const target = selectedSolution;
          setSelectedSolution(null);
          openProductEnquiry(SOLUTION_TO_PRODUCT_ID[target.id] ?? target.title);
        }}
      />
    </div>
  );
}
