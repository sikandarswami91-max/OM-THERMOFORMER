import { motion } from 'framer-motion';
import { ImagePlus, MessageCircle, Phone, Scissors } from 'lucide-react';
import { PageBanner } from '../components/PageBanner';
import { RevealSection } from '../components/MotionPrimitives';
import { SafeImage } from '../components/SafeImage';
import { useEnquiryModal } from '../context/EnquiryContext';
import { COMPANY_INFO, DIE_CATEGORIES, IMAGES } from '../data/siteData';
import { buildWhatsAppUrl } from '../lib/api';

interface DieManufacturingPageProps {
  onBack?: () => void;
  backLabel?: string;
}

const DIE_GALLERY = [
  {
    id: 'die-gal-1',
    title: 'CUTTING DIES',
    image: IMAGES.machCuttingDies,
  },
  {
    id: 'die-gal-2',
    title: 'ROLLER CUTTING DIES',
    image: '',
  },
];

export function DieManufacturingPage({ onBack, backLabel }: DieManufacturingPageProps) {
  const { openMachineryEnquiry } = useEnquiryModal();

  return (
    <div className="bg-surface overflow-x-clip">
      <PageBanner
        variant="machinery"
        onBack={onBack}
        backLabel={backLabel}
        kicker="In-House Manufacturing"
        title="Die Manufacturing"
        description="Om Thermoformer manufactures cutting dies and roller cutting dies alongside roller die cutting machines and thermoforming machinery."
      />

      {/* Introduction */}
      <section className="py-14 lg:py-20 bg-white border-b border-outline-variant">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <RevealSection className="lg:col-span-7 flex flex-col gap-4">
            <span className="font-mono text-xs font-medium text-royal uppercase tracking-[0.14em]">
              01 · Die Manufacturing Overview
            </span>
            <h2 className="font-headline text-[28px] leading-[34px] lg:text-[36px] lg:leading-[42px] font-extrabold text-navy">
              Cutting Dies &amp; Machines From One Manufacturer
            </h2>
            <p className="text-[15px] leading-[26px] text-on-surface-variant">
              Along with manufacturing machines such as Roller Die Cutter &amp; Machine and 2 Roller
              Cutting Machine, {COMPANY_INFO.name} manufactures cutting dies and roller cutting dies
              to support your die-cutting requirements.
            </p>
            <p className="text-[14px] leading-[24px] text-on-surface-variant">
              Please contact our team directly to discuss your specific die requirements and request
              details.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => openMachineryEnquiry('CUTTING DIES')}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-sm bg-grad-gold text-navy font-label text-xs font-bold uppercase tracking-wider border border-gold-deep btn-shimmer"
              >
                <Scissors className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Enquiry Now</span>
              </button>
              <a
                href={COMPANY_INFO.directCallHref}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-sm bg-grad-navy-royal text-gold-light border border-royal font-label text-xs font-bold uppercase tracking-wider hover:brightness-110 transition-all"
              >
                <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Call {COMPANY_INFO.directCallDisplay}</span>
              </a>
              <a
                href={buildWhatsAppUrl(
                  `Hello ${COMPANY_INFO.name}, I would like to enquire about Cutting Dies / Roller Cutting Dies.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-sm bg-success text-white font-label text-xs font-bold uppercase tracking-wider hover:bg-success-hover transition-all"
              >
                <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>WhatsApp</span>
              </a>
            </div>
          </RevealSection>

          <RevealSection delay={0.1} className="lg:col-span-5">
            <div className="rounded-sm overflow-hidden border-2 border-gold bg-light-blue shadow-lg">
              <SafeImage
                src={IMAGES.machCuttingDies}
                alt="Cutting dies manufactured by Om Thermoformer"
                className="w-full aspect-[4/3] object-cover"
              />
            </div>
          </RevealSection>
        </div>
      </section>

      {/* Available Die Categories */}
      <section className="py-14 lg:py-20 bg-grad-blue-white border-b border-outline-variant">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 flex flex-col gap-8">
          <div className="flex flex-col gap-1.5">
            <span className="font-mono text-xs font-medium text-royal uppercase tracking-[0.14em]">
              02 · Available Die Categories
            </span>
            <h2 className="font-headline text-[28px] leading-[34px] lg:text-[34px] lg:leading-[40px] font-extrabold text-navy">
              Cutting Dies Range
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {DIE_CATEGORIES.map((die, idx) => (
              <motion.article
                key={die.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.08 }}
                transition={{ delay: idx * 0.08, duration: 0.45 }}
                className="gold-border-card rounded-sm overflow-hidden bg-white flex flex-col justify-between"
              >
                <div>
                  <div className="aspect-[16/10] bg-light-blue border-b border-outline-variant overflow-hidden flex items-center justify-center">
                    {die.image ? (
                      <SafeImage
                        src={die.image}
                        alt={die.name}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="flex flex-col items-center justify-center gap-2 p-6 text-center text-on-surface-variant">
                        <ImagePlus className="w-10 h-10 text-royal/60" aria-hidden="true" />
                        <span className="font-headline text-sm font-bold text-navy">{die.name}</span>
                        <span className="text-xs text-outline">Genuine product photo coming soon</span>
                      </div>
                    )}
                  </div>
                  <div className="p-6 flex flex-col gap-2">
                    <span className="font-mono text-[11px] font-medium text-royal uppercase tracking-wider">
                      {die.badge}
                    </span>
                    <h3 className="font-headline text-xl font-bold text-navy">{die.name}</h3>
                    <p className="text-[14px] leading-[22px] text-on-surface-variant">
                      {die.description}
                    </p>
                  </div>
                </div>
                <div className="px-6 pb-6 pt-3 border-t border-outline-variant bg-mist flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => openMachineryEnquiry(die.name)}
                    className="flex-1 py-2.5 px-4 rounded-sm bg-grad-gold text-navy font-label text-xs font-bold uppercase tracking-wider border border-gold-deep btn-shimmer whitespace-nowrap"
                  >
                    Enquiry Now
                  </button>
                  <a
                    href={buildWhatsAppUrl(
                      `Hello ${COMPANY_INFO.name}, I would like to enquire about ${die.name}.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 px-4 rounded-sm bg-success text-white font-label text-xs font-bold uppercase tracking-wider hover:bg-success-hover transition-colors whitespace-nowrap"
                  >
                    <MessageCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>WhatsApp</span>
                  </a>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Die Image Gallery */}
      <section className="py-14 lg:py-20 bg-white">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 flex flex-col gap-6">
          <div className="flex flex-col gap-1.5">
            <span className="font-mono text-xs font-medium text-royal uppercase tracking-[0.14em]">
              03 · Image Gallery
            </span>
            <h2 className="font-headline text-[26px] leading-[32px] lg:text-[32px] lg:leading-[38px] font-extrabold text-navy">
              Die Manufacturing Gallery
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {DIE_GALLERY.map((item) => (
              <div
                key={item.id}
                className="rounded-sm overflow-hidden border border-outline-variant bg-mist"
              >
                <div className="aspect-[16/10] bg-light-blue flex items-center justify-center overflow-hidden">
                  {item.image ? (
                    <SafeImage
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="flex flex-col items-center justify-center gap-2 p-6 text-center text-on-surface-variant">
                      <ImagePlus className="w-9 h-9 text-royal/60" aria-hidden="true" />
                      <span className="text-xs font-semibold text-navy">{item.title}</span>
                      <span className="text-[11px] text-outline">Image slot ready for actual photo</span>
                    </div>
                  )}
                </div>
                <div className="px-4 py-3 bg-white border-t border-outline-variant">
                  <p className="font-headline text-sm font-bold text-navy">{item.title}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
