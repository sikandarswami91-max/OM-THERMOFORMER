import { motion } from 'framer-motion';
import { PageBanner } from '../components/PageBanner';
import { SafeImage } from '../components/SafeImage';
import { useEnquiryModal } from '../context/EnquiryContext';
import { RAW_MATERIALS } from '../data/siteData';
import type { EnquiryPrefill } from '../types';
import { PageRoute } from '../types';

interface RawMaterialsPageProps {
  onNavigate: (route: PageRoute, scrollToEnquiry?: boolean, prefill?: EnquiryPrefill) => void;
  onBack?: () => void;
  backLabel?: string;
}

export function RawMaterialsPage({ onBack, backLabel }: RawMaterialsPageProps) {
  const { openGeneralEnquiry } = useEnquiryModal();
  return (
    <div className="bg-surface">
      <PageBanner
        variant="materials"
        onBack={onBack}
        backLabel={backLabel}
        kicker="Thermoplastic Sheets & Rolls"
        title="Raw Materials"
        description="Industrial-grade thermoforming sheets and rolls supplied for consistent heating, deep-draw forming, and clean die-cutting."
      />

      <section className="py-16 lg:py-24 bg-gradient-to-b from-[#fdf6e2] via-[#faf8f1] to-[#f2f6fb]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 grid grid-cols-1 md:grid-cols-2 gap-7 items-stretch">
          {RAW_MATERIALS.map((material, idx) => (
            <motion.article
              key={material.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.18 }}
              transition={{ delay: idx * 0.08, duration: 0.55 }}
              className="gold-border-card group bg-white rounded-sm overflow-hidden flex flex-col justify-between"
            >
              <div>
                <div className="border-b border-outline-variant bg-light-blue overflow-hidden">
                  <SafeImage
                    src={material.image}
                    alt={material.title}
                    className="w-full aspect-[4/3] object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <div className="p-6 flex flex-col gap-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs font-medium text-royal uppercase tracking-[0.14em]">
                      {material.badge}
                    </span>
                    <span className="font-mono text-xs font-bold text-gold-deep tabular-nums">
                      0{idx + 1}
                    </span>
                  </div>
                  <h2 className="font-headline text-2xl font-bold text-navy group-hover:text-royal transition-colors">
                    {material.title}
                  </h2>
                  <p className="text-[15px] leading-[24px] text-on-surface-variant">
                    {material.description}
                  </p>
                  <div className="pt-3 border-t border-outline-variant">
                    <span className="font-mono text-[11px] font-medium uppercase tracking-wider text-royal block mb-1">
                      Key Applications
                    </span>
                    <p className="text-[13px] leading-[20px] text-on-surface-variant">
                      {material.applications}
                    </p>
                  </div>
                </div>
              </div>
              <div className="px-6 pb-6">
                <button
                  type="button"
                  onClick={() => openGeneralEnquiry(material.title)}
                  className="w-full inline-flex items-center justify-center py-3 rounded-sm bg-grad-gold text-navy font-label text-xs font-bold uppercase tracking-wider btn-shimmer"
                >
                  {material.ctaLabel}
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </section>
    </div>
  );
}
