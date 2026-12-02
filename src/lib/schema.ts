import { SITE } from '../data/site';

export interface BreadcrumbItem {
  name: string;
  url: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface SchemaOptions {
  title: string;
  description: string;
  slug: string;
  pageType?: 'home' | 'product' | 'software' | 'service' | 'city' | 'sector' | 'faq' | 'about' | 'contact' | 'legal';
  cityName?: string;
  price?: string;
  breadcrumbs?: BreadcrumbItem[];
  faqs?: FAQItem[];
  image?: string;
}

export function buildSchemaGraph(opts: SchemaOptions) {
  const canonicalUrl = opts.slug === '/' ? `${SITE.url}/` : `${SITE.url}${opts.slug}`;
  const ogImage = opts.image || SITE.defaultOgImage;

  const organizationNode = {
    '@type': ['Organization', 'LocalBusiness'],
    '@id': `${SITE.url}/#organization`,
    name: SITE.name,
    legalName: SITE.legalName,
    url: SITE.url,
    logo: {
      '@type': 'ImageObject',
      url: `${SITE.url}/images/wpos-logo-white.svg`,
    },
    image: ogImage,
    telephone: SITE.phone,
    email: SITE.email,
    vatID: SITE.vatNumber,
    taxID: SITE.companyNumber,
    address: {
      '@type': 'PostalAddress',
      streetAddress: SITE.address.street,
      postalCode: SITE.address.postalCode,
      addressLocality: SITE.address.city,
      addressCountry: SITE.address.country,
    },
    areaServed: {
      '@type': 'Country',
      name: 'België',
    },
    sameAs: [SITE.facebook],
  };

  const websiteNode = {
    '@type': 'WebSite',
    '@id': `${SITE.url}/#website`,
    url: SITE.url,
    name: SITE.name,
    alternateName: 'Wecreating POS',
    inLanguage: 'nl-BE',
    publisher: { '@id': `${SITE.url}/#organization` },
  };

  const webpageNode: Record<string, unknown> = {
    '@type': opts.pageType === 'faq' ? 'FAQPage' : opts.pageType === 'about' ? 'AboutPage' : opts.pageType === 'contact' ? 'ContactPage' : 'WebPage',
    '@id': `${canonicalUrl}#webpage`,
    url: canonicalUrl,
    name: opts.title,
    description: opts.description,
    inLanguage: 'nl-BE',
    isPartOf: { '@id': `${SITE.url}/#website` },
    about: { '@id': `${SITE.url}/#organization` },
    primaryImageOfPage: {
      '@type': 'ImageObject',
      url: ogImage,
    },
  };

  const graph: Record<string, unknown>[] = [organizationNode, websiteNode, webpageNode];

  const crumbs: BreadcrumbItem[] = opts.breadcrumbs && opts.breadcrumbs.length > 0
    ? opts.breadcrumbs
    : opts.slug === '/'
      ? [{ name: 'Home', url: `${SITE.url}/` }]
      : [
          { name: 'Home', url: `${SITE.url}/` },
          { name: opts.title.replace(/\s*[-|]\s*WPOS.*$/i, '').trim(), url: canonicalUrl },
        ];

  graph.push({
    '@type': 'BreadcrumbList',
    '@id': `${canonicalUrl}#breadcrumb`,
    itemListElement: crumbs.map((c, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: c.name,
      item: c.url.startsWith('http') ? c.url : `${SITE.url}${c.url}`,
    })),
  });

  if (opts.pageType === 'product') {
    graph.push({
      '@type': 'Product',
      '@id': `${canonicalUrl}#product`,
      name: opts.title.replace(/\s*[-|]\s*WPOS.*$/i, '').trim(),
      description: opts.description,
      image: ogImage,
      brand: { '@type': 'Brand', name: SITE.name },
      offers: {
        '@type': 'Offer',
        priceCurrency: 'EUR',
        ...(opts.price ? { price: opts.price } : {}),
        availability: 'https://schema.org/InStock',
        url: canonicalUrl,
        seller: { '@id': `${SITE.url}/#organization` },
      },
    });
  } else if (opts.pageType === 'software') {
    graph.push({
      '@type': 'SoftwareApplication',
      '@id': `${canonicalUrl}#software`,
      name: opts.title.replace(/\s*[-|]\s*WPOS.*$/i, '').trim(),
      applicationCategory: 'BusinessApplication',
      operatingSystem: 'Android, iOS, Windows, Web',
      description: opts.description,
      url: canonicalUrl,
      provider: { '@id': `${SITE.url}/#organization` },
      offers: {
        '@type': 'Offer',
        priceCurrency: 'EUR',
        price: opts.price || '99',
        availability: 'https://schema.org/InStock',
        url: canonicalUrl,
      },
    });
  } else if (opts.pageType === 'city' && opts.cityName) {
    graph.push({
      '@type': 'Service',
      '@id': `${canonicalUrl}#service`,
      name: `Kassasysteem ${opts.cityName} - WPOS`,
      serviceType: 'Kassasystemen en POS-hardware',
      description: opts.description,
      url: canonicalUrl,
      provider: { '@id': `${SITE.url}/#organization` },
      areaServed: {
        '@type': 'City',
        name: opts.cityName,
        containedInPlace: {
          '@type': 'Country',
          name: 'België',
        },
      },
    });
  } else if (opts.pageType === 'service' || opts.pageType === 'sector') {
    graph.push({
      '@type': 'Service',
      '@id': `${canonicalUrl}#service`,
      name: opts.title.replace(/\s*[-|]\s*WPOS.*$/i, '').trim(),
      serviceType: 'Kassasysteem & POS-oplossing',
      description: opts.description,
      url: canonicalUrl,
      provider: { '@id': `${SITE.url}/#organization` },
      areaServed: {
        '@type': 'Country',
        name: 'België',
      },
    });
  }

  if (opts.faqs && opts.faqs.length > 0) {
    const faqTarget = opts.pageType === 'faq' ? webpageNode : {
      '@type': 'FAQPage',
      '@id': `${canonicalUrl}#faq`,
      mainEntity: [] as unknown[],
    };
    const entities = opts.faqs.map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: f.answer,
      },
    }));
    if (opts.pageType === 'faq') {
      webpageNode.mainEntity = entities;
    } else {
      faqTarget.mainEntity = entities;
      graph.push(faqTarget);
    }
  }

  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  };
}
