import { motion } from 'framer-motion';
import { Info } from 'lucide-react';
import { PageBanner } from '../components/PageBanner';
import { SafeImage } from '../components/SafeImage';
import { INFRASTRUCTURE_ITEMS } from '../data/siteData';

interface InfrastructurePageProps {
  onBack?: () => void;
  backLabel?: string;
}

export function InfrastructurePage({ onBack, backLabel }: InfrastructurePageProps) {
  return (
    <div className="bg-surface">
      <PageBanner
        variant="infrastructure"
        onBack={onBack}
        backLabel={backLabel}
        kicker="Facility Overview"
        title="Industrial Infrastructure"
        description="Structured zones for machinery operation, sheet forming, equipment assembly, quality inspection, and raw material handling."
      />

      {/* Reference Notice */}
      <div className="bg-accent-soft border-b border-gold">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 py-3 flex items-center gap-2.5 text-[13px] leading-[20px] text-navy">
          <Info className="w-[18px] h-[18px] text-gold-deep shrink-0" aria-hidden="true" />
          <span>
            Images shown below are representative industrial reference visuals used as placeholders
            until actual OM THERMOFORMER facility photographs are provided.
          </span>
        </div>
      </div>

      <section className="py-16 lg:py-24 bg-gradient-to-b from-[#e8edf3] via-[#f5f7fa] to-white">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
          {INFRASTRUCTURE_ITEMS.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.16 }}
              transition={{ delay: Math.min(idx * 0.07, 0.28), duration: 0.55 }}
              className={`gold-border-card group bg-white rounded-sm overflow-hidden flex flex-col ${
                item.wide ? 'md:col-span-2 lg:col-span-2' : ''
              }`}
            >
              <div
                className={`bg-light-blue overflow-hidden ${
                  item.wide ? 'aspect-[16/9] lg:aspect-[21/9]' : 'aspect-[16/10]'
                }`}
              >
                <SafeImage
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="px-6 py-2.5 bg-grad-navy-royal text-white flex items-center justify-between">
                <span className="font-mono text-[11px] uppercase tracking-wider text-gold-light">
                  Reference Visual
                </span>
                <span className="font-mono text-[11px] text-white tabular-nums">
                  ZONE 0{idx + 1}
                </span>
              </div>
              <div className="p-6 flex flex-col gap-1.5">
                <h2 className="font-headline text-xl font-bold text-navy group-hover:text-royal transition-colors">
                  {item.title}
                </h2>
                <p className="text-[14px] leading-[22px] text-on-surface-variant">
                  {item.description}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </section>
    </div>
  );
}
