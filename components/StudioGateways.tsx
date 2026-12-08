import Image from 'next/image';
import Link from 'next/link';
import { IMAGES } from '@/lib/data';

const GATEWAYS = [
  {
    kicker: '03 · Craft & Materials',
    title: 'Four materials, steamed and pegged',
    summary:
      'Jutland oak seasoned outdoors for two winters, Porto wool bouclé, Normandy flax, and Tivoli travertine—with step-by-step workshop joinery notes.',
    href: '/craft',
    cta: 'Explore craft & process →',
    image: IMAGES.workshopSteam,
    alt: 'Steam-bent Jutland oak rail clamped on a workbench beside wool bouclé, flax linen, and travertine samples at Refshalevej',
  },
  {
    kicker: '04 · Architectural Projects',
    title: 'Delivered in residences & dining rooms',
    summary:
      'Case studies from a private reading library in Aarhus, a family townhouse in Frederiksberg, and a coastal inn in Skagen.',
    href: '/projects',
    cta: 'View case studies →',
    image: IMAGES.projectAarhus,
    alt: 'Aarhus reading room furnished with solid oak Tavola tables and walnut Stakk shelving',
  },
  {
    kicker: '05 · Workshop & Order Desk',
    title: 'Refshalevej bench & Bredgade showroom',
    summary:
      'Meet the craftspeople behind KANT since 1987, book a showroom viewing, request timber swatches, or inquire about custom dimensions.',
    href: '/about',
    cta: 'Read the workshop story →',
    image: IMAGES.showroomBredgade,
    alt: 'KANT Møbelfabrik Copenhagen showroom on Bredgade in natural northern light',
  },
];

export function StudioGateways() {
  return (
    <section className="wrap gateways">
      <h2 className="sr-only">Craft, Projects &amp; Workshop Dossiers</h2>
      <div className="sec-top" data-reveal>
        <span className="mono">03: Deeper in the catalogue</span>
        <Link href="/contact" className="mono hover:text-[var(--acc)] transition-colors">
          Order desk &amp; commissions →
        </Link>
      </div>
      <div className="gw-grid">
        {GATEWAYS.map((item, idx) => (
          <article
            className="gw-card"
            key={item.href}
            data-reveal
            style={{ '--d': `${idx * 0.08}s` } as React.CSSProperties}
          >
            <div>
              <Link href={item.href} className="gw-img block">
                <Image
                  src={item.image}
                  alt={item.alt}
                  width={800}
                  height={600}
                  loading="lazy"
                  sizes="(max-width: 640px) 100vw, (max-width: 1060px) 48vw, 32vw"
                  referrerPolicy="no-referrer"
                />
              </Link>
              <span className="mono block mb-2">{item.kicker}</span>
              <h3>
                <Link href={item.href} className="hover:text-[var(--acc)] transition-colors">
                  {item.title}
                </Link>
              </h3>
              <p>{item.summary}</p>
            </div>
            <Link href={item.href} className="gw-link">
              {item.cta}
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
}
