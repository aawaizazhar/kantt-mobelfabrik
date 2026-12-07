import type { Metadata } from 'next';
import type { StaticImageData } from 'next/image';
import { CRAFTSPEOPLE, PROJECTS, STUDIO_INFO, ProductSpec } from './data';

export function getBaseUrl(): string {
  const envUrl = process.env.APP_URL?.trim();
  if (envUrl && (envUrl.startsWith('https://') || envUrl.startsWith('http://'))) {
    return envUrl.replace(/\/+$/, '');
  }
  return 'https://kant.moebel';
}

interface PageMetaImage {
  url: string | StaticImageData;
  alt: string;
  width?: number;
  height?: number;
}

interface PageMetaOptions {
  title: string;
  description: string;
  path: string;
  type?: 'website' | 'article';
  image?: PageMetaImage;
  keywords?: string[];
}

export function buildMetadata({
  title,
  description,
  path,
  type = 'website',
  image,
  keywords,
}: PageMetaOptions): Metadata {
  const baseUrl = getBaseUrl();
  const normalizedPath = path === '/' ? '' : path;
  const canonicalUrl = `${baseUrl}${normalizedPath}`;
  const socialTitle = title.includes(STUDIO_INFO.brand)
    ? title
    : `${title} — ${STUDIO_INFO.brand}`;
  const resolvedImageUrl = image
    ? typeof image.url === 'string'
      ? image.url
      : image.url.src
    : undefined;
  const resolvedWidth =
    image?.width ??
    (image && typeof image.url !== 'string' ? image.url.width : 1200);
  const resolvedHeight =
    image?.height ??
    (image && typeof image.url !== 'string' ? image.url.height : 900);

  const ogImages =
    image && resolvedImageUrl
      ? [
          {
            url: resolvedImageUrl,
            width: resolvedWidth,
            height: resolvedHeight,
            alt: image.alt,
          },
        ]
      : undefined;

  return {
    title,
    description,
    keywords,
    metadataBase: new URL(baseUrl),
    alternates: {
      canonical: canonicalUrl,
    },
    robots: {
      index: true,
      follow: true,
    },
    openGraph: {
      title: socialTitle,
      description,
      url: canonicalUrl,
      siteName: STUDIO_INFO.brand,
      locale: 'en_DK',
      type,
      ...(ogImages ? { images: ogImages } : {}),
    },
    twitter: {
      card: 'summary_large_image',
      title: socialTitle,
      description,
      ...(resolvedImageUrl ? { images: [resolvedImageUrl] } : {}),
    },
  };
}

export function buildFurnitureStoreJsonLd() {
  const baseUrl = getBaseUrl();
  return {
    '@context': 'https://schema.org',
    '@type': 'FurnitureStore',
    name: STUDIO_INFO.brand,
    description:
      'Copenhagen furniture factory founded in 1987. Eleven pieces crafted in Jutland oak, Porto wool, Normandy linen, and Tivoli travertine.',
    url: baseUrl,
    telephone: '+4531128707',
    email: STUDIO_INFO.email,
    foundingDate: '1987',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Bredgade 24',
      addressLocality: 'København K',
      postalCode: '1260',
      addressCountry: 'DK',
    },
  };
}

export function buildProductJsonLd(product: ProductSpec) {
  const baseUrl = getBaseUrl();
  const imageUrl = typeof product.image === 'string' ? product.image : `${baseUrl}${product.image.src}`;
  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    sku: product.sku,
    description: product.description,
    image: imageUrl,
    brand: {
      '@type': 'Brand',
      name: STUDIO_INFO.brand,
    },
    material: product.material,
    offers: {
      '@type': 'Offer',
      price: String(product.price),
      priceCurrency: 'EUR',
      availability:
        product.lead === 'In stock'
          ? 'https://schema.org/InStock'
          : 'https://schema.org/MadeToOrder',
      url: `${baseUrl}/pieces/${product.slug}`,
    },
  };
}

export function buildBreadcrumbJsonLd(items: { name: string; path: string }[]) {
  const baseUrl = getBaseUrl();
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: `${baseUrl}${item.path === '/' ? '' : item.path}`,
    })),
  };
}

export function buildFaqJsonLd(faqs: { q: string; a: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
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
  return {
    '@context': 'https://schema.org',
    '@type': 'AboutPage',
    name: `About — ${STUDIO_INFO.brand}`,
    url: `${baseUrl}/about`,
    description:
      'Founded in 1987 on Refshaleøen, KANT Møbelfabrik builds and repairs eleven Copenhagen furniture pieces with a permanent four-person workshop team.',
    mainEntity: {
      '@type': 'Organization',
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
  return {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: `Projects & Case Studies — ${STUDIO_INFO.brand}`,
    url: `${baseUrl}/projects`,
    description:
      'Documented Nordic residential, hospitality, and library interiors furnished with KANT Møbelfabrik solid oak tables, seating, and lighting.',
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: PROJECTS.map((project, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        name: project.title,
        url: `${baseUrl}/projects/${project.slug}`,
      })),
    },
  };
}
