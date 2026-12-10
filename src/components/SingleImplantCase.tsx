import SiteLink from './SiteLink';
import './singleImplantCase.css';

export default function SingleImplantCase() {
  return (
    <section className="page-section single-implant-case" aria-labelledby="single-implant-case-title">
      <div className="single-implant-case-copy">
        <p className="page-kicker">A real patient’s smile</p>
        <h2 id="single-implant-case-title">One missing tooth. A smile restored.</h2>
        <p>This case treated by Dr. Peter Kampf shows the replacement of a missing front tooth. The photographs show the smile before and after treatment, along with details from the restoration process.</p>
        <p>Your treatment plan considers the surrounding teeth, gums, and your smile. At your consultation, we’ll discuss the options for your own situation.</p>
        <SiteLink className="implant-guide-link" href="/contact/#consultation">Discuss your smile with us →</SiteLink>
      </div>
      <figure className="single-implant-case-figure">
        <a href="/images/case-gallery/single-front-tooth.webp" target="_blank" rel="noopener noreferrer" aria-label="View larger before-and-after photos of a single front-tooth restoration (opens in a new tab)">
          <img src="/images/case-gallery/single-front-tooth.webp" width="997" height="561" loading="lazy" decoding="async" alt="Dr. Peter Kampf’s patient: a missing upper front tooth before treatment, the restored smile after treatment, and three close-up treatment photographs below." />
        </a>
        <figcaption>Actual patient treated by Dr. Peter Kampf. Shared with permission. Individual results vary. <a href="/images/case-gallery/single-front-tooth.webp" target="_blank" rel="noopener noreferrer">View larger photos ↗</a></figcaption>
      </figure>
    </section>
  );
}
