import SiteLink from './SiteLink';
import './patientResultsPreview.css';

export default function PatientResultsPreview() {
  return <section className="ns-results-preview" aria-labelledby="ns-results-title">
    <div className="pp-shell ns-results-grid">
      <figure className="ns-results-photo">
        <img src="/images/case-gallery/chosen-case-1.webp" width="1013" height="1080" loading="lazy" decoding="async" alt="A NorthStar patient before treatment, above, and after treatment, below" />
        <figcaption>Actual patient treated by Dr. Peter Kampf. Individual results vary.</figcaption>
      </figure>
      <div className="ns-results-copy">
        <p className="pp-eyebrow">Real patients. Personal care.</p>
        <h2 id="ns-results-title">See what a new smile can look like.</h2>
        <p>Explore cases treated by Dr. Peter Kampf, then talk with us about your own goals and options.</p>
        <SiteLink className="pp-button" href="/implant-treatment-examples/#before-after">View Patient Results</SiteLink>
        <a className="ns-results-consult" href="#contact">Request a Consultation</a>
      </div>
    </div>
  </section>;
}
