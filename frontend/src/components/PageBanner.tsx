import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import { SplitWordReveal } from './MotionPrimitives';

export type PageBannerVariant =
  | 'about'
  | 'products'
  | 'machinery'
  | 'materials'
  | 'solutions'
  | 'infrastructure'
  | 'gallery'
  | 'videos'
  | 'contact';

interface PageBannerProps {
  kicker: string;
  title: string;
  description: string;
  variant?: PageBannerVariant;
  onBack?: () => void;
  backLabel?: string;
}

interface BannerTheme {
  sectionClass: string;
  kickerClass: string;
  titleClass: string;
  descClass: string;
  backBtnClass: string;
  bottomRuleClass: string;
  containerClass: string;
  centered?: boolean;
  blueprintGrid?: boolean;
  leftGoldBar?: boolean;
  galleryRules?: boolean;
}

const BANNER_THEMES: Record<PageBannerVariant, BannerTheme> = {
  about: {
    sectionClass: 'bg-grad-animated-navy text-white',
    kickerClass: 'text-gold-light',
    titleClass: 'text-white',
    descClass: 'text-on-primary-container',
    backBtnClass:
      'border-primary-border bg-royal text-white hover:bg-gold hover:text-navy hover:border-gold',
    bottomRuleClass: 'h-[3px] w-full bg-grad-gold',
    containerClass: 'border-l-4 border-gold pl-5 sm:pl-6',
    leftGoldBar: true,
  },
  products: {
    sectionClass: 'bg-gradient-to-r from-[#d6ebff] via-[#eef6ff] to-[#d9eeff] text-navy',
    kickerClass: 'text-royal',
    titleClass: 'text-navy',
    descClass: 'text-on-surface-variant',
    backBtnClass:
      'border-royal bg-white text-royal hover:bg-grad-navy-royal hover:text-white',
    bottomRuleClass: 'h-[3px] w-full bg-gradient-to-r from-royal via-electric to-gold',
    containerClass: '',
  },
  machinery: {
    sectionClass: 'bg-gradient-to-br from-[#091c2e] via-[#102d4a] to-[#1a436e] text-white',
    kickerClass: 'text-[#7fd4ff]',
    titleClass: 'text-white',
    descClass: 'text-[#cfe1f2]',
    backBtnClass:
      'border-[#366b9c] bg-[#123456] text-[#f5e6b3] hover:bg-gold hover:text-navy hover:border-gold',
    bottomRuleClass: 'h-[4px] w-full bg-gradient-to-r from-[#2878c8] via-gold to-[#2878c8]',
    containerClass: '',
    blueprintGrid: true,
  },
  materials: {
    sectionClass: 'bg-gradient-to-r from-[#fcedc0] via-[#fff8e1] to-[#f4efe1] text-navy',
    kickerClass: 'text-[#8c6400]',
    titleClass: 'text-navy',
    descClass: 'text-[#4f5d6b]',
    backBtnClass:
      'border-gold-deep bg-white text-navy hover:bg-navy hover:text-gold-light hover:border-navy',
    bottomRuleClass: 'h-[3px] w-full bg-gradient-to-r from-[#9a6b00] via-gold to-[#b59224]',
    containerClass: '',
  },
  solutions: {
    sectionClass: 'bg-gradient-to-br from-[#0a3647] via-[#11506b] to-[#1a6e8c] text-white',
    kickerClass: 'text-[#f5e6b3]',
    titleClass: 'text-white',
    descClass: 'text-[#d2ebf2]',
    backBtnClass:
      'border-[#3f8ba6] bg-[#0e4459] text-white hover:bg-gold hover:text-navy hover:border-gold',
    bottomRuleClass: 'h-[3px] w-full bg-gradient-to-r from-gold via-[#7fe0f5] to-gold',
    containerClass: '',
  },
  infrastructure: {
    sectionClass: 'bg-gradient-to-r from-[#1d2d3f] via-[#273d56] to-[#314f70] text-white',
    kickerClass: 'text-gold-light',
    titleClass: 'text-white',
    descClass: 'text-[#d1deeb]',
    backBtnClass:
      'border-[#5a7591] bg-[#24384e] text-white hover:bg-gold hover:text-navy hover:border-gold',
    bottomRuleClass: 'h-[3px] w-full bg-gradient-to-r from-outline via-gold to-outline',
    containerClass: 'border-t border-b border-[#486581] py-4',
  },
  gallery: {
    sectionClass: 'bg-white text-navy border-b border-outline-variant',
    kickerClass: 'text-gold-deep',
    titleClass: 'text-navy',
    descClass: 'text-on-surface-variant mx-auto',
    backBtnClass:
      'border-outline-variant bg-mist text-navy hover:border-gold hover:bg-accent-soft',
    bottomRuleClass: 'h-[2px] w-full bg-grad-gold',
    containerClass: 'items-center text-center',
    centered: true,
    galleryRules: true,
  },
  videos: {
    sectionClass: 'bg-gradient-to-br from-[#131d45] via-[#1c2e6b] to-[#1e40af] text-white',
    kickerClass: 'text-[#f5e6b3]',
    titleClass: 'text-white',
    descClass: 'text-[#d5e0fa]',
    backBtnClass:
      'border-[#4a62a8] bg-[#192861] text-gold-light hover:bg-gold hover:text-navy hover:border-gold',
    bottomRuleClass: 'h-[4px] w-full bg-gradient-to-r from-gold via-[#f5e6b3] to-electric',
    containerClass: '',
  },
  contact: {
    sectionClass: 'bg-gradient-to-r from-[#d8ebff] via-[#f2f7ff] to-[#fdf0c8] text-navy',
    kickerClass: 'text-royal',
    titleClass: 'text-navy',
    descClass: 'text-on-surface-variant',
    backBtnClass:
      'border-royal bg-white text-navy hover:bg-grad-navy-royal hover:text-white',
    bottomRuleClass: 'h-[3px] w-full bg-gradient-to-r from-royal via-gold to-royal',
    containerClass: '',
  },
};

export function PageBanner({
  kicker,
  title,
  description,
  variant = 'about',
  onBack,
  backLabel = 'Back',
}: PageBannerProps) {
  const theme = BANNER_THEMES[variant];

  return (
    <section className={`relative overflow-hidden ${theme.sectionClass}`}>
      {theme.blueprintGrid && (
        <svg
          aria-hidden="true"
          className="absolute inset-0 w-full h-full pointer-events-none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <pattern id="machinery-blueprint" width="28" height="28" patternUnits="userSpaceOnUse">
              <path
                d="M 28 0 L 0 0 0 28"
                fill="none"
                stroke="#1d4770"
                strokeWidth="0.7"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#machinery-blueprint)" />
        </svg>
      )}

      <div className="relative max-w-[1280px] mx-auto px-4 sm:px-6 py-7 lg:py-9 flex flex-col gap-3">
        {onBack && (
          <div className={theme.centered ? 'flex justify-center sm:justify-start' : 'flex'}>
            <button
              type="button"
              onClick={onBack}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-sm border font-label text-xs font-semibold tracking-wide transition-all duration-250 hover:-translate-x-0.5 hover:shadow-md ${theme.backBtnClass}`}
            >
              <ArrowLeft className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{backLabel}</span>
            </button>
          </div>
        )}

        <div className={`flex flex-col gap-1.5 ${theme.containerClass}`}>
          {theme.galleryRules ? (
            <div className="flex items-center justify-center gap-3 w-full max-w-md mx-auto">
              <span className="h-[1px] flex-1 bg-gold" aria-hidden="true" />
              <span
                className={`font-mono text-[11px] font-semibold uppercase tracking-[0.18em] ${theme.kickerClass}`}
              >
                {kicker}
              </span>
              <span className="h-[1px] flex-1 bg-gold" aria-hidden="true" />
            </div>
          ) : (
            <motion.span
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              className={`font-mono text-[11px] font-semibold uppercase tracking-[0.16em] ${theme.kickerClass}`}
            >
              {kicker}
            </motion.span>
          )}

          <h1
            className={`font-headline text-[24px] leading-[30px] lg:text-[34px] lg:leading-[40px] font-extrabold tracking-[-0.025em] text-balance ${
              theme.centered ? 'max-w-2xl mx-auto' : 'max-w-3xl'
            } ${theme.titleClass}`}
          >
            <SplitWordReveal text={title} immediate delayStart={0.06} stagger={0.05} />
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.22, duration: 0.45 }}
            className={`text-[14px] lg:text-[15px] leading-[22px] max-w-2xl text-pretty ${theme.descClass}`}
          >
            {description}
          </motion.p>
        </div>
      </div>

      <div className={theme.bottomRuleClass} aria-hidden="true" />
    </section>
  );
}
