import { useState } from 'react';
import { motion } from 'framer-motion';
import { Cog, Maximize2 } from 'lucide-react';
import { ImagePreviewModal } from '../components/ImagePreviewModal';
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

// Machine page strictly displays ONLY actual machines (deduplicated, no cutting dies/products).
const VALID_MACHINERY_ITEMS: MachineryItem[] = (() => {
  const seen = new Set<string>();
  return MACHINERY_ITEMS.filter((item) => {
    if (item.enquiryCategory === 'custom-dies') return false;
    const title = item.title?.trim();
    const desc = item.description?.trim();
    if (!title || !desc || !item.image?.trim()) return false;
    const key = `${item.id}:${title.toLowerCase()}`;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
})();

const MACHINE_GALLERY_MAP: Record<string, string[]> = {
  'vacuum-forming-machine': [IMAGES.machVacuumForming, IMAGES.origVacuumAngle],
  'hydraulic-cutting-machine': [IMAGES.machHydraulicCutting, IMAGES.origHydraulicSide],
  'blister-heat-sealing-machine': [IMAGES.machBlisterSealing, IMAGES.origSealingSide],
  'pneumatic-press-machine': [IMAGES.origPressLabeled, IMAGES.origPressFront],
};

function getMachineGallery(machine: MachineryItem | null): string[] {
  if (!machine) return [];
  const mapped = MACHINE_GALLERY_MAP[machine.id];
  if (mapped && mapped.length > 0) return mapped.filter(Boolean);
  return machine.image ? [machine.image] : [];
}

export function MachineryPage({ onBack, backLabel }: MachineryPageProps) {
  const { openMachineryEnquiry } = useEnquiryModal();
  const [selectedMachine, setSelectedMachine] = useState<MachineryItem | null>(null);

  return (
    <div className="bg-surface overflow-x-clip">
      <PageBanner
        variant="machinery"
        onBack={onBack}
        backLabel={backLabel}
        kicker="Industrial Equipment"
        title="Thermoforming & Cutting Machinery"
        description="Complete range of thermoforming, blister forming, roller cutting, hydraulic cutting, sealing, and cooling machines from Om Thermoformer."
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
                  {machine.image ? (
                    <button
                      type="button"
                      onClick={() => setSelectedMachine(machine)}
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
                  ) : (
                    <button
                      type="button"
                      onClick={() => setSelectedMachine(machine)}
                      className="relative w-full aspect-[4/3] overflow-hidden bg-grad-navy-royal border-b border-outline-variant flex flex-col items-center justify-center gap-2.5 p-6 text-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                    >
                      <span className="w-14 h-14 rounded-full bg-royal/70 border border-gold/70 flex items-center justify-center text-gold-light">
                        <Cog className="w-7 h-7" aria-hidden="true" />
                      </span>
                      <span className="font-headline text-base font-bold text-white leading-snug">
                        {machine.title}
                      </span>
                      <span className="font-mono text-[11px] uppercase tracking-wider text-gold-light">
                        Original Photo Coming Soon
                      </span>
                    </button>
                  )}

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
                    onClick={() => setSelectedMachine(machine)}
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

      <ImagePreviewModal
        isOpen={Boolean(selectedMachine)}
        onClose={() => setSelectedMachine(null)}
        title={selectedMachine?.title || ''}
        subtitle={selectedMachine?.badge}
        images={getMachineGallery(selectedMachine)}
        description={selectedMachine?.description}
        specifications="Technical Specifications Available on Request"
        whatsappHref={
          selectedMachine
            ? buildWhatsAppUrl(
                `Hello ${COMPANY_INFO.name}, I would like technical specifications and pricing for ${selectedMachine.title}.`
              )
            : undefined
        }
        whatsappLabel="WhatsApp"
        onEnquire={() => {
          if (!selectedMachine) return;
          const title = selectedMachine.title;
          setSelectedMachine(null);
          openMachineryEnquiry(title);
        }}
      />
    </div>
  );
}
