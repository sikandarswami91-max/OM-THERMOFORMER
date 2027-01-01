import { motion } from 'framer-motion';
import { Factory, Layers, Package, PenTool } from 'lucide-react';
import { ImageReveal, RevealSection } from '../components/MotionPrimitives';
import { PageBanner } from '../components/PageBanner';
import { SafeImage } from '../components/SafeImage';
import { IMAGES, RESPONSIVE_IMAGE_VARIANTS } from '../data/siteData';

const CAPABILITIES = [
  {
    num: '01',
    Icon: Factory,
    title: 'Machinery Supply',
    description:
      'Roller die cutter & machine, 2 roller cutting machine, vacuum forming, blister forming, hydraulic cutting machines, and cutting dies.',
  },
  {
    num: '02',
    Icon: Package,
    title: 'Packaging Forming',
    description:
      'Blister packs, PVC and PET trays, food-grade containers, retail clamshells, and industrial dunnage trays.',
  },
  {
    num: '03',
    Icon: Layers,
    title: 'Sheet & Roll Supply',
    description:
      'PVC, PET, APET, and HIPS sheets and rolls selected for uniform thermoforming performance.',
  },
  {
    num: '04',
    Icon: PenTool,
    title: 'Custom Tooling',
    description:
      'Custom die and mold coordination to match specific part geometries and cavity layouts.',
  },
];

interface AboutPageProps {
  onBack?: () => void;
  backLabel?: string;
}

export function AboutPage({ onBack, backLabel }: AboutPageProps) {
  return (
    <div className="bg-surface">
      <PageBanner
        variant="about"
        onBack={onBack}
        backLabel={backLabel}
        kicker="About OM THERMOFORMER"
        title="Industrial Thermoforming & Packaging Partner"
        description="Focused on dependable thermoforming machinery, formed packaging products, and thermoplastic raw material supply for commercial manufacturing."
      />

      {/* 01. Business Overview */}
      <section className="py-16 lg:py-24 bg-grad-white-blue border-b border-outline-variant">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <RevealSection className="lg:col-span-6 flex flex-col gap-4">
            <span className="font-mono text-xs font-medium text-royal uppercase tracking-[0.14em] tabular-nums">
              01 · Business Overview
            </span>
            <h2 className="font-headline text-[30px] leading-[36px] lg:text-[36px] lg:leading-[42px] font-extrabold tracking-[-0.02em] text-navy">
              Focused on Practical Industrial Manufacturing
            </h2>
            <p className="text-[15px] leading-[26px] text-on-surface-variant">
              OM THERMOFORMER operates across three interconnected pillars: thermoforming and
              cutting machinery, custom-formed plastic packaging products, and industrial sheet and
              roll raw materials.
            </p>
            <p className="text-[15px] leading-[26px] text-on-surface-variant">
              Based in Ballabgarh, Faridabad, Haryana, we support manufacturers, packaging
              converters, and industrial buyers with clear technical communication, consistent
              material sourcing, and responsive order coordination.
            </p>
          </RevealSection>
          <div className="lg:col-span-6 relative">
            <div
              aria-hidden="true"
              className="hidden sm:block absolute -bottom-3 -right-3 w-full h-full bg-gold-light border border-gold rounded-sm"
            />
            <ImageReveal className="relative rounded-sm border border-outline-variant bg-white shadow-lg">
              <SafeImage
                src={IMAGES.aboutOverview}
                webpSrcSet={RESPONSIVE_IMAGE_VARIANTS.aboutOverview.webpSrcSet}
                sizes={RESPONSIVE_IMAGE_VARIANTS.aboutOverview.sizes}
                width={RESPONSIVE_IMAGE_VARIANTS.aboutOverview.width}
                height={RESPONSIVE_IMAGE_VARIANTS.aboutOverview.height}
                alt="Thermoforming manufacturing facility"
                className="w-full aspect-[16/10] object-cover hover:scale-105 transition-transform duration-700"
                loading="lazy"
              />
              <div className="px-4 py-2.5 border-t border-outline-variant flex items-center justify-between bg-white">
                <span className="font-mono text-[11px] uppercase tracking-wider text-royal">
                  Industrial Reference Visual
                </span>
                <span className="font-mono text-[11px] text-on-surface-variant">Faridabad, HR</span>
              </div>
            </ImageReveal>
          </div>
        </div>
      </section>

      {/* 02. Company Capabilities */}
      <section className="relative py-16 lg:py-24 bg-grad-navy-royal text-white overflow-hidden">
        <div className="relative max-w-[1280px] mx-auto px-4 sm:px-6">
          <RevealSection className="max-w-2xl mb-10 flex flex-col gap-1.5">
            <span className="font-mono text-xs font-medium text-gold-light uppercase tracking-[0.14em] tabular-nums">
              02 · Core Strengths
            </span>
            <h2 className="font-headline text-[30px] leading-[36px] lg:text-[36px] lg:leading-[42px] font-extrabold tracking-[-0.02em] text-white">
              Company Capabilities
            </h2>
          </RevealSection>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 items-stretch">
            {CAPABILITIES.map(({ num, Icon, title, description }, idx) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ delay: idx * 0.08, duration: 0.5 }}
                className="bg-royal border border-primary-border hover:border-gold hover:-translate-y-1 transition-all rounded-sm p-6 flex flex-col gap-3"
              >
                <div className="flex items-center justify-between">
                  <div className="w-10 h-10 rounded-sm bg-grad-gold text-navy flex items-center justify-center">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <span className="font-mono text-xs text-gold-light tabular-nums">{num}</span>
                </div>
                <h3 className="font-headline text-lg font-bold text-white">{title}</h3>
                <p className="text-[14px] leading-[21px] text-on-primary-container">{description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 03. Portfolio Scope & Business Approach */}
      <section className="py-16 lg:py-24 bg-grad-blue-white">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <RevealSection className="lg:col-span-6 flex flex-col gap-4">
            <span className="font-mono text-xs font-medium text-royal uppercase tracking-[0.14em] tabular-nums">
              03 · Portfolio Scope
            </span>
            <h2 className="font-headline text-[30px] leading-[36px] font-extrabold tracking-[-0.02em] text-navy">
              Machinery &amp; Product Categories
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
              <div className="gold-border-card p-5 rounded-sm bg-white">
                <h3 className="font-headline text-base font-bold text-navy pb-2 mb-3 border-b border-outline-variant">
                  Packaging Products
                </h3>
                <ul className="flex flex-col gap-2 text-[14px] leading-[20px] text-on-surface-variant">
                  <li>Blister Packaging</li>
                  <li>PVC Trays &amp; PET Trays</li>
                  <li>Food Packaging Trays</li>
                  <li>Industrial Packaging Trays</li>
                  <li>Custom Thermoformed Products</li>
                </ul>
              </div>
              <div className="gold-border-card p-5 rounded-sm bg-white">
                <h3 className="font-headline text-base font-bold text-navy pb-2 mb-3 border-b border-outline-variant">
                  Thermoforming Machinery
                </h3>
                <ul className="flex flex-col gap-2 text-[14px] leading-[20px] text-on-surface-variant">
                  <li>ROLLER DIE CUTTER &amp; MACHINE</li>
                  <li>2 ROLLER CUTTING MACHINE</li>
                  <li>CUTTING DIES</li>
                  <li>ROLLER CUTTING DIES</li>
                  <li>Vacuum &amp; Blister Forming Machines</li>
                </ul>
              </div>
            </div>
          </RevealSection>

          <RevealSection delay={0.1} className="lg:col-span-6 flex flex-col gap-4">
            <span className="font-mono text-xs font-medium text-royal uppercase tracking-[0.14em] tabular-nums">
              How We Work
            </span>
            <h2 className="font-headline text-[30px] leading-[36px] font-extrabold tracking-[-0.02em] text-navy">
              Our Business Approach
            </h2>
            <div className="flex flex-col gap-3 mt-1">
              {[
                {
                  title: 'Requirement-First Consultation',
                  desc: 'We align machine selection, sheet material grade, and tray geometry directly with your production application.',
                },
                {
                  title: 'Transparent Communication',
                  desc: 'Direct access to our team via phone, WhatsApp, and email for clear quotations and order updates.',
                },
                {
                  title: 'Consistent Quality Focus',
                  desc: 'Structured visual and dimensional checks across formed trays and sheet rolls before dispatch.',
                },
              ].map((item) => (
                <div key={item.title} className="gold-border-card p-5 rounded-sm bg-white">
                  <h3 className="font-headline text-base font-bold text-navy mb-1">
                    {item.title}
                  </h3>
                  <p className="text-[13px] leading-[20px] text-on-surface-variant">{item.desc}</p>
                </div>
              ))}
            </div>
          </RevealSection>
        </div>
      </section>
    </div>
  );
}
