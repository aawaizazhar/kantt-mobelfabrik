import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { CRAFTSPEOPLE, IMAGES, STUDIO_INFO, TIMELINE } from '@/lib/data';
import { buildAboutPageJsonLd, buildBreadcrumbJsonLd, buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'About the Workshop — Est. 1987',
  description:
    'Founded on Refshaleøen in 1987, KANT Møbelfabrik builds and repairs eleven Copenhagen furniture pieces. Meet our workshop team or visit Bredgade 24.',
  path: '/about',
  type: 'website',
  image: {
    url: IMAGES.showroomBredgade,
    width: 1600,
    height: 900,
    alt: 'KANT Møbelfabrik showroom on Bredgade 24 in Copenhagen',
  },
  keywords: [
    'KANT Møbelfabrik',
    'Copenhagen furniture workshop',
    'Danish cabinetmakers',
    'Refshaleøen workshop',
    'Bredgade showroom',
    'heirloom furniture repair',
  ],
});

export default function AboutPage() {
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
  ]);
  const aboutPageJsonLd = buildAboutPageJsonLd();

  return (
    <main id="top">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutPageJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <header className="wrap page-head">
        <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'About' }]} />
        <div className="page-head-grid">
          <div>
            <span className="mono page-kicker">
              05 · Founded {STUDIO_INFO.founded} · København
            </span>
            <h1 className="page-title">Revised like a dictionary, never seasonally</h1>
          </div>
          <div>
            <p className="page-lead">
              KANT began in a former shipyard storage bay on Refshaleøen in 1987. Rather than
              chasing annual trade-fair novelty, we maintain eleven core pieces—improving a tenon
              angle or textile weave only when thirty years of repair notes prove a flaw.
            </p>
            <div className="page-meta-line">
              <span>Showroom: {STUDIO_INFO.showroomAddress}</span>
              <span>·</span>
              <span>Bench: {STUDIO_INFO.workshopAddress}</span>
            </div>
          </div>
        </div>
      </header>

      <section className="wrap sec-pad">
        <figure className="mb-12">
          <div className="cover-img">
            <Image
              src={IMAGES.showroomBredgade}
              alt="KANT Møbelfabrik showroom on Bredgade 24 in Copenhagen"
              width={1600}
              height={900}
              priority
              sizes="100vw"
              referrerPolicy="no-referrer"
              style={{ width: '100%', aspectRatio: '16/9', objectFit: 'cover' }}
            />
          </div>
          <figcaption className="figcap">
            <b>Showroom</b>
            <span>Bredgade 24, København K. Open Tuesday through Saturday for seating trials and timber samples.</span>
          </figcaption>
        </figure>

        <h2 className="sr-only">Workshop Leadership &amp; Bench Team</h2>
        <div className="sec-top">
          <span className="mono">Workshop Leadership &amp; Bench Team</span>
          <span className="mono">Four people answering every order</span>
        </div>
        <div className="team-grid">
          {CRAFTSPEOPLE.map(person => (
            <article className="team-card" key={person.name}>
              <span className="mono" style={{ color: 'var(--acc)' }}>
                {person.tenure}
              </span>
              <h3>{person.name}</h3>
              <span className="team-role">{person.role}</span>
              <p>{person.bio}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="band-paper2 sec-pad">
        <div className="wrap">
          <h2 className="sr-only">Workshop Chronology</h2>
          <div className="sec-top">
            <span className="mono">Chronology · 1987 — 2025</span>
            <span className="mono">Four slow revisions</span>
          </div>
          <div className="timeline-list">
            {TIMELINE.map(item => (
              <div className="timeline-row" key={item.year}>
                <span className="timeline-year tabular-nums">{item.year}</span>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.note}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="wrap sec-pad">
        <h2 className="sr-only">Showroom &amp; Workshop Addresses</h2>
        <div className="sec-top">
          <span className="mono">Refshalevej Bench vs. Bredgade Showroom</span>
          <Link href="/contact" className="mono hover:text-[var(--acc)]">
            Book a workshop visit →
          </Link>
        </div>
        <div className="piece-notes-grid">
          <div className="note">
            <h3>
              <span className="sq" aria-hidden="true"></span>{STUDIO_INFO.showroomAddress}
            </h3>
            <p>
              Our quiet street-level room in Frederiksstaden carries all six seasonal pieces in
              current finishes. Drop in Tuesday to Saturday, 10:00–18:00, to test seat depth or
              collect linen and oak boards overnight.
            </p>
          </div>
          <div className="note">
            <h3>
              <span className="sq" aria-hidden="true"></span>{STUDIO_INFO.workshopAddress}
            </h3>
            <p>
              Our steam-bending vats, drying racks, and restoration benches sit out on Refshaleøen.
              Visits are by appointment so Henrik or Kasper can walk you through rough boules and
              live joinery assemblies.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
