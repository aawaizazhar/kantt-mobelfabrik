import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { IMAGES, MATERIALS, PROCESS_STAGES, PRODUCT_CATALOGUE } from '@/lib/data';
import {
  buildBreadcrumbJsonLd,
  buildMetadata,
  buildWebPageJsonLd,
} from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'Craft & Materials — Oak & Joinery',
  description:
    'Explore KANT Møbelfabrik’s four core materials—Jutland oak, Porto wool bouclé, Normandy linen, and Tivoli travertine—and our Copenhagen workshop craft.',
  path: '/craft',
  image: {
    url: IMAGES.workshopSteam,
    width: 1200,
    height: 900,
    alt: 'Steam-bent oak armrest clamped on a beechwood joiner bench alongside wool bouclé, raw flax linen, and honed travertine samples in Copenhagen',
  },
  keywords: [
    'steam-bent oak furniture',
    'Jutland oak joinery',
    'Porto wool bouclé',
    'Normandy unbleached flax',
    'Tivoli travertine furniture',
  ],
});

export default function CraftPage() {
  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'Craft & Materials', path: '/craft' },
  ];
  const webPageJsonLd = buildWebPageJsonLd({
    title: 'Craft & Materials — Oak & Joinery — KANT Møbelfabrik',
    description:
      'Explore KANT Møbelfabrik’s four core materials—Jutland oak, Porto wool bouclé, Normandy linen, and Tivoli travertine—and our Copenhagen workshop craft.',
    path: '/craft',
    image: IMAGES.workshopSteam,
    breadcrumbs,
  });
  const breadcrumbJsonLd = buildBreadcrumbJsonLd(breadcrumbs);

  return (
    <main id="top">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <header className="wrap page-head">
        <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Craft & Materials' }]} />
        <div className="page-head-grid">
          <div>
            <span className="mono page-kicker">03 · Material Provenance &amp; Joinery</span>
            <h1 className="page-title">Four materials, steamed and pegged</h1>
          </div>
          <div>
            <p className="page-lead">
              We refuse synthetic veneers, particleboard cores, and chemical stain blockers. Every
              KANT piece relies on slow-grown European timber, unbleached textiles, raw linseed oil,
              and dry mechanical joints that any cabinetmaker can tighten fifty years from now.
            </p>
            <div className="page-meta-line">
              <span>24-month outdoor air drying</span>
              <span>·</span>
              <span>Zero polyurethane lacquer</span>
              <span>·</span>
              <span>Free lifetime joinery repairs</span>
            </div>
          </div>
        </div>
      </header>

      <section className="wrap sec-pad">
        <div className="case-grid">
          <div>
            <figure>
              <div className="cover-img">
                <Image
                  src={IMAGES.workshopSteam}
                  alt="Steam-bent oak armrest clamped on a beechwood joiner bench alongside wool bouclé, raw flax linen, and honed travertine samples in Copenhagen"
                  width={1200}
                  height={900}
                  priority
                  sizes="(max-width: 900px) 100vw, 45vw"
                  referrerPolicy="no-referrer"
                  style={{ width: '100%', aspectRatio: '4/3', objectFit: 'cover' }}
                />
              </div>
              <figcaption className="figcap">
                <b>Bench 02</b>
                <span>Steamed Jutland oak rail clamped beside wool bouclé, raw flax, and honed travertine samples on Refshalevej.</span>
              </figcaption>
            </figure>
          </div>
          <div className="case-body">
            <div className="case-block">
              <span className="mono block mb-2" style={{ color: 'var(--acc)' }}>
                Why repairability dictates construction
              </span>
              <h2>Built so old chairs can come home</h2>
              <p>
                Most modern chairs fail where glue meets short cross-grain wood or where foam
                collapses inside stapled upholstery. At KANT, structural curves are steam-bent so
                wood fibers stay continuous, and cushions zip cleanly off oak frames for airing or
                re-stuffing decades later.
              </p>
            </div>
            <div className="case-block">
              <h2>Borrow physical timber &amp; textile samples</h2>
              <p>
                Oak darkens under window light, and undyed bouclé feels different against bare hands
                than it reads on a screen. We post physical sample packets across Europe and lend
                full-size finish boards from Bredgade 24.
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <Link href="/contact?inquiry=Swatch+Sample+Request" className="btn-sq solid">
                  Request swatch packet →
                </Link>
                <Link href="/catalogue" className="btn-sq">
                  Browse the catalogue
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="band-paper2 sec-pad" id="materials">
        <div className="wrap">
          <h2 className="sr-only">Material Dossiers</h2>
          <div className="sec-top">
            <span className="mono">Material Dossiers · M.01 — M.04</span>
            <span className="mono">Four sources, unchanged since 1987</span>
          </div>
          <div className="mat-dossier">
            {MATERIALS.map(mat => (
              <article className="mat-dossier-card" key={mat.no}>
                <span className="mono" style={{ color: 'var(--acc)' }}>
                  {mat.no} · {mat.origin}
                </span>
                <h3>{mat.name}</h3>
                <p>{mat.shortDesc}</p>
                <dl className="mat-dl">
                  <div>
                    <dt>Provenance &amp; Grade</dt>
                    <dd>{mat.specification}</dd>
                  </div>
                  <div>
                    <dt>Patina Over Time</dt>
                    <dd>{mat.agingNote}</dd>
                  </div>
                  <div>
                    <dt>Workshop Care</dt>
                    <dd>{mat.careGuide}</dd>
                  </div>
                  <div>
                    <dt>Specified In</dt>
                    <dd className="flex flex-wrap gap-3 pt-1">
                      {mat.usedIn.map(id => {
                        const p = PRODUCT_CATALOGUE[id];
                        return (
                          <Link
                            key={id}
                            href={`/pieces/${p.slug}`}
                            className="mono underline underline-offset-4 hover:text-[var(--acc)]"
                          >
                            {p.no} {p.name}
                          </Link>
                        );
                      })}
                    </dd>
                  </div>
                </dl>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="wrap sec-pad" id="process">
        <h2 className="sr-only">Workshop Process</h2>
        <div className="sec-top">
          <span className="mono">Workshop Process · Refshalevej 167</span>
          <span className="mono">Four stages from boule to flat</span>
        </div>
        <div className="process-grid">
          {PROCESS_STAGES.map(stage => (
            <article className="process-card" key={stage.step}>
              <div className="process-head">
                <span className="mono" style={{ color: 'var(--acc)' }}>
                  Stage {stage.step}
                </span>
                <span className="mono">{stage.duration}</span>
              </div>
              <h3>{stage.title}</h3>
              <p className="font-medium text-[var(--ink)]">{stage.summary}</p>
              <p>{stage.detail}</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
