import SiteLink from './SiteLink';
import './medicalApproach.css';

export default function MedicalApproachFeature() {
  return <section className="ns-medical-feature" aria-labelledby="medical-approach-title">
    <div className="pp-shell ns-medical-feature-inner">
      <div>
        <p className="ns-medical-eyebrow">Your mouth. Your overall health.</p>
        <h2 id="medical-approach-title">A medical approach<br />to your smile.</h2>
      </div>
      <div>
        <p>Full-arch care starts with the whole patient. We consider your medical history, medications, and healing needs alongside your smile goals.</p>
        <p>Our care also includes oral manifestations of systemic disease and oral complications of cancer treatment and immune-modifying medications, with physician coordination when needed.</p>
        <SiteLink className="ns-medical-link" href="/procedure/oral-medicine-pathology/">Explore oral medicine &amp; medically focused care →</SiteLink>
      </div>
    </div>
  </section>;
}
