import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, Phone, X } from 'lucide-react';
import { COMPANY_INFO } from '../data/siteData';
import { PageRoute } from '../types';

interface HeaderProps {
  activeRoute: PageRoute;
  onNavigate: (route: PageRoute, scrollToEnquiry?: boolean) => void;
}

const PRIMARY_NAV_ITEMS: { label: string; route: PageRoute }[] = [
  { label: 'Home', route: PageRoute.HOME },
  { label: 'About', route: PageRoute.ABOUT },
  { label: 'Products', route: PageRoute.PRODUCTS },
  { label: 'Machinery', route: PageRoute.MACHINERY },
  { label: 'Solutions', route: PageRoute.PACKAGING_SOLUTIONS },
  { label: 'Infrastructure', route: PageRoute.INFRASTRUCTURE },
  { label: 'Gallery', route: PageRoute.GALLERY },
  { label: 'Videos', route: PageRoute.VIDEO_SHOWCASE },
  { label: 'Contact', route: PageRoute.CONTACT },
];

export function Header({ activeRoute, onNavigate }: HeaderProps) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!drawerOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setDrawerOpen(false);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [drawerOpen]);

  const handleLinkClick = (route: PageRoute, scrollToEnquiry = false) => {
    setDrawerOpen(false);
    onNavigate(route, scrollToEnquiry);
  };

  return (
    <>
      <header
        className={`sticky top-0 z-40 w-full max-w-full overflow-x-clip bg-white transition-all duration-300 ${
          scrolled ? 'border-b-2 border-gold shadow-md' : 'border-b border-outline-variant'
        }`}
      >
        <div className="max-w-[1280px] mx-auto px-3 sm:px-6 h-[64px] sm:h-[68px] flex items-center justify-between gap-2 sm:gap-4 xl:gap-6">
          <button
            type="button"
            onClick={() => handleLinkClick(PageRoute.HOME)}
            className="group flex items-center gap-2 sm:gap-2.5 min-w-0 shrink text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
          >
            <span className="w-9 h-9 sm:w-10 sm:h-10 bg-[#F5D800] border border-[#D4A700] group-hover:border-navy transition-colors rounded-sm p-0.5 flex items-center justify-center shrink-0">
              <picture className="block w-full h-full">
                <source srcSet="/assets/om-logo.webp" type="image/webp" />
                <img
                  src="/assets/om-logo.png"
                  alt="OM THERMOFORMER emblem"
                  width={256}
                  height={256}
                  loading="eager"
                  decoding="async"
                  className="w-full h-full object-contain"
                />
              </picture>
            </span>
            <div className="flex flex-col leading-none min-w-0">
              <span className="flex items-baseline gap-1 sm:gap-1.5 whitespace-nowrap">
                <span className="font-[family-name:var(--font-brand)] text-[15px] sm:text-[18px] font-extrabold tracking-[0.05em] sm:tracking-[0.06em] text-grad-amber-gold">
                  OM
                </span>
                <span className="font-[family-name:var(--font-brand)] text-[12px] sm:text-[14.5px] font-bold tracking-[0.03em] sm:tracking-[0.05em] text-grad-blue truncate">
                  THERMOFORMER
                </span>
              </span>
              <span className="h-[1.5px] w-full bg-gradient-to-r from-gold via-royal to-[#d9e2ec] my-0.5" aria-hidden="true" />
              <span className="font-mono text-[8px] sm:text-[9px] font-semibold uppercase tracking-[0.14em] sm:tracking-[0.2em] text-royal whitespace-nowrap truncate">
                {COMPANY_INFO.tagline}
              </span>
            </div>
          </button>

          <nav aria-label="Primary navigation" className="hidden xl:flex items-center gap-1">
            {PRIMARY_NAV_ITEMS.map((item) => {
              const isActive = activeRoute === item.route;
              return (
                <button
                  key={item.route}
                  type="button"
                  onClick={() => handleLinkClick(item.route)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative text-[13px] leading-[20px] px-2.5 py-1.5 rounded-sm whitespace-nowrap shrink-0 transition-all duration-300 group ${
                    isActive
                      ? 'bg-light-blue text-navy font-bold shadow-sm'
                      : 'text-[#102a43] font-medium hover:bg-light-blue hover:text-royal hover:shadow-md'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive ? (
                    <motion.span
                      layoutId="nav-active-underline"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute left-1.5 right-1.5 bottom-0.5 h-[2px] bg-grad-gold rounded-full"
                    />
                  ) : (
                    <span className="absolute left-1.5 right-1.5 bottom-0.5 h-[2px] bg-grad-gold scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300 rounded-full" />
                  )}
                </button>
              );
            })}
          </nav>

          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <a
              href={COMPANY_INFO.directCallHref}
              aria-label={`Call ${COMPANY_INFO.directCallDisplay}`}
              title={`Call ${COMPANY_INFO.directCallDisplay}`}
              className="inline-flex items-center justify-center gap-1.5 h-9 sm:h-10 px-2.5 sm:px-3 rounded-sm border border-royal bg-light-blue text-navy hover:bg-navy hover:text-gold-light hover:border-navy transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
            >
              <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span className="hidden md:inline font-mono text-xs font-bold tabular-nums">
                {COMPANY_INFO.directCallDisplay}
              </span>
            </a>

            <button
              type="button"
              onClick={() => handleLinkClick(PageRoute.CONTACT, true)}
              className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 rounded-sm bg-grad-gold text-navy font-label text-xs font-bold tracking-wide uppercase border border-gold-deep btn-shimmer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-royal"
            >
              Enquiry Now
            </button>

            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={drawerOpen}
              className="xl:hidden inline-flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-sm border border-outline-variant bg-white text-navy hover:border-gold hover:bg-accent-soft transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
            >
              <Menu className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* Solid Opaque Animated Mobile Navigation Drawer */}
      <AnimatePresence>
        {drawerOpen && (
          <motion.div
            key="mobile-drawer-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-0 z-50 flex justify-end overflow-hidden bg-navy"
            onClick={(event) => {
              if (event.target === event.currentTarget) {
                setDrawerOpen(false);
              }
            }}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="mobile-drawer-title"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 320, damping: 32 }}
              className="h-full w-[min(88vw,320px)] max-w-full bg-white border-l-2 border-gold flex flex-col overflow-hidden"
            >
              <div className="flex items-center justify-between px-5 py-4 bg-grad-navy-royal text-white shrink-0">
                <div className="flex items-center gap-2.5 min-w-0">
                  <span className="w-9 h-9 bg-[#F5D800] border border-[#D4A700] p-0.5 rounded-sm shrink-0">
                    <picture className="block w-full h-full">
                      <source srcSet="/assets/om-logo.webp" type="image/webp" />
                      <img
                        src="/assets/om-logo.png"
                        alt="OM THERMOFORMER emblem"
                        width={256}
                        height={256}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-contain"
                      />
                    </picture>
                  </span>
                  <div className="flex flex-col leading-none min-w-0">
                    <span
                      id="mobile-drawer-title"
                      className="flex items-baseline gap-1 truncate"
                    >
                      <span className="font-[family-name:var(--font-brand)] text-[15px] font-extrabold tracking-[0.06em] text-grad-gold">
                        OM
                      </span>
                      <span className="font-[family-name:var(--font-brand)] text-[12px] font-bold tracking-[0.04em] text-white">
                        THERMOFORMER
                      </span>
                    </span>
                    <span className="font-mono text-[8.5px] uppercase tracking-[0.18em] text-gold-light mt-0.5 truncate">
                      {COMPANY_INFO.tagline}
                    </span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  aria-label="Close navigation menu"
                  className="inline-flex items-center justify-center w-9 h-9 rounded-sm border border-primary-border bg-royal text-white hover:bg-gold hover:text-navy hover:border-gold transition-colors shrink-0"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
              <nav
                aria-label="Mobile navigation"
                className="flex-1 overflow-y-auto p-5 flex flex-col gap-1.5"
              >
                {PRIMARY_NAV_ITEMS.map((item, idx) => {
                  const isActive = activeRoute === item.route;
                  return (
                    <motion.button
                      key={item.route}
                      type="button"
                      initial={{ opacity: 0, x: 18 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.04 + idx * 0.028, duration: 0.28 }}
                      onClick={() => handleLinkClick(item.route)}
                      className={`w-full text-left px-3.5 py-2.5 rounded-sm font-label text-sm font-semibold border transition-colors ${
                        isActive
                          ? 'bg-grad-navy-royal text-gold-light border-royal'
                          : 'bg-white text-navy border-transparent hover:bg-light-blue hover:border-outline-variant'
                      }`}
                    >
                      {item.label}
                    </motion.button>
                  );
                })}
              </nav>
              <div className="p-5 border-t border-outline-variant bg-mist shrink-0 flex flex-col gap-2.5">
                <a
                  href={COMPANY_INFO.directCallHref}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-sm bg-grad-navy-royal text-gold-light font-label text-xs font-bold uppercase tracking-wide border border-royal hover:brightness-110 transition-all"
                >
                  <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Call {COMPANY_INFO.directCallDisplay}</span>
                </a>
                <button
                  type="button"
                  onClick={() => handleLinkClick(PageRoute.CONTACT, true)}
                  className="w-full inline-flex items-center justify-center px-4 py-3 rounded-sm bg-grad-gold text-navy font-label text-xs font-bold uppercase tracking-wide border border-gold-deep btn-shimmer"
                >
                  Enquiry Now
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
