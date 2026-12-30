import { SITE_ORIGIN, routeKey } from '../utils/urls';

export type Faq = { q: string; a: string };

export const OG_IMAGE = {
  url: `${SITE_ORIGIN}/og/northstar-og.jpg`,
  width: 1200,
  height: 630,
  alt: 'NorthStar Implant Dentistry — dental implants and full-arch treatment with Dr. Peter Kampf in Briarwood, Manhattan and Commack',
};

export const DOCTOR_ID = `${SITE_ORIGIN}/about/#dr-peter-kampf`;

/** Dr. Kampf, as described on the About page. Keep in sync with src/pages.tsx (AboutPage). */
export const doctorSchema = {
  '@type': 'Person',
  '@id': DOCTOR_ID,
  name: 'Dr. Peter R. Kampf',
  honorificSuffix: 'DDS',
  jobTitle: 'Founder and implant dentist',
  url: `${SITE_ORIGIN}/about/`,
  image: `${SITE_ORIGIN}/assets/dr-peter-kampf-balanced.jpg`,
  worksFor: { '@id': `${SITE_ORIGIN}/#organization` },
  knowsAbout: ['Dental implants', 'Full-arch implant dentistry', 'Bone grafting', 'Oral surgery', 'Full mouth reconstruction'],
  alumniOf: [
    { '@type': 'CollegeOrUniversity', name: 'New York University College of Dentistry' },
    { '@type': 'Hospital', name: 'Columbia Presbyterian Medical Center' },
    { '@type': 'Hospital', name: 'Brookdale Medical Center' },
  ],
  hasCredential: [
    { '@type': 'EducationalOccupationalCredential', credentialCategory: 'degree', name: 'Doctor of Dental Surgery (DDS), New York University College of Dentistry, 1992' },
    { '@type': 'EducationalOccupationalCredential', credentialCategory: 'fellowship', name: 'One-year fellowship in Oral and Maxillofacial Surgery, Columbia Presbyterian Hospital' },
    { '@type': 'EducationalOccupationalCredential', credentialCategory: 'fellowship', name: 'Two-year fellowship in Implant Dentistry, Brookdale Medical Center' },
  ],
};

/**
 * Treatment pages that should be marked up as MedicalWebPage.
 * Key = route without trailing slash; value = the procedure the page is about.
 */
export const medicalTopics: Record<string, string> = {
  '/dental-implants': 'Dental implant treatment',
  '/full-arch': 'Full-arch dental implant restoration',
  '/segmented-full-arch-bridges': 'Segmented full-arch implant bridges and FP1 restorations',
  '/implant-cost-financing': 'Dental implant treatment',
  '/implant-treatment-examples': 'Dental implant treatment',
  '/wisdom-teeth': 'Wisdom tooth extraction',
  '/sedation': 'Dental sedation and anesthesia',
  '/procedure/tooth-extractions': 'Tooth extraction',
  '/procedure/bone-grafting': 'Dental bone grafting',
  '/procedure/sinus-lifts': 'Sinus lift (sinus augmentation)',
  '/procedure/implant-placement': 'Dental implant placement',
  '/procedure/ridge-preservation': 'Alveolar ridge preservation',
  '/procedure/restorative-coordination': 'Implant restoration',
  '/procedure/full-mouth-reconstruction': 'Full mouth reconstruction',
  '/procedure/oral-medicine-pathology': 'Oral medicine, oral biopsy, and medically focused dental care',
  '/procedure/pre-prosthetic-surgery': 'Pre-prosthetic oral surgery',
  '/procedure/impacted-unerupted-teeth': 'Impacted tooth management',
  '/procedure/maxillary-expansion-marpe': 'Miniscrew-assisted rapid palatal expansion (MARPE)',
  '/specialized/cant-get-implants': 'Dental implants for severe jawbone loss',
  '/specialized/botched-smile': 'Failed dental implant evaluation and revision',
  '/specialized/sub-periosteal-implant': 'Subperiosteal dental implant',
};

export const medicalTopicFor = (path: string) => medicalTopics[routeKey(path)];
