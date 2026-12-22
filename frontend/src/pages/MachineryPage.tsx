import { motion } from 'framer-motion';
import { MessageCircle } from 'lucide-react';
import { PageBanner } from '../components/PageBanner';
import { SafeImage } from '../components/SafeImage';
import { useEnquiryModal } from '../context/EnquiryContext';
import { MACHINERY_ITEMS } from '../data/siteData';
import { buildWhatsAppUrl } from '../lib/api';
import type { EnquiryPrefill } from '../types';
import { PageRoute } from '../types';

interface MachineryPageProps {
  onNavigate: (route: PageRoute, scrollToEnquiry?: boolean, prefill?: EnquiryPrefill) => void;
  onBack?: () => void;
  backLabel?: string;
}

export function MachineryPage({ onBack, backLabel }: MachineryPageProps) {
  const { openMachineryEnquiry } = useEnquiryModal();
  return (
    <div className="bg-surface">
      <PageBanner
        variant="machinery"
        onBack={onBack}
        backLabel={backLabel}
        kicker="Industrial Equipment"
        title="Thermoforming & Cutting Machinery"
        description="Eight core machinery and tooling categories built to produce multi-cavity PVC/PET trays, white HIPS component trays, pharma blisters, ESD trays, clamshells, rod inserts, and strip sleeves."
      />

      <section className="py-16 lg:py-24 bg-gradient-to-b from-[#e6eef6] via-[#f4f7fb] to-white">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 flex flex-col gap-8">
          {MACHINERY_ITEMS.map((machine, index) => {
            const isReversed = index % 2 === 1;
            return (
              <motion.article
                key={machine.id}
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.05 }}
                transition={{ duration: 0.58, ease: [0.22, 1, 0.36, 1] }}
                className="gold-border-card group grid grid-cols-1 lg:grid-cols-12 rounded-sm overflow-hidden bg-white items-stretch"
              >
                <div
                  className={`lg:col-span-6 bg-light-blue overflow-hidden ${
                    isReversed
                      ? 'lg:order-2 border-b lg:border-b-0 lg:border-l border-outline-variant'
                      : 'border-b lg:border-b-0 lg:border-r border-outline-variant'
                  }`}
                >
                  <SafeImage
                    src={machine.image}
                    alt={machine.title}
                    className="w-full h-full aspect-[16/10] lg:aspect-auto object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <div
                  className={`lg:col-span-6 p-7 lg:p-11 flex flex-col justify-center gap-4 ${
                    isReversed ? 'lg:order-1' : ''
                  }`}
                >
                  <span className="font-mono text-xs font-medium text-royal uppercase tracking-[0.14em] tabular-nums">
                    {machine.badge}
                  </span>
                  <h2 className="font-headline text-2xl lg:text-3xl font-extrabold text-navy group-hover:text-royal transition-colors">
                    {machine.title}
                  </h2>
                  <p className="text-[15px] leading-[26px] text-on-surface-variant">
                    {machine.description}
                  </p>
                  <div className="pt-2 flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => openMachineryEnquiry(machine.title)}
                      className="px-6 py-3 rounded-sm bg-grad-navy-royal text-white font-label text-xs font-bold uppercase tracking-wider hover:shadow-lg btn-shimmer transition-all"
                    >
                      Enquiry Now
                    </button>
                    <a
                      href={buildWhatsAppUrl(
                        `Hello OM THERMOFORMER, I would like technical specifications and pricing for ${machine.title}.`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-3 rounded-sm bg-success text-white font-label text-xs font-bold uppercase tracking-wider hover:bg-success-hover transition-all"
                    >
                      <MessageCircle className="w-4 h-4" aria-hidden="true" />
                      <span>WhatsApp</span>
                    </a>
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
