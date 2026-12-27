import { PageRoute } from '../types';

function stripTrailingSlash(url: string): string {
  return url.trim().replace(/\/+$/, '');
}

/**
 * Central production configuration for OM THERMOFORMER.
 * All domain-specific values come from environment variables so a custom domain
 * can be connected later without changing application code.
 */
export const SITE_CONFIG = {
  brandName: 'OM THERMOFORMER',
  configuredSiteUrl: stripTrailingSlash(import.meta.env.VITE_SITE_URL || ''),
  apiBaseUrl: stripTrailingSlash(import.meta.env.VITE_API_URL || ''),
  gaMeasurementId: (import.meta.env.VITE_GA_MEASUREMENT_ID || '').trim(),
  gscVerification: (import.meta.env.VITE_GSC_VERIFICATION || '').trim(),
};

/**
 * Resolves the canonical origin without hardcoding localhost or temporary URLs.
 */
export function getCanonicalOrigin(): string {
  if (SITE_CONFIG.configuredSiteUrl) {
    return SITE_CONFIG.configuredSiteUrl;
  }
  if (typeof window !== 'undefined' && window.location.origin) {
    return stripTrailingSlash(window.location.origin);
  }
  return '';
}

/**
 * Returns true when the frontend is configured to call a remote backend API.
 * Falls back to relative /api/* paths (same-origin) when VITE_API_URL is empty,
 * which works for the unified server.ts local/dev setup.
 */
export function isRemoteApiConfigured(): boolean {
  return SITE_CONFIG.apiBaseUrl.length > 0;
}

export function isValidGaMeasurementId(id: string): boolean {
  return /^G-[A-Z0-9]{4,20}$/i.test(id.trim());
}

export const ROUTE_TO_PATH: Record<PageRoute, string> = {
  [PageRoute.HOME]: '/',
  [PageRoute.ABOUT]: '/about-us',
  [PageRoute.PRODUCTS]: '/products',
  [PageRoute.MACHINERY]: '/machinery',
  [PageRoute.DIE_MANUFACTURING]: '/die-manufacturing',
  [PageRoute.PACKAGING_SOLUTIONS]: '/packaging-solutions',
  [PageRoute.INFRASTRUCTURE]: '/infrastructure',
  [PageRoute.GALLERY]: '/gallery',
  [PageRoute.VIDEO_SHOWCASE]: '/video-showcase',
  [PageRoute.CONTACT]: '/contact-us',
};

const PATH_TO_ROUTE = new Map<string, PageRoute>(
  Object.entries(ROUTE_TO_PATH).map(([route, path]) => [path, route as PageRoute])
);

export function routeToPath(route: PageRoute): string {
  return ROUTE_TO_PATH[route] || '/';
}

/**
 * Resolves either a clean pathname (/products) or legacy hash (#products) to a PageRoute.
 * Returns null for unknown paths so the 404 NotFoundPage renders properly.
 */
export function resolveLocationToRoute(pathname: string, hash = ''): PageRoute | null {
  const normalizedPath = (pathname || '/').replace(/\/+$/, '') || '/';
  const directMatch = PATH_TO_ROUTE.get(normalizedPath);
  if (directMatch) return directMatch;

  // Backward-compatibility for previously shared hash links like /#products
  if (normalizedPath === '/' && hash) {
    const cleanHash = hash.replace(/^#\/?/, '').split('#')[0];
    const hashPath = cleanHash === 'home' ? '/' : `/${cleanHash}`;
    const hashMatch = PATH_TO_ROUTE.get(hashPath);
    if (hashMatch) return hashMatch;
  }

  return normalizedPath === '/index.html' ? PageRoute.HOME : null;
}

export function buildCanonicalUrl(route: PageRoute | null, fallbackPath = '/'): string {
  const origin = getCanonicalOrigin();
  const path = route ? routeToPath(route) : fallbackPath || '/';
  return origin ? `${origin}${path}` : path;
}
