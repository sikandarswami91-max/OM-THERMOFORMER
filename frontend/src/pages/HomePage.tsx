import { useRef } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Car,
  ChevronLeft,
  ChevronRight,
  Cpu,
  Factory,
  ImagePlus,
  Layers,
  MessageCircle,
  Package,
  PackageCheck,
  Phone,
  Play,
  Scissors,
  ShoppingBag,
  Utensils,
  Wrench,
} from 'lucide-react';
import {
  BlurPhraseRotator,
  CharReveal,
  ImageReveal,
  RevealSection,
  SplitWordReveal,
  useGsapParallax,
} from '../components/MotionPrimitives';
import type { RotatingPhrase } from '../components/MotionPrimitives';
import { SafeImage } from '../components/SafeImage';
import { useEnquiryModal } from '../context/EnquiryContext';
import {
  COMPANY_INFO,
  DIE_CATEGORIES,
  FEATURED_HOME_MACHINERY,
  FEATURED_HOME_PACKAGING,
  IMAGES,
} from '../data/siteData';
import type { EnquiryPrefill } from '../types';
import { PageRoute } from '../types';

interface HomePageProps {
  onNavigate: (route: PageRoute, scrollToEnquiry?: boolean, prefill?: EnquiryPrefill) => void;
}

const HERO_ROTATING_PHRASES: RotatingPhrase[] = [
  { text: 'Thermoforming', gradientClass: 'text-grad-electric' },
  { text: 'Blister Packaging', gradientClass: 'text-grad-amber-gold' },
  { text: 'Vacuum Forming', gradientClass: 'text-grad-indigo-blue' },
  { text: 'Custom Trays', gradientClass: 'text-grad-royal-gold' },
  { text: 'Sheet Materials', gradientClass: 'text-grad-amber-gold' },
];

const HERO_STRIP = [
  { num: '01', title: 'Roller Die Machines', sub: 'Cutter & 2 Roller Systems', route: PageRoute.PRODUCTS },
  { num: '02', title: 'Cutting Dies', sub: 'Cutting & Roller Dies', route: PageRoute.DIE_MANUFACTURING },
  { num: '03', title: 'Forming Machinery', sub: 'Vacuum & Blister Systems', route: PageRoute.PRODUCTS },
  { num: '04', title: 'Packaging Trays', sub: 'Blister, PVC, PET & Food', route: PageRoute.PRODUCTS },
];

const PACKAGING_LINKS = [
  'Blister Packaging',
  'Food Packaging',
  'PET & PVC Trays',
  'Industrial Packaging',
  'Custom Packaging Development',
];

const INDUSTRIES = [
  { label: 'Consumer Goods', Icon: PackageCheck },
  { label: 'Food & Beverage', Icon: Utensils },
  { label: 'Automotive Parts', Icon: Car },
  { label: 'Electronics', Icon: Cpu },
  { label: 'FMCG & Retail', Icon: ShoppingBag },
  { label: 'Hardware & Tools', Icon: Wrench },
];

const COMMITMENTS = [
  {
    num: '01',
    title: 'End-to-End Supply',
    desc: 'Machinery, finished packaging, and raw sheet materials coordinated from one source.',
  },
  {
    num: '02',
    title: 'Custom Tooling Focus',
    desc: 'Cutting and sealing dies tailored to your exact cavity and product dimensions.',
  },
  {
    num: '03',
    title: 'Material Consistency',
    desc: 'Reliable PVC, PET, APET, and HIPS sheet rolls for smooth thermoforming cycles.',
  },
  {
    num: '04',
    title: 'Direct Customer Support',
    desc: 'Responsive quotation and technical guidance from enquiry to delivery.',
  },
];

export function HomePage({ onNavigate }: HomePageProps) {
  const { openProductEnquiry, openMachineryEnquiry } = useEnquiryModal();
  const overviewRef = useRef<HTMLElement | null>(null);
  const sliderRef = useRef<HTMLDivElement | null>(null);

  useGsapParallax(overviewRef, '[data-parallax]', 28);

  const scrollSlider = (direction: 'prev' | 'next') => {
    if (!sliderRef.current) return;
    const step = Math.max(sliderRef.current.clientWidth * 0.72, 320);
    sliderRef.current.scrollBy({
      left: direction === 'next' ? step : -step,
      behavior: 'smooth',
    });
  };

  return (
    <div className="bg-background overflow-x-clip">
      {/* 1. Solid Gradient Hero with Video-Inspired Blur-Fade Rotating Headline */}
      <section className="bg-grad-hero border-b border-outline-variant overflow-hidden">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 pt-14 pb-12 lg:pt-20 lg:pb-16 flex flex-col items-center text-center gap-6">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-outline-variant shadow-sm">
            <span className="w-2 h-2 rounded-full bg-gold shrink-0" aria-hidden="true" />
            <CharReveal
              text="OM THERMOFORMER · Industrial Manufacturing"
              immediate
              className="font-mono text-[11px] font-medium text-royal uppercase tracking-[0.12em]"
            />
          </div>

          <h1 className="font-headline text-[28px] leading-[36px] sm:text-[48px] sm:leading-[58px] lg:text-[64px] lg:leading-[74px] font-extrabold tracking-[-0.03em] text-navy max-w-5xl break-words">
            <span className="block sm:inline">Innovative </span>
            <BlurPhraseRotator phrases={HERO_ROTATING_PHRASES} intervalMs={2500} />
            <span className="block mt-1">With OM THERMOFORMER</span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="text-[16px] sm:text-[18px] leading-[28px] text-on-surface-variant max-w-2xl text-pretty"
          >
            Delivering precision thermoforming machinery, custom plastic packaging trays, and
            industrial-grade PVC, PET, APET, and HIPS sheet rolls engineered for commercial
            manufacturing.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.34, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-wrap items-center justify-center gap-3.5 pt-1"
          >
            <button
              type="button"
              onClick={() => onNavigate(PageRoute.PRODUCTS)}
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-sm bg-grad-gold text-navy font-label text-sm font-bold border border-gold-deep btn-shimmer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-royal"
            >
              <span>Explore Products</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate(PageRoute.CONTACT, true)}
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-sm bg-grad-navy-royal text-white font-label text-sm font-semibold btn-shimmer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
            >
              <span>Request Quote</span>
            </button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.46, duration: 0.5 }}
            className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 pt-1 text-[13px] font-semibold text-navy"
          >
            <span className="inline-flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-gold" aria-hidden="true" />
              Thermoforming Machinery
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-electric" aria-hidden="true" />
              Custom Packaging Trays
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-royal" aria-hidden="true" />
              Sheet Raw Materials
            </span>
          </motion.div>

          {/* Clean Full-Opacity Machinery Showcase Frame (Zero Transparent Overlay) */}
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ delay: 0.4, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="w-full mt-4 rounded-sm overflow-hidden border-2 border-gold bg-white shadow-xl"
          >
            <div className="aspect-[16/9] sm:aspect-[21/9] bg-light-blue overflow-hidden">
              <SafeImage
                src={IMAGES.heroPlant}
                alt="Industrial thermoforming machinery line"
                className="w-full h-full object-cover object-center"
                loading="eager"
              />
            </div>
          </motion.div>
        </div>

        {/* Solid Navy 4-Column Capabilities Strip */}
        <div className="bg-grad-navy-royal border-t-2 border-gold">
          <div className="max-w-[1280px] mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-primary-border">
            {HERO_STRIP.map((item) => (
              <button
                key={item.num}
                type="button"
                onClick={() => onNavigate(item.route)}
                className="group px-6 py-5 text-left bg-transparent hover:bg-royal transition-colors flex flex-col gap-1"
              >
                <span className="font-mono text-[11px] font-medium text-gold-light tabular-nums">
                  {item.num}
                </span>
                <span className="font-headline text-[15px] font-bold text-white group-hover:text-gold-light transition-colors flex items-center justify-between gap-2">
                  <span>{item.title}</span>
                  <ArrowRight
                    className="w-3.5 h-3.5 text-gold group-hover:translate-x-1 transition-transform"
                    aria-hidden="true"
                  />
                </span>
                <span className="text-[12px] text-on-primary-container">{item.sub}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Company Overview */}
      <section ref={overviewRef} className="py-16 lg:py-24 bg-white border-b border-outline-variant">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <RevealSection className="lg:col-span-6 flex flex-col gap-5">
            <span className="font-mono text-xs font-medium text-royal uppercase tracking-[0.14em] tabular-nums">
              01 · Company Overview
            </span>
            <h2 className="font-headline text-[30px] leading-[36px] lg:text-[40px] lg:leading-[46px] font-extrabold tracking-[-0.02em] text-navy text-balance">
              <SplitWordReveal
                text="Integrated Machinery, Packaging & Raw Material Supply"
                delayStart={0.04}
                stagger={0.05}
              />
            </h2>
            <p className="text-[15px] leading-[26px] text-on-surface-variant text-pretty">
              OM THERMOFORMER serves industrial, food, automotive, electronics, and retail sectors
              with dependable thermoforming equipment, precision-formed trays and blisters, and
              consistent thermoplastic sheet rolls.
            </p>
            <p className="text-[15px] leading-[26px] text-on-surface-variant text-pretty">
              Our focus is practical engineering, clear communication, and responsive customer
              support from initial material selection through tooling and production delivery.
            </p>
            <div className="pt-2">
              <button
                type="button"
                onClick={() => onNavigate(PageRoute.ABOUT)}
                className="group inline-flex items-center gap-2 font-label text-sm font-bold text-royal hover:text-navy transition-colors"
              >
                <span>Read About Our Capabilities</span>
                <ArrowRight
                  className="w-4 h-4 text-gold-deep group-hover:translate-x-1 transition-transform"
                  aria-hidden="true"
                />
              </button>
            </div>
          </RevealSection>

          <div className="lg:col-span-6 relative">
            <div
              aria-hidden="true"
              className="hidden sm:block absolute -bottom-3.5 -right-3.5 w-full h-full bg-grad-gold rounded-sm"
            />
            <div className="relative" data-parallax="22">
              <ImageReveal className="rounded-sm border border-outline-variant bg-white shadow-lg">
                <SafeImage
                  src={IMAGES.aboutOverview}
                  alt="Thermoforming production floor overview"
                  className="w-full aspect-[16/10] object-cover hover:scale-105 transition-transform duration-700"
                />
                <div className="px-5 py-3 bg-white border-t border-outline-variant flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-royal">
                    Industrial Facility Reference
                  </span>
                  <span className="font-mono text-[11px] text-on-surface-variant">
                    Ballabgarh, Faridabad
                  </span>
                </div>
              </ImageReveal>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Business Categories — Solid Navy-to-Royal Feature Band */}
      <section className="py-16 lg:py-24 bg-grad-navy-royal text-white overflow-hidden">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6">
          <RevealSection className="max-w-2xl mb-12 flex flex-col gap-2.5">
            <span className="font-mono text-xs font-medium text-gold-light uppercase tracking-[0.14em] tabular-nums">
              02 · Business Categories
            </span>
            <h2 className="font-headline text-[30px] leading-[36px] lg:text-[40px] lg:leading-[46px] font-extrabold tracking-[-0.02em] text-white">
              Three Specialized Manufacturing Divisions
            </h2>
            <p className="text-[15px] leading-[24px] text-on-primary-container">
              Coordinated equipment, formed packaging, and sheet raw material supply supporting every
              stage of production.
            </p>
          </RevealSection>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            {[
              {
                num: 'DIV 01',
                Icon: Factory,
                title: 'Thermoforming Machinery',
                desc: 'Roller die cutter & machine, 2 roller cutting machine, vacuum forming, blister forming, and hydraulic cutting machines.',
                cta: 'Explore Machinery',
                route: PageRoute.MACHINERY,
              },
              {
                num: 'DIV 02',
                Icon: Package,
                title: 'Packaging Products',
                desc: 'Blister packaging, PVC trays, PET trays, food packaging trays, industrial dunnage trays, and custom thermoformed parts.',
                cta: 'Explore Packaging',
                route: PageRoute.PRODUCTS,
              },
              {
                num: 'DIV 03',
                Icon: Scissors,
                title: 'Die Manufacturing',
                desc: 'In-house manufacturing of cutting dies and roller cutting dies to support your die-cutting requirements.',
                cta: 'Explore Die Manufacturing',
                route: PageRoute.DIE_MANUFACTURING,
              },
            ].map((div, idx) => (
              <motion.button
                key={div.num}
                type="button"
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ delay: idx * 0.1, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                onClick={() => onNavigate(div.route)}
                className="group relative text-left bg-royal border border-primary-border hover:border-gold hover:-translate-y-1.5 rounded-sm overflow-hidden p-7 flex flex-col justify-between gap-7 transition-all duration-300"
              >
                <div className="absolute top-0 inset-x-0 h-[3px] bg-grad-gold scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300" />
                <div className="flex flex-col gap-3.5">
                  <div className="flex items-center justify-between">
                    <div className="w-12 h-12 rounded-sm bg-grad-gold text-navy flex items-center justify-center">
                      <div.Icon className="w-6 h-6" aria-hidden="true" />
                    </div>
                    <span className="font-mono text-xs text-gold-light tabular-nums">
                      {div.num}
                    </span>
                  </div>
                  <h3 className="font-headline text-xl font-bold text-white group-hover:text-gold-light transition-colors">
                    {div.title}
                  </h3>
                  <p className="text-[14px] leading-[23px] text-on-primary-container">
                    {div.desc}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 font-label text-sm font-bold text-gold-light">
                  <span>{div.cta}</span>
                  <ArrowRight
                    className="w-4 h-4 group-hover:translate-x-1.5 transition-transform"
                    aria-hidden="true"
                  />
                </span>
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Featured Machinery — Smooth Horizontal Scroll Slider */}
      <section className="py-16 lg:py-24 bg-white border-b border-outline-variant">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
            <RevealSection className="flex flex-col gap-1.5">
              <span className="font-mono text-xs font-medium text-royal uppercase tracking-[0.14em] tabular-nums">
                03 · Industrial Equipment
              </span>
              <h2 className="font-headline text-[30px] leading-[36px] lg:text-[38px] lg:leading-[44px] font-extrabold tracking-[-0.02em] text-navy">
                Featured Machinery
              </h2>
              <p className="text-[14px] text-on-surface-variant">
                Scroll horizontally or use controls to explore all {FEATURED_HOME_MACHINERY.length}{' '}
                core machine systems.
              </p>
            </RevealSection>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => scrollSlider('prev')}
                aria-label="Scroll machinery left"
                className="inline-flex items-center justify-center w-10 h-10 rounded-sm border border-outline-variant bg-white text-navy hover:bg-navy hover:text-gold-light hover:border-navy transition-colors"
              >
                <ChevronLeft className="w-5 h-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => scrollSlider('next')}
                aria-label="Scroll machinery right"
                className="inline-flex items-center justify-center w-10 h-10 rounded-sm border border-outline-variant bg-white text-navy hover:bg-navy hover:text-gold-light hover:border-navy transition-colors"
              >
                <ChevronRight className="w-5 h-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate(PageRoute.MACHINERY)}
                className="ml-2 px-4 h-10 rounded-sm bg-grad-blue-electric text-white font-label text-xs font-bold uppercase tracking-wider btn-shimmer whitespace-nowrap"
              >
                View All ({FEATURED_HOME_MACHINERY.length})
              </button>
            </div>
          </div>

          <div
            ref={sliderRef}
            className="showcase-scroll flex gap-6 overflow-x-auto pb-5 snap-x snap-mandatory cursor-grab active:cursor-grabbing"
          >
            {FEATURED_HOME_MACHINERY.map((machine, idx) => (
              <motion.article
                key={machine.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ delay: Math.min(idx * 0.08, 0.32), duration: 0.55 }}
                className="gold-border-card group shrink-0 w-full sm:w-[85vw] lg:w-[380px] snap-start bg-white rounded-sm overflow-hidden flex flex-col justify-between"
              >
                <div>
                  <div className="aspect-[16/10] overflow-hidden bg-light-blue border-b border-outline-variant">
                    <SafeImage
                      src={machine.image}
                      alt={machine.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                  </div>
                  <div className="p-6 flex flex-col gap-2">
                    <span className="font-mono text-[11px] font-medium text-royal uppercase tracking-wider">
                      0{idx + 1} · {machine.badge}
                    </span>
                    <h3 className="font-headline text-lg font-bold text-navy group-hover:text-royal transition-colors">
                      {machine.title}
                    </h3>
                    <p className="text-[14px] leading-[22px] text-on-surface-variant">
                      {machine.description}
                    </p>
                  </div>
                </div>
                <div className="px-6 pb-6 pt-2 flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => onNavigate(PageRoute.MACHINERY)}
                    className="flex-1 inline-flex items-center justify-center px-3 py-2.5 rounded-sm border border-outline-variant bg-white text-navy font-label text-xs font-semibold uppercase tracking-wider hover:border-royal hover:text-royal transition-colors whitespace-nowrap"
                  >
                    Details
                  </button>
                  <button
                    type="button"
                    onClick={() => openMachineryEnquiry(machine.title)}
                    className="flex-1 inline-flex items-center justify-center px-3 py-2.5 rounded-sm bg-grad-navy-royal text-white font-label text-xs font-semibold uppercase tracking-wider btn-shimmer whitespace-nowrap"
                  >
                    Enquiry Now
                  </button>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Featured Packaging Products */}
      <section className="py-16 lg:py-24 bg-grad-blue-white border-b border-outline-variant">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
            <RevealSection className="flex flex-col gap-1.5">
              <span className="font-mono text-xs font-medium text-royal uppercase tracking-[0.14em] tabular-nums">
                04 · Formed Products
              </span>
              <h2 className="font-headline text-[30px] leading-[36px] lg:text-[38px] lg:leading-[44px] font-extrabold tracking-[-0.02em] text-navy">
                Featured Packaging Products
              </h2>
            </RevealSection>
            <button
              type="button"
              onClick={() => onNavigate(PageRoute.PRODUCTS)}
              className="group inline-flex items-center gap-1.5 font-label text-sm font-bold text-royal hover:text-navy transition-colors"
            >
              <span>Browse Full Catalogue</span>
              <ArrowRight
                className="w-4 h-4 text-gold-deep group-hover:translate-x-1 transition-transform"
                aria-hidden="true"
              />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 items-stretch">
            {FEATURED_HOME_PACKAGING.map((item, idx) => (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ delay: idx * 0.08, duration: 0.5 }}
                className="gold-border-card group bg-white rounded-sm overflow-hidden flex flex-col justify-between"
              >
                <div>
                  <div className="aspect-[4/3] overflow-hidden bg-light-blue border-b border-outline-variant">
                    <SafeImage
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                  </div>
                  <div className="p-5 flex flex-col gap-1.5">
                    <h3 className="font-headline text-base font-bold text-navy group-hover:text-royal transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-[13px] leading-[20px] text-on-surface-variant">
                      {item.description}
                    </p>
                  </div>
                </div>
                <div className="px-5 pb-5 pt-1 flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => onNavigate(PageRoute.PRODUCTS)}
                    className="flex-1 text-center py-2 rounded-sm border border-outline-variant text-navy font-label text-xs font-semibold hover:border-royal hover:text-royal transition-colors whitespace-nowrap"
                  >
                    Details
                  </button>
                  <button
                    type="button"
                    onClick={() => openProductEnquiry(item.id)}
                    className="flex-1 text-center py-2 rounded-sm bg-grad-gold text-navy font-label text-xs font-bold border border-gold-deep btn-shimmer whitespace-nowrap"
                  >
                    Enquiry Now
                  </button>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Raw Materials Showcase */}
      <section className="py-16 lg:py-24 bg-white border-b border-outline-variant">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
            <RevealSection className="flex flex-col gap-1.5">
              <span className="font-mono text-xs font-medium text-royal uppercase tracking-[0.14em] tabular-nums">
                05 · In-House Die Manufacturing
              </span>
              <h2 className="font-headline text-[30px] leading-[36px] lg:text-[38px] lg:leading-[44px] font-extrabold tracking-[-0.02em] text-navy">
                Cutting Dies &amp; Roller Cutting Dies
              </h2>
            </RevealSection>
            <button
              type="button"
              onClick={() => onNavigate(PageRoute.DIE_MANUFACTURING)}
              className="group inline-flex items-center gap-1.5 font-label text-sm font-bold text-royal hover:text-navy transition-colors"
            >
              <span>View Die Manufacturing</span>
              <ArrowRight
                className="w-4 h-4 text-gold-deep group-hover:translate-x-1 transition-transform"
                aria-hidden="true"
              />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
            {DIE_CATEGORIES.map((die, idx) => (
              <motion.article
                key={die.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ delay: idx * 0.08, duration: 0.5 }}
                className="gold-border-card group bg-white rounded-sm overflow-hidden flex flex-col justify-between"
              >
                <div>
                  <div className="border-b border-outline-variant overflow-hidden bg-light-blue aspect-[16/10] flex items-center justify-center">
                    {die.image ? (
                      <SafeImage
                        src={die.image}
                        alt={die.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                    ) : (
                      <div className="flex flex-col items-center justify-center gap-2 p-6 text-center text-on-surface-variant">
                        <ImagePlus className="w-10 h-10 text-royal/60" aria-hidden="true" />
                        <span className="font-headline text-sm font-bold text-navy">{die.name}</span>
                        <span className="text-xs text-outline">Genuine product photo coming soon</span>
                      </div>
                    )}
                  </div>
                  <div className="p-5 flex flex-col gap-1.5">
                    <span className="font-mono text-[11px] font-medium text-royal uppercase tracking-wider">
                      {die.badge}
                    </span>
                    <h3 className="font-headline text-lg font-bold text-navy">
                      {die.name}
                    </h3>
                    <p className="text-[13px] leading-[20px] text-on-surface-variant">
                      {die.description}
                    </p>
                  </div>
                </div>
                <div className="px-5 pb-5 flex gap-2">
                  <button
                    type="button"
                    onClick={() => openMachineryEnquiry(die.name)}
                    className="flex-1 inline-flex items-center justify-center py-2.5 rounded-sm bg-grad-gold text-navy font-label text-xs font-bold uppercase tracking-wider border border-gold-deep btn-shimmer"
                  >
                    Enquiry Now
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate(PageRoute.DIE_MANUFACTURING)}
                    className="flex-1 inline-flex items-center justify-center py-2.5 rounded-sm bg-light-blue text-navy font-label text-xs font-bold uppercase tracking-wider hover:bg-navy hover:text-gold-light transition-colors"
                  >
                    View Details
                  </button>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Solutions & Manufacturing Process — Solid Navy Band */}
      <section className="py-16 lg:py-24 bg-grad-navy-royal text-white overflow-hidden">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <RevealSection className="lg:col-span-6 flex flex-col gap-4">
            <span className="font-mono text-xs font-medium text-gold-light uppercase tracking-[0.14em] tabular-nums">
              06 · Application Engineering
            </span>
            <h2 className="font-headline text-[30px] leading-[36px] font-extrabold tracking-[-0.02em] text-white">
              Packaging Solutions
            </h2>
            <p className="text-[15px] leading-[24px] text-on-primary-container">
              Tailored thermoforming formats engineered around product geometry, shelf presentation,
              and transit protection.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              {PACKAGING_LINKS.map((label, idx) => (
                <button
                  key={label}
                  type="button"
                  onClick={() => onNavigate(PageRoute.PACKAGING_SOLUTIONS)}
                  className={`group p-4 rounded-sm bg-royal border border-primary-border hover:border-gold flex items-center justify-between text-left transition-colors ${
                    idx === PACKAGING_LINKS.length - 1 ? 'sm:col-span-2' : ''
                  }`}
                >
                  <span className="font-label text-sm font-semibold text-white group-hover:text-gold-light transition-colors">
                    {label}
                  </span>
                  <ArrowRight
                    className="w-4 h-4 text-gold group-hover:translate-x-1 transition-transform shrink-0"
                    aria-hidden="true"
                  />
                </button>
              ))}
            </div>
          </RevealSection>

          <RevealSection delay={0.12} className="lg:col-span-6 flex flex-col gap-4">
            <span className="font-mono text-xs font-medium text-gold-light uppercase tracking-[0.14em] tabular-nums">
              Workflow
            </span>
            <h2 className="font-headline text-[30px] leading-[36px] font-extrabold tracking-[-0.02em] text-white">
              Manufacturing Process
            </h2>
            <p className="text-[15px] leading-[24px] text-on-primary-container">
              A disciplined production sequence from raw thermoplastic sheet to precision-trimmed
              finished parts.
            </p>
            <div className="flex flex-col gap-3 pt-1">
              {[
                {
                  Icon: Layers,
                  title: '01. Sheet Selection & Heating',
                  desc: 'PVC, PET, APET, or HIPS sheets are evenly heated to optimal forming temperature.',
                },
                {
                  Icon: Factory,
                  title: '02. Vacuum & Pressure Forming',
                  desc: 'Precision molds shape the softened sheet into uniform, rigid cavities.',
                },
                {
                  Icon: Scissors,
                  title: '03. Hydraulic Cutting & Inspection',
                  desc: 'Steel-rule dies trim clean edges, followed by dimensional and visual checks.',
                },
              ].map((step) => (
                <div
                  key={step.title}
                  className="p-5 rounded-sm bg-royal border border-primary-border flex items-start gap-4"
                >
                  <div className="w-10 h-10 rounded-sm bg-grad-gold text-navy flex items-center justify-center shrink-0">
                    <step.Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-headline text-base font-bold text-white">{step.title}</h3>
                    <p className="text-[13px] leading-[20px] text-on-primary-container mt-0.5">
                      {step.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </RevealSection>
        </div>
      </section>

      {/* 8. Industries & Standards */}
      <section className="py-16 lg:py-24 bg-grad-white-blue border-b border-outline-variant">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <RevealSection className="lg:col-span-5 flex flex-col gap-4">
            <span className="font-mono text-xs font-medium text-royal uppercase tracking-[0.14em] tabular-nums">
              07 · Sectors Served
            </span>
            <h2 className="font-headline text-[30px] leading-[36px] font-extrabold tracking-[-0.02em] text-navy">
              Industries We Serve
            </h2>
            <div className="grid grid-cols-2 gap-3 pt-1">
              {INDUSTRIES.map(({ label, Icon }) => (
                <div
                  key={label}
                  className="gold-border-card p-4 rounded-sm bg-white flex items-center gap-3"
                >
                  <div className="w-9 h-9 rounded-sm bg-light-blue text-royal flex items-center justify-center shrink-0">
                    <Icon className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <span className="font-label text-sm font-semibold text-navy">{label}</span>
                </div>
              ))}
            </div>
          </RevealSection>

          <RevealSection delay={0.12} className="lg:col-span-7 flex flex-col gap-4">
            <span className="font-mono text-xs font-medium text-royal uppercase tracking-[0.14em] tabular-nums">
              Our Standards
            </span>
            <h2 className="font-headline text-[30px] leading-[36px] font-extrabold tracking-[-0.02em] text-navy">
              Why Choose OM THERMOFORMER
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
              {COMMITMENTS.map((item) => (
                <div
                  key={item.num}
                  className="gold-border-card p-5 rounded-sm bg-white flex flex-col gap-1.5"
                >
                  <span className="font-mono text-xs font-bold text-gold-deep tabular-nums">
                    {item.num}
                  </span>
                  <h3 className="font-headline text-base font-bold text-navy">{item.title}</h3>
                  <p className="text-[13px] leading-[20px] text-on-surface-variant">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </RevealSection>
        </div>
      </section>

      {/* 9. Infrastructure & Video Showcase (Solid Below-Image Caption Bars) */}
      <section className="py-16 lg:py-24 bg-white border-b border-outline-variant">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6">
          <RevealSection className="mb-10 flex flex-col gap-1.5">
            <span className="font-mono text-xs font-medium text-royal uppercase tracking-[0.14em] tabular-nums">
              08 · Facility &amp; Media
            </span>
            <h2 className="font-headline text-[30px] leading-[36px] lg:text-[38px] lg:leading-[44px] font-extrabold tracking-[-0.02em] text-navy">
              Infrastructure &amp; Demonstrations
            </h2>
          </RevealSection>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-7 items-stretch">
            <RevealSection>
              <article className="gold-border-card group bg-white rounded-sm overflow-hidden flex flex-col justify-between h-full">
                <div>
                  <div className="aspect-[16/9] overflow-hidden bg-light-blue">
                    <SafeImage
                      src={IMAGES.infraMachinery}
                      alt="Machinery area reference"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                  </div>
                  <div className="px-6 py-2.5 bg-grad-navy-royal text-white flex items-center justify-between">
                    <span className="font-mono text-[11px] font-medium uppercase tracking-wider text-gold-light">
                      Reference Facility Visual
                    </span>
                    <span className="font-mono text-[11px] text-white">INFRA</span>
                  </div>
                  <div className="p-6 flex flex-col gap-2">
                    <h3 className="font-headline text-2xl font-bold text-navy">
                      Production &amp; Quality Setup
                    </h3>
                    <p className="text-[15px] leading-[24px] text-on-surface-variant">
                      Explore our machinery bay, production area, quality inspection station, and
                      material handling workflow.
                    </p>
                  </div>
                </div>
                <div className="px-6 pb-6">
                  <button
                    type="button"
                    onClick={() => onNavigate(PageRoute.INFRASTRUCTURE)}
                    className="group/btn inline-flex items-center gap-2 font-label text-sm font-bold text-royal hover:text-navy transition-colors"
                  >
                    <span>View Infrastructure</span>
                    <ArrowRight
                      className="w-4 h-4 text-gold-deep group-hover/btn:translate-x-1 transition-transform"
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </article>
            </RevealSection>

            <RevealSection delay={0.12}>
              <article className="gold-border-card group bg-white rounded-sm overflow-hidden flex flex-col justify-between h-full">
                <div>
                  <div className="relative aspect-[16/9] overflow-hidden bg-light-blue">
                    <SafeImage
                      src={IMAGES.infraProduction}
                      alt="Manufacturing process video showcase"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <button
                        type="button"
                        onClick={() => onNavigate(PageRoute.VIDEO_SHOWCASE)}
                        aria-label="Watch machinery and process videos"
                        className="w-16 h-16 rounded-full bg-grad-gold text-navy border-2 border-navy flex items-center justify-center shadow-lg hover:scale-110 transition-transform focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                      >
                        <Play className="w-7 h-7 fill-current ml-0.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                  <div className="px-6 py-2.5 bg-grad-navy-royal text-white flex items-center justify-between">
                    <span className="font-mono text-[11px] font-medium uppercase tracking-wider text-gold-light">
                      Video Demonstrations
                    </span>
                    <span className="font-mono text-[11px] text-white tabular-nums">8 Clips</span>
                  </div>
                  <div className="p-6 flex flex-col gap-2">
                    <h3 className="font-headline text-2xl font-bold text-navy">
                      Machinery &amp; Process Showcase
                    </h3>
                    <p className="text-[15px] leading-[24px] text-on-surface-variant">
                      Watch vacuum forming cycles, hydraulic die cutting, and finished packaging
                      product demonstrations.
                    </p>
                  </div>
                </div>
                <div className="px-6 pb-6">
                  <button
                    type="button"
                    onClick={() => onNavigate(PageRoute.VIDEO_SHOWCASE)}
                    className="group/btn inline-flex items-center gap-2 font-label text-sm font-bold text-royal hover:text-navy transition-colors"
                  >
                    <span>Open Video Showcase</span>
                    <ArrowRight
                      className="w-4 h-4 text-gold-deep group-hover/btn:translate-x-1 transition-transform"
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </article>
            </RevealSection>
          </div>
        </div>
      </section>

      {/* 10. Direct Business Enquiry CTA Banner */}
      <section className="py-16 lg:py-24 bg-grad-white-blue">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6">
          <RevealSection className="bg-grad-animated-navy text-white rounded-sm overflow-hidden border-2 border-gold shadow-xl">
            <div className="h-1 w-full bg-grad-gold" aria-hidden="true" />
            <div className="p-7 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 flex flex-col gap-4">
                <span className="font-mono text-xs font-medium text-gold-light uppercase tracking-[0.14em] tabular-nums">
                  09 · Direct Business Enquiry
                </span>
                <h2 className="font-headline text-[28px] lg:text-[36px] leading-[34px] lg:leading-[42px] font-extrabold text-white text-balance">
                  Need Thermoforming Machinery, Trays, or Sheet Rolls?
                </h2>
                <p className="text-[15px] leading-[24px] text-on-primary-container max-w-prose">
                  Share your product requirements, machine category, or sheet material quantity to
                  receive a tailored quotation from our team.
                </p>
                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <button
                    type="button"
                    onClick={() => onNavigate(PageRoute.CONTACT, true)}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-sm bg-grad-gold text-navy font-label text-sm font-bold border border-gold-deep btn-shimmer whitespace-nowrap"
                  >
                    <span>Submit Enquiry Form</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                  <a
                    href={COMPANY_INFO.directCallHref}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-sm bg-white text-navy font-label text-sm font-bold border border-gold hover:bg-light-blue hover:-translate-y-0.5 transition-all whitespace-nowrap"
                  >
                    <Phone className="w-4 h-4 text-royal shrink-0" aria-hidden="true" />
                    <span>Call {COMPANY_INFO.directCallDisplay}</span>
                  </a>
                  <a
                    href={COMPANY_INFO.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-sm bg-success text-white font-label text-sm font-semibold hover:bg-success-hover hover:-translate-y-0.5 transition-all whitespace-nowrap"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    <span>WhatsApp Enquiry</span>
                  </a>
                </div>
              </div>

              <div className="lg:col-span-5 bg-royal rounded-sm p-6 flex flex-col gap-2.5 border border-gold">
                <h3 className="font-headline text-lg font-bold text-gold-light pb-2 border-b border-primary-border">
                  Contact Information
                </h3>
                <p className="text-[13px] leading-[20px] text-on-primary-container">
                  <strong className="text-white font-semibold">GSTIN:</strong>{' '}
                  <span className="font-mono text-gold-light">{COMPANY_INFO.gstin}</span>
                </p>
                <p className="text-[13px] leading-[20px] text-on-primary-container tabular-nums">
                  <strong className="text-white font-semibold">Call / WhatsApp:</strong>{' '}
                  <a
                    href={COMPANY_INFO.directCallHref}
                    className="text-gold-light font-semibold hover:underline"
                  >
                    {COMPANY_INFO.directCallDisplay}
                  </a>
                </p>
                <p className="text-[13px] leading-[20px] text-on-primary-container tabular-nums">
                  <strong className="text-white font-semibold">Additional Phone:</strong>{' '}
                  <a
                    href={COMPANY_INFO.secondaryPhoneHref}
                    className="text-gold-light font-semibold hover:underline"
                  >
                    {COMPANY_INFO.secondaryPhoneDisplay}
                  </a>
                </p>
                <p className="text-[13px] leading-[20px] text-on-primary-container break-all">
                  <strong className="text-white font-semibold">Email:</strong>{' '}
                  <a href={COMPANY_INFO.emailHref} className="text-gold-light hover:underline">
                    {COMPANY_INFO.email}
                  </a>
                </p>
                <p className="text-[13px] leading-[20px] text-on-primary-container">
                  <strong className="text-white font-semibold">Hours:</strong>{' '}
                  {COMPANY_INFO.businessHours}
                </p>
                <p className="text-[13px] leading-[20px] text-on-primary-container">
                  <strong className="text-white font-semibold">Address:</strong>{' '}
                  {COMPANY_INFO.address}
                </p>
              </div>
            </div>
          </RevealSection>
        </div>
      </section>
    </div>
  );
}
