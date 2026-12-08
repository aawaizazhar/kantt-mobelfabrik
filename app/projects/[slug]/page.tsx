import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { Lightbox } from '@/components/Lightbox';
import { PROJECTS, PRODUCT_CATALOGUE } from '@/lib/data';
import {
  buildBreadcrumbJsonLd,
  buildMetadata,
  buildProjectArticleJsonLd,
  buildWebPageJsonLd,
} from '@/lib/seo';

export function generateStaticParams() {
  return PROJECTS.map(p => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = PROJECTS.find(p => p.slug === slug);
  if (!project) {
    return buildMetadata({
      title: 'Project not found',
      description: 'Requested architectural case study could not be located.',
      path: `/projects/${slug}`,
      noIndex: true,
    });
  }

  return buildMetadata({
    title: `${project.title} — Case Study`,
    description: `${project.summary} Location: ${project.location}.`,
    path: `/projects/${project.slug}`,
    type: 'article',
    image: {
      url: project.image,
      width: 1200,
      height: 900,
      alt: project.imageAlt,
    },
    keywords: [
      project.title,
      project.category,
      project.location,
      'KANT Møbelfabrik case study',
    ],
  });
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = PROJECTS.find(p => p.slug === slug);
  if (!project) {
    notFound();
  }

  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'Projects', path: '/projects' },
    { name: project.title, path: `/projects/${project.slug}` },
  ];
  const webPageJsonLd = buildWebPageJsonLd({
    title: `${project.title} — Case Study — KANT Møbelfabrik`,
    description: `${project.summary} Location: ${project.location}.`,
    path: `/projects/${project.slug}`,
    image: project.image,
    breadcrumbs,
  });
  const articleJsonLd = buildProjectArticleJsonLd(project);
  const breadcrumbJsonLd = buildBreadcrumbJsonLd(breadcrumbs);

  const specified = project.specifiedPieces.map(id => PRODUCT_CATALOGUE[id]).filter(Boolean);

  return (
    <main id="top">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <header className="wrap page-head">
        <Breadcrumbs
          items={[
            { label: 'Home', href: '/' },
            { label: 'Projects', href: '/projects' },
            { label: project.title },
          ]}
        />
        <div className="page-head-grid">
          <div>
            <span className="mono page-kicker">
              {project.no} · {project.category} · {project.year}
            </span>
            <h1 className="page-title">{project.title}</h1>
          </div>
          <div>
            <p className="page-lead">{project.summary}</p>
            <div className="page-meta-line">
              <span>Client: {project.client}</span>
              <span>·</span>
              <span>{project.location}</span>
            </div>
          </div>
        </div>
      </header>

      <section className="wrap sec-pad">
        <div className="case-grid">
          <div>
            <Lightbox aspectRatio="4/3">
              <div className="cover-img">
                <Image
                  src={project.image}
                  alt={project.imageAlt}
                  width={1200}
                  height={900}
                  priority
                  sizes="(max-width: 900px) 100vw, 45vw"
                  referrerPolicy="no-referrer"
                  style={{ width: '100%', aspectRatio: '4/3', objectFit: 'cover' }}
                />
              </div>
            </Lightbox>
            <div className="figcap">
              <b>{project.no}</b>
              <span>
                {project.location} · {project.client}
              </span>
            </div>

            <div className="mt-8 border-t border-[var(--ink)] pt-4">
              <span className="mono block mb-3">Workshop Deliverables</span>
              <ul className="flex flex-col gap-2">
                {project.deliverables.map(item => (
                  <li key={item} className="flex items-center gap-2.5 text-sm text-[var(--ink2)]">
                    <span className="sq" aria-hidden="true"></span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="case-body">
            <div className="case-block">
              <h2>01. Spatial Challenge</h2>
              <p>{project.challenge}</p>
            </div>
            <div className="case-block">
              <h2>02. Workshop Approach &amp; Execution</h2>
              <p>{project.approach}</p>
            </div>
            <div className="case-block">
              <h2>03. Observed Outcome</h2>
              <p>{project.outcome}</p>
            </div>
            <div className="case-block">
              <h2>04. Specified KANT Pieces</h2>
              <div className="flex flex-wrap gap-3 mt-3">
                {specified.map(piece => (
                  <Link key={piece.id} href={`/pieces/${piece.slug}`} className="btn-sq">
                    {piece.no}: {piece.name} →
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="band-paper2 sec-pad">
        <div className="wrap flex flex-wrap items-center justify-between gap-6">
          <div>
            <span className="mono block mb-1">Next step</span>
            <h2 className="font-bold text-2xl">Planning a similar room or architectural brief?</h2>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href="/contact?inquiry=Trade+%26+Architectural+Spec" className="btn-sq solid">
              Discuss a project →
            </Link>
            <Link href="/projects" className="btn-sq">
              Back to all projects
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
