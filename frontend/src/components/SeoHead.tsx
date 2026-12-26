import { useEffect } from 'react';
import { NOT_FOUND_SEO, PAGE_SEO, buildStructuredData } from '../config/seoData';
import { SITE_CONFIG, buildCanonicalUrl, getCanonicalOrigin } from '../config/siteConfig';
import type { PageRoute } from '../types';

interface SeoHeadProps {
  route: PageRoute | null;
}

function setMetaTag(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function setCanonicalLink(href: string) {
  let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
}

export function SeoHead({ route }: SeoHeadProps) {
  useEffect(() => {
    const seo = route ? PAGE_SEO[route] : NOT_FOUND_SEO;
    const canonicalUrl = buildCanonicalUrl(
      route,
      typeof window !== 'undefined' ? window.location.pathname : '/'
    );
    const origin = getCanonicalOrigin();
    const ogImage = origin ? `${origin}/og-image.png` : '/og-image.png';

    document.title = seo.title;
    setMetaTag('name', 'description', seo.description);
    setMetaTag('name', 'keywords', seo.keywords);
    setMetaTag('name', 'robots', seo.robots || 'index, follow');

    if (SITE_CONFIG.gscVerification) {
      setMetaTag('name', 'google-site-verification', SITE_CONFIG.gscVerification);
    }

    setCanonicalLink(canonicalUrl);
    setMetaTag('property', 'og:type', 'website');
    setMetaTag('property', 'og:locale', 'en_IN');
    setMetaTag('property', 'og:site_name', SITE_CONFIG.brandName);
    setMetaTag('property', 'og:title', seo.title);
    setMetaTag('property', 'og:description', seo.description);
    setMetaTag('property', 'og:url', canonicalUrl);
    setMetaTag('property', 'og:image', ogImage);
    setMetaTag('property', 'og:image:type', 'image/png');
    setMetaTag('property', 'og:image:width', '1200');
    setMetaTag('property', 'og:image:height', '630');
    setMetaTag('property', 'og:image:alt', `${SITE_CONFIG.brandName} — Machinery & Packaging`);

    setMetaTag('name', 'twitter:card', 'summary_large_image');
    setMetaTag('name', 'twitter:title', seo.title);
    setMetaTag('name', 'twitter:description', seo.description);
    setMetaTag('name', 'twitter:image', ogImage);
    setMetaTag('name', 'twitter:image:alt', `${SITE_CONFIG.brandName} — Machinery & Packaging`);

    const scriptId = 'seo-json-ld';
    let scriptEl = document.getElementById(scriptId) as HTMLScriptElement | null;
    if (!scriptEl) {
      scriptEl = document.createElement('script');
      scriptEl.id = scriptId;
      scriptEl.type = 'application/ld+json';
      document.head.appendChild(scriptEl);
    }
    scriptEl.textContent = JSON.stringify(buildStructuredData(route));
  }, [route]);

  return null;
}
