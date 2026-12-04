import type { Metadata } from 'next';
import Link from 'next/link';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { ProjectsGallery } from '@/components/ProjectsGallery';
import { buildBreadcrumbJsonLd, buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'Projects & Case Studies — In Situ Installations',
  description:
    'Documented residential, hospitality, and private library installations featuring KANT Møbelfabrik solid oak tables, seating, lighting, and shelving.',
  path: '/projects',
});

export default function ProjectsPage() {
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'Projects', path: '/projects' },
  ]);

  return (
    <main id="top">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <header className="wrap page-head">
        <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Projects' }]} />
        <div className="page-head-grid">
          <div>
            <span className="mono page-kicker">04 · Delivered &amp; Documented</span>
            <h1 className="page-title">In Situ &amp; Case Studies</h1>
          </div>
          <div>
            <p className="page-lead">
              How our eleven pieces behave outside the workshop—across coastal inns, working art
              libraries, and family apartments. Each study records spatial constraints, joinery
              decisions, and long-term wear.
            </p>
            <div className="page-meta-line">
              <span>Denmark &amp; Scandinavia</span>
              <span>·</span>
              <span>Residential &amp; trade commissions</span>
            </div>
          </div>
        </div>
      </header>

      <ProjectsGallery />

      <section className="band-paper2 sec-pad">
        <div className="wrap flex flex-wrap items-center justify-between gap-6">
          <div>
            <span className="mono block mb-2" style={{ color: 'var(--acc)' }}>
              Specifying for a residence or studio?
            </span>
            <h2 className="font-bold text-2xl">Send floor plans directly to Kasper at the bench</h2>
          </div>
          <Link href="/contact?inquiry=Trade+%26+Architectural+Spec" className="btn-sq solid">
            Start a trade inquiry →
          </Link>
        </div>
      </section>
    </main>
  );
}
