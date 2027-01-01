import { CATALOGUE_ITEMS, COMPANY_INFO, MACHINERY_ITEMS } from '../data/siteData';
import { PageRoute } from '../types';
import { buildCanonicalUrl, getCanonicalOrigin } from './siteConfig';

export interface PageSeoMeta {
  title: string;
  description: string;
  keywords: string;
  breadcrumbLabel: string;
  robots?: string;
}

export const PAGE_SEO: Record<PageRoute, PageSeoMeta> = {
  [PageRoute.HOME]: {
    title: 'OM THERMOFORMER | Thermoforming Machinery & Packaging',
    description:
      'OM THERMOFORMER supplies thermoforming machinery, vacuum forming units, hydraulic cutting machines, PVC and PET trays, and sheet raw materials in Faridabad.',
    keywords:
      'OM THERMOFORMER, thermoforming machine manufacturer, vacuum forming machine manufacturer, hydraulic cutting machine, thermoformed packaging solutions',
    breadcrumbLabel: 'Home',
  },
  [PageRoute.ABOUT]: {
    title: 'About Us | OM THERMOFORMER Ballabgarh, Faridabad',
    description:
      'Learn about OM THERMOFORMER, an industrial supplier of thermoforming machinery, formed plastic packaging, cutting dies, and thermoplastic sheets.',
    keywords:
      'OM THERMOFORMER Faridabad, industrial thermoforming supplier, packaging partner Ballabgarh, cutting and sealing dies',
    breadcrumbLabel: 'About Us',
  },
  [PageRoute.PRODUCTS]: {
    title: 'Products Catalogue | Blister, PVC & PET Trays',
    description:
      'Browse blister packaging, PVC trays, PET trays, food containers, industrial trays, and thermoforming machinery from OM THERMOFORMER.',
    keywords:
      'PVC tray manufacturer, PET tray manufacturer, blister packaging, thermoformed trays, food packaging trays',
    breadcrumbLabel: 'Products',
  },
  [PageRoute.MACHINERY]: {
    title: 'Thermoforming Machinery & Dies | Om Thermoformer',
    description:
      'Explore roller die cutter & machine, 2 roller cutting machine, vacuum forming machines, hydraulic cutting machines, cutting dies, and roller cutting dies.',
    keywords:
      'roller die cutter machine, 2 roller cutting machine, vacuum forming machine, hydraulic cutting machine, cutting dies, roller cutting dies',
    breadcrumbLabel: 'Machinery',
  },
  [PageRoute.PACKAGING_SOLUTIONS]: {
    title: 'Thermoformed Packaging Solutions | OM THERMOFORMER',
    description:
      'Application-focused thermoformed packaging for retail display, food presentation, industrial transit protection, and custom cavity tooling.',
    keywords:
      'thermoformed packaging solutions, retail blister packaging, industrial component trays, custom plastic packaging',
    breadcrumbLabel: 'Packaging Solutions',
  },
  [PageRoute.INFRASTRUCTURE]: {
    title: 'Infrastructure & Facility Zones | OM THERMOFORMER',
    description:
      'Overview of operational zones for thermoforming machinery, sheet forming, equipment assembly, quality checks, and raw material handling.',
    keywords:
      'OM THERMOFORMER infrastructure, thermoforming facility Faridabad, industrial packaging zones',
    breadcrumbLabel: 'Infrastructure',
  },
  [PageRoute.GALLERY]: {
    title: 'Industrial & Product Gallery | OM THERMOFORMER',
    description:
      'View machinery, blister packaging, PVC and PET trays, and industrial reference visuals from OM THERMOFORMER in Ballabgarh, Faridabad.',
    keywords:
      'thermoforming machine photos, blister tray gallery, PVC PET tray images, OM THERMOFORMER gallery',
    breadcrumbLabel: 'Gallery',
  },
  [PageRoute.VIDEO_SHOWCASE]: {
    title: 'Machinery & Packaging Videos | OM THERMOFORMER',
    description:
      'Watch thermoforming machinery overviews, vacuum forming workflow demonstrations, and blister packaging product showcases from OM THERMOFORMER.',
    keywords:
      'thermoforming machine video, vacuum forming demo, blister packaging showcase',
    breadcrumbLabel: 'Video Showcase',
  },
  [PageRoute.CONTACT]: {
    title: 'Contact & Enquiry | OM THERMOFORMER Faridabad',
    description:
      'Contact OM THERMOFORMER in Ballabgarh, Faridabad for thermoforming machinery, PVC and PET trays, custom dies, or sheet material quotations.',
    keywords:
      'contact OM THERMOFORMER, thermoforming enquiry Faridabad, packaging quote Ballabgarh',
    breadcrumbLabel: 'Contact Us',
  },
};

export const NOT_FOUND_SEO: PageSeoMeta = {
  title: 'Page Not Found (404) | OM THERMOFORMER',
  description:
    'The requested page could not be found. Browse OM THERMOFORMER thermoforming machinery, packaging products, or contact details.',
  keywords: 'OM THERMOFORMER',
  breadcrumbLabel: 'Not Found',
  robots: 'noindex, nofollow',
};

/**
 * Builds accurate Schema.org JSON-LD structured data using verified company facts only.
 * No invented ratings, certifications, pricing, or manufacturing experience claims.
 */
export function buildStructuredData(route: PageRoute | null): Record<string, unknown> {
  const origin = getCanonicalOrigin();
  const siteId = origin ? `${origin}/#organization` : '#organization';
  const websiteId = origin ? `${origin}/#website` : '#website';
  const localBusinessId = origin ? `${origin}/#localbusiness` : '#localbusiness';
  const logoUrl = origin ? `${origin}/assets/om-logo.png` : '/assets/om-logo.png';
  const ogImageUrl = origin ? `${origin}/og-image.png` : '/og-image.png';

  const website = {
    '@type': 'WebSite',
    '@id': websiteId,
    name: COMPANY_INFO.name,
    url: origin || undefined,
    publisher: { '@id': siteId },
  };

  const organization = {
    '@type': 'Organization',
    '@id': siteId,
    name: COMPANY_INFO.name,
    url: origin || undefined,
    logo: {
      '@type': 'ImageObject',
      url: logoUrl,
      width: 256,
      height: 256,
    },
    email: COMPANY_INFO.email,
    taxID: COMPANY_INFO.gstin,
    telephone: `+91${COMPANY_INFO.directCallDisplay}`,
    contactPoint: [
      {
        '@type': 'ContactPoint',
        telephone: `+91${COMPANY_INFO.directCallDisplay}`,
        contactType: 'sales',
        areaServed: 'IN',
        availableLanguage: ['en', 'hi'],
      },
      {
        '@type': 'ContactPoint',
        telephone: `+91${COMPANY_INFO.secondaryPhoneDisplay}`,
        contactType: 'customer support',
        areaServed: 'IN',
        availableLanguage: ['en', 'hi'],
      },
    ],
  };

  const localBusiness = {
    '@type': 'LocalBusiness',
    '@id': localBusinessId,
    name: COMPANY_INFO.name,
    url: origin || undefined,
    image: ogImageUrl,
    taxID: COMPANY_INFO.gstin,
    telephone: `+91${COMPANY_INFO.directCallDisplay}`,
    email: COMPANY_INFO.email,
    openingHoursSpecification: {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: [
        'Monday',
        'Tuesday',
        'Wednesday',
        'Thursday',
        'Friday',
        'Saturday',
        'Sunday',
      ],
      opens: '00:00',
      closes: '23:59',
    },
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Plot No. 123, Samaypur Colony, Near Samaypur Road, Landmark: Pawan Hospital',
      addressLocality: 'Faridabad',
      addressRegion: 'Haryana',
      postalCode: '121004',
      addressCountry: 'IN',
    },
  };

  const toAbsoluteMediaUrl = (mediaPath: string): string => {
    const clean = encodeURI(mediaPath.trim());
    if (/^https?:\/\//i.test(clean)) return clean;
    return origin ? `${origin}${clean.startsWith('/') ? clean : `/${clean}`}` : clean;
  };

  /**
   * Builds Schema.org CollectionPage + ItemList (using non-Product Thing items)
   * for B2B quote-based catalogues so Google does not require e-commerce
   * offers, prices, reviews, or aggregateRating fields.
   */
  const buildCollectionPage = (
    pageRoute: PageRoute,
    listName: string,
    items: { name: string; description: string; image: string }[]
  ): Record<string, unknown> => {
    const pageUrl = buildCanonicalUrl(pageRoute);
    const seo = PAGE_SEO[pageRoute];
    return {
      '@type': 'CollectionPage',
      name: seo.title,
      description: seo.description,
      url: pageUrl,
      isPartOf: { '@id': websiteId },
      about: { '@id': siteId },
      mainEntity: {
        '@type': 'ItemList',
        name: listName,
        numberOfItems: items.length,
        itemListElement: items.map((entry, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          item: {
            '@type': 'Thing',
            name: entry.name,
            description: entry.description,
            image: toAbsoluteMediaUrl(entry.image),
          },
        })),
      },
    };
  };

  const graph: Record<string, unknown>[] = [website, organization, localBusiness];

  if (route && route !== PageRoute.HOME) {
    const seo = PAGE_SEO[route];
    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Home',
          item: buildCanonicalUrl(PageRoute.HOME),
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: seo.breadcrumbLabel,
          item: buildCanonicalUrl(route),
        },
      ],
    });
  }

  if (route === PageRoute.PRODUCTS) {
    const productItems = CATALOGUE_ITEMS.filter(
      (item) =>
        (item.category === 'packaging' || item.category === 'dies') &&
        item.name?.trim() &&
        item.shortDesc?.trim() &&
        item.image?.trim()
    ).map((item) => ({
      name: item.name.trim(),
      description: item.shortDesc.trim(),
      image: item.image,
    }));

    graph.push(
      buildCollectionPage(
        PageRoute.PRODUCTS,
        'OM THERMOFORMER Packaging Products & Cutting Dies',
        productItems
      )
    );
  }

  if (route === PageRoute.MACHINERY) {
    const machineItems = MACHINERY_ITEMS.filter(
      (item) =>
        item.enquiryCategory !== 'custom-dies' &&
        item.title?.trim() &&
        item.description?.trim() &&
        item.image?.trim()
    ).map((item) => ({
      name: item.title.trim(),
      description: item.description.trim(),
      image: item.image,
    }));

    graph.push(
      buildCollectionPage(
        PageRoute.MACHINERY,
        'OM THERMOFORMER Thermoforming & Cutting Machinery',
        machineItems
      )
    );
  }

  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  };
}
