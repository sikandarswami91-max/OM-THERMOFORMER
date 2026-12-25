import { useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 h-[3px] origin-left z-50 pointer-events-none"
      style={{
        scaleX,
        background: 'linear-gradient(90deg, #174a7e 0%, #2878c8 50%, #d4af37 82%, #f5e6b3 100%)',
      }}
    />
  );
}

export function PreloaderOverlay() {
  const shouldReduceMotion = useReducedMotion();
  const [visible, setVisible] = useState(!shouldReduceMotion);

  useEffect(() => {
    if (shouldReduceMotion) {
      setVisible(false);
      return;
    }
    const timer = window.setTimeout(() => setVisible(false), 1850);
    return () => window.clearTimeout(timer);
  }, [shouldReduceMotion]);

  const rayAngles = Array.from({ length: 16 }, (_, i) => i * 22.5);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="site-preloader"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            scale: 1.04,
            transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
          }}
          className="fixed inset-0 z-[100] bg-grad-navy-royal flex flex-col items-center justify-center gap-6 px-6 pointer-events-none select-none overflow-hidden"
          aria-hidden="true"
        >
          {/* Decorative corner frame lines */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex flex-col items-center justify-center gap-5"
          >
            {/* Rotating golden sunburst lotus halo + OM emblem */}
            <div className="relative w-44 h-44 sm:w-52 sm:h-52 flex items-center justify-center">
              {/* Outer drawn circular ring */}
              <motion.svg
                viewBox="0 0 220 220"
                className="absolute inset-0 w-full h-full"
                initial={{ rotate: -35, scale: 0.8 }}
                animate={{ rotate: 0, scale: 1 }}
                transition={{ duration: 1.15, ease: [0.22, 1, 0.36, 1] }}
              >
                <motion.circle
                  cx="110"
                  cy="110"
                  r="102"
                  fill="none"
                  stroke="#D4AF37"
                  strokeWidth="2"
                  strokeLinecap="round"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 1 }}
                  transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
                />
                {rayAngles.map((angle, idx) => (
                  <motion.line
                    key={angle}
                    x1="110"
                    y1="14"
                    x2="110"
                    y2="24"
                    stroke="#F5D800"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    transform={`rotate(${angle} 110 110)`}
                    initial={{ opacity: 0, scale: 0.4 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{
                      delay: 0.18 + idx * 0.028,
                      duration: 0.3,
                      ease: 'easeOut',
                    }}
                  />
                ))}
              </motion.svg>

              {/* Inner crisp golden circle holding the real OM logo emblem */}
              <motion.div
                initial={{ scale: 0.45, rotate: -14, opacity: 0 }}
                animate={{ scale: 1, rotate: 0, opacity: 1 }}
                transition={{
                  delay: 0.12,
                  duration: 0.72,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="relative w-32 h-32 sm:w-36 sm:h-36 rounded-full bg-[#F5D800] border-[4px] border-[#D4AF37] overflow-hidden shadow-2xl flex items-center justify-center"
              >
                <motion.img
                  src="/assets/om-logo.png"
                  alt=""
                  initial={{ scale: 1.18, opacity: 0 }}
                  animate={{ scale: 1.06, opacity: 1 }}
                  transition={{
                    delay: 0.25,
                    duration: 0.65,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="w-full h-full object-cover"
                />
              </motion.div>
            </div>

            {/* Brand Title Reveal */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.48, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col items-center gap-2 text-center"
            >
              <span className="font-headline text-xl sm:text-2xl font-extrabold tracking-[0.22em] text-grad-gold uppercase">
                OM THERMOFORMER
              </span>
              <span className="font-label text-[11px] sm:text-xs font-semibold tracking-[0.28em] text-[#F5E6B3] uppercase">
                Machinery &amp; Packaging
              </span>
              <div className="mt-2 w-48 sm:w-56 h-[3px] bg-primary-border overflow-hidden rounded-full">
                <motion.div
                  initial={{ x: '-100%' }}
                  animate={{ x: '0%' }}
                  transition={{ delay: 0.25, duration: 1.35, ease: [0.22, 1, 0.36, 1] }}
                  className="h-full bg-grad-gold"
                />
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export interface RotatingPhrase {
  text: string;
  gradientClass: string;
}

interface BlurPhraseRotatorProps {
  phrases: RotatingPhrase[];
  intervalMs?: number;
  className?: string;
}

/**
 * Video-inspired cycling blur-fade phrase rotator.
 * Smoothly blurs and slides each highlighted phrase out/in on a timed loop.
 */
export function BlurPhraseRotator({
  phrases,
  intervalMs = 2500,
  className = '',
}: BlurPhraseRotatorProps) {
  const shouldReduceMotion = useReducedMotion();
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (shouldReduceMotion || phrases.length < 2) return;
    const timer = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % phrases.length);
    }, intervalMs);
    return () => window.clearInterval(timer);
  }, [phrases.length, intervalMs, shouldReduceMotion]);

  const current = phrases[index] ?? phrases[0];

  if (shouldReduceMotion) {
    return (
      <span className={`inline-block ${current.gradientClass} ${className}`}>
        {current.text}
      </span>
    );
  }

  return (
    <span className={`inline-grid align-baseline ${className}`}>
      <AnimatePresence mode="wait">
        <motion.span
          key={current.text}
          initial={{ opacity: 0, filter: 'blur(12px)', y: 12 }}
          animate={{ opacity: 1, filter: 'blur(0px)', y: 0 }}
          exit={{ opacity: 0, filter: 'blur(12px)', y: -12 }}
          transition={{ duration: 0.52, ease: [0.22, 1, 0.36, 1] }}
          className={`col-start-1 row-start-1 inline-block will-change-transform pb-[0.06em] ${current.gradientClass}`}
        >
          {current.text}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

interface SplitWordRevealProps {
  text: string;
  highlightWords?: string[];
  className?: string;
  delayStart?: number;
  stagger?: number;
  immediate?: boolean;
}

export function SplitWordReveal({
  text,
  highlightWords = [],
  className = '',
  delayStart = 0.08,
  stagger = 0.08,
  immediate = false,
}: SplitWordRevealProps) {
  const shouldReduceMotion = useReducedMotion();
  const words = text.split(' ');
  const highlightSet = new Set(highlightWords.map((w) => w.toLowerCase()));

  if (shouldReduceMotion) {
    return (
      <span className={className}>
        {words.map((word, i) => {
          const isGold = highlightSet.has(word.toLowerCase().replace(/[^a-z0-9&]/g, ''));
          return (
            <span
              key={`${word}-${i}`}
              className={`inline-block mr-[0.25em] ${isGold ? 'text-grad-gold' : ''}`}
            >
              {word}
            </span>
          );
        })}
      </span>
    );
  }

  return (
    <span className={className}>
      {words.map((word, i) => {
        const isGold = highlightSet.has(word.toLowerCase().replace(/[^a-z0-9&]/g, ''));
        return (
          <span
            key={`${word}-${i}`}
            className="inline-block overflow-hidden align-bottom mr-[0.25em] pb-[0.06em]"
          >
            <motion.span
              className={`inline-block ${isGold ? 'text-grad-gold' : ''}`}
              initial={{ y: '108%', opacity: 0 }}
              {...(immediate
                ? { animate: { y: 0, opacity: 1 } }
                : {
                    whileInView: { y: 0, opacity: 1 },
                    viewport: { once: true, amount: 0.3 },
                  })}
              transition={{
                duration: 0.65,
                delay: delayStart + i * stagger,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              {word}
            </motion.span>
          </span>
        );
      })}
    </span>
  );
}

interface CharRevealProps {
  text: string;
  className?: string;
  immediate?: boolean;
}

export function CharReveal({ text, className = '', immediate = false }: CharRevealProps) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <span className={className}>{text}</span>;
  }

  return (
    <span className={`inline-flex flex-wrap ${className}`} aria-label={text}>
      {text.split('').map((char, idx) => (
        <motion.span
          key={`${char}-${idx}`}
          aria-hidden="true"
          initial={{ opacity: 0, y: 8 }}
          {...(immediate
            ? { animate: { opacity: 1, y: 0 } }
            : {
                whileInView: { opacity: 1, y: 0 },
                viewport: { once: true, amount: 0.5 },
              })}
          transition={{
            duration: 0.3,
            delay: Math.min(idx * 0.018, 0.45),
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          {char === ' ' ? '\u00A0' : char}
        </motion.span>
      ))}
    </span>
  );
}

interface RevealSectionProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}

export function RevealSection({
  children,
  className = '',
  delay = 0,
  y = 28,
}: RevealSectionProps) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.05 }}
      transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

interface ImageRevealProps {
  children: ReactNode;
  className?: string;
}

export function ImageReveal({ children, className = '' }: ImageRevealProps) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={`overflow-hidden ${className}`}
      initial={{ opacity: 0, scale: 0.96, clipPath: 'inset(8% 0% 0% 0%)' }}
      whileInView={{ opacity: 1, scale: 1, clipPath: 'inset(0% 0% 0% 0%)' }}
      viewport={{ once: true, amount: 0.05 }}
      transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

export function PageTransition({
  routeKey,
  children,
}: {
  routeKey: string;
  children: ReactNode;
}) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div className="w-full max-w-full overflow-x-clip">{children}</div>;
  }

  return (
    <motion.div
      key={routeKey}
      className="w-full max-w-full overflow-x-clip"
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

export function useGsapParallax(
  containerRef: React.RefObject<HTMLElement | null>,
  selector = '[data-parallax]',
  strength = 48
) {
  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !containerRef.current) return;

    const ctx = gsap.context(() => {
      const targets = containerRef.current?.querySelectorAll(selector);
      if (!targets || targets.length === 0) return;
      targets.forEach((el) => {
        const customY = Number((el as HTMLElement).dataset.parallax || strength);
        gsap.fromTo(
          el,
          { y: -customY * 0.4 },
          {
            y: customY * 0.4,
            ease: 'none',
            scrollTrigger: {
              trigger: containerRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.7,
            },
          }
        );
      });
    }, containerRef);

    return () => ctx.revert();
  }, [containerRef, selector, strength]);
}
