'use client';
import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { PROJECTS, ProjectCategory } from '@/lib/data';

const TYPOLOGIES: ('All' | ProjectCategory)[] = [
  'All',
  'Residential',
  'Hospitality',
  'Public & Studio',
];

export function ProjectsGallery() {
  const [filter, setFilter] = useState<'All' | ProjectCategory>('All');

  const items = filter === 'All' ? PROJECTS : PROJECTS.filter(p => p.category === filter);

  return (
    <section className="wrap sec-pad">
      <h2 className="sr-only">Documented Architectural Installations</h2>
      <div className="filter-bar">
        <div className="filter-tabs" role="tablist" aria-label="Filter projects by typology">
          {TYPOLOGIES.map(cat => (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={filter === cat}
              className={`filter-tab ${filter === cat ? 'active' : ''}`}
              onClick={() => setFilter(cat)}
            >
              {cat === 'All' ? `All projects (${PROJECTS.length})` : cat}
            </button>
          ))}
        </div>
        <span className="mono">
          Showing {items.length} of {PROJECTS.length} documented installations
        </span>
      </div>

      <div className="proj-grid">
        {items.map((project, idx) => (
          <article className="proj-card" key={project.slug}>
            <Link href={`/projects/${project.slug}`} className="proj-img block">
              <Image
                src={project.image}
                alt={project.imageAlt}
                width={1000}
                height={750}
                priority={idx < 2}
                loading={idx >= 2 ? 'lazy' : undefined}
                sizes="(max-width: 900px) 100vw, 48vw"
                referrerPolicy="no-referrer"
              />
            </Link>
            <span className="mono">
              {project.no} · {project.category} · {project.location} · {project.year}
            </span>
            <h3>
              <Link href={`/projects/${project.slug}`} className="hover:text-[var(--acc)] transition-colors">
                {project.title}
              </Link>
            </h3>
            <p>{project.summary}</p>
            <div className="flex items-center justify-between gap-4 pt-3 border-t border-[var(--line)]">
              <span className="mono">{project.deliverables.length} deliverables</span>
              <Link
                href={`/projects/${project.slug}`}
                className="mono underline underline-offset-4 hover:text-[var(--acc)]"
              >
                Read case study →
              </Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
