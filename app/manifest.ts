import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'KANT Møbelfabrik — Copenhagen Oak & Linen Furniture',
    short_name: 'KANT',
    description:
      'Copenhagen furniture factory founded in 1987. Catalogue Nº 07 in Jutland oak, Porto wool, Normandy linen, and Roman travertine.',
    start_url: '/',
    display: 'standalone',
    background_color: '#f1efe9',
    theme_color: '#161614',
    icons: [
      {
        src: '/icon.svg',
        sizes: 'any',
        type: 'image/svg+xml',
      },
      {
        src: '/apple-icon',
        sizes: '180x180',
        type: 'image/png',
      },
    ],
  };
}
