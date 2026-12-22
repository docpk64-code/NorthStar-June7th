import PatientConcierge from './components/PatientConcierge';
import { preferredLanguage } from './utils/websiteLanguage';
/**
 * Root.tsx — Simple custom router using browser history API.
 * No react-router-dom needed. Works perfectly in StackBlitz.
 *
 * Pages are lazy-loaded so the initial bundle (homepage) doesn't have to
 * download every page's code/images up front.
 */
import React, { Suspense, lazy, useState, useEffect, useCallback } from 'react';
import App from './App';
import SEOHead from './components/SEOHead';
import { routeKey, pagePath } from './utils/urls';

import { articles, articlePath } from './data/education';
const EducationLibraryPage = lazy(() => import('./EducationPages').then(m => ({ default: m.EducationLibraryPage })));
const EducationArticlePage = lazy(() => import('./EducationPages').then(m => ({ default: m.EducationArticlePage })));

const HomeCarePage = lazy(() => import('./HomeCarePage'));

const SmilePreviewPage = lazy(() => import('./SmilePreviewPage'));

const IntakePage = lazy(() => import('./IntakePage'));
const ConsentPage = lazy(() => import('./ConsentPage'));
const HipaaPage = lazy(() => import('./HipaaPage'));
const OfficePage = lazy(() => import('./OfficePage'));
const AreaPage = lazy(() => import('./AreaPage'));
const ImplantFinancingPage = lazy(() => import('./ImplantPatientPages').then(m => ({ default: m.ImplantFinancingPage })));
const ImplantExamplesPage = lazy(() => import('./ImplantPatientPages').then(m => ({ default: m.ImplantExamplesPage })));

const AboutPage = lazy(() => import('./pages').then(m => ({ default: m.AboutPage })));
const ProceduresPage = lazy(() => import('./pages').then(m => ({ default: m.ProceduresPage })));
const DentalImplantsPage = lazy(() => import('./pages').then(m => ({ default: m.DentalImplantsPage })));
const SegmentedBridgesPage = lazy(() => import('./SegmentedBridgesPage'));
const FullArchPage = lazy(() => import('./pages').then(m => ({ default: m.FullArchPage })));
const WisdomTeethPage = lazy(() => import('./pages').then(m => ({ default: m.WisdomTeethPage })));
const SedationPage = lazy(() => import('./pages').then(m => ({ default: m.SedationPage })));
const PatientInfoPage = lazy(() => import('./pages').then(m => ({ default: m.PatientInfoPage })));
const TechnologyPage = lazy(() => import('./pages').then(m => ({ default: m.TechnologyPage })));
const ContactPage = lazy(() => import('./pages').then(m => ({ default: m.ContactPage })));
const LocationsPage = lazy(() => import('./pages').then(m => ({ default: m.LocationsPage })));
const PatientFormsPage = lazy(() => import('./pages').then(m => ({ default: m.PatientFormsPage })));
const ToothExtractionsPage = lazy(() => import('./pages').then(m => ({ default: m.ToothExtractionsPage })));
const BoneGraftingPage = lazy(() => import('./pages').then(m => ({ default: m.BoneGraftingPage })));
const SinusLiftsPage = lazy(() => import('./pages').then(m => ({ default: m.SinusLiftsPage })));
const ImplantPlacementPage = lazy(() => import('./pages').then(m => ({ default: m.ImplantPlacementPage })));
const RidgePreservationPage = lazy(() => import('./pages').then(m => ({ default: m.RidgePreservationPage })));
const RestorativeCoordPage = lazy(() => import('./pages').then(m => ({ default: m.RestorativeCoordPage })));
const FullMouthReconPage = lazy(() => import('./pages').then(m => ({ default: m.FullMouthReconPage })));
const OralMedPathologyPage = lazy(() => import('./pages').then(m => ({ default: m.OralMedPathologyPage })));
const PreProstheticSurgPage = lazy(() => import('./pages').then(m => ({ default: m.PreProstheticSurgPage })));
const ImpactedTeethPage = lazy(() => import('./pages').then(m => ({ default: m.ImpactedTeethPage })));
const MaxillaryExpansionPage = lazy(() => import('./pages').then(m => ({ default: m.MaxillaryExpansionPage })));
const CantGetImplantsPage = lazy(() => import('./pages').then(m => ({ default: m.CantGetImplantsPage })));
const BotchedSmilePage = lazy(() => import('./pages').then(m => ({ default: m.BotchedSmilePage })));
const SubPeriostealImplantPage = lazy(() => import('./pages').then(m => ({ default: m.SubPeriostealImplantPage })));
const HydraFacialPage = lazy(() => import('./pages').then(m => ({ default: m.HydraFacialPage })));
const FacialEstheticsPage = lazy(() => import('./FacialEstheticsPage'));
const EmfacePage = lazy(() => import('./pages').then(m => ({ default: m.EmfacePage })));
const TermsPage = lazy(() => import('./pages').then(m => ({ default: m.TermsPage })));

const ROUTES: Record<string, React.ReactElement> = {
  '/': <App />,
  '/smile-preview': <SmilePreviewPage />,
  '/about': <AboutPage />,
  '/education': <EducationLibraryPage />,
  '/procedures': <ProceduresPage />,
  '/dental-implants': <DentalImplantsPage />,
  '/full-arch': <FullArchPage />,
  '/segmented-full-arch-bridges': <SegmentedBridgesPage />,
  '/implant-cost-financing': <ImplantFinancingPage />,
  '/implant-treatment-examples': <ImplantExamplesPage />,
  '/wisdom-teeth': <WisdomTeethPage />,
  '/sedation': <SedationPage />,
  '/patient-information': <PatientInfoPage />,
  '/home-care': <HomeCarePage />,
  '/patient-forms': <PatientFormsPage />,
  '/patient-forms/consent/oral-surgery': <ConsentPage slug="oral-surgery" />,
  '/patient-forms/new-patient': <IntakePage />,
  '/patient-forms/hipaa': <HipaaPage />,
  '/patient-forms/consent/all-on-x': <ConsentPage slug="all-on-x" />,
  '/patient-forms/consent/subperiosteal': <ConsentPage slug="subperiosteal" />,
  '/technology': <TechnologyPage />,
  '/contact': <ContactPage />,
  '/locations': <LocationsPage />,
  '/locations/briarwood': <OfficePage officeId="briarwood" />,
  '/locations/manhattan': <OfficePage officeId="manhattan" />,
  '/locations/commack': <OfficePage officeId="commack" />,
  '/locations/brooklyn': <OfficePage officeId="brooklyn" />,
  '/areas/smithtown': <AreaPage slug="smithtown" />,
  '/areas/huntington': <AreaPage slug="huntington" />,
  '/areas/dix-hills': <AreaPage slug="dix-hills" />,
  '/areas/hauppauge': <AreaPage slug="hauppauge" />,
  '/areas/kings-park': <AreaPage slug="kings-park" />,
  '/areas/northport': <AreaPage slug="northport" />,
  '/areas/melville': <AreaPage slug="melville" />,
  '/procedure/tooth-extractions': <ToothExtractionsPage />,
  '/procedure/bone-grafting': <BoneGraftingPage />,
  '/procedure/sinus-lifts': <SinusLiftsPage />,
  '/procedure/implant-placement': <ImplantPlacementPage />,
  '/procedure/ridge-preservation': <RidgePreservationPage />,
  '/procedure/restorative-coordination': <RestorativeCoordPage />,
  '/procedure/full-mouth-reconstruction': <FullMouthReconPage />,
  '/procedure/oral-medicine-pathology': <OralMedPathologyPage />,
  '/procedure/pre-prosthetic-surgery': <PreProstheticSurgPage />,
  '/procedure/impacted-unerupted-teeth': <ImpactedTeethPage />,
  '/procedure/maxillary-expansion-marpe': <MaxillaryExpansionPage />,
  '/specialized/cant-get-implants': <CantGetImplantsPage />,
  '/specialized/botched-smile': <BotchedSmilePage />,
  '/specialized/sub-periosteal-implant': <SubPeriostealImplantPage />,
  '/hydrafacial': <HydraFacialPage />,
  '/facial-esthetics': <FacialEstheticsPage />,
  '/emface': <EmfacePage />,
  '/terms': <TermsPage />,
};

export function navigate(path: string) {
  const url = new URL(path, window.location.origin);
  const destination = pagePath(url.pathname) + url.search + url.hash;
  if (preferredLanguage() !== 'en') {
    window.location.assign(destination);
    return;
  }
  window.history.pushState({}, '', destination);
  window.dispatchEvent(new PopStateEvent('popstate'));
}

function PageFallback() {
  return (
    <div
      style={{
        minHeight: '60vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: '#c59d3c',
        fontFamily: "'Cormorant Garamond', serif",
        fontSize: '1.4rem',
      }}
    >
      Loading…
    </div>
  );
}

export default function Root() {
  const [path, setPath] = useState(routeKey(window.location.pathname));

  const onPopState = useCallback(() => {
    setPath(routeKey(window.location.pathname));
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, [onPopState]);

  const article = articles.find(a => routeKey(articlePath(a.slug)) === path);
  const page = ROUTES[path] ?? (article ? <EducationArticlePage slug={article.slug} /> : <NotFound />);
  const showConcierge = !['/patient-forms', '/smile-preview', '/contact'].some(prefix => path === prefix || path.startsWith(`${prefix}/`));
  return <><Suspense key={path} fallback={<PageFallback />}>{page}</Suspense>{showConcierge && <PatientConcierge />}</>;
}function NotFound() {
  return <main style={{ padding: '4rem 2rem', fontFamily: 'sans-serif', color: '#07111c', background: '#fff', minHeight: '100vh' }}>
    <SEOHead title="Page not found" description="This page could not be found. Visit NorthStar Implant Dentistry or contact our team." noindex />
    <h1>Page not found</h1><p>The address may have changed. Please choose a page below.</p>
    <p><a href="/">Home</a> · <a href="/procedures/">Procedures</a> · <a href="/contact/">Contact</a></p>
  </main>;
}
