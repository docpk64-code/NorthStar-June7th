import { PageLayout } from './PageLayout';
import SiteLink from './components/SiteLink';
import GoogleReviewsLink from './components/GoogleReviewsLink';
import { areas, areaPath } from './data/areas';
import { offices, mapUrl, officeConsultationPath, officePath } from './data/offices';
import type { Faq } from './data/seo';

const commack = offices.find(o => o.id === 'commack')!;

function areaFaqs(name: string, miles: number): Faq[] {
  return [
    {
      q: `Where is the closest NorthStar office to ${name}?`,
      a: `Our Commack office at 283 Commack Road, Suite 130, Commack, NY 11725 is about ${miles} miles from ${name} in a straight line; driving distance is a little longer. On-site parking is available.`,
    },
    {
      q: 'What are the Commack office hours?',
      a: 'Monday through Saturday, 9am to 8pm, and Sunday by appointment. Call 631-315-1400 to confirm availability.',
    },
    {
      q: `What implant treatments can ${name} patients get in Commack?`,
      a: 'You can discuss replacing a single tooth, several missing teeth, a loose denture, or a full-arch restoration. NorthStar plans and provides both the implant surgery and your final teeth.',
    },
    {
      q: 'Is sedation available?',
      a: 'Yes. Options include local anesthesia, nitrous oxide, oral sedation, and IV sedation, chosen with you based on your procedure and medical history.',
    },
  ];
}

export default function AreaPage({ slug }: { slug: string }) {
  const area = areas.find(a => a.slug === slug)!;
  const consult = officeConsultationPath('commack');
  return (
    <PageLayout
      kicker={`Serving ${area.name} from Commack`}
      title={`Dental Implants near ${area.name}, NY`}
      subtitle={`Implant consultations, full-arch treatment, and second opinions with Dr. Peter Kampf, about ${area.miles} miles from ${area.name} at our Commack office.`}
      description={`Dental implants near ${area.name}, NY. See Dr. Peter Kampf at NorthStar's Commack office, 283 Commack Road — about ${area.miles} miles away. Mon–Sat 9am–8pm. 631-315-1400.`}
      ctaLabel="Request a Consultation in Commack"
      ctaHref={consult}
      faqs={areaFaqs(area.name, area.miles)}
    >
      <section className="page-section">
        <p className="page-kicker">Getting here</p>
        <h2>From {area.name} to our Commack office</h2>
        <p>{area.note}</p>
        <address style={{ fontStyle: 'normal', lineHeight: 1.8 }}>
          <strong>NorthStar Implant Dentistry — Commack</strong><br />
          {commack.street}<br />{commack.city}, NY {commack.zip}
        </address>
        <p>Monday–Saturday: 9am–8pm · Sunday by appointment · <a href="tel:6313151400">631-315-1400</a></p>
        <p>
          <a href={mapUrl(commack)} target="_blank" rel="noreferrer">Get directions ↗</a>
          {' · '}
          <SiteLink href={officePath('commack')}>Commack office details</SiteLink>
        </p>
      </section>

      <section className="page-section">
        <p className="page-kicker">How we can help</p>
        <h2>Implant care for {area.name} patients</h2>
        <p>
          NorthStar Implant Dentistry focuses on dental implants, from the first evaluation to your final teeth.
          Our team plans and provides both the implant surgery and the crown, bridge, or full-arch restoration.
        </p>
        <ul>
          <li><SiteLink href="/dental-implants/">Single and multiple tooth implants</SiteLink></li>
          <li><SiteLink href="/full-arch/">Full-arch implants</SiteLink>, with a prototype stage so you can try your new smile before the final teeth</li>
          <li><SiteLink href="/specialized/cant-get-implants/">Options for severe bone loss</SiteLink>, including for patients told they are not candidates elsewhere</li>
          <li><SiteLink href="/specialized/botched-smile/">Second opinions on failing or loose implants</SiteLink></li>
          <li><SiteLink href="/sedation/">Sedation options</SiteLink> for anxious patients and longer procedures</li>
        </ul>
        <p>
          Wondering about cost? <SiteLink href="/implant-cost-financing/">See what a written implant estimate should include</SiteLink>, and bring your insurance information to your consultation.
        </p>
      </section>

      <section className="page-section">
        <p className="page-kicker">Your implant dentist</p>
        <h2>Meet Dr. Peter Kampf</h2>
        <p>
          Dr. Kampf graduated from New York University College of Dentistry in 1992, completed a fellowship in Oral and
          Maxillofacial Surgery at Columbia Presbyterian Medical Center, and a two-year fellowship in Implant Dentistry at
          Brookdale Medical Center. <SiteLink href="/about/">Read his full background →</SiteLink>
        </p>
      </section>

      <GoogleReviewsLink />

      <section className="page-section">
        <h2>Other Long Island communities we serve</h2>
        <nav className="office-nav" aria-label="Other communities" style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem' }}>
          {areas.filter(a => a.slug !== area.slug).map(a => (
            <SiteLink key={a.slug} href={areaPath(a.slug)}>{a.name}</SiteLink>
          ))}
        </nav>
        <p style={{ marginTop: '1rem' }}>
          In New York City, visit us in <SiteLink href={officePath('manhattan')}>Manhattan</SiteLink> or{' '}
          <SiteLink href={officePath('briarwood')}>Briarwood, Queens</SiteLink>.
        </p>
      </section>
    </PageLayout>
  );
}
