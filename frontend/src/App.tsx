import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig } from 'framer-motion';
import { AiAssistantWidget } from './components/AiAssistantWidget';
import { Analytics } from './components/Analytics';
import { FloatingEnquiryButton } from './components/FloatingEnquiryButton';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { EnquiryProvider } from './context/EnquiryContext';
import {
  PageTransition,
  PreloaderOverlay,
  ScrollProgressBar,
} from './components/MotionPrimitives';
import { SeoHead } from './components/SeoHead';
import { resolveLocationToRoute, routeToPath } from './config/siteConfig';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { DieManufacturingPage } from './pages/DieManufacturingPage';
import { GalleryPage } from './pages/GalleryPage';
import { HomePage } from './pages/HomePage';
import { InfrastructurePage } from './pages/InfrastructurePage';
import { MachineryPage } from './pages/MachineryPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { PackagingSolutionsPage } from './pages/PackagingSolutionsPage';
import { ProductsCataloguePage } from './pages/ProductsCataloguePage';
import { VideoShowcasePage } from './pages/VideoShowcasePage';
import type { EnquiryPrefill } from './types';
import { PageRoute } from './types';

function readInitialRoute(): PageRoute | null {
  return resolveLocationToRoute(window.location.pathname, window.location.hash);
}

const ROUTE_LABELS: Record<PageRoute, string> = {
  [PageRoute.HOME]: 'Home',
  [PageRoute.ABOUT]: 'About Us',
  [PageRoute.PRODUCTS]: 'Products & Machines',
  [PageRoute.MACHINERY]: 'Machinery',
  [PageRoute.DIE_MANUFACTURING]: 'Die Manufacturing',
  [PageRoute.PACKAGING_SOLUTIONS]: 'Solutions',
  [PageRoute.INFRASTRUCTURE]: 'Infrastructure',
  [PageRoute.GALLERY]: 'Gallery',
  [PageRoute.VIDEO_SHOWCASE]: 'Videos',
  [PageRoute.CONTACT]: 'Contact Us',
};

export default function App() {
  const [activeRoute, setActiveRoute] = useState<PageRoute | null>(() => readInitialRoute());
  const [routeHistory, setRouteHistory] = useState<PageRoute[]>([]);
  const [enquiryPrefill, setEnquiryPrefill] = useState<EnquiryPrefill | null>(null);

  // Sync legacy /#route URLs to clean SEO paths (/route) on initial load
  useEffect(() => {
    if (window.location.pathname === '/' && window.location.hash) {
      const legacyRoute = resolveLocationToRoute('/', window.location.hash);
      if (legacyRoute) {
        const cleanPath = routeToPath(legacyRoute);
        window.history.replaceState(null, '', cleanPath);
        setActiveRoute(legacyRoute);
      }
    }
  }, []);

  // Support browser back/forward buttons for clean URLs and hash links
  useEffect(() => {
    const syncFromLocation = () => {
      setActiveRoute(resolveLocationToRoute(window.location.pathname, window.location.hash));
    };
    window.addEventListener('popstate', syncFromLocation);
    window.addEventListener('hashchange', syncFromLocation);
    return () => {
      window.removeEventListener('popstate', syncFromLocation);
      window.removeEventListener('hashchange', syncFromLocation);
    };
  }, []);

  const handleNavigate = useCallback(
    (route: PageRoute, scrollToEnquiry = false, prefill?: EnquiryPrefill) => {
      if (prefill) {
        setEnquiryPrefill(prefill);
      }
      if (activeRoute && activeRoute !== route) {
        setRouteHistory((hist) => [...hist.slice(-14), activeRoute]);
      }
      setActiveRoute(route);
      const nextPath = routeToPath(route);
      if (window.location.pathname !== nextPath || window.location.hash) {
        window.history.pushState(null, '', nextPath);
      }

      if (scrollToEnquiry && route === PageRoute.CONTACT) {
        window.setTimeout(() => {
          const el = document.getElementById('enquiry-form');
          if (el) {
            el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          } else {
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }
        }, 120);
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    },
    [activeRoute]
  );

  const handleBack = useCallback(() => {
    const target = routeHistory.length > 0 ? routeHistory[routeHistory.length - 1] : PageRoute.HOME;
    const nextHist = routeHistory.length > 0 ? routeHistory.slice(0, -1) : [];
    setRouteHistory(nextHist);
    setActiveRoute(target);
    const nextPath = routeToPath(target);
    if (window.location.pathname !== nextPath || window.location.hash) {
      window.history.pushState(null, '', nextPath);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [routeHistory]);

  const previousRoute =
    routeHistory.length > 0 ? routeHistory[routeHistory.length - 1] : PageRoute.HOME;
  const backLabel = `Back to ${ROUTE_LABELS[previousRoute]}`;

  const handleClearPrefill = useCallback(() => {
    setEnquiryPrefill(null);
  }, []);

  const renderPage = () => {
    if (activeRoute === null) {
      return <NotFoundPage onNavigate={handleNavigate} onBack={handleBack} />;
    }

    switch (activeRoute) {
      case PageRoute.ABOUT:
        return <AboutPage onBack={handleBack} backLabel={backLabel} />;
      case PageRoute.PRODUCTS:
        return (
          <ProductsCataloguePage
            onNavigate={handleNavigate}
            onBack={handleBack}
            backLabel={backLabel}
          />
        );
      case PageRoute.MACHINERY:
        return (
          <MachineryPage
            onNavigate={handleNavigate}
            onBack={handleBack}
            backLabel={backLabel}
          />
        );
      case PageRoute.DIE_MANUFACTURING:
        return (
          <DieManufacturingPage
            onBack={handleBack}
            backLabel={backLabel}
          />
        );
      case PageRoute.PACKAGING_SOLUTIONS:
        return (
          <PackagingSolutionsPage
            onNavigate={handleNavigate}
            onBack={handleBack}
            backLabel={backLabel}
          />
        );
      case PageRoute.INFRASTRUCTURE:
        return <InfrastructurePage onBack={handleBack} backLabel={backLabel} />;
      case PageRoute.GALLERY:
        return <GalleryPage onBack={handleBack} backLabel={backLabel} />;
      case PageRoute.VIDEO_SHOWCASE:
        return <VideoShowcasePage onBack={handleBack} backLabel={backLabel} />;
      case PageRoute.CONTACT:
        return (
          <ContactPage
            prefill={enquiryPrefill}
            onClearPrefill={handleClearPrefill}
            onBack={handleBack}
            backLabel={backLabel}
          />
        );
      case PageRoute.HOME:
      default:
        return <HomePage onNavigate={handleNavigate} />;
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <EnquiryProvider>
        <SeoHead route={activeRoute} />
        <Analytics route={activeRoute} />
        <div className="min-h-screen w-full max-w-full overflow-x-clip flex flex-col bg-background text-on-background">
          <PreloaderOverlay />
          <ScrollProgressBar />
          <Header activeRoute={activeRoute ?? PageRoute.HOME} onNavigate={handleNavigate} />
          <main className="flex-1 w-full max-w-full overflow-x-clip">
            <AnimatePresence mode="wait">
              <PageTransition routeKey={activeRoute ?? 'not-found'}>{renderPage()}</PageTransition>
            </AnimatePresence>
          </main>
          <Footer onNavigate={handleNavigate} />
          <FloatingEnquiryButton />
          <FloatingWhatsApp />
          <AiAssistantWidget />
        </div>
      </EnquiryProvider>
    </MotionConfig>
  );
}
