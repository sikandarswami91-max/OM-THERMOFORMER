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
      'OM THERMOFORMER supplies thermoforming, vacuum forming & hydraulic cutting machines, blister packaging, PVC & PET trays, and cutting dies in Faridabad.',
    keywords:
      'OM THERMOFORMER, thermoforming machine, vacuum forming machine, hydraulic cutting machine, blister packaging, PVC trays, PET trays, cutting dies, Faridabad',
    breadcrumbLabel: 'Home',
  },
  [PageRoute.ABOUT]: {
    title: 'About Us | OM THERMOFORMER Faridabad, Haryana',
    description:
      'Learn about OM THERMOFORMER in Samaypur Colony, Faridabad—industrial manufacturer of thermoforming machinery, blister packaging, trays, and cutting dies.',
    keywords:
      'OM THERMOFORMER Faridabad, Samaypur Colony Faridabad, industrial packaging supplier Haryana, blister packaging manufacturer, cutting dies',
    breadcrumbLabel: 'About Us',
  },
  [PageRoute.PRODUCTS]: {
    title: 'Products Catalogue | Blister, PVC & PET | OM THERMOFORMER',
    description:
      'Browse blister packaging, PVC & PET trays, ESD electronics trays, pharmaceutical blisters, food trays, and precision cutting dies from OM THERMOFORMER.',
    keywords:
      'blister packaging, PVC trays, PET trays, thermoformed trays, ESD trays, food packaging trays, cutting dies, OM THERMOFORMER',
    breadcrumbLabel: 'Products',
  },
  [PageRoute.MACHINERY]: {
    title: 'Thermoforming & Cutting Machinery | OM THERMOFORMER',
    description:
      'Explore vacuum forming, blister forming, thermoforming, hydraulic cutting, roller die cutting, and heat sealing machines manufactured by OM THERMOFORMER.',
    keywords:
      'vacuum forming machine, blister forming machine, thermoforming machine, hydraulic cutting machine, roller die cutter, blister heat sealing machine',
    breadcrumbLabel: 'Machinery',
  },
  [PageRoute.PACKAGING_SOLUTIONS]: {
    title: 'Thermoformed Packaging Solutions | OM THERMOFORMER',
    description:
      'Application-focused PVC, PET, APET & HIPS blister packaging, retail clamshells, ESD electronics trays, and industrial transit protection solutions.',
    keywords:
      'thermoformed packaging solutions, blister packaging, PET clamshells, PVC industrial trays, custom plastic packaging',
    breadcrumbLabel: 'Packaging Solutions',
  },
  [PageRoute.INFRASTRUCTURE]: {
    title: 'Infrastructure & Facility | OM THERMOFORMER Faridabad',
    description:
      'Explore OM THERMOFORMER facility zones in Faridabad covering thermoforming machinery lines, quality inspection, blister cutting, and die tooling setups.',
    keywords:
      'OM THERMOFORMER infrastructure, thermoforming facility Faridabad, quality inspection packaging, industrial machinery bay',
    breadcrumbLabel: 'Infrastructure',
  },
  [PageRoute.GALLERY]: {
    title: 'Industrial & Product Gallery | OM THERMOFORMER',
    description:
      'View thermoforming machines, hydraulic cutters, PVC & PET blister trays, clamshells, and custom cutting dies from OM THERMOFORMER in Faridabad.',
    keywords:
      'thermoforming machine photos, blister tray gallery, PVC PET trays, cutting dies gallery, OM THERMOFORMER Faridabad',
    breadcrumbLabel: 'Gallery',
  },
  [PageRoute.VIDEO_SHOWCASE]: {
    title: 'Machinery & Packaging Videos | OM THERMOFORMER',
    description:
      'Watch automatic vacuum forming and hydraulic blister cutting machine demonstrations, forming workflows, and packaging product videos by OM THERMOFORMER.',
    keywords:
      'hydraulic blister cutting machine video, vacuum forming machine video, thermoforming machinery demo, OM THERMOFORMER videos',
    breadcrumbLabel: 'Video Showcase',
  },
  [PageRoute.CONTACT]: {
    title: 'Contact & Enquiry | OM THERMOFORMER Faridabad',
    description:
      'Contact OM THERMOFORMER at Samaypur Colony, Faridabad for thermoforming machinery, PVC & PET trays, blister packaging, and custom cutting die enquiries.',
    keywords:
      'contact OM THERMOFORMER, Samaypur Colony Faridabad, thermoforming machinery enquiry, blister packaging quote, cutting die enquiry',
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
