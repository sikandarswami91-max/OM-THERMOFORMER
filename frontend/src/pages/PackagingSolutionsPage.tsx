import { motion } from 'framer-motion';
import { PageBanner } from '../components/PageBanner';
import { SafeImage } from '../components/SafeImage';
import { useEnquiryModal } from '../context/EnquiryContext';
import { PACKAGING_SOLUTIONS } from '../data/siteData';
import type { EnquiryPrefill } from '../types';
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

export function PackagingSolutionsPage({
  onBack,
  backLabel,
}: PackagingSolutionsPageProps) {
  const { openProductEnquiry } = useEnquiryModal();
  return (
    <div className="bg-surface">
      <PageBanner
        variant="solutions"
        onBack={onBack}
        backLabel={backLabel}
        kicker="Sector-Specific Engineering"
        title="Packaging Solutions"
        description="Application-focused thermoformed packaging designed for retail display, hygienic food contact, industrial transit, and bespoke tooling."
      />

      <section className="py-16 lg:py-24 bg-gradient-to-b from-[#e4f3f7] via-[#f2f9fb] to-white">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 flex flex-col gap-7">
          {PACKAGING_SOLUTIONS.map((solution, index) => {
            const isReversed = index % 2 === 1;
            return (
              <motion.article
                key={solution.id}
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.05 }}
                transition={{ duration: 0.58, ease: [0.22, 1, 0.36, 1] }}
                className="gold-border-card group grid grid-cols-1 lg:grid-cols-12 rounded-sm overflow-hidden bg-white items-stretch"
              >
                <div
                  className={`lg:col-span-5 bg-light-blue overflow-hidden ${
                    isReversed
                      ? 'lg:order-2 border-b lg:border-b-0 lg:border-l border-outline-variant'
                      : 'border-b lg:border-b-0 lg:border-r border-outline-variant'
                  }`}
                >
                  <SafeImage
                    src={solution.image}
                    alt={solution.title}
                    className="w-full h-full aspect-[4/3] lg:aspect-auto object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <div
                  className={`lg:col-span-7 p-7 lg:p-11 flex flex-col justify-center gap-3.5 ${
                    isReversed ? 'lg:order-1' : ''
                  }`}
                >
                  <span className="font-mono text-xs font-medium text-royal uppercase tracking-[0.14em] tabular-nums">
                    {solution.badge}
                  </span>
                  <h2 className="font-headline text-2xl lg:text-3xl font-extrabold text-navy group-hover:text-royal transition-colors">
                    {solution.title}
                  </h2>
                  <p className="text-[15px] leading-[26px] text-on-surface-variant max-w-prose">
                    {solution.description}
                  </p>
                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={() =>
                        openProductEnquiry(SOLUTION_TO_PRODUCT_ID[solution.id] ?? solution.title)
                      }
                      className="inline-flex items-center px-6 py-3 rounded-sm bg-grad-navy-royal text-white font-label text-xs font-bold uppercase tracking-wider btn-shimmer transition-all"
                    >
                      Enquiry Now
                    </button>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
