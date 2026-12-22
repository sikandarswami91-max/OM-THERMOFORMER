import { useEffect } from 'react';
import { isValidGaMeasurementId, routeToPath, SITE_CONFIG } from '../config/siteConfig';
import type { PageRoute } from '../types';

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

interface AnalyticsProps {
  route: PageRoute | null;
}

/**
 * Configurable Google Analytics 4 integration with privacy-first Consent Mode v2.
 * - Remains completely inactive when VITE_GA_MEASUREMENT_ID is not set.
 * - Respects browser Do-Not-Track preference and defaults storage consent to denied.
 */
export function Analytics({ route }: AnalyticsProps) {
  const measurementId = SITE_CONFIG.gaMeasurementId;
  const doNotTrack =
    typeof navigator !== 'undefined' &&
    (navigator.doNotTrack === '1' ||
      (window as Window & { doNotTrack?: string }).doNotTrack === '1');
  const enabled = isValidGaMeasurementId(measurementId) && !doNotTrack;

  useEffect(() => {
    if (!enabled) return;

    window.dataLayer = window.dataLayer || [];
    if (!window.gtag) {
      window.gtag = function gtag(...args: unknown[]) {
        window.dataLayer?.push(args);
      };
      // Privacy-first Consent Mode v2 defaults (no analytics/ad cookies without opt-in)
      window.gtag('consent', 'default', {
        analytics_storage: 'denied',
        ad_storage: 'denied',
        ad_user_data: 'denied',
        ad_personalization: 'denied',
        wait_for_update: 500,
      });
      window.gtag('js', new Date());
      window.gtag('config', measurementId, {
        send_page_view: false,
        anonymize_ip: true,
      });
    }

    if (!document.getElementById('ga4-script')) {
      const script = document.createElement('script');
      script.id = 'ga4-script';
      script.async = true;
      script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(measurementId)}`;
      document.head.appendChild(script);
    }
  }, [enabled, measurementId]);

  useEffect(() => {
    if (!enabled || !window.gtag) return;
    const pagePath = route ? routeToPath(route) : window.location.pathname;
    window.gtag('event', 'page_view', {
      page_path: pagePath,
      page_location: window.location.href,
      page_title: document.title,
    });
  }, [enabled, route]);

  return null;
}
