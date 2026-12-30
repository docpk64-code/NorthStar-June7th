import { useEffect } from 'react';
import { canonicalUrl, SITE_ORIGIN } from '../utils/urls';

import { offices, officePath, mapUrl } from '../data/offices';
import { areas } from '../data/areas';
import { OG_IMAGE, DOCTOR_ID, doctorSchema, medicalTopicFor, type Faq } from '../data/seo';

export default function SEOHead({ title, description, noindex = false, faqs = [] }: { title: string; description: string; noindex?: boolean; faqs?: Faq[] }) {
  const faqKey = JSON.stringify(faqs);
  useEffect(() => {
    const url = canonicalUrl(window.location.pathname);
    const currentOffice = offices.find(office => url === SITE_ORIGIN + officePath(office.id));
    const activeOffices = currentOffice ? (currentOffice.comingSoon ? [] : [currentOffice]) : offices.filter(office => !office.comingSoon);
    document.title = `${title} | NorthStar Implant Dentistry`;
    const meta = (key: string, value: string, attribute = 'name') => {
      let tag = document.querySelector<HTMLMetaElement>(`meta[${attribute}="${key}"]`);
      if (!tag) { tag = document.createElement('meta'); tag.setAttribute(attribute, key); document.head.appendChild(tag); }
      tag.content = value;
    };
    meta('description', description);
    meta('robots', noindex ? 'noindex, follow' : 'index, follow');
    meta('og:title', document.title, 'property');
    meta('og:description', description, 'property');
    meta('og:type', 'website', 'property');
    meta('og:url', url, 'property');
    meta('og:site_name', 'NorthStar Implant Dentistry', 'property');
    meta('og:locale', 'en_US', 'property');
    meta('og:image', OG_IMAGE.url, 'property');
    meta('og:image:secure_url', OG_IMAGE.url, 'property');
    meta('og:image:type', 'image/jpeg', 'property');
    meta('og:image:width', String(OG_IMAGE.width), 'property');
    meta('og:image:height', String(OG_IMAGE.height), 'property');
    meta('og:image:alt', OG_IMAGE.alt, 'property');
    meta('twitter:card', 'summary_large_image');
    meta('twitter:title', document.title);
    meta('twitter:description', description);
    meta('twitter:image', OG_IMAGE.url);
    meta('twitter:image:alt', OG_IMAGE.alt);
    const medicalTopic = noindex ? undefined : medicalTopicFor(window.location.pathname);
    const pageFaqs: Faq[] = noindex ? [] : JSON.parse(faqKey);
    document.querySelectorAll('link[rel="canonical"]').forEach(tag => tag.remove());
    if (!noindex) {
      const canonical = document.createElement('link'); canonical.rel = 'canonical'; canonical.href = url;
      document.head.appendChild(canonical);
    }
    document.querySelectorAll('script[id^="schema-northstar"]').forEach(tag => tag.remove());
    const schema = document.createElement('script');
    schema.id = 'schema-northstar'; schema.type = 'application/ld+json';
    schema.textContent = JSON.stringify({ '@context': 'https://schema.org', '@graph': [
      { '@type': 'MedicalOrganization', '@id': `${SITE_ORIGIN}/#organization`, name: 'NorthStar Implant Dentistry', legalName: 'NorthStar Implant Dentistry, P.C.', url: SITE_ORIGIN + '/', telephone: '+1-631-315-1400', logo: `${SITE_ORIGIN}/assets/northstar-orbit-wordmark-approved.png`, image: OG_IMAGE.url, slogan: 'Guiding Patients One Smile at a Time', founder: { '@id': DOCTOR_ID } },
      doctorSchema,
      ...(medicalTopic ? [{ '@type': 'MedicalWebPage', '@id': url + '#webpage', url, name: title, description, inLanguage: 'en-US', isPartOf: { '@type': 'WebSite', '@id': `${SITE_ORIGIN}/#website`, url: SITE_ORIGIN + '/', name: 'NorthStar Implant Dentistry' }, publisher: { '@id': `${SITE_ORIGIN}/#organization` }, reviewedBy: { '@id': DOCTOR_ID }, audience: { '@type': 'MedicalAudience', audienceType: 'Patient' }, about: { '@type': 'MedicalProcedure', name: medicalTopic }, primaryImageOfPage: { '@type': 'ImageObject', url: OG_IMAGE.url } }] : []),
      ...(pageFaqs.length ? [{ '@type': 'FAQPage', '@id': url + '#faq', url, mainEntity: pageFaqs.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) }] : []),
      ...(currentOffice ? [{ '@type': 'WebPage', '@id': url + '#webpage', url, name: title, description, ...(currentOffice.comingSoon ? {} : { mainEntity: { '@id': `${SITE_ORIGIN}/locations/#${currentOffice.id}` } }) }, { '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: SITE_ORIGIN + '/' }, { '@type': 'ListItem', position: 2, name: 'Locations', item: SITE_ORIGIN + '/locations/' }, { '@type': 'ListItem', position: 3, name: currentOffice.name, item: url }] }] : []),
      ...activeOffices.map(office => ({
        '@type': 'Dentist', '@id': `${SITE_ORIGIN}/locations/#${office.id}`,
        name: 'NorthStar Implant Dentistry', url: SITE_ORIGIN + officePath(office.id), hasMap: mapUrl(office), telephone: '+1-631-315-1400', image: OG_IMAGE.url, employee: { '@id': DOCTOR_ID }, ...(office.id === 'commack' ? { areaServed: areas.map(a => ({ '@type': 'City', name: `${a.name}, NY` })) } : {}),
        openingHoursSpecification: [{ '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'], opens: '09:00', closes: '20:00' }],
        description: 'Monday–Saturday, 9am–8pm. Sunday by appointment.',
        parentOrganization: { '@id': `${SITE_ORIGIN}/#organization` },
        address: { '@type': 'PostalAddress', streetAddress: office.street, addressLocality: office.city, addressRegion: 'NY', postalCode: office.zip, addressCountry: 'US' },
      })),
    ] });
    document.head.appendChild(schema);
  }, [title, description, noindex, faqKey]);
  return null;
}
