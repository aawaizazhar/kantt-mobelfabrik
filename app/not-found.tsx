import Link from 'next/link';
import type { Metadata } from 'next';
import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'Page not found — KANT Møbelfabrik',
  description: 'The requested room or catalogue page could not be located.',
  path: '/404',
});

export default function NotFound() {
  return (
    <main className="wrap sec-pad" style={{ minHeight: '65vh', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
      <div className="sec-top">
        <span className="mono">Unlisted page · 404</span>
        <span className="mono">Catalogue Nº 07</span>
      </div>
      <h1 className="text-5xl font-bold mb-4">This piece or room is not in the current catalogue.</h1>
      <p className="text-[var(--ink2)] max-w-xl mb-8">
        The page you are looking for may have been revised or removed. Return to the seasonal index or contact our Bredgade order desk.
      </p>
      <div className="flex flex-wrap gap-4">
        <Link href="/" className="btn-sq solid">
          Return to cover →
        </Link>
        <Link href="/catalogue" className="btn-sq">
          Browse catalogue
        </Link>
      </div>
    </main>
  );
}
