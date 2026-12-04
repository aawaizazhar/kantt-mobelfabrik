import type { Metadata } from 'next';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { ContactForm } from '@/components/ContactForm';
import { CopenhagenClock } from '@/components/CopenhagenClock';
import { FAQ } from '@/components/FAQ';
import { FAQS, STUDIO_INFO } from '@/lib/data';
import { buildBreadcrumbJsonLd, buildFaqJsonLd, buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'Contact & Order Desk — Showroom, Commissions & FAQ',
  description:
    'Contact KANT Møbelfabrik in Copenhagen to arrange showroom visits on Bredgade 24, request timber swatches, inquire about custom spans, or read shipping and assembly FAQs.',
  path: '/contact',
});

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ inquiry?: string; piece?: string }>;
}) {
  const { inquiry, piece } = await searchParams;
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'Contact & Order Desk', path: '/contact' },
  ]);
  const faqJsonLd = buildFaqJsonLd(FAQS);

  return (
    <main id="top">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <header className="wrap page-head">
        <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Contact & Order Desk' }]} />
        <div className="page-head-grid">
          <div>
            <span className="mono page-kicker">06 · Bredgade &amp; Refshalevej</span>
            <h1 className="page-title">Order Desk &amp; Commissions</h1>
          </div>
          <div>
            <p className="page-lead">
              Every inquiry lands directly with Freja and Henrik—never a ticketing queue. Write for
              bespoke dining table spans, architectural trade schedules, swatch packets, or repair
              intake.
            </p>
            <div className="page-meta-line">
              <span>Copenhagen local time: <CopenhagenClock /></span>
              <span>·</span>
              <span>{STUDIO_INFO.hours}</span>
            </div>
          </div>
        </div>
      </header>

      <section className="wrap sec-pad">
        <div className="contact-grid">
          <div>
            <div className="sec-top">
              <span className="mono">Direct Inquiry Form</span>
              <span className="mono">Validated server confirmation</span>
            </div>
            <ContactForm
              key={`${inquiry || ''}-${piece || ''}`}
              initialInquiry={inquiry}
              initialPiece={piece}
            />
          </div>

          <aside className="contact-aside">
            <div className="contact-card">
              <span className="mono block mb-2" style={{ color: 'var(--acc)' }}>
                Showroom &amp; Telephone
              </span>
              <h3>{STUDIO_INFO.showroomAddress}</h3>
              <p>
                Walk-ins welcome Tuesday–Saturday, 10:00–18:00 CET.
                <br />
                Telephone:{' '}
                <a href="tel:+4531128707" className="underline hover:text-[var(--acc)]">
                  {STUDIO_INFO.phone}
                </a>
                <br />
                Email:{' '}
                <a href={`mailto:${STUDIO_INFO.email}`} className="underline hover:text-[var(--acc)]">
                  {STUDIO_INFO.email}
                </a>
              </p>
            </div>

            <div className="contact-card">
              <span className="mono block mb-2">Workshop &amp; Repairs</span>
              <h3>{STUDIO_INFO.workshopAddress}</h3>
              <p>
                Timber selection, steam bending, and heirloom repairs happen on Refshaleøen. Please
                note preferred dates above to schedule a bench visit.
              </p>
            </div>

            <div className="contact-card">
              <span className="mono block mb-2">What happens next</span>
              <h3>Clear workshop response</h3>
              <p>
                1. You receive an immediate reference code upon submission.
                <br />
                2. Within one workshop day, we confirm timber availability, lead time, or swatch
                dispatch.
                <br />
                3. Delivery dates are booked directly with our two-person Copenhagen van team.
              </p>
            </div>
          </aside>
        </div>
      </section>

      <FAQ />
    </main>
  );
}
