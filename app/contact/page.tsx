import type { Metadata } from 'next';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { ContactForm } from '@/components/ContactForm';
import { CopenhagenClock } from '@/components/CopenhagenClock';
import { FAQ } from '@/components/FAQ';
import { FAQS, IMAGES, STUDIO_INFO } from '@/lib/data';
import {
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
  buildMetadata,
  buildWebPageJsonLd,
} from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'Order Desk, Showroom & FAQ',
  description:
    'Contact KANT Møbelfabrik in Copenhagen to visit the Bredgade 24 showroom, request timber swatches, inquire about custom spans, or read shipping FAQs.',
  path: '/contact',
  image: {
    url: IMAGES.showroomBredgade,
    width: 1600,
    height: 900,
    alt: 'KANT Møbelfabrik showroom on Bredgade 24 in Copenhagen',
  },
  keywords: [
    'KANT Møbelfabrik Copenhagen showroom',
    'Bredgade 24 furniture showroom',
    'bespoke Danish oak table inquiry',
    'furniture timber swatches Copenhagen',
  ],
});

export default function ContactPage() {
  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'Order Desk & Showroom', path: '/contact' },
  ];

  const webPageJsonLd = buildWebPageJsonLd({
    type: 'ContactPage',
    title: `Order Desk, Showroom & FAQ — ${STUDIO_INFO.brand}`,
    description:
      'Contact KANT Møbelfabrik in Copenhagen to visit the Bredgade 24 showroom, request timber swatches, inquire about custom spans, or read shipping FAQs.',
    path: '/contact',
    image: IMAGES.showroomBredgade,
    breadcrumbs,
  });
  const breadcrumbJsonLd = buildBreadcrumbJsonLd(breadcrumbs);
  const faqJsonLd = buildFaqJsonLd(FAQS);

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
            <ContactForm />
          </div>

          <aside className="contact-aside">
            <div className="contact-card">
              <span className="mono block mb-2" style={{ color: 'var(--acc)' }}>
                Showroom &amp; Telephone
              </span>
              <h2>{STUDIO_INFO.showroomAddress}</h2>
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
              <h2>{STUDIO_INFO.workshopAddress}</h2>
              <p>
                Timber selection, steam bending, and heirloom repairs happen on Refshaleøen. Please
                note preferred dates above to schedule a bench visit.
              </p>
            </div>

            <div className="contact-card">
              <span className="mono block mb-2">What happens next</span>
              <h2>Clear workshop response</h2>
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
