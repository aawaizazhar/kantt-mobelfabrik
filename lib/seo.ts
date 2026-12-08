import type { Metadata } from 'next';
import type { StaticImageData } from 'next/image';
import {
  CRAFTSPEOPLE,
  IMAGES,
  PROJECTS,
  PRODUCT_LIST,
  ProjectCaseStudy,
  ProductSpec,
  STUDIO_INFO,
} from './data';

export function getBaseUrl(): string {
  const envUrl = process.env.APP_URL?.trim();
  if (envUrl && (envUrl.startsWith('https://') || envUrl.startsWith('http://'))) {
    return envUrl.replace(/\/+$/, '');
  }
  return 'https://kant.moebel';
}

export function resolveImageUrl(
  asset: string | StaticImageData,
  baseUrl: string = getBaseUrl()
): string {
  const raw = typeof asset === 'string' ? asset : asset.src;
  if (raw.startsWith('https://') || raw.startsWith('http://')) {
    return raw;
  }
  return `${baseUrl}${raw.startsWith('/') ? raw : `/${raw}`}`;
}

export function getEntityIds(baseUrl: string = getBaseUrl()) {
  return {
    organization: `${baseUrl}/#organization`,
    website: `${baseUrl}/#website`,
  };
}

interface PageMetaImage {
  url: string | StaticImageData;
  alt: string;
  width?: number;
  height?: number;
}

interface PageMetaOptions {
  title: string;
  absoluteTitle?: boolean;
  description: string;
  path: string;
  type?: 'website' | 'article';
  image?: PageMetaImage;
  keywords?: string[];
  noIndex?: boolean;
}

export function buildMetadata({
  title,
  absoluteTitle = false,
  description,
  path,
  type = 'website',
  image,
  keywords,
  noIndex = false,
}: PageMetaOptions): Metadata {
  const baseUrl = getBaseUrl();
  const normalizedPath = path === '/' ? '' : path.replace(/\/+$/, '');
  const canonicalUrl = `${baseUrl}${normalizedPath}` || baseUrl;
  const socialTitle =
    absoluteTitle || title.includes(STUDIO_INFO.brand)
      ? title
      : `${title} — ${STUDIO_INFO.brand}`;

  const fallbackImage: PageMetaImage = {
    url: IMAGES.nord,
    width: 1024,
    height: 1024,
    alt: 'Nord steam-bent oak lounge chair in Copenhagen daylight — KANT Møbelfabrik',
  };
  const selectedImage = image ?? fallbackImage;
  const resolvedImageUrl = resolveImageUrl(selectedImage.url, baseUrl);
  const resolvedWidth =
    selectedImage.width ??
    (typeof selectedImage.url !== 'string' ? selectedImage.url.width : 1024);
  const resolvedHeight =
    selectedImage.height ??
    (typeof selectedImage.url !== 'string' ? selectedImage.url.height : 1024);

  const ogImages = [
    {
      url: resolvedImageUrl,
      width: resolvedWidth,
      height: resolvedHeight,
      alt: selectedImage.alt,
    },
  ];

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    keywords,
    metadataBase: new URL(baseUrl),
    alternates: {
      canonical: canonicalUrl,
    },
    robots: noIndex
      ? {
          index: false,
          follow: true,
        }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            'max-image-preview': 'large',
            'max-snippet': -1,
            'max-video-preview': -1,
          },
        },
    openGraph: {
      title: socialTitle,
      description,
      url: canonicalUrl,
      siteName: STUDIO_INFO.brand,
      locale: 'en_DK',
      type,
      images: ogImages,
    },
    twitter: {
      card: 'summary_large_image',
      title: socialTitle,
      description,
      images: [resolvedImageUrl],
    },
  };
}

export function buildRootGraphJsonLd() {
  const baseUrl = getBaseUrl();
  const ids = getEntityIds(baseUrl);

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': ['FurnitureStore', 'LocalBusiness', 'Organization'],
        '@id': ids.organization,
        name: STUDIO_INFO.brand,
        alternateName: STUDIO_INFO.shortName,
        description:
          'Copenhagen furniture factory founded in 1987. Eleven pieces crafted in Jutland oak, Porto wool, Normandy linen, and Tivoli travertine.',
        url: baseUrl,
        telephone: '+4531128707',
        email: STUDIO_INFO.email,
        foundingDate: '1987',
        priceRange: '€€€',
        currenciesAccepted: 'EUR, DKK',
        logo: `${baseUrl}/icon.svg`,
        image: resolveImageUrl(IMAGES.showroomBredgade, baseUrl),
        address: {
          '@type': 'PostalAddress',
          streetAddress: 'Bredgade 24',
          addressLocality: 'København K',
          postalCode: '1260',
          addressCountry: 'DK',
        },
        openingHoursSpecification: [
          {
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: ['Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
            opens: '10:00',
            closes: '18:00',
          },
        ],
        contactPoint: {
          '@type': 'ContactPoint',
          telephone: '+4531128707',
          email: STUDIO_INFO.email,
          contactType: 'customer service',
          areaServed: ['DK', 'SE', 'NO', 'DE', 'EU'],
          availableLanguage: ['en', 'da'],
        },
      },
      {
        '@type': 'WebSite',
        '@id': ids.website,
        url: baseUrl,
        name: STUDIO_INFO.brand,
        description:
          'Catalogue Nº 07 — Copenhagen solid timber tables, steam-bent seating, modular walnut shelving, washi lighting, and travertine tables.',
        inLanguage: 'en-DK',
        publisher: { '@id': ids.organization },
      },
    ],
  };
}

export function buildBreadcrumbJsonLd(items: { name: string; path: string }[], idSuffix = '#breadcrumb') {
  const baseUrl = getBaseUrl();
  const lastPath = items[items.length - 1]?.path || '/';
  const cleanPageUrl = `${baseUrl}${lastPath === '/' ? '' : lastPath}`;

  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    '@id': `${cleanPageUrl}${idSuffix}`,
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: `${baseUrl}${item.path === '/' ? '' : item.path}`,
    })),
  };
}

export function buildWebPageJsonLd({
  type = 'WebPage',
  title,
  description,
  path,
  image,
  breadcrumbs,
}: {
  type?: 'WebPage' | 'CollectionPage' | 'AboutPage' | 'ContactPage';
  title: string;
  description: string;
  path: string;
  image?: string | StaticImageData;
  breadcrumbs?: { name: string; path: string }[];
}) {
  const baseUrl = getBaseUrl();
  const ids = getEntityIds(baseUrl);
  const pageUrl = `${baseUrl}${path === '/' ? '' : path}`;

  const node: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': type,
    '@id': `${pageUrl}#webpage`,
    url: pageUrl,
    name: title,
    description,
    inLanguage: 'en-DK',
    isPartOf: { '@id': ids.website },
    about: { '@id': ids.organization },
    publisher: { '@id': ids.organization },
  };

  if (image) {
    node.primaryImageOfPage = {
      '@type': 'ImageObject',
      url: resolveImageUrl(image, baseUrl),
    };
  }

  if (breadcrumbs && breadcrumbs.length > 0) {
    node.breadcrumb = { '@id': `${pageUrl}#breadcrumb` };
  }

  return node;
}

export function buildCatalogueCollectionJsonLd() {
  const baseUrl = getBaseUrl();
  const ids = getEntityIds(baseUrl);
  const pageUrl = `${baseUrl}/catalogue`;

  return {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    '@id': `${pageUrl}#collection`,
    url: pageUrl,
    name: `Seasonal Catalogue Nº 07 — ${STUDIO_INFO.brand}`,
    description:
      'Six seasonal Copenhagen workshop pieces crafted in Jutland oak, Porto wool, Normandy linen, walnut, kozo washi, and Roman travertine.',
    isPartOf: { '@id': ids.website },
    about: { '@id': ids.organization },
    mainEntity: {
      '@type': 'ItemList',
      numberOfItems: PRODUCT_LIST.length,
      itemListElement: PRODUCT_LIST.map((piece, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        name: `${piece.no} ${piece.name}`,
        url: `${baseUrl}/pieces/${piece.slug}`,
      })),
    },
  };
}

export function buildProductJsonLd(product: ProductSpec) {
  const baseUrl = getBaseUrl();
  const ids = getEntityIds(baseUrl);
  const productUrl = `${baseUrl}/pieces/${product.slug}`;
  const prices = product.variants.map(v => v.price);
  const lowPrice = Math.min(...prices);
  const highPrice = Math.max(...prices);
  const uniqueImages = Array.from(
    new Set([
      resolveImageUrl(product.image, baseUrl),
      ...product.variants.map(v => resolveImageUrl(v.image, baseUrl)),
      ...product.gallery.map(g => resolveImageUrl(g.src, baseUrl)),
    ])
  );

  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    '@id': `${productUrl}#product`,
    name: product.name,
    sku: product.sku,
    mpn: product.sku,
    category: product.category,
    description: product.description,
    url: productUrl,
    image: uniqueImages,
    brand: {
      '@type': 'Brand',
      name: STUDIO_INFO.brand,
      url: baseUrl,
    },
    manufacturer: { '@id': ids.organization },
    material: product.material,
    additionalProperty: [
      { '@type': 'PropertyValue', name: 'Dimensions (H × W × D)', value: product.dimensions },
      { '@type': 'PropertyValue', name: 'Weight', value: product.weight },
      { '@type': 'PropertyValue', name: 'Lead Time', value: product.lead },
      { '@type': 'PropertyValue', name: 'Warranty', value: product.warranty },
    ],
    offers: {
      '@type': 'AggregateOffer',
      priceCurrency: 'EUR',
      lowPrice: String(lowPrice),
      highPrice: String(highPrice),
      offerCount: product.variants.length,
      offers: product.variants.map(variant => ({
        '@type': 'Offer',
        name: `${product.name} — ${variant.label}`,
        sku: variant.sku,
        price: String(variant.price),
        priceCurrency: 'EUR',
        itemCondition: 'https://schema.org/NewCondition',
        availability:
          variant.lead === 'In stock'
            ? 'https://schema.org/InStock'
            : 'https://schema.org/MadeToOrder',
        url: productUrl,
        seller: { '@id': ids.organization },
      })),
    },
  };
}

export function buildFaqJsonLd(faqs: { q: string; a: string }[]) {
  const baseUrl = getBaseUrl();
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    '@id': `${baseUrl}/contact#faq`,
    mainEntity: faqs.map(item => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.a,
      },
    })),
  };
}

export function buildAboutPageJsonLd() {
  const baseUrl = getBaseUrl();
  const ids = getEntityIds(baseUrl);
  return {
    '@context': 'https://schema.org',
    '@type': 'AboutPage',
    '@id': `${baseUrl}/about#webpage`,
    name: `About the Workshop — ${STUDIO_INFO.brand}`,
    url: `${baseUrl}/about`,
    isPartOf: { '@id': ids.website },
    description:
      'Founded in 1987 on Refshaleøen, KANT Møbelfabrik builds and repairs eleven Copenhagen furniture pieces with a permanent four-person workshop team.',
    mainEntity: {
      '@type': 'Organization',
      '@id': ids.organization,
      name: STUDIO_INFO.brand,
      foundingDate: '1987',
      email: STUDIO_INFO.email,
      telephone: '+4531128707',
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Bredgade 24',
        addressLocality: 'København K',
        postalCode: '1260',
        addressCountry: 'DK',
      },
      employee: CRAFTSPEOPLE.map(person => ({
        '@type': 'Person',
        name: person.name,
        jobTitle: person.role,
      })),
    },
  };
}

export function buildProjectsCollectionJsonLd() {
  const baseUrl = getBaseUrl();
  const ids = getEntityIds(baseUrl);
  return {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    '@id': `${baseUrl}/projects#webpage`,
    name: `Projects & Case Studies — ${STUDIO_INFO.brand}`,
    url: `${baseUrl}/projects`,
    isPartOf: { '@id': ids.website },
    about: { '@id': ids.organization },
    description:
      'Documented Nordic residential, hospitality, and library interiors furnished with KANT Møbelfabrik solid oak tables, seating, and lighting.',
    mainEntity: {
      '@type': 'ItemList',
      numberOfItems: PROJECTS.length,
      itemListElement: PROJECTS.map((project, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        name: project.title,
        url: `${baseUrl}/projects/${project.slug}`,
      })),
    },
  };
}

export function buildProjectArticleJsonLd(project: ProjectCaseStudy) {
  const baseUrl = getBaseUrl();
  const ids = getEntityIds(baseUrl);
  const articleUrl = `${baseUrl}/projects/${project.slug}`;

  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    '@id': `${articleUrl}#article`,
    headline: project.title,
    description: project.summary,
    datePublished: `${project.year}-01-15`,
    dateModified: `${project.year}-06-01`,
    inLanguage: 'en-DK',
    image: [resolveImageUrl(project.image, baseUrl)],
    author: { '@id': ids.organization },
    publisher: { '@id': ids.organization },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `${articleUrl}#webpage`,
    },
    about: project.specifiedPieces.map(id => ({
      '@type': 'Product',
      '@id': `${baseUrl}/pieces/${id}#product`,
    })),
  };
}
