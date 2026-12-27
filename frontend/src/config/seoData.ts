import { COMPANY_INFO } from '../data/siteData';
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
    title: 'Om Thermoformer | Machines & Cutting Dies, Faridabad',
    description:
      'Om Thermoformer manufactures roller die cutter machines, 2 roller cutting machines, cutting dies, and roller cutting dies in Samaypur Colony, Faridabad (PIN 121004).',
    keywords:
      'Om Thermoformer, roller die cutter machine, 2 roller cutting machine, cutting dies, roller cutting dies, Faridabad',
    breadcrumbLabel: 'Home',
  },
  [PageRoute.ABOUT]: {
    title: 'About Us | Om Thermoformer Faridabad',
    description:
      'Learn about Om Thermoformer (GSTIN: 06OLPPS8333N1ZU), manufacturer of machines and cutting dies in Samaypur Colony, Faridabad, Haryana.',
    keywords:
      'Om Thermoformer Faridabad, Samaypur Colony, cutting dies manufacturer, machine manufacturer Haryana',
    breadcrumbLabel: 'About Us',
  },
  [PageRoute.PRODUCTS]: {
    title: 'Products & Machines | Om Thermoformer',
    description:
      'Explore machines (ROLLER DIE CUTTER & MACHINE, 2 ROLLER CUTTING MACHINE) and cutting dies (CUTTING DIES, ROLLER CUTTING DIES) manufactured by Om Thermoformer.',
    keywords:
      'ROLLER DIE CUTTER & MACHINE, 2 ROLLER CUTTING MACHINE, CUTTING DIES, ROLLER CUTTING DIES, Om Thermoformer',
    breadcrumbLabel: 'Products & Machines',
  },
  [PageRoute.MACHINERY]: {
    title: 'Machines | Om Thermoformer Faridabad',
    description:
      'Industrial machines manufactured by Om Thermoformer including roller die cutter & machine, 2 roller cutting machine, vacuum forming, and hydraulic cutting machines.',
    keywords:
      'roller die cutter machine, 2 roller cutting machine, vacuum forming machine, hydraulic cutting machine',
    breadcrumbLabel: 'Machines',
  },
  [PageRoute.DIE_MANUFACTURING]: {
    title: 'Die Manufacturing | Cutting & Roller Cutting Dies',
    description:
      'Om Thermoformer manufactures custom cutting dies and roller cutting dies alongside machines in Faridabad, Haryana.',
    keywords:
      'die manufacturing Faridabad, cutting dies, roller cutting dies, Om Thermoformer',
    breadcrumbLabel: 'Die Manufacturing',
  },
  [PageRoute.PACKAGING_SOLUTIONS]: {
    title: 'Thermoformed Packaging Solutions | Om Thermoformer',
    description:
      'Application-focused thermoformed packaging for retail display, food presentation, industrial transit protection, and custom cavity tooling.',
    keywords:
      'thermoformed packaging solutions, retail blister packaging, industrial component trays, custom plastic packaging',
    breadcrumbLabel: 'Packaging Solutions',
  },
  [PageRoute.INFRASTRUCTURE]: {
    title: 'Infrastructure & Facility Zones | Om Thermoformer',
    description:
      'Overview of operational zones at Om Thermoformer in Samaypur Colony, Faridabad.',
    keywords:
      'Om Thermoformer infrastructure, thermoforming facility Faridabad',
    breadcrumbLabel: 'Infrastructure',
  },
  [PageRoute.GALLERY]: {
    title: 'Gallery | Om Thermoformer Faridabad',
    description:
      'View machines, cutting dies, blister packaging, and industrial visuals from Om Thermoformer in Faridabad.',
    keywords:
      'Om Thermoformer gallery, cutting dies photos, roller die cutting machine photos',
    breadcrumbLabel: 'Gallery',
  },
  [PageRoute.VIDEO_SHOWCASE]: {
    title: 'Machinery & Packaging Videos | Om Thermoformer',
    description:
      'Watch machinery overviews and packaging product showcases from Om Thermoformer.',
    keywords:
      'Om Thermoformer videos, thermoforming machine video, blister packaging showcase',
    breadcrumbLabel: 'Video Showcase',
  },
  [PageRoute.CONTACT]: {
    title: 'Contact Us | Om Thermoformer Faridabad (24/7)',
    description:
      'Contact Om Thermoformer at Plot No. 123, Samaypur Colony, Faridabad - 121004. Call/WhatsApp 9971990101 or 8328319378. Email: omthermoformers2017@gmail.com.',
    keywords:
      'contact Om Thermoformer, 9971990101, 8328319378, omthermoformers2017@gmail.com, Faridabad',
    breadcrumbLabel: 'Contact Us',
  },
};

export const NOT_FOUND_SEO: PageSeoMeta = {
  title: 'Page Not Found (404) | Om Thermoformer',
  description:
    'The requested page could not be found. Browse Om Thermoformer machines, cutting dies, or contact details.',
  keywords: 'Om Thermoformer',
  breadcrumbLabel: 'Not Found',
  robots: 'noindex, nofollow',
};

/**
 * Builds accurate Schema.org JSON-LD structured data using verified GST & business facts only.
 * No invented ratings, reviews, certifications, or pricing claims.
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
    taxID: COMPANY_INFO.gstin,
    logo: {
      '@type': 'ImageObject',
      url: logoUrl,
      width: 256,
      height: 256,
    },
    email: COMPANY_INFO.email,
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

  if (route === PageRoute.PRODUCTS || route === PageRoute.MACHINERY) {
    graph.push({
      '@type': 'ItemList',
      name: 'Om Thermoformer Machines & Cutting Dies',
      itemListElement: [
        'ROLLER DIE CUTTER & MACHINE',
        '2 ROLLER CUTTING MACHINE',
        'CUTTING DIES',
        'ROLLER CUTTING DIES',
      ].map((name, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        item: {
          '@type': 'Product',
          name,
          brand: { '@type': 'Brand', name: COMPANY_INFO.name },
          description: `${name} manufactured by ${COMPANY_INFO.name}. Details available on request.`,
        },
      })),
    });
  }

  if (route === PageRoute.DIE_MANUFACTURING) {
    graph.push({
      '@type': 'ItemList',
      name: 'Om Thermoformer Cutting Dies',
      itemListElement: ['CUTTING DIES', 'ROLLER CUTTING DIES'].map((name, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        item: {
          '@type': 'Product',
          name,
          brand: { '@type': 'Brand', name: COMPANY_INFO.name },
          description: `${name} manufactured by ${COMPANY_INFO.name}. Details available on request.`,
        },
      })),
    });
  }

  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  };
}
