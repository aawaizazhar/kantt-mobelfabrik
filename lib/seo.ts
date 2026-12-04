import type { Metadata } from 'next';
import { STUDIO_INFO, ProductSpec } from './data';

export function getBaseUrl(): string {
  const envUrl = process.env.APP_URL?.trim();
  if (envUrl && (envUrl.startsWith('https://') || envUrl.startsWith('http://'))) {
    return envUrl.replace(/\/+$/, '');
  }
  return 'https://kant.moebel';
}

interface PageMetaOptions {
  title: string;
  description: string;
  path: string;
  type?: 'website' | 'article';
}

export function buildMetadata({ title, description, path, type = 'website' }: PageMetaOptions): Metadata {
  const baseUrl = getBaseUrl();
  const normalizedPath = path === '/' ? '' : path;
  const canonicalUrl = `${baseUrl}${normalizedPath}`;

  return {
    title,
    description,
    metadataBase: new URL(baseUrl),
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      siteName: STUDIO_INFO.brand,
      locale: 'en_DK',
      type,
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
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
