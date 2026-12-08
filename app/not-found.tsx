import type { Metadata } from 'next';
import Link from 'next/link';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { STUDIO_INFO } from '@/lib/data';

export const metadata: Metadata = {
  title: 'Page not found',
  description:
    'The requested page could not be found in Catalogue Nº 07. Return to the KANT Møbelfabrik catalogue, craft dossiers, or Copenhagen order desk.',
  robots: {
    index: false,
    follow: true,
  },
};

export default function NotFound() {
  return (
    <main id="top">
      <header className="wrap page-head">
        <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: '404 · Not Found' }]} />
        <div className="page-head-grid">
          <div>
            <span className="mono page-kicker">404 · Index Entry Missing</span>
            <h1 className="page-title">This bench mark does not exist</h1>
          </div>
          <div>
            <p className="page-lead">
              The catalogue plate or specification URL you requested has moved or never existed in{' '}
              {STUDIO_INFO.issue}. Use the workshop links below to return to the current seasonal
              archive.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/" className="btn-sq solid">
                Return to cover →
              </Link>
              <Link href="/catalogue" className="btn-sq">
                Browse Catalogue Nº 07
              </Link>
              <Link href="/contact" className="btn-sq">
                Contact order desk
              </Link>
            </div>
          </div>
        </div>
      </header>
    </main>
  );
}
