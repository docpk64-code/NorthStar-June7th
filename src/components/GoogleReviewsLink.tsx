import { GOOGLE_REVIEWS_URL } from '../data/reviews';
import './googleReviewsLink.css';

/** Points patients to independent Google reviews. No ratings or quotes are reproduced here. */
export default function GoogleReviewsLink({ variant = 'light' }: { variant?: 'light' | 'dark' }) {
  return (
    <section className={`ns-reviews ns-reviews--${variant}`} aria-labelledby="ns-reviews-title">
      <div>
        <p className="ns-reviews-kicker">Patient reviews</p>
        <h2 id="ns-reviews-title">Hear from patients in their own words.</h2>
        <p>Read independent reviews of Dr. Kampf and NorthStar Implant Dentistry on Google.</p>
      </div>
      <a className="ns-reviews-button" href={GOOGLE_REVIEWS_URL} target="_blank" rel="noopener noreferrer">
        Read our Google reviews <span aria-hidden="true">↗</span>
      </a>
    </section>
  );
}
