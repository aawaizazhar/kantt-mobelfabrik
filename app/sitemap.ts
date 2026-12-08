import type { MetadataRoute } from 'next';
import { IMAGES, PRODUCT_LIST, PROJECTS } from '@/lib/data';
import { getBaseUrl, resolveImageUrl } from '@/lib/seo';

const CATALOGUE_LAST_MODIFIED = new Date('2025-11-15T00:00:00Z');
const STUDIO_LAST_MODIFIED = new Date('2025-10-01T00:00:00Z');

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = getBaseUrl();

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: `${baseUrl}`,
      lastModified: CATALOGUE_LAST_MODIFIED,
      changeFrequency: 'weekly',
      priority: 1,
      images: [
        resolveImageUrl(IMAGES.nord, baseUrl),
        resolveImageUrl(IMAGES.showroomBredgade, baseUrl),
      ],
    },
    {
      url: `${baseUrl}/catalogue`,
      lastModified: CATALOGUE_LAST_MODIFIED,
      changeFrequency: 'weekly',
      priority: 0.9,
      images: [
        resolveImageUrl(IMAGES.tavola, baseUrl),
        resolveImageUrl(IMAGES.nord, baseUrl),
        resolveImageUrl(IMAGES.mira, baseUrl),
      ],
    },
    {
      url: `${baseUrl}/craft`,
      lastModified: STUDIO_LAST_MODIFIED,
      changeFrequency: 'monthly',
      priority: 0.8,
      images: [resolveImageUrl(IMAGES.workshopSteam, baseUrl)],
    },
    {
      url: `${baseUrl}/projects`,
      lastModified: CATALOGUE_LAST_MODIFIED,
      changeFrequency: 'monthly',
      priority: 0.8,
      images: [resolveImageUrl(IMAGES.projectAarhus, baseUrl)],
    },
    {
      url: `${baseUrl}/about`,
      lastModified: STUDIO_LAST_MODIFIED,
      changeFrequency: 'monthly',
      priority: 0.7,
      images: [resolveImageUrl(IMAGES.showroomBredgade, baseUrl)],
    },
    {
      url: `${baseUrl}/contact`,
      lastModified: STUDIO_LAST_MODIFIED,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
  ];

  const pieceRoutes: MetadataRoute.Sitemap = PRODUCT_LIST.map(piece => ({
    url: `${baseUrl}/pieces/${piece.slug}`,
    lastModified: CATALOGUE_LAST_MODIFIED,
    changeFrequency: 'monthly',
    priority: 0.85,
    images: Array.from(
      new Set([
        resolveImageUrl(piece.image, baseUrl),
        ...piece.variants.map(v => resolveImageUrl(v.image, baseUrl)),
      ])
    ),
  }));

  const projectRoutes: MetadataRoute.Sitemap = PROJECTS.map(project => ({
    url: `${baseUrl}/projects/${project.slug}`,
    lastModified: new Date(`${project.year}-06-01T00:00:00Z`),
    changeFrequency: 'monthly',
    priority: 0.75,
    images: [resolveImageUrl(project.image, baseUrl)],
  }));

  return [...staticRoutes, ...pieceRoutes, ...projectRoutes];
}
